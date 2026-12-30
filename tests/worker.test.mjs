// Testes da API contra um D1 local verdadeiro (o mesmo motor usado em "wrangler dev").
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { getPlatformProxy } from 'wrangler';
import worker from '../src/worker/index.mjs';

const dir = mkdtempSync(join(tmpdir(), 'cfe-'));
const args = ['wrangler', 'd1', 'migrations', 'apply', 'DB', '--local', '--persist-to', dir];
execFileSync('npx', args, { stdio: 'pipe', env: { ...process.env, CI: 'true' } });
const proxy = await getPlatformProxy({ remoteBindings: false, persist: { path: join(dir, 'v3') } });
const DB = proxy.env.DB;

// Simula o Access: chave própria e respetivas "certs" públicas.
const pair = await crypto.subtle.generateKey({ name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['sign', 'verify']);
const jwk = { ...(await crypto.subtle.exportKey('jwk', pair.publicKey)), kid: 'k1' };
const team = 'https://equipa.cloudflareaccess.com';
globalThis.fetch = async url => { assert.equal(String(url), team + '/cdn-cgi/access/certs'); return Response.json({ keys: [jwk] }); };
const b64 = v => Buffer.from(typeof v === 'string' ? v : JSON.stringify(v)).toString('base64url');
async function token(email, over = {}) {
  const data = b64({ alg: 'RS256', kid: 'k1' }) + '.' + b64({ iss: team, aud: ['app'], exp: Date.now() / 1000 + 300, email, ...over });
  const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', pair.privateKey, new TextEncoder().encode(data));
  return data + '.' + Buffer.from(sig).toString('base64url');
}
const env = { DB, TEAM_DOMAIN: team, POLICY_AUD: 'app' };
async function call(email, body, headers = {}, over = {}) {
  const request = new Request('https://app.exemplo/api/sync', {
    method: 'POST', body: JSON.stringify(body),
    headers: { 'Cf-Access-Jwt-Assertion': await token(email, over), 'Content-Type': 'application/json', 'X-CFE': '1', ...headers }
  });
  const response = await worker.fetch(request, env);
  return { status: response.status, data: await response.json() };
}
const session = (id, over = {}) => ({ kind: 'session', id, lesson: 1, mode: 'dictation', date: '2026-12-02', score: 50, minutes: 3, createdAt: 10, at: 10, answers: [{ score: 100, correct: 1 }, { score: 0, correct: 0 }], ...over });
const sync = (records, over = {}) => ({ cursor: 0, records, ...over });

try {
  // Autenticação: sem token, token de outra aplicação ou expirado são recusados.
  assert.equal((await worker.fetch(new Request('https://app.exemplo/api/me'), env)).status, 401);
  assert.equal((await call('a@x.pt', sync([]), {}, { aud: ['outra'] })).status, 401);
  assert.equal((await call('a@x.pt', sync([]), {}, { exp: 1 })).status, 401);
  assert.equal((await call('a@x.pt', sync([]), {}, { iss: 'https://falso' })).status, 401);
  assert.equal((await call('a@x.pt', sync([]), { 'Cf-Access-Jwt-Assertion': 'lixo' })).status, 401);
  // O atalho de desenvolvimento não funciona fora de localhost.
  assert.equal((await worker.fetch(new Request('https://app.exemplo/api/me'), { DB, DEV_USER_EMAIL: 'a@x.pt' })).status, 401);
  // Lista de emails autorizados (segunda barreira).
  env.ALLOWED_EMAILS = 'a@x.pt, b@x.pt';
  assert.equal((await call('c@x.pt', sync([]))).status, 401);
  // CSRF e validação.
  assert.equal((await call('a@x.pt', sync([]), { Origin: 'https://mau.exemplo' })).status, 403);
  assert.equal((await call('a@x.pt', sync([]), { 'X-CFE': '0' })).status, 403);
  assert.equal((await call('a@x.pt', sync([{ kind: 'session', id: 'x' }]))).status, 400);
  // A conversa com IA exige a mesma autenticação e proteção CSRF.
  const talk = async headers => (await worker.fetch(new Request('https://app.exemplo/api/chat', { method: 'POST', body: '{}',
    headers: { 'Content-Type': 'application/json', 'X-CFE': '1', ...headers } }), env)).status;
  assert.equal(await talk({}), 401);
  assert.equal(await talk({ 'Cf-Access-Jwt-Assertion': await token('a@x.pt'), 'X-CFE': '0' }), 403);
  assert.equal(await talk({ 'Cf-Access-Jwt-Assertion': await token('a@x.pt') }), 400);
  // Texto com aspas e SQL é guardado como texto, sem ser executado.
  const evil = "x'); DROP TABLE users;--";

  // Envio e receção; repetir o mesmo pedido não duplica.
  const records = [session('s1'), { kind: 'day', id: '4', day: 4, legacy: 0, at: 10 },
    { kind: 'word', id: evil, saved: 1, savedAt: 10, mastered: 0, masteredAt: 0 },
    { kind: 'setting', id: 'name', ts: 10, value: 'Rui' }, { kind: 'setting', id: 'rate', ts: 10, value: 0.7 },
    { kind: 'setting', id: 'showTranslation', ts: 10, value: false }, { kind: 'setting', id: 'draft', ts: 10, value: null }];
  const first = await call('a@x.pt', sync(records));
  assert.equal(first.status, 200);
  assert.equal(first.data.records.length, records.length);
  await call('a@x.pt', sync(records));
  const full = await call('a@x.pt', sync([]));
  assert.equal(full.data.records.length, records.length);
  // O servidor devolve a posição de cada exercício; sem indicação, é a ordem de envio.
  assert.deepEqual(full.data.records.find(r => r.kind === 'session').answers, session('s1').answers.map((a, i) => ({ ...a, round: i })));
  assert.equal(full.data.records.find(r => r.id === 'showTranslation').value, false);
  assert.equal(full.data.records.find(r => r.kind === 'word').id, evil);

  // Incremental: a partir do cursor só chega o que é novo.
  await call('a@x.pt', sync([session('s2')]));
  const delta = await call('a@x.pt', sync([], { cursor: full.data.cursor }));
  assert.deepEqual(delta.data.records.map(r => r.id), ['s2']);
  // Conflitos: um valor antigo não substitui um recente.
  await call('a@x.pt', sync([{ kind: 'setting', id: 'name', ts: 5, value: 'Antigo' }]));
  assert.equal((await call('a@x.pt', sync([]))).data.records.find(r => r.id === 'name').value, 'Rui');

  // Isolamento entre utilizadores, incluindo IDs iguais.
  const other = await call('b@x.pt', sync([]));
  assert.equal(other.data.records.length, 0);
  await call('b@x.pt', sync([session('s1', { score: 1 })]));
  assert.equal((await call('a@x.pt', sync([]))).data.records.find(r => r.id === 's1').score, 50);
  assert.equal((await call('b@x.pt', sync([session('s3')], { owner: full.data.user.id }))).status, 409);

  // Uma revisão envia só alguns exercícios de um cenário: a posição de cada um tem de sobreviver.
  await call('b@x.pt', sync([session('rv', { answers: [{ score: 0, correct: 0, round: 2 }] })]));
  assert.deepEqual((await call('b@x.pt', sync([]))).data.records.find(r => r.id === 'rv').answers, [{ score: 0, correct: 0, round: 2 }]);

  // A reposição é registada, mas nada é apagado da base de dados.
  const reset = await call('a@x.pt', sync([], { resetAt: 1000 }));
  assert.equal(reset.data.resetAt, 1000);
  const count = await DB.prepare('SELECT count(*) AS n FROM sessions WHERE user_id = ?1').bind(full.data.user.id).first();
  assert.equal(count.n, 2);
  console.log('PASS — Access (JWT), CSRF, validação, idempotência, incremental, conflitos e isolamento.');
} finally {
  await proxy.dispose();
  rmSync(dir, { recursive: true, force: true });
}
