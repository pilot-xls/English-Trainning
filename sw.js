// Service worker independente do domínio e da pasta do repositório.
// Aumenta a versão quando alterares os conteúdos; evita misturar caches de outras PWAs.
const SCOPE=self.registration.scope;
const PREFIX='cleared-en:'+new URL(SCOPE).pathname+':';
const VERSION=PREFIX+'v3.0.0';
const ASSETS=['./','./index.html','./style.css','./content.js','./expansion.js','./immersion.js','./practice.js','./app.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const ABSOLUTE=new Set(ASSETS.map(path=>new URL(path,SCOPE).href));
// Faz uma instalação atómica: todos os ficheiros essenciais ficam em cache antes de ativar.
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(VERSION).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting()));
});
// Remove apenas versões antigas deste mesmo projeto; não interfere com outros sites do utilizador.
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==VERSION&&(k.startsWith(PREFIX)||(new URL(SCOPE).pathname==='/'&&k==='cleared-en-v1'))).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
// Cache consistente por versão: navegação e recursos offline usam o mesmo conjunto de ficheiros.
// As novas versões são descarregadas pelo processo de atualização do service worker.
self.addEventListener('fetch',event=>{
  const req=event.request,url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(SCOPE))return;
  if(req.mode==='navigate'){
    event.respondWith(caches.open(VERSION).then(cache=>cache.match(new URL('./index.html',SCOPE).href)).then(cached=>cached||fetch(req)));return;
  }
  if(ABSOLUTE.has(url.href)){
    event.respondWith(caches.open(VERSION).then(cache=>cache.match(req)).then(cached=>cached||fetch(req)));
  }
});
