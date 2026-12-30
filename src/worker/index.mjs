/* API DA APLICAÇÃO (Cloudflare Worker)
   A PWA e a API partilham a mesma origem. Só /api/* e /auth/* chegam a este código;
   os restantes ficheiros são servidos diretamente como conteúdo estático. */
import { chat } from './chat.mjs';
import core from '../../sync-core.js';
import { identify } from './auth.mjs';

const MAX_BODY = 1_000_000;

// Resposta JSON que nunca deve ficar em cache.
function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }
  });
}

// Devolve a conta do email autenticado, criando-a no primeiro acesso.
async function findUser(db, email) {
  await db.prepare('INSERT INTO users (id, email, created_at) VALUES (?1, ?2, ?3) ON CONFLICT (email) DO NOTHING')
    .bind(crypto.randomUUID(), email, Date.now()).run();
  return db.prepare('SELECT id, email FROM users WHERE email = ?1').bind(email).first();
}

/* Uma instrução por tipo de registo, independentemente da quantidade (json_each).
   ?1 = utilizador, ?2 = lista JSON de registos. As regras repetem as de mergeRecord. */
const SEQ = '(SELECT seq FROM users WHERE id = ?1)';
const field = name => `json_extract(j.value, '$.${name}')`;
const UPSERTS = {
  session: [
    `INSERT INTO sessions (user_id, id, lesson, mode, date, score, minutes, created_at, at, seq)
     SELECT ?1, ${field('id')}, ${field('lesson')}, ${field('mode')}, ${field('date')}, ${field('score')},
       ${field('minutes')}, ${field('createdAt')}, ${field('at')}, ${SEQ}
     FROM json_each(?2) AS j WHERE true
     ON CONFLICT (user_id, id) DO UPDATE SET at = excluded.at, seq = excluded.seq WHERE excluded.at > sessions.at`,
    `INSERT OR IGNORE INTO exercise_results (user_id, session_id, round, score, correct)
     SELECT ?1, ${field('id')}, coalesce(json_extract(a.value, '$.round'), a.key), json_extract(a.value, '$.score'), json_extract(a.value, '$.correct')
     FROM json_each(?2) AS j, json_each(j.value, '$.answers') AS a`
  ],
  day: [
    `INSERT INTO completed_days (user_id, day, legacy, at, seq)
     SELECT ?1, ${field('day')}, ${field('legacy')}, ${field('at')}, ${SEQ} FROM json_each(?2) AS j WHERE true
     ON CONFLICT (user_id, day) DO UPDATE SET
       legacy = max(completed_days.legacy, excluded.legacy), at = max(completed_days.at, excluded.at), seq = excluded.seq
     WHERE excluded.legacy > completed_days.legacy OR excluded.at > completed_days.at`
  ],
  word: [
    `INSERT INTO words (user_id, word, saved, saved_at, mastered, mastered_at, seq)
     SELECT ?1, ${field('id')}, ${field('saved')}, ${field('savedAt')}, ${field('mastered')}, ${field('masteredAt')}, ${SEQ}
     FROM json_each(?2) AS j WHERE true
     ON CONFLICT (user_id, word) DO UPDATE SET
       saved = CASE WHEN excluded.saved_at > words.saved_at OR (excluded.saved_at = words.saved_at AND excluded.saved > words.saved)
         THEN excluded.saved ELSE words.saved END,
       saved_at = max(words.saved_at, excluded.saved_at),
       mastered = CASE WHEN excluded.mastered_at > words.mastered_at OR (excluded.mastered_at = words.mastered_at AND excluded.mastered > words.mastered)
         THEN excluded.mastered ELSE words.mastered END,
       mastered_at = max(words.mastered_at, excluded.mastered_at),
       seq = excluded.seq`
  ],
  setting: [
    // O valor é guardado como texto JSON, tal como chegou.
    `INSERT INTO settings (user_id, key, value, ts, seq)
     SELECT ?1, ${field('id')}, ${field('json')}, ${field('ts')}, ${SEQ} FROM json_each(?2) AS j WHERE true
     ON CONFLICT (user_id, key) DO UPDATE SET value = excluded.value, ts = excluded.ts, seq = excluded.seq
     WHERE excluded.ts > settings.ts OR (excluded.ts = settings.ts AND excluded.value < settings.value)`
  ]
};

// Consultas das alterações posteriores ao cursor do dispositivo (sincronização incremental).
const PULLS = [
  `SELECT s.id, s.lesson, s.mode, s.date, s.score, s.minutes, s.created_at AS createdAt, s.at,
     (SELECT json_group_array(json_object('score', r.score, 'correct', r.correct, 'round', r.round) ORDER BY r.round)
        FROM exercise_results r WHERE r.user_id = s.user_id AND r.session_id = s.id) AS answers
   FROM sessions s WHERE s.user_id = ?1 AND s.seq > ?2`,
  'SELECT day, legacy, at FROM completed_days WHERE user_id = ?1 AND seq > ?2',
  `SELECT word AS id, saved, saved_at AS savedAt, mastered, mastered_at AS masteredAt FROM words WHERE user_id = ?1 AND seq > ?2`,
  'SELECT key AS id, value, ts FROM settings WHERE user_id = ?1 AND seq > ?2'
];

