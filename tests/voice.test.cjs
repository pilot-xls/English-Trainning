// Testes da escolha da voz britânica (funções puras, sem navegador).
const assert=require('node:assert/strict');
const V=require('../voice.js');
const v=(name,uri,lang='en-GB',localService=true)=>({name,voiceURI:uri||name,lang,localService});
// Lista parecida com a do iPhone: as vozes "robô" aparecem antes das boas.
const eddy=v('Eddy (English (United Kingdom))','com.apple.eloquence.en-GB.Eddy');
const grandma=v('Avó (Inglês (Reino Unido))','com.apple.eloquence.en-GB.Grandma');
const daniel=v('Daniel','com.apple.voice.compact.en-GB.Daniel');
const serena=v('Serena (Premium)','com.apple.voice.premium.en-GB.Serena');
const samantha=v('Samantha','com.apple.voice.compact.en-US.Samantha','en-US');
assert.equal(V.pick([eddy,grandma,daniel,samantha]),daniel);
assert.equal(V.pick([eddy,daniel,serena]),serena);
assert.deepEqual(V.list([eddy,grandma,daniel,serena,samantha]),[serena,daniel]);
// A escolha da pessoa manda; se a voz desaparecer, volta à automática.
assert.equal(V.pick([daniel,serena],daniel.voiceURI),daniel);
assert.equal(V.pick([daniel,serena],'voz-removida'),serena);
// Se só houver vozes artificiais, usa uma delas em vez de ficar sem voz.
assert.equal(V.pick([eddy,samantha]),eddy);
assert.equal(V.pick([samantha]),null);
// O Android escreve o idioma com "_".
assert.equal(V.pick([v('English United Kingdom','x','en_GB')]).voiceURI,'x');
// Sem ligação, só servem as vozes instaladas no aparelho.
const online=v('Google UK English Female','g','en-GB',false);
assert.equal(V.pick([daniel,online]),online);
assert.equal(V.pick([daniel,online],'',true),daniel);
console.log('PASS — escolha da voz britânica.');
