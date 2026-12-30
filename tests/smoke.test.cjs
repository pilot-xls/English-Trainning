// Testes de dados e lógica da aplicação, usando apenas módulos nativos do Node.js.
// A simulação do DOM não substitui os testes de interface, voz e instalação num navegador.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const elements=new Map();
const get=id=>{if(!elements.has(id))elements.set(id,{innerHTML:'',textContent:'',addEventListener(){},classList:{add(){},remove(){},toggle(){}},style:{}});return elements.get(id)};
const ctx=vm.createContext({console,window:{addEventListener(){},scrollTo(){}},navigator:{onLine:true},document:{getElementById:get,addEventListener(){},querySelector(){return null}},location:{hash:'#home'},localStorage:{getItem(){return null},setItem(){}},setTimeout(){},clearTimeout(){},Intl,Date,Map,Set,Math,URL,Blob});
// Carrega os scripts na mesma ordem do HTML, com um ambiente de navegador simulado.
for(const f of ['content.js','expansion.js','immersion.js','conteudos/base.js','conteudos/lote01-aviacao.js','conteudos/lote01-emergencias.js','conteudos/lote01-briefings.js','conteudos/lote01-quotidiano.js','audio/indice.js','gravacoes.js','voice.js','revisoes.js','practice.js','sync-core.js','conversa.js','app.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx);
const run=x=>vm.runInContext(x,ctx);
// Confirma a integridade de toda a biblioteca, o plano e os modelos de resposta.
assert.equal(run('lessons.length'),138);
assert.equal(run('plan.length'),56);
assert.equal(run('new Set(plan.map(p=>p.lesson)).size'),56);
assert.equal(run('lessons.every(l=>l.turns.length===(l.passage?4:3))'),true);
assert.equal(run('allWords.length'),602);
assert.equal(run('lessons.every(l=>l.turns.every(t=>t.keywords.every(k=>normal(t.answer).split(" ").includes(normal(k)))))'),true);
// Verifica as páginas e o filtro de dificuldade.
assert.match(get('app').innerHTML,/Welcome aboard/);
run('renderPlan()');assert.match(get('app').innerHTML,/56 dias/);
run('renderLessons()');assert.match(get('lessonList').innerHTML,/Pre-flight briefing/);assert.match(get('app').innerHTML,/138 situações/);
run('lessonLevel="advanced";updateLessons()');assert.match(get('lessonList').innerHTML,/Threats and concerns/);assert.doesNotMatch(get('lessonList').innerHTML,/Pre-flight briefing/);
run('renderVocab()');assert.match(get('vocabList').innerHTML,/training objectives/);
// Executa a simulação de princípio ao fim e confirma a gravação do dia.
run('start(0,"simulation",0);session.draft=turn().answer;evaluate();nextTurn();session.draft=turn().answer;evaluate();nextTurn();session.draft=turn().answer;evaluate();nextTurn()');
assert.equal(run('state.history.length'),1);assert.equal(run('state.completed[0]'),0);assert.match(get('app').innerHTML,/Well done/);
// Exercita os outros três tipos de resposta, acertos e erros de ditado.
run('start(12,"listening");session.selected=session.options.findIndex(o=>o.correct);evaluate()');assert.equal(run('session.answers[0].score'),100);
run('start(20,"sentence");session.picked=session.tiles.sort((a,b)=>a.id-b.id).map(t=>t.id);evaluate()');assert.equal(run('session.answers[0].score'),100);
run('start(45,"dictation");session.draft=turn().prompt;evaluate()');assert.equal(run('session.answers[0].score'),100);
assert.equal(run('wordAccuracy("the small room","the big room").errors'),1);
assert.equal(run('wordAccuracy("hello","hello there").score'),50);
// Os identificadores publicados nunca podem mudar de posição: cada bloco tem uma impressão digital dos títulos.
// Ao publicar um lote novo, acrescenta uma linha; nunca alteres as anteriores.
const finger=(from,to)=>require('node:crypto').createHash('sha256').update(run(`lessons.slice(${from},${to}).map(l=>l.title).join('|')`)).digest('hex').slice(0,12);
assert.equal(finger(0,108),'50a6e1e45ffc');
assert.equal(finger(108,138),'ff337dd8b59d');
// Nos cenários novos, cada modelo contém as suas palavras-chave e os títulos não se repetem.
assert.equal(run('new Set(lessons.map(l=>l.title)).size'),138);
// Confirma o histórico, a importação e a migração de dados da versão anterior.
run('renderProgress()');assert.match(get('app').innerHTML,/Pre-flight briefing/);
run('renderSettings()');assert.match(get('app').innerHTML,/Importar uma cópia/);
assert.equal(run('validateBackup(JSON.parse(JSON.stringify(state))).history.length'),1);
assert.equal(run('migrate({completed:[3,4]}).legacyDays.length'),2);
assert.throws(()=>run('validateBackup({})'));
// Valida que todos os recursos declarados no manifest e service worker existem.
const manifest=JSON.parse(fs.readFileSync(path.join(root,'manifest.webmanifest'),'utf8'));
assert.equal(manifest.display,'standalone');assert.equal(manifest.start_url,'./');assert.equal(manifest.scope,'./');
for (const icon of manifest.icons)assert.ok(fs.existsSync(path.resolve(root,icon.src)));
const sw=fs.readFileSync(path.join(root,'sw.js'),'utf8');
for(const f of ['app.js','sync.js','sync-core.js','style.css','content.js','expansion.js','immersion.js','voice.js','practice.js','manifest.webmanifest','icon-192.png','icon-512.png'])assert.ok(sw.includes('./'+f)&&fs.existsSync(path.join(root,f)));
// Cada novo cenário tem uma mensagem, duas perguntas de compreensão e um diálogo de quatro interações.
assert.equal(run('lessons.filter(l=>l.passage).length'),66);
assert.equal(run('lessons.flatMap(l=>l.turns).length'),480);
assert.equal(run('lessons.flatMap(l=>l.questions||[]).length'),162);
assert.ok(run('lessons.filter(l=>l.passage).every(l=>l.questions.every(q=>q.choices.includes(q.answer)&&new Set(q.choices).size===3&&q.detail))'));
run('lessonLevel="all";immersionOnly=true;renderLessons()');
assert.equal((get('lessonList').innerHTML.match(/class="lesson-card"/g)||[]).length,66);
// Exercita todas as perguntas novas com a resposta correta, incluindo o fim de cada sessão.
for(let id=72;id<138;id++){
 run('start('+id+',"comprehension");renderSession()');
 assert.match(get('app').innerHTML,/Ouvir mensagem/);
 assert.ok(!get('app').innerHTML.includes('passage-text'));
 run('session.transcript=true;renderSession()');
 assert.match(get('app').innerHTML,/passage-text/);
 for(let q=0,total=run('lessons['+id+'].questions.length');q<total;q++){
  run('session.selected=session.options.findIndex(o=>o.correct);evaluate()');
  assert.equal(run('session.answers.at(-1).score'),100);
  run('nextTurn()');
 }
 assert.ok(run('session.finished'));
 assert.match(get('app').innerHTML,id<108?/2\/2/:/3\/3/);
 assert.match(get('app').innerHTML,/Praticar o diálogo/);
 // A simulação abre em conversa; o percurso completo de 4 falas é verificado no fim do ficheiro.
 run('start('+id+',"simulation");renderSession()');assert.match(get('app').innerHTML,/Cenário:/);
}
// Garante que falhar uma opção apresenta o motivo e mantém o histórico exportável.
run('start(72,"comprehension");session.selected=session.options.findIndex(o=>!o.correct);evaluate()');
assert.equal(run('session.answers[0].score'),0);
assert.match(get('app').innerHTML,/Resposta correta/);
assert.equal(run('validateBackup(JSON.parse(JSON.stringify(state))).history.length'),67);
assert.equal(run('immersionQueue().done.size'),66);
// Revisão diária: percorre a fila, regista por cenário com a posição certa e cabe no exercício interrompido.
const antes=run('state.history.length');
run('startReview(60)');run('renderSession()');assert.equal(run('session.review.queue.length'),80);assert.match(get('app').innerHTML,/Revisão: exercício 1 de 80/);
for(let i=0;i<80;i++)run('if(session.mode==="dictation")session.draft=turn().prompt;else if(session.mode==="simulation")session.draft=turn().answer;else if(session.mode==="sentence")session.picked=session.tiles.slice().sort((a,b)=>a.id-b.id).map(t=>t.id);else session.selected=session.options.findIndex(o=>o.correct);evaluate()'),i===79&&assert.ok(run('JSON.stringify(state.draft).length')<20000),run('nextTurn()');
assert.ok(run('state.history.length')>antes);assert.equal(run('state.draft'),null);assert.match(get('app').innerHTML,/80<\/strong> exercícios/);
assert.equal(run(`state.history.slice(${antes}).reduce((n,h)=>n+h.answers.length,0)`),80);
assert.equal(run(`state.history.slice(${antes}).every(h=>h.answers.every(a=>Number.isInteger(a.round)))`),true);
run('renderHome()');assert.match(get('app').innerHTML,/Revisão de hoje/);
// Conversa sem IA: segue o guião, guarda o treino uma vez e mostra as respostas-modelo.
(async()=>{
 const n=run('state.history.length');
 run('location.hash="#session"');
 run('start(0,"simulation");renderSession()');assert.match(get('app').innerHTML,/Cenário:/);assert.match(get('app').innerHTML,/chat-send/);
 for(let i=0;i<3;i++)await run('session.draft=lessons[0].turns['+i+'].answer;chatSend()');
 assert.equal(run('session.scripted'),true);assert.equal(run('session.chatDone'),true);assert.equal(run('session.chat.length'),6);
 assert.ok(run('JSON.stringify(state.draft).length')<20000);
 await run('chatFinish()');await run('chatFinish()');
 assert.equal(run('state.history.length'),n+1);assert.equal(run('state.history.at(-1).score'),100);assert.match(get('app').innerHTML,/respostas-modelo/);
 // Um cenário com mensagem áudio tem 4 falas.
 run('start(108,"simulation");renderSession()');
 for(let i=0;i<4;i++)await run('session.draft=lessons[108].turns['+i+'].answer;chatSend()');
 assert.equal(run('session.chatDone'),true);await run('chatFinish()');assert.equal(run('session.score'),100);
 console.log('PASS — conversa pelo guião quando não há IA.');
})().catch(e=>{console.error(e);process.exitCode=1});
console.log('PASS — 138 cenários, 480 interações, 602 termos, 66 mensagens e 162 perguntas. Cinco modos, histórico e recursos PWA verificados.');
