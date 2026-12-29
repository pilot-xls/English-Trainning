/* MOTOR DE SINCRONIZAÇÃO (navegador)
   Mantém uma réplica do progresso em IndexedDB e uma fila persistente de alterações por enviar.
   O localStorage continua a ser a cópia de trabalho da aplicação; nunca é apagado por este ficheiro.
   No GitHub Pages (sem servidor) fica desligado e a aplicação funciona como antes. */
(function () {
  'use strict';
  const app = window.CFE_APP;
  if (!app || !('indexedDB' in window) || location.hostname.endsWith('github.io')) return;

  const core = window.SyncCore;
  const STORAGE = app.storageKey;
  const records = new Map();   // Réplica local: chave -> registo.
  const outbox = new Map();    // Alterações ainda não confirmadas pelo servidor.
  let meta = { cursor: 0, resetAt: 0, owner: null, email: null, lastSync: null };
  let db = null, ready = false, syncing = false, again = false, timer = null, status = 'pending';
  let baseline = copy(app.getState());
  const early = [];            // Alterações feitas antes de o IndexedDB abrir.

  function copy(value) { return JSON.parse(JSON.stringify(value)); }

  // Abre (ou cria) a base de dados local.
  function openDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open('cleared-english', 1);
      req.onupgradeneeded = () => {
        const d = req.result;
        d.createObjectStore('records'); d.createObjectStore('outbox'); d.createObjectStore('meta');
        d.createObjectStore('backups', { autoIncrement: true });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  // Executa várias escritas numa única transação: ou ficam todas, ou nenhuma.
  function write(stores, work) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(stores, 'readwrite');
      work(tx);
      tx.oncomplete = resolve;
      tx.onerror = tx.onabort = () => reject(tx.error);
    });
  }
  function readAll(store) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(store, 'readonly');
      const keys = tx.objectStore(store).getAllKeys(), values = tx.objectStore(store).getAll();
      tx.oncomplete = () => resolve(keys.result.map((k, i) => [k, values.result[i]]));
      tx.onerror = () => reject(tx.error);
    });
  }
  const saveMeta = () => write(['meta'], tx => tx.objectStore('meta').put(meta, 'meta'));

  // Junta registos à réplica; os que são locais entram também na fila de envio.
  function apply(list, local) {
    const changed = [];
    for (const incoming of list) {
      if (!core.validRecord(incoming)) continue;
      const key = core.keyOf(incoming), old = records.get(key);
      const merged = core.mergeRecord(old, incoming);
      if (old && JSON.stringify(old) === JSON.stringify(merged)) continue;
      records.set(key, merged);
      if (local) outbox.set(key, merged);
      changed.push([key, merged]);
    }
    if (!changed.length) return Promise.resolve(false);
    return write(['records', 'outbox'], tx => {
      for (const [key, value] of changed) {
        tx.objectStore('records').put(value, key);
        if (local) tx.objectStore('outbox').put(value, key);
      }
    }).then(() => true);
  }

  const newer = list => list.map(r => core.supersede(records.get(core.keyOf(r)), r));

  // Chamado pela aplicação sempre que grava: deteta o que mudou e agenda o envio.
  function capture(state) {
    const list = core.diff(baseline, state, Date.now());
    baseline = copy(state);
    if (!list.length) return;
    if (!ready) { early.push(...list); return; }
    apply(newer(list), true).then(() => { setStatus(navigator.onLine === false ? 'offline' : 'pending'); schedule(2000); }).catch(fail);
  }

  // Reposição pedida pelo utilizador: fica registada com o instante e propaga-se aos outros dispositivos.
  function reset() {
    meta.resetAt = Date.now();
    meta.resetPending = true;
    baseline = core.emptyState();
    if (ready) saveMeta().then(() => schedule(0)).catch(fail);
  }

  // Guarda uma cópia de segurança completa, recuperável nas Definições.
  function backup(reason) {
    const raw = localStorage.getItem(STORAGE);
    if (!raw || !db) return Promise.resolve();
    return write(['backups'], tx => tx.objectStore('backups').add({ reason, date: new Date().toISOString(), data: raw }));
  }
  function latestBackup() { return readAll('backups').then(rows => rows.length ? rows[rows.length - 1][1] : null); }

  // Mostra à aplicação o resultado da fusão entre os dados locais e remotos.
  function refreshApp() {
    const state = app.getState();
    const next = core.derive(records.values(), state, meta.resetAt);
    if (JSON.stringify(next) === JSON.stringify(state)) return;
    app.applyState(next);
    baseline = copy(app.getState());
  }

  // Cada pessoa tem os seus dados: ao mudar de conta, os da anterior são guardados à parte e nunca misturados.
  async function switchUser(user) {
    await backup('mudança de utilizador');
    const current = localStorage.getItem(STORAGE);
    if (current && meta.owner) localStorage.setItem(STORAGE + ':utilizador:' + meta.owner, current);
    const stored = localStorage.getItem(STORAGE + ':utilizador:' + user.id);
    if (stored) localStorage.setItem(STORAGE, stored); else localStorage.removeItem(STORAGE);
    records.clear(); outbox.clear();
    meta = { cursor: 0, resetAt: 0, owner: user.id, email: user.email, lastSync: null };
    await write(['records', 'outbox', 'meta'], tx => {
      tx.objectStore('records').clear(); tx.objectStore('outbox').clear(); tx.objectStore('meta').put(meta, 'meta');
    });
    location.reload();
  }

  // Um ciclo completo: envia a fila e recebe apenas o que mudou desde a última vez.
  async function cycle() {
    const batch = [...outbox.entries()].slice(0, 500);
    const sentReset = meta.resetPending ? meta.resetAt : 0;
    const response = await fetch('/api/sync', {
      method: 'POST', redirect: 'manual', cache: 'no-store',
      headers: { 'Content-Type': 'application/json', 'X-CFE': '1' },
      body: JSON.stringify({ owner: meta.owner, cursor: meta.cursor, resetAt: sentReset, records: batch.map(e => e[1]) })
    });
    // O Access redireciona para o login quando a sessão expira.
    if (response.type === 'opaqueredirect' || response.status === 401 || response.status === 403) throw new Error('login');
    if (response.status === 409) { await switchUser((await response.json()).user); return false; }
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const data = await response.json();
    meta.owner = data.user.id; meta.email = data.user.email;
    meta.resetAt = Math.max(meta.resetAt, data.resetAt);
    // Só dá a reposição por entregue se não tiver havido outra entretanto.
    if (sentReset && meta.resetPending && !(meta.resetAt > sentReset && meta.resetAt > data.resetAt + 120000)) meta.resetPending = false;
    // Só sai da fila o que não foi alterado entretanto.
    const done = batch.filter(([key, value]) => outbox.get(key) === value).map(e => e[0]);
    done.forEach(key => outbox.delete(key));
    await write(['outbox'], tx => done.forEach(key => tx.objectStore('outbox').delete(key)));
    await apply(data.records, false);
    meta.cursor = data.cursor;
    // Integra o que outros separadores gravaram, antes de reconstruir o estado.
    for (const [key, value] of await readAll('records')) records.set(key, core.mergeRecord(records.get(key), value));
    const stored = (await readAll('meta'))[0];
    if (stored) meta.resetAt = Math.max(meta.resetAt, stored[1].resetAt);
    meta.lastSync = Date.now();
    await saveMeta();
    refreshApp();
    return outbox.size > 0 && done.length > 0;
  }

  // Sincroniza, evitando ciclos em paralelo; após uma falha tenta novamente com intervalos crescentes.
  let failures = 0;
  async function sync() {
    clearTimeout(timer);
    if (!ready) return;
    if (navigator.onLine === false) { setStatus('offline'); return; }
    if (syncing) { again = true; return; }
    syncing = true; setStatus('syncing');
    try {
      while (await cycle()) { /* continua enquanto houver lotes por enviar */ }
      failures = 0;
      setStatus(outbox.size ? 'pending' : 'ok');
    } catch (error) { fail(error); }
    finally {
      syncing = false;
      if (again) { again = false; schedule(500); }
    }
  }
  function fail(error) {
    console.warn('Sincronização', error);
    if (error && error.message === 'login') { setStatus('login'); return; }
    setStatus(navigator.onLine === false ? 'offline' : 'error');
    if (failures < 6) schedule(5000 * 2 ** failures++);
  }
  function schedule(delay) { clearTimeout(timer); timer = setTimeout(sync, delay); }

  // Indicador discreto na barra superior; funciona também como botão de sincronização manual.
  const LABELS = { ok: 'Sincronizado', syncing: 'A sincronizar', offline: 'Offline', pending: 'Alterações pendentes',
    error: 'Erro de sincronização', login: 'Iniciar sessão' };
  function lastSyncText() {
    return meta.lastSync ? new Intl.DateTimeFormat('pt-PT', { dateStyle: 'short', timeStyle: 'short' }).format(meta.lastSync) : 'ainda não sincronizado';
  }
  function setStatus(next) {
    status = next;
    const button = document.getElementById('syncBtn');
    if (!button) return;
    button.hidden = false;
    button.dataset.status = next;
    button.title = LABELS[next] + ' · Última sincronização: ' + lastSyncText();
    button.setAttribute('aria-label', button.title + '. Tocar para sincronizar.');
    document.getElementById('syncText').textContent = LABELS[next];
  }
  function info() { return { status, label: LABELS[status], lastSync: lastSyncText(), pending: outbox.size, email: meta.email }; }

  window.CFE_SYNC = { capture, reset, backup, latestBackup, info, sync };

  // Arranque: carrega a réplica, integra o progresso já existente e sincroniza.
  async function start() {
    db = await openDB();
    for (const [key, value] of await readAll('records')) records.set(key, value);
    for (const [key, value] of await readAll('outbox')) outbox.set(key, value);
    const stored = (await readAll('meta'))[0];
    if (stored) meta = stored[1];
    // Cópia de segurança única antes da primeira migração para a sincronização.
    else { await backup('antes da primeira sincronização'); await saveMeta(); }
    await apply(core.snapshot(app.getState()), true);
    for (const record of early.splice(0)) await apply(newer([record]), true);
    ready = true;
    setStatus('pending');
    sync();
  }
  start().catch(fail);

  document.getElementById('syncBtn').addEventListener('click', () => {
    // O endereço /auth/login não passa pela cache, para o Access poder mostrar o início de sessão.
    if (status === 'login') location.assign('/auth/login'); else { failures = 0; sync(); }
  });
  window.addEventListener('online', () => { failures = 0; sync(); });
  window.addEventListener('offline', () => setStatus('offline'));
  document.addEventListener('visibilitychange', () => { if (ready) document.hidden ? (outbox.size && sync()) : sync(); });
  // Outro separador do mesmo navegador alterou os dados: recarrega-os sem os tratar como alterações novas.
  window.addEventListener('storage', event => {
    if (event.key !== STORAGE || !event.newValue) return;
    app.reload();
    baseline = copy(app.getState());
  });
})();
