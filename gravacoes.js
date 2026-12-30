/* Gravações de voz britânica geradas antecipadamente (ver scripts/gerar-audio.py).
   Cada texto tem um ficheiro MP3 cujo nome é calculado a partir do próprio texto. */
(function(root){
'use strict';
// Vozes gravadas disponíveis: pasta em "audio/" e nome mostrado nas Definições.
const VOZES={bf_emma:'Gravada: voz feminina',bm_george:'Gravada: voz masculina'};
// Cache das gravações no telemóvel. Não depende da versão da app, para não voltar a descarregar tudo.
const CACHE='cleared-audio-v1';
// Identificador estável de um texto (duas variantes do algoritmo FNV-1a, 16 caracteres).
function id(texto){
  let a=0x811c9dc5,b=0x1000193;
  for(let i=0;i<texto.length;i++){const c=texto.charCodeAt(i);a=Math.imul(a^c,0x01000193);b=Math.imul(b^c,0x85ebca6b)}
  return [a,b].map(n=>(n>>>0).toString(16).padStart(8,'0')).join('');
}
const url=(texto,voz)=>'./audio/'+voz+'/'+id(texto)+'.mp3';
// Consulta o índice (audio/indice.js) para saber se este texto foi gravado.
let indice;
function tem(texto){
  if(!indice)indice=new Set(String(root.AUDIO_INDICE||'').split(' '));
  return indice.has(id(texto));
}
const ids=()=>String(root.AUDIO_INDICE||'').split(' ').filter(Boolean);
const api={VOZES,CACHE,id,url,tem,ids};
if(typeof module==='object'&&module.exports)module.exports=api;else root.Gravacoes=api;
})(typeof window==='object'?window:globalThis);