// Recebe as alterações do dispositivo, grava-as e devolve as dos outros, numa única transação.
async function sync(request, env, user) {
  if (Number(request.headers.get('Content-Length')) > MAX_BODY) return json({ error: 'Pedido demasiado grande' }, 413);
  const text = await request.text();
  if (text.length > MAX_BODY) return json({ error: 'Pedido demasiado grande' }, 413);
  let body;
  try { body = JSON.parse(text); } catch { return json({ error: 'JSON inválido' }, 400); }
  if (!body || !Array.isArray(body.records) || body.records.length > 500) return json({ error: 'Formato inválido' }, 400);
  // Impede que dados de uma conta sejam enviados para outra no mesmo dispositivo.
  if (body.owner && body.owner !== user.id) return json({ error: 'Utilizador diferente', user }, 409);
  if (!body.records.every(core.validRecord)) return json({ error: 'Registo inválido' }, 400);

  const cursor = Number.isInteger(body.cursor) && body.cursor > 0 ? body.cursor : 0;
  // Relógios adiantados não podem criar datas no futuro.
  const limit = Date.now() + 60000;
  const clamp = v => Math.min(v, limit);
  const resetAt = Number.isInteger(body.resetAt) && body.resetAt > 0 ? clamp(body.resetAt) : 0;
  const groups = { session: [], day: [], word: [], setting: [] };
  for (const r of body.records) {
    const record = { ...r };
    for (const name of ['at', 'ts', 'savedAt', 'masteredAt']) if (name in record) record[name] = clamp(record[name]);
    if (record.kind === 'setting') record.json = JSON.stringify(record.value);
    groups[record.kind].push(record);
  }

  const db = env.DB, statements = [];
  if (body.records.length || resetAt) {
    statements.push(db.prepare('UPDATE users SET seq = seq + 1, reset_at = max(reset_at, ?2) WHERE id = ?1').bind(user.id, resetAt));
    for (const [kind, list] of Object.entries(groups)) {
      if (list.length) for (const sql of UPSERTS[kind]) statements.push(db.prepare(sql).bind(user.id, JSON.stringify(list)));
    }
  }
  statements.push(db.prepare('UPDATE users SET last_sync_at = ?2 WHERE id = ?1').bind(user.id, Date.now()));
  const first = statements.length;
  for (const sql of PULLS) statements.push(db.prepare(sql).bind(user.id, cursor));
  statements.push(db.prepare('SELECT seq, reset_at AS resetAt FROM users WHERE id = ?1').bind(user.id));

  const results = (await db.batch(statements)).slice(first).map(r => r.results);
  const [sessions, days, words, settings, [state]] = results;
  return json({
    user, cursor: state.seq, resetAt: state.resetAt,
    records: [
      ...sessions.map(s => ({ kind: 'session', ...s, answers: JSON.parse(s.answers) })),
      ...days.map(d => ({ kind: 'day', id: String(d.day), ...d })),
      ...words.map(w => ({ kind: 'word', ...w })),
      ...settings.map(s => ({ kind: 'setting', id: s.id, ts: s.ts, value: JSON.parse(s.value) }))
    ]
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith('/api/') && !url.pathname.startsWith('/auth/')) return env.ASSETS.fetch(request);
    try {
      const email = await identify(request, env);
      if (!email) return json({ error: 'Sessão não autenticada' }, 401);
      // Depois de o Access pedir o início de sessão, volta à página inicial.
      if (url.pathname === '/auth/login') return Response.redirect(url.origin + '/', 302);
      // Limite de pedidos por utilizador (quando o serviço está configurado).
      if (env.LIMITER && !(await env.LIMITER.limit({ key: email })).success) return json({ error: 'Demasiados pedidos' }, 429);

      if (url.pathname === '/api/me' && request.method === 'GET') return json({ user: await findUser(env.DB, email) });
      if ((url.pathname === '/api/sync' || url.pathname === '/api/chat') && request.method === 'POST') {
        // Proteção CSRF: cabeçalho próprio, tipo JSON e mesma origem.
        const origin = request.headers.get('Origin');
        if (request.headers.get('X-CFE') !== '1' || !(request.headers.get('Content-Type') || '').startsWith('application/json') ||
          (origin && origin !== url.origin)) return json({ error: 'Pedido recusado' }, 403);
        if (url.pathname === '/api/chat') return await chat(request, env);
        return await sync(request, env, await findUser(env.DB, email));
      }
      return json({ error: 'Não encontrado' }, 404);
    } catch (error) {
      // Os detalhes ficam nos registos do Cloudflare; o cliente recebe uma mensagem genérica.
      console.error(error.stack || error.message);
      return json({ error: 'Erro no servidor' }, 500);
    }
  }
};
