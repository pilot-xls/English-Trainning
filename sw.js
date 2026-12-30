// Service worker independente do domínio e da pasta do repositório.
// No Cloudflare a versão é calculada automaticamente (scripts/build.mjs);
// no GitHub Pages aumenta-a à mão quando alterares ficheiros.
const SCOPE=self.registration.scope;
const PREFIX='cleared-en:'+new URL(SCOPE).pathname+':';
const VERSION=PREFIX+'v4.5.0';
const ASSETS=['./','./style.css','./content.js','./expansion.js','./immersion.js','./conteudos/base.js','./conteudos/lote01-aviacao.js','./conteudos/lote01-emergencias.js','./conteudos/lote01-briefings.js','./conteudos/lote01-quotidiano.js','./audio/indice.js','./gravacoes.js','./voice.js','./revisoes.js','./practice.js','./sync-core.js','./conversa.js','./app.js','./sync.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const ABSOLUTE=new Set(ASSETS.map(path=>new URL(path,SCOPE).href));
// Instalação atómica. Recusa redirecionamentos: a página de login do Access nunca pode ficar em cache.
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(VERSION).then(cache=>Promise.all(ASSETS.map(async path=>{
    const response=await fetch(path,{cache:'reload'});
    if(!response.ok||response.redirected)throw new Error('Recurso indisponível: '+path);
    await cache.put(new URL(path,SCOPE).href,response);
  }))));
});
// A nova versão só assume o controlo quando o utilizador aceita atualizar.
self.addEventListener('message',event=>{if(event.data==='atualizar')self.skipWaiting()});
// Remove apenas versões antigas deste mesmo projeto; não interfere com outros sites do utilizador.
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==VERSION&&(k.startsWith(PREFIX)||(new URL(SCOPE).pathname==='/'&&k==='cleared-en-v1'))).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
// Cache consistente por versão. A API, o login e o Access vão sempre à rede e nunca são guardados.
self.addEventListener('fetch',event=>{
  const req=event.request,url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(SCOPE))return;
  if(/^\/(api|auth|cdn-cgi)\//.test(url.pathname))return;
  if(req.mode==='navigate'){
    event.respondWith(caches.open(VERSION).then(cache=>cache.match(new URL('./',SCOPE).href)).then(cached=>cached||fetch(req)));return;
  }
  if(url.href.startsWith(SCOPE+'audio/')&&url.pathname.endsWith('.mp3')){event.respondWith(audio(req,url.href));return}
  if(ABSOLUTE.has(url.href)){
    event.respondWith(caches.open(VERSION).then(cache=>cache.match(url.href)).then(cached=>cached||fetch(req)));
  }
});
// Gravações: ficam guardadas na primeira audição, numa cache que sobrevive às atualizações da app.
async function audio(req,href){
  const cache=await caches.open('cleared-audio-v1');
  let response=await cache.match(href);
  if(!response){
    // Pede o ficheiro inteiro, mesmo que o leitor peça só uma parte.
    response=await fetch(href);
    if(!response.ok||response.redirected)return response;
    await cache.put(href,response.clone()).catch(()=>{});
  }
  // O Safari pede o áudio por partes ("Range") e exige uma resposta 206.
  const range=/^bytes=(\d+)-(\d*)$/.exec(req.headers.get('range')||'');
  if(!range)return response;
  const data=await response.arrayBuffer(),start=Number(range[1]),end=Math.min(range[2]?Number(range[2]):data.byteLength-1,data.byteLength-1);
  return new Response(data.slice(start,end+1),{status:206,headers:{'Content-Type':'audio/mpeg','Accept-Ranges':'bytes','Content-Range':'bytes '+start+'-'+end+'/'+data.byteLength,'Content-Length':String(end-start+1)}});
}
