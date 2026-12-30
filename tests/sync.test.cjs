// Testes das regras de fusão e de migração (sem rede nem navegador).
const assert = require('node:assert/strict');
const core = require('../sync-core.js');

const state = over => ({ ...core.emptyState(), start: '2026-12-01', ...over });
const entry = { lesson: 0, mode: 'simulation', date: '2026-12-02', score: 80, minutes: 5 };
const replica = lists => {
  const map = new Map();
  for (const r of lists.flat()) map.set(core.keyOf(r), core.mergeRecord(map.get(core.keyOf(r)), r));
  return [...map.values()];
};
const view = (records, resetAt = 0) => core.derive(records, state(), resetAt);

// Migração: os treinos antigos recebem IDs estáveis; repetir a migração não duplica.
const old = state({ history: [{ ...entry }, { ...entry }], completed: [0, 1], legacyDays: [0], saved: ['taxi'] });
core.ensureIds(old.history);
assert.notEqual(old.history[0].id, old.history[1].id);
let records = replica([core.snapshot(old), core.snapshot(old)]);
assert.equal(view(records).history.length, 2);
assert.deepEqual(view(records).completed, [0, 1]);
assert.deepEqual(view(records).legacyDays, [0]);

// Dois dispositivos: o histórico de ambos é preservado, em qualquer ordem de chegada.
const phone = state({ history: [{ ...entry, id: 'a', createdAt: 1 }], completed: [2] });
const laptop = state({ history: [{ ...entry, lesson: 5, id: 'b', createdAt: 2 }], completed: [3] });
const one = replica([core.snapshot(phone), core.snapshot(laptop)]), two = replica([core.snapshot(laptop), core.snapshot(phone)]);
assert.deepEqual(view(one), view(two));
assert.equal(view(one).history.length, 2);
assert.deepEqual(view(one).completed, [2, 3]);

// Uma remoção recente não é anulada pela migração de um dispositivo com dados antigos.
const removed = core.diff(state({ saved: ['taxi'] }), state(), 1000);
assert.deepEqual(view(replica([removed, core.snapshot(old)])).saved, []);
// Alterar "dominada" num dispositivo não apaga o favorito feito noutro.
const fav = core.diff(state(), state({ saved: ['gate'] }), 10);
const learnt = core.diff(state(), state({ mastered: ['gate'] }), 5);
const both = view(replica([fav, learnt]));
assert.deepEqual([both.saved, both.mastered], [['gate'], ['gate']]);

// Definições: ganha a mais recente; um dispositivo novo não impõe a sua data de início.
assert.equal(view(replica([core.diff(state(), state({ name: 'A' }), 5), core.diff(state(), state({ name: 'B' }), 9)])).name, 'B');
assert.equal(core.snapshot(state({ start: '2026-12-29' })).length, 0);

// Reposição: oculta o anterior; uma importação posterior volta a mostrá-lo.
assert.equal(view(records, 500).history.length, 0);
const reimport = core.diff(core.emptyState(), old, 900);
assert.equal(view(replica([records, reimport]), 500).history.length, 2);

// Importação combinada, sem duplicações.
const merged = core.mergeStates(structuredClone(phone), structuredClone(laptop));
assert.equal(merged.history.length, 2);
assert.equal(core.mergeStates(structuredClone(merged), structuredClone(laptop)).history.length, 2);

// Duas alterações no mesmo dispositivo dentro do mesmo milissegundo: vale sempre a última.
for (const [first, second, read] of [
  [{ kind: 'setting', id: 'name', value: 'A', ts: 7 }, { kind: 'setting', id: 'name', value: 'B', ts: 7 }, r => r.value],
  [{ kind: 'word', id: 'gate', saved: 1, savedAt: 7, mastered: 0, masteredAt: 0 }, { kind: 'word', id: 'gate', saved: 0, savedAt: 7, mastered: 0, masteredAt: 0 }, r => r.saved]
]) assert.equal(read(core.mergeRecord(first, core.supersede(first, second))), read(second));

// Dados mal formados são recusados.
assert.equal(core.validRecord({ kind: 'session', id: 'x', lesson: '<img>' }), false);
assert.equal(core.validRecord({ kind: 'setting', id: 'start', ts: 1, value: '<script>' }), false);
assert.equal(core.validRecord({ kind: 'users', id: '1' }), false);
console.log('PASS — migração, fusão entre dispositivos, reposição, importação e validação.');

// Revisões: a posição do exercício ("round") é preservada na sincronização.
const reviewed = state({ history: [{ ...entry, id: 'r1', createdAt: 3, answers: [{ score: 0, correct: 0, round: 2 }] }] });
assert.equal(view(replica([core.diff(state(), reviewed, 20)])).history[0].answers[0].round, 2);
assert.equal(core.validRecord({ ...core.diff(state(), reviewed, 20)[0], answers: [{ score: 0, correct: 0, round: 99 }] }), false);
console.log('PASS — posição dos exercícios revistos.');
