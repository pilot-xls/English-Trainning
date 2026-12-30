// Testes das regras de revisão espaçada (funções puras).
const assert=require('node:assert/strict');
const R=require('../revisoes.js');
// Dois cenários fictícios com três falas; o segundo tem perguntas de compreensão.
const lessons=[0,1].map(id=>({id,turns:[{},{},{}],passage:id?'x':undefined,questions:id?[{},{}]:undefined}));
const s=(lesson,mode,date,results,extra={})=>({lesson,mode,date,createdAt:Date.parse(date),answers:results.map((c,i)=>({score:c?100:0,correct:c,...(extra.rounds?{round:extra.rounds[i]}:{})}))});
const de=(h,key)=>R.estados(h).get(key);
// Errado volta amanhã; certo à primeira volta daí a 3 dias.
let h=[s(0,'listening','2026-01-01',[0,1])];
assert.equal(de(h,'0:t:0').due,'2026-01-02');assert.equal(de(h,'0:t:0').level,0);
assert.equal(de(h,'0:t:1').due,'2026-01-04');assert.equal(de(h,'0:t:1').level,1);
// Acertos na data avançam: 3, 7, 14 dias e dominado. Repetir antes da data não avança.
h=[s(0,'listening','2026-01-01',[1])];
h.push(s(0,'listening','2026-01-02',[1]));assert.equal(de(h,'0:t:0').level,1);
h.push(s(0,'listening','2026-01-04',[1]));assert.equal(de(h,'0:t:0').due,'2026-01-11');
h.push(s(0,'listening','2026-01-11',[1]));assert.equal(de(h,'0:t:0').due,'2026-01-25');
h.push(s(0,'listening','2026-01-25',[1]));assert.equal(de(h,'0:t:0').level,4);assert.equal(de(h,'0:t:0').due,null);
// Um erro recomeça, mesmo depois de dominado; a ordem do histórico recebido não importa.
h.unshift(s(0,'listening','2026-02-01',[0]));assert.equal(de(h,'0:t:0').level,0);assert.equal(de(h,'0:t:0').due,'2026-02-02');
// A compreensão conta à parte, e o campo "round" indica o exercício certo nas revisões.
h=[s(1,'comprehension','2026-01-01',[0]),s(1,'dictation','2026-01-01',[0],{rounds:[2]})];
assert.ok(de(h,'1:q:0'));assert.ok(de(h,'1:t:2'));assert.equal(de(h,'1:t:0'),undefined);
// Fila: primeiro o que está em atraso, depois conteúdo novo; nada repetido e nada dominado.
let fila=R.fila(h,lessons,'2026-01-05',5);
assert.deepEqual(fila.slice(0,2).map(i=>[i.lesson,i.mode,i.round]),[[1,'comprehension',0],[1,'dictation',2]]);
assert.equal(fila.length,5);assert.equal(new Set(fila.map(i=>i.lesson+i.mode+i.round)).size,5);
assert.deepEqual(fila[2],{lesson:0,mode:'listening',round:0});
// Sem histórico, a fila é só conteúdo novo; nunca pede mais do que existe.
assert.equal(R.fila([],lessons,'2026-01-05',100).length,6);
assert.deepEqual(R.resumo(h,'2026-01-05'),{atraso:2,aprender:2,dominados:0});
assert.equal(R.quantidade(15),20);assert.equal(R.quantidade(60),80);
// Os resultados agrupam-se por cenário e modo para ficarem no histórico.
const grupos=R.agrupar([{lesson:0,mode:'listening',round:2,score:100,correct:1},{lesson:1,mode:'dictation',round:0,score:50,correct:0},{lesson:0,mode:'listening',round:0,score:0,correct:0}]);
assert.equal(grupos.length,2);
assert.deepEqual(grupos[0],{lesson:0,mode:'listening',score:50,answers:[{score:100,correct:1,round:2},{score:0,correct:0,round:0}]});
console.log('PASS — revisão espaçada: datas, fila diária e agrupamento.');
