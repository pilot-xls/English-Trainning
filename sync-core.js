/* NÚCLEO DE SINCRONIZAÇÃO
   Funções puras, sem rede nem armazenamento, partilhadas pelo navegador, pelo Worker e pelos testes.
   O progresso é dividido em "registos" pequenos, cada um com a sua própria regra de conflito:
     session  – um treino concluído (nunca é alterado; dois dispositivos acumulam os dois históricos);
     day      – um dia do plano concluído (só se acrescenta);
     word     – palavra guardada/dominada (ganha a alteração mais recente, campo a campo);
     setting  – uma definição (ganha a alteração mais recente).
   A reposição do progresso é um instante "resetAt": o que for anterior fica oculto, mas não é apagado. */
(function (global) {
  'use strict';
  const MODES = ['comprehension', 'simulation', 'listening', 'dictation', 'sentence'];
  const SETTINGS = ['name', 'rate', 'showTranslation', 'start', 'draft'];
  const DEFAULTS = { name: '', rate: 0.9, showTranslation: true, start: null, draft: null };

  // Validadores elementares, usados para recusar dados mal formados (locais ou remotos).
  const isInt = (v, min, max) => Number.isInteger(v) && v >= min && v <= max;
  const isNum = (v, min, max) => typeof v === 'number' && Number.isFinite(v) && v >= min && v <= max;
  const isText = (v, max) => typeof v === 'string' && v.length > 0 && v.length <= max;
  const isDate = v => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !isNaN(Date.parse(v));
  const isStamp = v => isInt(v, 0, 8.64e15);
  const flag = v => v === 0 || v === 1;

  // Verifica o valor de cada definição de acordo com o seu tipo.
  function validSetting(key, value) {
    if (key === 'name') return typeof value === 'string' && value.length <= 40;
    if (key === 'rate') return [0.7, 0.9, 1.05, 1.2].includes(value);
    if (key === 'showTranslation') return typeof value === 'boolean';
    if (key === 'start') return isDate(value);
    if (key === 'draft') return value === null || (typeof value === 'object' && !Array.isArray(value) && JSON.stringify(value).length <= 20000);
    return false;
  }

  // Confirma que um registo é seguro antes de o guardar (no dispositivo ou na base de dados).
  function validRecord(r) {
    if (!r || typeof r !== 'object' || !isText(r.id, 120)) return false;
    if (r.kind === 'session') {
      return isInt(r.lesson, 0, 100000) && MODES.includes(r.mode) && isDate(r.date) && isNum(r.score, 0, 100) &&
        isNum(r.minutes, 0, 1440) && isStamp(r.createdAt) && isStamp(r.at) && Array.isArray(r.answers) && r.answers.length <= 50 &&
        r.answers.every(a => a && isNum(a.score, 0, 100) && flag(a.correct) && (a.round === undefined || isInt(a.round, 0, 49)));
    }
    if (r.kind === 'day') return isInt(r.day, 0, 55) && r.id === String(r.day) && flag(r.legacy) && isStamp(r.at);
    if (r.kind === 'word') return flag(r.saved) && flag(r.mastered) && isStamp(r.savedAt) && isStamp(r.masteredAt);
    if (r.kind === 'setting') return SETTINGS.includes(r.id) && isStamp(r.ts) && validSetting(r.id, r.value);
    return false;
  }

  const keyOf = r => r.kind + '|' + r.id;

  // Combina duas versões do mesmo registo. O resultado não depende da ordem de chegada.
  function mergeRecord(a, b) {
    if (!a) return b;
    if (r_is(a, 'session')) return b.at > a.at ? Object.assign({}, a, { at: b.at }) : a;
    if (r_is(a, 'day')) return Object.assign({}, a, { legacy: Math.max(a.legacy, b.legacy), at: Math.max(a.at, b.at) });
    if (r_is(a, 'word')) {
      const out = Object.assign({}, a);
      for (const [field, stamp] of [['saved', 'savedAt'], ['mastered', 'masteredAt']]) {
        if (b[stamp] > a[stamp] || (b[stamp] === a[stamp] && b[field] > a[field])) { out[field] = b[field]; out[stamp] = b[stamp]; }
      }
      return out;
    }
    // Definições: a mais recente ganha; em empate, o menor texto (por exemplo, a data de início mais antiga).
    if (b.ts > a.ts || (b.ts === a.ts && JSON.stringify(b.value) < JSON.stringify(a.value))) return b;
    return a;
  }
  function r_is(r, kind) { return r.kind === kind; }

  // Uma alteração feita agora neste dispositivo tem de ficar à frente da versão que ele já conhece,
  // mesmo que o relógio não tenha avançado (mesmo milissegundo) ou que outro aparelho esteja adiantado.
  function supersede(old, record) {
    if (!old) return record;
    const out = Object.assign({}, record);
    for (const stamp of ['ts', 'savedAt', 'masteredAt']) if (out[stamp]) out[stamp] = Math.max(out[stamp], (old[stamp] || 0) + 1);
    return out;
  }

  // Atribui identificadores estáveis aos treinos antigos (que não os tinham), para nunca os duplicar.
  function ensureIds(history) {
    const seen = new Map();
    let changed = false;
    history.forEach((h, index) => {
      if (h.id) return;
      const base = ['h', h.date, h.lesson, h.mode, h.score, h.minutes].join(':');
      const n = seen.get(base) || 0;
      seen.set(base, n + 1);
      h.id = base + ':' + n;
      h.createdAt = (Date.parse(h.date + 'T12:00:00Z') || 0) + index;
      changed = true;
    });
    return changed;
  }

  // Estado "em branco", ponto de comparação quando ainda nada foi sincronizado.
  function emptyState() { return Object.assign({ history: [], completed: [], legacyDays: [], saved: [], mastered: [] }, DEFAULTS); }

  // Transforma as diferenças entre dois estados da aplicação em registos a sincronizar.
  function diff(previous, next, now) {
    const out = [];
    const oldIds = new Set(previous.history.map(h => h.id));
    for (const h of next.history) {
      if (!h.id || oldIds.has(h.id)) continue;
      out.push({ kind: 'session', id: h.id, lesson: h.lesson, mode: h.mode, date: h.date, score: h.score,
        minutes: h.minutes === undefined ? 5 : h.minutes, createdAt: h.createdAt || now, at: now,
        answers: (h.answers || []).map(a => Object.assign({ score: a.score, correct: a.correct ? 1 : 0 },
          Number.isInteger(a.round) ? { round: a.round } : {})) });
    }
    const oldDays = new Set(previous.completed), oldLegacy = new Set(previous.legacyDays || []);
    const legacy = new Set(next.legacyDays || []);
    for (const day of next.completed) {
      if (oldDays.has(day) && (!legacy.has(day) || oldLegacy.has(day))) continue;
      out.push({ kind: 'day', id: String(day), day, legacy: legacy.has(day) ? 1 : 0, at: now });
    }
    for (const word of new Set([...previous.saved, ...previous.mastered, ...next.saved, ...next.mastered])) {
      const saved = next.saved.includes(word), mastered = next.mastered.includes(word);
      const savedChanged = saved !== previous.saved.includes(word), masteredChanged = mastered !== previous.mastered.includes(word);
      if (!savedChanged && !masteredChanged) continue;
      // Um campo não alterado segue com instante 0, para nunca se sobrepor ao que outro dispositivo fez.
      out.push({ kind: 'word', id: word, saved: savedChanged && saved ? 1 : 0, savedAt: savedChanged ? now : 0,
        mastered: masteredChanged && mastered ? 1 : 0, masteredAt: masteredChanged ? now : 0 });
    }
    for (const key of SETTINGS) {
      const before = previous[key] === undefined ? DEFAULTS[key] : previous[key];
      const after = next[key] === undefined ? DEFAULTS[key] : next[key];
      if (JSON.stringify(before) !== JSON.stringify(after)) out.push({ kind: 'setting', id: key, value: after, ts: now });
    }
    return out.filter(validRecord);
  }

  // Registos que representam o progresso já existente no dispositivo (migração). Instante 1 = o mais antigo possível.
  function snapshot(state) {
    const base = emptyState();
    // A data de início de uma instalação ainda sem treino não deve sobrepor-se à de outro dispositivo.
    if (!state.history.length && !state.completed.length) base.start = state.start;
    return diff(base, state, 1);
  }

  // Reconstrói o estado da aplicação a partir dos registos, preservando o que não é sincronizado.
  function derive(records, base, resetAt) {
    const state = Object.assign({}, base);
    const history = [], completed = [], legacyDays = [], saved = [], mastered = [];
    for (const r of records) {
      if (r.kind === 'session' && r.at >= resetAt) {
        history.push({ lesson: r.lesson, mode: r.mode, date: r.date, score: r.score, minutes: r.minutes,
          id: r.id, createdAt: r.createdAt, answers: r.answers });
      } else if (r.kind === 'day' && r.at >= resetAt) {
        completed.push(r.day);
        if (r.legacy) legacyDays.push(r.day);
      } else if (r.kind === 'word') {
        if (r.saved && r.savedAt >= resetAt) saved.push(r.id);
        if (r.mastered && r.masteredAt >= resetAt) mastered.push(r.id);
      } else if (r.kind === 'setting') state[r.id] = r.value;
    }
    history.sort((a, b) => a.date.localeCompare(b.date) || a.createdAt - b.createdAt || a.id.localeCompare(b.id));
    return Object.assign(state, { history, completed: completed.sort((a, b) => a - b),
      legacyDays: legacyDays.sort((a, b) => a - b), saved: saved.sort(), mastered: mastered.sort(), planVersion: 2 });
  }

  // Junta uma cópia importada ao progresso atual, sem perder nem duplicar nada.
  function mergeStates(current, imported) {
    ensureIds(current.history);
    ensureIds(imported.history);
    const byId = new Map(current.history.map(h => [h.id, h]));
    for (const h of imported.history) if (!byId.has(h.id)) byId.set(h.id, h);
    const union = (a, b) => [...new Set([...(a || []), ...(b || [])])];
    const hasProgress = current.history.length > 0 || current.completed.length > 0;
    const out = Object.assign({}, current, {
      history: [...byId.values()].sort((a, b) => a.date.localeCompare(b.date) || (a.createdAt || 0) - (b.createdAt || 0)),
      completed: union(current.completed, imported.completed), legacyDays: union(current.legacyDays, imported.legacyDays),
      saved: union(current.saved, imported.saved), mastered: union(current.mastered, imported.mastered),
      start: hasProgress && current.start < imported.start ? current.start : imported.start
    });
    if (!current.name) out.name = imported.name;
    return out;
  }

  const api = { MODES, SETTINGS, validRecord, keyOf, mergeRecord, supersede, ensureIds, emptyState, diff, snapshot, derive, mergeStates };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else global.SyncCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
