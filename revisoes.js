/* REVISÃO ESPAÇADA
   Funções puras que calculam, a partir do histórico, quando cada exercício deve voltar.
   Nada é guardado à parte: o histórico já é sincronizado, por isso todos os aparelhos chegam ao mesmo resultado. */
(function(root){
'use strict';
// Dias até à próxima revisão em cada nível. Errado volta a 1 dia; no nível 4 o exercício está dominado.
const INTERVALOS=[1,3,7,14];
const DOMINADO=4;
// Exercícios por sessão para cada duração em minutos (cerca de 45 segundos cada).
const QUANTIDADES={15:20,30:40,45:60,60:80};
const quantidade=minutos=>QUANTIDADES[minutos]||20;
const MODOS=['listening','dictation','sentence','simulation'];
// Um exercício é uma fala ("t") ou uma pergunta de compreensão ("q") de um cenário.
const chave=(lesson,mode,round)=>lesson+':'+(mode==='comprehension'?'q':'t')+':'+round;
// Soma dias a uma data AAAA-MM-DD sem depender do fuso horário.
const somar=(data,dias)=>new Date(Date.parse(data+'T12:00:00Z')+dias*86400000).toISOString().slice(0,10);
// Percorre o histórico por ordem cronológica e devolve o estado de cada exercício já praticado.
function estados(history){
  const mapa=new Map();
  const ordem=[...history].sort((a,b)=>a.date.localeCompare(b.date)||(a.createdAt||0)-(b.createdAt||0));
  for(const h of ordem)(h.answers||[]).forEach((a,i)=>{
    const round=Number.isInteger(a.round)?a.round:i,id=chave(h.lesson,h.mode,round),antes=mapa.get(id);
    let level=antes?antes.level:0,due=antes?antes.due:null;
    if(!a.correct){level=0;due=somar(h.date,INTERVALOS[0])}
    // Um acerto só faz avançar na primeira vez ou quando a data de revisão já chegou.
    else if(!antes||(due&&h.date>=due)){level=Math.min(DOMINADO,level+1);due=level===DOMINADO?null:somar(h.date,INTERVALOS[level])}
    mapa.set(id,{lesson:h.lesson,mode:h.mode,round,level,due,last:h.date,errors:(antes?.errors||0)+(a.correct?0:1)});
  });
  return mapa;
}
// Competência com menor percentagem de acertos (só conta com pelo menos 5 respostas).
function fraca(history){
  const contas={};
  for(const h of history)for(const a of h.answers||[]){const c=contas[h.mode]||(contas[h.mode]={total:0,certas:0});c.total++;if(a.correct)c.certas++}
  return Object.entries(contas).filter(([,c])=>c.total>=5).sort((a,b)=>a[1].certas/a[1].total-b[1].certas/b[1].total)[0]?.[0]||null;
}
const emAtraso=(e,hoje)=>e.due!==null&&e.due<=hoje;
// Constrói a fila do dia: 1) em atraso, 2) erros da competência mais fraca, 3) conteúdo novo.
function fila(history,lessons,hoje,n){
  const mapa=estados(history),lista=[],usados=new Set(),pior=fraca(history);
  const juntar=e=>{const id=chave(e.lesson,e.mode,e.round);if(lista.length<n&&!usados.has(id)&&existe(lessons,e)){usados.add(id);lista.push({lesson:e.lesson,mode:e.mode,round:e.round})}};
  const todos=[...mapa.values()];
  todos.filter(e=>emAtraso(e,hoje)).sort((a,b)=>a.level-b.level||a.due.localeCompare(b.due)).forEach(juntar);
  todos.filter(e=>e.mode===pior&&e.errors&&e.level<DOMINADO&&e.last<hoje).sort((a,b)=>a.level-b.level).forEach(juntar);
  // Conteúdo novo pela ordem da biblioteca (do mais simples para o mais recente).
  let volta=0;
  for(const l of lessons){
    if(lista.length>=n)break;
    for(let round=0;round<l.turns.length;round++){
      const mode=pior&&pior!=='comprehension'?pior:MODOS[volta%MODOS.length];
      if(!mapa.has(chave(l.id,mode,round))){juntar({lesson:l.id,mode,round});volta++}
    }
  }
  return lista;
}
// Confirma que o exercício ainda existe nos conteúdos.
function existe(lessons,e){
  const l=lessons[e.lesson];
  return !!(l&&(e.mode==='comprehension'?l.questions:l.turns)?.[e.round]);
}
// Contadores para o ecrã inicial.
function resumo(history,hoje){
  const todos=[...estados(history).values()];
  return {atraso:todos.filter(e=>emAtraso(e,hoje)).length,aprender:todos.filter(e=>e.level<DOMINADO).length,dominados:todos.filter(e=>e.level===DOMINADO).length};
}
// Agrupa as respostas de uma revisão por cenário e modo, no formato do histórico.
function agrupar(respostas){
  const grupos=new Map();
  for(const r of respostas){
    const id=r.lesson+'|'+r.mode;
    if(!grupos.has(id))grupos.set(id,{lesson:r.lesson,mode:r.mode,score:0,answers:[]});
    grupos.get(id).answers.push({score:r.score,correct:r.correct?1:0,round:r.round});
  }
  return [...grupos.values()].map(g=>({...g,score:Math.round(g.answers.reduce((t,a)=>t+a.score,0)/g.answers.length)}));
}
const api={estados,fila,resumo,agrupar,quantidade,chave};
if(typeof module==='object'&&module.exports)module.exports=api;else root.Revisoes=api;
})(typeof window==='object'?window:globalThis);
