// Testes da conversa com IA no servidor, com um modelo simulado (não gasta quota).
import assert from 'node:assert/strict';
import { chat, MODELS } from '../src/worker/chat.mjs';

const scenario = { title: 'Hotel check-in', context: 'Chegas ao hotel.', role: 'Receptionist' };
const body = (over = {}) => ({ scenario, messages: [{ who: 'them', text: 'Good evening.' }, { who: 'me', text: 'I have a booking.' }], ...over });
const request = data => new Request('https://app/api/chat', { method: 'POST', body: typeof data === 'string' ? data : JSON.stringify(data) });
let calls = [];
const env = answer => ({ AI: { run: async (model, input) => { calls.push({ model, input }); return answer(model); } } });
const run = async (data, ai) => { const r = await chat(request(data), ai); return { status: r.status, data: await r.json() }; };

// Aceita os dois formatos de resposta dos modelos.
assert.equal((await run(body(), env(() => ({ response: ' Lovely. Your name, please? ' })))).data.reply, 'Lovely. Your name, please?');
assert.equal((await run(body(), env(() => ({ choices: [{ message: { content: 'Of course.' } }] })))).data.reply, 'Of course.');
// As instruções fixam o papel e proíbem ensinar procedimentos; as falas seguem pela ordem certa.
calls = []; await run(body(), env(() => ({ response: 'Ok' })));
const [system, ...rest] = calls[0].input.messages;
assert.match(system.content, /Receptionist/); assert.match(system.content, /operational procedures/);
assert.deepEqual(rest.map(m => m.role), ['user', 'assistant', 'user']);
assert.equal(rest.at(-1).content, 'I have a booking.');
// O feedback final é pedido em português europeu.
calls = []; assert.equal((await run(body({ final: true }), env(() => ({ response: 'Muito bem.' })))).data.reply, 'Muito bem.');
assert.match(calls[0].input.messages[0].content, /European Portuguese/);
// Se o primeiro modelo falhar ou vier vazio, usa o segundo; se ambos falharem, avisa a app.
calls = []; assert.equal((await run(body(), env(m => { if (m === MODELS[0]) throw new Error('x'); return { response: 'Second' }; }))).data.reply, 'Second');
assert.deepEqual(calls.map(c => c.model), MODELS);
assert.equal((await run(body(), env(() => ({ response: '' })))).status, 503);
assert.equal((await run(body(), {})).status, 503);
// Pedidos mal formados ou demasiado grandes são recusados sem chamar o modelo.
calls = [];
for (const bad of ['x', {}, body({ messages: [] }), body({ messages: [{ who: 'x', text: 'a' }] }), body({ messages: [{ who: 'me', text: 'a'.repeat(401) }] }),
  body({ messages: Array(21).fill({ who: 'me', text: 'a' }) }), body({ scenario: { ...scenario, context: 'a'.repeat(301) } })])
  assert.equal((await run(bad, env(() => ({ response: 'Ok' })))).status, 400);
assert.equal((await run('x'.repeat(20000), env(() => ({ response: 'Ok' })))).status, 413);
assert.equal(calls.length, 0);
console.log('PASS — conversa: formatos, instruções, segundo modelo e validação.');
