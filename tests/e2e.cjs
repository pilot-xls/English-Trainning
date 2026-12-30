// Teste de ponta a ponta: dois "dispositivos" (contextos de browser) contra o Worker e o D1 locais.
// Requer "npm run build" e o Playwright com o Chromium instalados.
const assert = require('node:assert/strict');
const { spawn, execFileSync } = require('node:child_process');
const { mkdtempSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { chromium } = require('playwright');

const dir = mkdtempSync(join(tmpdir(), 'cfe-e2e-')), url = 'http://localhost:8799/';
const env = { ...process.env, CI: 'true', WRANGLER_SEND_METRICS: 'false' };
execFileSync('npx', ['wrangler', 'd1', 'migrations', 'apply', 'DB', '--local', '--persist-to', dir], { stdio: 'pipe', env });
const server = spawn('npx', ['wrangler', 'dev', '--local', '--port', '8799', '--persist-to', dir, '--var', 'DEV_USER_EMAIL:piloto@exemplo.pt'], { env, stdio: 'ignore', detached: true });

const wait = ms => new Promise(r => setTimeout(r, ms));
async function ready() {
  for (let i = 0; i < 120; i++) { try { if ((await fetch(url)).ok) return; } catch {} await wait(500); }
  throw Error('O servidor local não arrancou');
}
const synced = page => page.waitForSelector('#syncBtn[data-status="ok"]', { timeout: 20000 });
const state = page => page.evaluate(() => JSON.parse(localStorage.getItem('cleared-english-v1') || '{}'));
// Responde corretamente a todas as interações de uma sessão já aberta.
async function finish(page) {
  // A simulação é uma conversa: sem IA no servidor local, segue o guião.
  await page.evaluate(async () => {
    while (!session.chatDone) { session.draft = lessons[session.id].turns[chatReplies(session)].answer; await chatSend(); }
    await chatFinish();
  });
}

(async () => {
  let browser;
  try {
    await ready();
    browser = await chromium.launch();
    const errors = [];
    const device = async seed => {
      const context = await browser.newContext();
      if (seed) await context.addInitScript(data => { if (!localStorage.getItem('cleared-english-v1')) localStorage.setItem('cleared-english-v1', data); }, seed);
      const page = await context.newPage();
      page.on('pageerror', e => errors.push(e.message));
      page.on('console', m => { if (/Content Security Policy/.test(m.text())) errors.push(m.text()); });
      await page.goto(url);
      return { context, page };
    };

    // Dispositivo A tem progresso no formato antigo: é migrado sem se perder.
    const legacy = JSON.stringify({ start: '2026-12-01', history: [{ lesson: 0, mode: 'simulation', date: '2026-12-02', score: 90, minutes: 7 }], completed: [0], saved: ['training objectives'], mastered: [], name: 'Piloto', planVersion: 2 });
    const a = await device(legacy);
    await synced(a.page);
    // Dispositivo B, vazio, recebe tudo.
    const b = await device();
    await synced(b.page);
    await b.page.waitForFunction(() => state.history.length === 1);
    let s = await state(b.page);
    assert.deepEqual([s.completed, s.saved, s.name, s.start], [[0], ['training objectives'], 'Piloto', '2026-12-01']);

    // A interrompe um treino; B continua na mesma interação.
    await a.page.evaluate(async () => { start(3, 'simulation', 3); session.draft = turn().answer; await chatSend(); session.draft = 'half an answer'; saveDraft(); });
    await a.page.evaluate(() => window.CFE_SYNC.sync());
    await synced(a.page);
    await b.page.evaluate(() => window.CFE_SYNC.sync());
    // Um sync() pedido durante outro apenas agenda nova passagem: espera pelo conteúdo, não pelo indicador.
    await b.page.waitForFunction(() => state.draft && state.draft.draft === 'half an answer', null, { timeout: 20000 });
    await b.page.click('[data-action="resume"]');
    assert.equal(await b.page.inputValue('#response'), 'half an answer');
    assert.equal(await b.page.locator('.bubble').count(), 3);

    // Ambos treinam sem ligação e voltam: os dois históricos ficam, sem duplicados.
    await a.page.evaluate(() => navigator.serviceWorker.ready);
    await a.context.setOffline(true);
    await b.context.setOffline(true);
    await a.page.reload();
    await a.page.waitForSelector('#syncBtn[data-status="offline"]');
    await a.page.evaluate(() => start(1, 'simulation', 1));
    await finish(a.page);
    await finish(b.page);
    await a.context.setOffline(false);
    await synced(a.page);
    await b.context.setOffline(false);
    await synced(b.page);
    await a.page.evaluate(() => window.CFE_SYNC.sync());
    await a.page.waitForFunction(() => state.history.length === 3);
    for (const d of [a, b]) {
      s = await state(d.page);
      assert.equal(s.history.length, 3);
      assert.equal(new Set(s.history.map(h => h.id)).size, 3);
      assert.deepEqual(s.completed, [0, 1, 3]);
    }

    // A reposição propaga-se e fica uma cópia recuperável.
    await a.page.goto(url + '#settings');
    await a.page.click('[data-action="reset"]');
    await a.page.click('[data-action="confirm-reset"]');
    await synced(a.page);
    await wait(2500);
    await b.page.evaluate(() => window.CFE_SYNC.sync());
    await b.page.waitForFunction(() => state.history.length === 0);
    await a.page.click('[data-action="restore-backup"]');
    await a.page.waitForFunction(() => state.history.length === 3);
    await wait(2500);
    await synced(a.page);
    await b.page.evaluate(() => window.CFE_SYNC.sync());
    await b.page.waitForFunction(() => state.history.length === 3);

    // As respostas da API nunca ficam na cache do service worker.
    const cached = await a.page.evaluate(async () => (await Promise.all((await caches.keys()).map(async k => (await (await caches.open(k)).keys()).map(r => r.url)))).flat());
    assert.ok(cached.length > 5 && !cached.some(u => u.includes('/api/')));
    assert.deepEqual(errors, []);
    console.log('PASS — migração, continuação noutro dispositivo, offline, fusão, reposição, recuperação e cache.');
  } finally {
    await browser?.close();
    try { process.kill(-server.pid); } catch {}
    await wait(1000);
    rmSync(dir, { recursive: true, force: true });
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
