/* Escolha da voz britânica.
   Os telemóveis trazem vozes muito diferentes, algumas com som de "robô". Este ficheiro ordena-as
   da melhor para a pior e guarda a preferência só neste aparelho (os nomes mudam de aparelho para aparelho). */
(function(root){
'use strict';
// Chave local da voz preferida. Não é sincronizada.
const KEY='cleared-english-voice';
// Vozes artificiais ou de brincadeira da Apple (pelo identificador ou pelo nome).
const ROBOT=/eloquence|speech\.synthesis\.voice|\b(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|albert|zarvox|trinoids|whisper|wobble|fred|junior|ralph|kathy)\b/i;
const isBritish=voice=>String(voice.lang).toLowerCase().replace('_','-')==='en-gb';
// Pontuação de qualidade: quanto maior, mais natural costuma soar.
function score(voice){
  const text=voice.name+' '+voice.voiceURI;
  if(ROBOT.test(text))return -100;
  if(/premium/i.test(text))return 50;
  if(/natural|neural/i.test(text))return 45;
  if(/enhanced|melhorad/i.test(text))return 40;
  if(/siri|google/i.test(text))return 30;
  if(/super-compact/i.test(text))return -5;
  return /serena|kate|stephanie|daniel|arthur|martha|oliver/i.test(text)?10:0;
}
// Vozes britânicas utilizáveis, da melhor para a pior. As artificiais só aparecem se não houver outras.
function list(voices,offline=false){
  const british=(voices||[]).filter(v=>isBritish(v)&&(!offline||v.localService));
  const natural=british.filter(v=>score(v)>-100);
  return (natural.length?natural:british).slice().sort((a,b)=>score(b)-score(a));
}
// Devolve a voz preferida, se ainda existir; caso contrário, a melhor disponível.
function pick(voices,preferred='',offline=false){
  const options=list(voices,offline);
  return options.find(v=>v.voiceURI===preferred)||options[0]||null;
}
// Leitura e gravação da preferência; o armazenamento pode estar bloqueado.
const preferred=()=>{try{return root.localStorage.getItem(KEY)||''}catch(e){return ''}};
const prefer=uri=>{try{uri?root.localStorage.setItem(KEY,uri):root.localStorage.removeItem(KEY)}catch(e){}};
const api={list,pick,preferred,prefer};
if(typeof module==='object'&&module.exports)module.exports=api;else root.Voices=api;
})(typeof window==='object'?window:globalThis);
