// Testes das gravações: identificador estável e um ficheiro por texto e por voz.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const G=require('../gravacoes.js');
const textos=require('../scripts/textos-audio.cjs');
// O identificador nunca pode mudar: mudaria o nome de todos os ficheiros publicados.
assert.equal(G.id('Good morning.'),G.id('Good morning.'));
assert.match(G.id('Good morning.'),/^[0-9a-f]{16}$/);
assert.notEqual(G.id('Good morning.'),G.id('Good morning!'));
assert.equal(G.url('Good morning.','bm_george'),'./audio/bm_george/'+G.id('Good morning.')+'.mp3');
// Todos os textos que a app lê em voz alta têm gravação nas duas vozes.
const ctx=vm.createContext({window:{}});vm.runInContext(fs.readFileSync(path.join(root,'audio/indice.js'),'utf8'),ctx);
const indice=new Set(ctx.window.AUDIO_INDICE.split(' '));
const lista=textos();
assert.ok(lista.length>1500,'lista de textos incompleta: '+lista.length);
assert.equal(new Set(lista.map(G.id)).size,lista.length,'identificadores repetidos');
for(const texto of lista){
  assert.ok(indice.has(G.id(texto)),'sem índice: '+texto);
  for(const voz of Object.keys(G.VOZES))assert.ok(fs.statSync(path.join(root,G.url(texto,voz))).size>500,'ficheiro em falta: '+voz+' '+texto);
}
console.log('PASS — '+lista.length+' textos gravados em '+Object.keys(G.VOZES).length+' vozes.');
