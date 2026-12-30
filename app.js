/* MOTOR DA APLICAÇÃO
   Gira a navegação, os exercícios e os dados locais. O envio para a nuvem é feito apenas por sync.js. */
const app = document.getElementById('app');
const lessons = window.LESSONS, categories = window.CATEGORIES, weeks = window.WEEKS;
// Os quatro modos treinam competências diferentes sobre o mesmo contexto.
const modeNames = {comprehension:'Compreensão',simulation:'Simulação',listening:'Listening',dictation:'Ditado',sentence:'Construir frases'};
const levelNames = {basic:'Básico',intermediate:'Intermédio',advanced:'Avançado'};
const navItems = [['home','⌂','Início'],['plan','▦','Plano'],['lessons','✈','Cenários'],['vocab','▤','Vocabulário'],['progress','▥','Progresso']];
const storageKey='cleared-english-v1';
// Mantém datas no fuso local, evitando diferenças de dia junto da meia-noite.
function localDate(d=new Date()){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function fresh(){return {start:localDate(),history:[],completed:[],saved:[],mastered:[],rate:.9,showTranslation:true,name:'',planVersion:2,legacyDays:[],draft:null}}
let state=fresh();
// Migra os dias já realizados sem trocar os respetivos cenários.
function migrate(data){const merged={...fresh(),...data};if(data.planVersion!==2){merged.legacyDays=[...(data.completed||[])];merged.planVersion=2}return merged}
// Se o conteúdo guardado estiver ilegível, é preservado numa chave à parte antes de ser substituído.
function load(){let raw=null;try{raw=localStorage.getItem(storageKey);state=migrate(JSON.parse(raw||'{}'));if(SyncCore.ensureIds(state.history))localStorage.setItem(storageKey,JSON.stringify(state))}catch(e){console.warn('Dados locais indisponíveis',e);try{if(raw)localStorage.setItem(storageKey+':danificado',raw)}catch(_){}}}
load();
// Guarda apenas dados de aprendizagem no próprio dispositivo, com tolerância a bloqueios de armazenamento.
function persist(){try{localStorage.setItem(storageKey,JSON.stringify(state))}catch(e){toast('Não foi possível guardar o progresso neste navegador.')}window.CFE_SYNC?.capture(state)}
// Identificador único de cada treino, para a sincronização nunca o duplicar.
const newId=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cat=id=>categories.find(c=>c.id===id);
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const formatDate=s=>{const d=new Date(s+'T12:00:00');return isNaN(d)?s:new Intl.DateTimeFormat('pt-PT',{day:'numeric',month:'short'}).format(d)};
const dayDiff=(a,b)=>Math.round((new Date(a+'T12:00:00Z')-new Date(b+'T12:00:00Z'))/86400000);
const addDays=(s,n)=>{let d=new Date(s+'T12:00:00');d.setDate(d.getDate()+n);return localDate(d)};
// A escuta e o ditado são intercalados para não depender de um único tipo de exercício.
function buildPlan(){return weeks.flatMap((w,i)=>w.lessons.map((id,j)=>{
 const day=i*7+j,legacy=state.legacyDays.includes(day);
 const oldMode=i===4?'listening':i===6?'sentence':['simulation','listening','sentence','simulation','listening','sentence','simulation'][j];
 const mode=legacy?oldMode:i===4?(j%2?'dictation':'listening'):i===6?(j%3===0?'dictation':'sentence'):['simulation','listening','sentence','dictation','simulation','listening','sentence'][j];
 return {day,lesson:legacy?window.PREVIOUS_WEEKS[i].lessons[j]:id,mode,week:i};
}))}
let plan=buildPlan();
function dayIndex(){return Math.max(0,Math.min(55,dayDiff(localDate(),state.start)))}
function nextDay(){return plan.find(p=>!state.completed.includes(p.day))??plan[55]}
function percent(n,d){return d?Math.min(100,Math.round(n/d*100)):0}
function duration(){return Math.round(state.history.reduce((acc,h)=>acc+(h.minutes??5),0))}
function streak(){let unique=new Set(state.history.map(h=>h.date)),n=0,d=localDate();if(!unique.has(d))d=addDays(d,-1);while(unique.has(d)){n++;d=addDays(d,-1)}return n}
function wordKey(word){return word.en.toLowerCase()}
const allWords=Array.from(new Map(lessons.flatMap(l=>l.words.map(w=>[wordKey(w),{...w,category:l.category}]))).values());
let immersionOnly=false, lessonFilter='all', lessonLevel='all', lessonSearch='', vocabFilter='all', vocabSearch='', flash={active:false,index:0,flipped:false,list:[]}, session=null, deferredInstall=null, recognition=null, toastTimer=null, draftTimer=null, waitingWorker=null;
const pageTitles={home:'O teu treino',plan:'Plano de 8 semanas',lessons:'Cenários de treino',vocab:'Vocabulário',progress:'O teu progresso',settings:'Definições',session:'Sessão de treino'};
// Gera componentes simples, escapando sempre os conteúdos textuais introduzidos pelo utilizador.
function button(label,action,attrs='',cls='primary'){return '<button type="button" class="'+cls+'" data-action="'+action+'" '+attrs+'>'+label+'</button>'}
function bar(n,d){return '<div class="progress-track" role="progressbar" aria-valuenow="'+percent(n,d)+'" aria-valuemin="0" aria-valuemax="100"><span style="width:'+percent(n,d)+'%"></span></div>'}
function heading(title,sub){return '<div class="page-heading"><div><h1>'+title+'</h1><p>'+sub+'</p></div></div>'}
function toast(message){const t=document.getElementById('toast');t.textContent=message;t.classList.add('active');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('active'),3500)}
function currentPage(){const p=location.hash.slice(1).split('?')[0];return pageTitles[p]?p:'home'}
function navigate(page){if(location.hash==='#'+page){render()}else location.hash=page}
function stopVoice(){player?.pause();if('speechSynthesis' in window)window.speechSynthesis.cancel();if(recognition){try{recognition.abort()}catch(e){}recognition=null}}
function nav(page){document.getElementById('nav').innerHTML=navItems.map(([id,icon,label])=>'<a class="nav-link '+((page===id||(page==='session'&&id==='lessons'))?'active':'')+'" href="#'+id+'"><span class="nav-icon" aria-hidden="true">'+icon+'</span>'+label+'</a>').join('');document.getElementById('breadcrumb').textContent=pageTitles[page]}
function render(){const p=currentPage();nav(p);if(p==='home')renderHome();else if(p==='plan')renderPlan();else if(p==='lessons')renderLessons();else if(p==='vocab')renderVocab();else if(p==='progress')renderProgress();else if(p==='settings')renderSettings();else if(p==='session')session?renderSession():navigate('lessons')}
// Dashboard: reúne o próximo dia do plano, indicadores reais e entradas diretas para as atividades.
function stats(){return '<div class="stats">'+[
['▦',state.history.length,'Sessões feitas'],['✓',state.completed.length+'/56','Dias do plano'],['▤',state.mastered.length,'Palavras dominadas'],['◷',streak()+' '+(streak()===1?'dia':'dias'),'Sequência ativa']
].map(([icon,value,label])=>'<div class="stat"><span class="stat-icon" aria-hidden="true">'+icon+'</span><div><strong>'+value+'</strong><small>'+label+'</small></div></div>').join('')+'</div>'}
function renderHome(){
 const next=nextDay(), lesson=lessons[next.lesson], week=weeks[next.week], doneWeek=state.completed.filter(d=>Math.floor(d/7)===next.week).length;
 const today=new Intl.DateTimeFormat('pt-PT',{weekday:'long',day:'numeric',month:'long'}).format(new Date());
 app.innerHTML='<div class="page-heading"><div><div class="eyebrow">O TEU INGLÊS DE VOO</div><h1>Welcome aboard'+(state.name?', '+esc(state.name):'')+'!</h1><p>Treina hoje. Comunica com confiança em Inglaterra.</p></div><span class="date-label">'+esc(cap(today))+'</span></div>'+
 '<section class="hero"><div class="hero-content"><div class="eyebrow">Semana '+(next.week+1)+' · Dia '+(next.day+1)+' · '+modeNames[next.mode]+'</div><h2>'+esc(lesson.title)+'</h2><p>'+esc(lesson.context)+' Dedica 10–15 minutos ao treino de hoje.</p><div class="hero-actions">'+button('▶  Começar treino','start','data-id="'+lesson.id+'" data-mode="'+next.mode+'" data-day="'+next.day+'"')+button('Ver plano completo','nav','data-page="plan"','secondary')+'</div></div><div class="hero-graphic" aria-hidden="true"><div class="radar"><span class="radar-plane">✈</span><span class="pulse"></span></div><span class="radar-label one">ENGLISH · UK</span><span class="radar-label two">READY TO TRAIN</span></div></section>'+
 resumeEntry()+reviewEntry()+immersionEntry()+stats()+'<div class="dashboard-grid"><section><div class="section-title"><div><h2>Explora os cenários</h2><p>Escolhe o contexto que queres praticar.</p></div>'+button('Ver todos','filter-category','data-category="all"','link-button')+'</div><div class="cards">'+categories.map(c=>'<button class="category-card" style="--cat:'+c.colour+'" data-action="filter-category" data-category="'+c.id+'"><span class="cat-icon" aria-hidden="true">'+c.icon+'</span><h3>'+c.name+'</h3><p>'+c.desc+'</p><small>'+lessons.filter(l=>l.category===c.id).length+' cenários</small></button>').join('')+'</div></section>'+
 '<section><div class="section-title"><div><h2>Rumo a Inglaterra</h2><p>O teu plano de 56 dias.</p></div></div><div class="panel week-panel"><div class="eyebrow">SEMANA '+(next.week+1)+' DE 8</div><h3>'+esc(week.name)+'</h3><p>'+esc(week.focus)+'</p>'+bar(doneWeek,7)+'<div class="progress-label"><span>'+doneWeek+' de 7 sessões</span><strong>'+percent(doneWeek,7)+'%</strong></div><div class="week-days">'+Array.from({length:7},(_,i)=>{let d=next.week*7+i;return '<span title="Dia '+(d+1)+'" class="day-mini '+(state.completed.includes(d)?'done':d===next.day?'today':'')+'">'+(state.completed.includes(d)?'✓':d+1)+'</span>'}).join('')+'</div>'+button('Abrir o meu plano','nav','data-page="plan"')+'</div></section></div>'+
 '<section class="spaced"><div class="section-title"><div><h2>Treino rápido</h2><p>Pratica uma competência de cada vez.</p></div></div><div class="mode-strip">'+[
 ['◖','Listening','Ouve inglês britânico','listening'],['✎','Ditado','Escreve o que ouves','dictation'],['▤','Constrói frases','Organiza palavras em inglês','sentence'],['◌','Simulação','Responde por texto ou voz','simulation']
 ].map(([icon,title,desc,mode])=>'<button class="mode-card" data-action="start" data-id="'+next.lesson+'" data-mode="'+mode+'"><span class="stat-icon">'+icon+'</span><div><h3>'+title+'</h3><p>'+desc+'</p></div></button>').join('')+'</div></section>';
}
// Plano de 8 semanas, com dias concluídos e possibilidade de retomar livremente qualquer lição.
function renderPlan(){
 app.innerHTML=heading('O teu plano de 8 semanas','56 dias de prática orientada. Avança ao teu ritmo e revê os cenários sempre que precisares.')+
 '<div class="panel" style="margin-bottom:20px"><div class="section-title"><div><h2>'+state.completed.length+' de 56 dias concluídos</h2><p>Início: '+formatDate(state.start)+' · Objetivo: '+formatDate(addDays(state.start,55))+'</p></div>'+button('Começar próximo dia','start','data-id="'+nextDay().lesson+'" data-mode="'+nextDay().mode+'" data-day="'+nextDay().day+'"')+'</div>'+bar(state.completed.length,56)+'<div class="progress-label"><span>Progresso do plano</span><strong>'+percent(state.completed.length,56)+'%</strong></div></div>'+
 '<div class="week-grid">'+weeks.map((w,wi)=>{let p=plan.filter(d=>d.week===wi),d=p.filter(x=>state.completed.includes(x.day)).length;return '<section class="panel week-block '+(wi===nextDay().week?'current':'')+'"><div class="week-header"><div><div class="eyebrow">Semana '+(wi+1)+'</div><h3>'+w.name+'</h3><p>'+w.focus+'</p></div><span class="week-badge">'+d+'/7</span></div>'+bar(d,7)+p.map(x=>'<div class="day-row"><span class="day-number '+(state.completed.includes(x.day)?'complete':'')+'">'+(state.completed.includes(x.day)?'✓':x.day+1)+'</span><div><strong>'+esc(lessons[x.lesson].title)+'</strong><small>'+modeNames[x.mode]+' · '+formatDate(addDays(state.start,x.day))+'</small></div>'+button(state.completed.includes(x.day)?'Rever':'Treinar','start','data-id="'+x.lesson+'" data-mode="'+x.mode+'" data-day="'+x.day+'"','ghost')+'</div>').join('')+'</section>'}).join('')+'</div>';
}
// Biblioteca de cenários: pesquisa e filtros não alteram o progresso.
function renderLessons(){
 app.innerHTML=heading('Cenários de treino',''+lessons.length+' situações simuladas em inglês — no cockpit, em terra e no dia a dia.')+
 '<div class="filter-bar">'+button('Com mensagem ('+lessons.filter(l=>l.passage).length+')','toggle-immersion','aria-pressed="'+immersionOnly+'"','pill '+(immersionOnly?'active':''))+[{id:'all',name:'Todos'},...categories].map(c=>button(c.name,'lesson-filter','data-category="'+c.id+'"','pill '+(lessonFilter===c.id?'active':''))).join('')+'<select class="level-select" id="lessonLevel" aria-label="Filtrar por dificuldade" title="Dificuldade"><option value="all">Todos os níveis</option>'+Object.entries(levelNames).map(([v,n])=>'<option value="'+v+'" '+(lessonLevel===v?'selected':'')+'>'+n+'</option>').join('')+'</select><input class="search-input" id="lessonSearch" aria-label="Pesquisar cenários" placeholder="Pesquisar cenários..." value="'+esc(lessonSearch)+'"></div><div class="lesson-grid" id="lessonList"></div>';
 updateLessons();
}
function updateLessons(){
 const q=lessonSearch.toLowerCase(),list=lessons.filter(l=>(!immersionOnly||l.passage)&&(lessonFilter==='all'||l.category===lessonFilter)&&(lessonLevel==='all'||l.level===lessonLevel)&&[l.title,l.context,cat(l.category).name,l.role,...l.words.flatMap(w=>[w.en,w.pt])].join(' ').toLowerCase().includes(q));
 document.getElementById('lessonList').innerHTML=list.length?list.map(l=>'<button class="lesson-card" data-action="start" data-id="'+l.id+'" data-mode="'+(l.passage?'comprehension':'simulation')+'" style="--cat:'+cat(l.category).colour+'"><span class="cat-icon">'+cat(l.category).icon+'</span><h3>'+esc(l.title)+'</h3><p>'+esc(l.context)+'</p><div class="lesson-meta"><span>'+cat(l.category).name+' · '+levelNames[l.level]+(l.passage?' · Áudio longo':'')+'</span><strong>'+(state.history.some(h=>h.lesson===l.id)?'Rever':'Começar')+'</strong></div></button>').join(''):'<div class="empty">Não foram encontrados cenários.</div>';
}
// Guarda o exercício a meio, para continuar mais tarde ou noutro dispositivo.
function saveDraft(){
 const s=session;if(!s||s.finished||!(s.chat?.length>1||s.review?.pos||s.round||s.checked||s.picked.length||s.selected!==null||s.draft))return;
 const {started,finished,...rest}=s,draft={...rest,elapsed:Math.min(Date.now()-started,86400000)};
 // Evita gravar quando só mudou o tempo decorrido.
 const same=state.draft&&JSON.stringify({...state.draft,elapsed:0})===JSON.stringify({...draft,elapsed:0});
 if(!same){state.draft=JSON.parse(JSON.stringify(draft));persist()}
}
// Confirma que o exercício guardado ainda é compatível com os conteúdos desta versão.
function validDraft(d){
 const l=d&&lessons[d.id],ints=a=>Array.isArray(a)&&a.every(Number.isInteger);
 return !!(l&&modeNames[d.mode]&&Number.isInteger(d.round)&&(d.mode==='comprehension'?l.questions:l.turns)?.[d.round]&&(!d.review||validReview(d.review))&&(!d.chat||(Array.isArray(d.chat)&&d.chat.length&&d.chat.every(m=>m&&typeof m.text==='string')))&&ints(d.picked)&&Array.isArray(d.options)&&Array.isArray(d.answers)&&Array.isArray(d.tiles)&&d.tiles.every(w=>Number.isInteger(w.id))&&(d.selected===null||d.options[d.selected])&&(!d.checked||d.answers.length));
}
// Uma revisão interrompida só é retomada se todos os seus exercícios ainda existirem.
function validReview(r){
 return !!(r&&Array.isArray(r.queue)&&Array.isArray(r.done)&&r.queue[r.pos]&&r.queue.every(i=>lessons[i.lesson]&&modeNames[i.mode]&&(i.mode==='comprehension'?lessons[i.lesson].questions:lessons[i.lesson].turns)?.[i.round]));
}
function resume(){
 if(!validDraft(state.draft)){toast('Este exercício já não está disponível.');return}
 stopVoice();const {elapsed,...rest}=JSON.parse(JSON.stringify(state.draft));
 // Uma resposta que ficou sem continuação volta para a caixa de texto.
 if(rest.waiting&&rest.chat?.at(-1)?.who==='me')rest.draft=rest.chat.pop().text;
 rest.waiting=false;
 session={...rest,finished:false,started:Date.now()-(Number(elapsed)||0)};navigate('session');
}
function resumeEntry(){
 if(!validDraft(state.draft))return '';const d=state.draft;
 if(d.review)return '<div class="panel resume"><div><div class="eyebrow">Revisão interrompida</div><h3>Exercício '+(d.review.pos+1)+' de '+d.review.queue.length+'</h3></div>'+button('Continuar','resume')+'</div>';
 return '<div class="panel resume"><div><div class="eyebrow">Treino interrompido</div><h3>'+esc(lessons[d.id].title)+'</h3><p class="context">'+modeNames[d.mode]+' · interação '+(d.round+1)+'</p></div>'+button('Continuar','resume')+'</div>';
}
// Inicia um exercício com três interações; a sessão é independente da biblioteca e do plano.
function start(id,mode='simulation',day=null){stopVoice();window.scrollTo(0,0);session={id,mode,day,round:0,answers:[],checked:false,selected:null,tiles:[],picked:[],hint:false,transcript:false,draft:'',finished:false,started:Date.now()};prepareRound();navigate('session')}
// Revisão diária: percorre exercícios de vários cenários, pela ordem calculada em revisoes.js.
function startReview(minutes){
 const queue=window.Revisoes.fila(state.history,lessons,localDate(),window.Revisoes.quantidade(minutes));
 if(!queue.length){toast('Não há exercícios para rever.');return}
 stopVoice();window.scrollTo(0,0);
 session={...queue[0],id:queue[0].lesson,day:null,answers:[],checked:false,selected:null,tiles:[],picked:[],hint:false,transcript:false,draft:'',finished:false,started:Date.now(),review:{queue,pos:0,done:[]}};
 prepareRound();navigate('session');
}
// Guarda a resposta atual na lista da revisão (uma única vez).
function keepAnswer(s){
 const last=s.answers[0];
 if(s.checked&&last){s.review.done.push({lesson:s.id,mode:s.mode,round:s.round,score:last.score,correct:last.correct?1:0});s.answers=[];s.checked=false}
}
function nextReview(){
 const s=session;keepAnswer(s);
 if(s.review.pos>=s.review.queue.length-1){finishReview();return}
 const item=s.review.queue[++s.review.pos];
 Object.assign(s,{id:item.lesson,mode:item.mode,round:item.round});
 prepareRound();renderSession();window.scrollTo(0,0);
}
// Regista o que foi respondido, agrupado por cenário, e reparte o tempo de estudo pelos grupos.
function finishReview(){
 const s=session;stopVoice();keepAnswer(s);
 const done=s.review.done,total=Math.min(1440,Math.max(1,(Date.now()-s.started)/60000)),now=Date.now();
 if(!done.length){state.draft=null;persist();navigate('home');return}
 window.Revisoes.agrupar(done).forEach((g,i)=>state.history.push({...g,date:localDate(),minutes:Math.round(total*g.answers.length/done.length*100)/100,id:newId(),createdAt:now+i}));
 s.finished=true;s.score=Math.round(done.reduce((n,a)=>n+a.score,0)/done.length);
 state.draft=null;persist();renderSession();window.scrollTo(0,0);
}
// Cartão da revisão no ecrã inicial.
function reviewEntry(){
 const r=window.Revisoes.resumo(state.history,localDate()),words=wordsToReview().length;
 return '<div class="panel resume"><div><div class="eyebrow">Revisão de hoje</div><h3>'+(r.atraso?r.atraso+(r.atraso===1?' exercício em atraso':' exercícios em atraso'):'Nada em atraso: avança com conteúdo novo')+'</h3><p class="context">'+r.aprender+' em aprendizagem · '+r.dominados+' dominados. Escolhe a duração em minutos.</p></div><div class="response-actions">'+[15,30,45,60].map(m=>button(m+' min','review','data-minutes="'+m+'"','secondary')).join('')+(words?button('Rever '+words+(words===1?' palavra':' palavras'),'review-words','','ghost'):'')+'</div></div>';
}
const wordsToReview=()=>allWords.filter(w=>state.saved.includes(wordKey(w))&&!state.mastered.includes(wordKey(w)));
function shuffle(values){let a=[...values];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
// Obtém o enunciado da modalidade selecionada.
function turn(){const l=lessons[session.id];return (session.mode==='comprehension'?l.questions:l.turns)[session.round]}
function prepareRound(){
 const s=session, l=lessons[s.id],t=turn();s.checked=false;s.selected=null;s.picked=[];s.hint=false;s.transcript=false;s.draft='';
 // Não baralha as opções ao ouvir novamente ou mostrar a transcrição.
 if(s.mode==='comprehension'){
   s.options=shuffle(t.choices.map(text=>({text,correct:text===t.answer})));
   return;
 }
 s.tiles=shuffle(t.answer.split(/\s+/).map((text,id)=>({text,id})));
 s.options=shuffle(l.turns.map((t,i)=>({text:t.prompt,correct:i===s.round})));
}
function renderSession(){
 const s=session,l=lessons[s.id],c=cat(l.category);
 // A simulação (fora das revisões) é uma conversa (ver conversa.js).
 const talking=s.mode==='simulation'&&!s.review;
 if(talking)chatStart(s);
 if(s.finished){if(talking)app.innerHTML=chatCompletedHTML(l);else renderCompleted();return}
 const t=turn(),n=s.review?s.review.pos+1:s.round+1,total=s.review?s.review.queue.length:roundCount();
 app.innerHTML='<div class="session-head"><button class="session-back" data-action="leave-session" aria-label="Voltar">‹</button><div><div class="eyebrow">'+c.name+'</div><h1>'+esc(l.title)+'</h1><p>'+esc(l.context)+'</p></div></div>'+
 '<div class="session-layout"><section class="panel session-main">'+(s.review?'<div class="response-actions">'+button('Terminar revisão','finish-review','','ghost')+'</div>':'<div class="session-tabs '+(l.passage?'extended':'')+'" role="group" aria-label="Modo de exercício">'+Object.entries(modeNames).filter(([mode])=>mode!=="comprehension"||l.passage).map(([m,label])=>button(label,'mode','data-mode="'+m+'"','tab '+(s.mode===m?'active':''))).join('')+'</div>')+(talking?chatHTML(l):'<div class="progress-label"><span>'+(s.review?'Revisão: exercício ':'Interação ')+n+' de '+total+'</span><span>'+modeNames[s.mode]+'</span></div>'+bar(n-1,total)+
 (s.mode==='comprehension'?comprehensionHTML(l,t):s.mode==='simulation'?simulationHTML(l,t):s.mode==='listening'?listeningHTML(l,t):s.mode==='dictation'?dictationHTML(l,t):sentenceHTML(l,t))+
 (s.checked?feedbackHTML(t):''))+'</section><aside class="session-sidebar"><div class="panel"><h3>Contexto</h3><p class="context">'+esc(l.context)+'</p><p class="context" style="margin-top:8px"><strong>Interlocutor:</strong> '+esc(l.role)+'</p></div><div class="panel"><h3>Vocabulário útil</h3>'+l.words.map(w=>'<div class="vocab-line"><div><strong>'+esc(w.en)+'</strong><small>'+esc(w.pt)+'</small></div><button data-action="speak" data-text="'+esc(w.en)+'" aria-label="Ouvir '+esc(w.en)+'">◖</button><button data-action="save-word" data-word="'+esc(wordKey(w))+'" class="'+(state.saved.includes(wordKey(w))?'saved':'')+'" aria-label="Guardar '+esc(w.en)+'">'+(state.saved.includes(wordKey(w))?'★':'☆')+'</button></div>').join('')+'</div><div class="panel"><p class="note">'+(c.id==='emergency'||c.id==='aviation'?'Exercício de inglês simples e simulado. Não é comunicação operacional validada. Consulta a formação e a fraseologia oficial aplicáveis.':'Podes ouvir as frases várias vezes e repetir em voz alta antes de responder.')+'</p></div></aside></div>';
 saveDraft();
}
function promptBox(l,t,hidden=false){return '<div class="conversation-box"><span class="avatar">'+esc(l.role.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase())+'</span><div><span class="label">'+esc(l.role)+'</span><p>'+ (hidden?'Ouve a pergunta para descobrir o que foi dito.':esc(t.prompt))+'</p>'+button('◖  Ouvir em inglês','speak','data-text="'+esc(t.prompt)+'"','speak-btn')+(hidden?' '+button('Mostrar transcrição','transcript','','ghost'):'')+'</div></div>'}
function simulationHTML(l,t){return promptBox(l,t)+'<label for="response" class="response-title">A tua resposta em inglês</label><textarea class="response-input" id="response" placeholder="Write or speak your answer in English…" '+(session.checked?'disabled':'')+'>'+esc(session.draft)+'</textarea>'+
 (!session.checked?'<div class="response-actions">'+button('●  Falar','record','','secondary')+button('Pista','hint','','ghost')+button('Ver feedback','check','','primary')+'</div>'+(session.hint?'<div class="hint">Tenta usar: <strong>'+t.keywords.map(esc).join(' · ')+'</strong><br>'+esc(t.translation)+'</div>':''):'')+'<p class="note" style="margin-top:10px">A verificação procura palavras-chave; não avalia pronúncia nem certifica a correção da frase.</p>'}
function listeningHTML(l,t){
 const s=session;
 return promptBox(l,t,!s.transcript&&!s.checked)+'<h3 style="margin-bottom:12px">O que ouviste?</h3><p class="context">Seleciona a frase que corresponde ao áudio.</p>'+s.options.map((o,i)=>'<button class="radio-option '+(s.checked?(o.correct?'correct':i===s.selected?'incorrect':''):i===s.selected?'selected':'')+'" data-action="select-listen" data-index="'+i+'" '+(s.checked?'disabled':'')+'><span class="option-letter">'+String.fromCharCode(65+i)+'</span>'+esc(o.text)+'</button>').join('')+
 (!s.checked?'<div class="response-actions">'+button('Confirmar resposta','check',s.selected===null?'disabled':'','primary')+'</div>':'');
}
// Ditado: não apresenta a frase até o aluno pedir a transcrição ou corrigir.
function dictationHTML(l,t){
 const s=session;
 return promptBox(l,t,!s.transcript&&!s.checked)+'<label for="response" class="response-title">Escreve exatamente o que ouviste</label><textarea class="response-input" id="response" placeholder="Type the words you heard…" '+(s.checked?'disabled':'')+'>'+esc(s.draft)+'</textarea>'+
 (!s.checked?'<div class="response-actions">'+button('◖ Repetir áudio','speak','data-text="'+esc(t.prompt)+'"','secondary')+button('Corrigir ditado','check','','primary')+'</div>':'')+'<p class="note" style="margin-top:10px">A pontuação compara as palavras, ignorando maiúsculas e pontuação. Podes repetir o áudio as vezes que quiseres.</p>';
}
function sentenceHTML(l,t){
 const s=session;return promptBox(l,t)+'<h3>Constrói a resposta em inglês</h3><p class="context" style="margin-top:6px">'+esc(t.translation)+'</p>'+
 '<div class="tiles sentence-area">'+s.picked.map(id=>{const w=s.tiles.find(w=>w.id===id);return button(esc(w.text),'remove-tile','data-id="'+id+'" '+(s.checked?'disabled':''),'tile')}).join('')+'</div><div class="tiles">'+s.tiles.map(w=>button(esc(w.text),'pick-tile','data-id="'+w.id+'" '+(s.checked||s.picked.includes(w.id)?'disabled':''),'tile '+(s.picked.includes(w.id)?'used':''))).join('')+'</div>'+
 (!s.checked?'<div class="response-actions">'+button('Limpar','clear-tiles','','ghost')+button('Corrigir frase','check',s.picked.length===0?'disabled':'','primary')+'</div>':'');
}
function normal(s){return String(s).toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9\s]/g,'').trim().replace(/\s+/g,' ')}
// Distância de edição entre sequências de palavras: conta substituições, omissões e palavras extra.
function wordAccuracy(actual,expected){
 const a=normal(actual).split(' ').filter(Boolean),b=normal(expected).split(' ').filter(Boolean);
 let previous=Array.from({length:b.length+1},(_,i)=>i);
 for(let i=1;i<=a.length;i++){
   const row=[i];
   for(let j=1;j<=b.length;j++)row[j]=Math.min(previous[j]+1,row[j-1]+1,previous[j-1]+(a[i-1]===b[j-1]?0:1));
   previous=row;
 }
 const errors=previous[b.length];
 return {errors,score:Math.max(0,Math.round((1-errors/Math.max(1,b.length))*100))};
}
// Feedback transparente: comparação exata na escuta/frases, correspondência indicativa na simulação.
function evaluate(){
 const s=session,t=turn();if(s.checked)return;
 let correct=false,detail='',score=0;
 if(s.mode==='simulation'){
   if(!s.draft.trim()){toast('Escreve ou dita uma resposta em inglês primeiro.');return}
   const words=normal(s.draft).split(' '),hits=t.keywords.filter(k=>words.includes(normal(k)));score=percent(hits.length,t.keywords.length);correct=hits.length>=2;
   detail='Encontradas '+hits.length+' de '+t.keywords.length+' palavras-chave'+(hits.length?': '+hits.join(', '):'')+'. Compara a tua resposta com o modelo; outras formulações podem estar corretas.';
 }else if(s.mode==='dictation'){
   if(!s.draft.trim()){toast('Escreve o que ouviste antes de corrigir.');return}
   const result=wordAccuracy(s.draft,t.prompt);score=result.score;correct=result.errors===0;
   detail=correct?'Escreveste a frase ouvida corretamente.':'A tua transcrição tem '+result.errors+' diferença(s) de palavras. Compara com a frase original e ouve novamente.';
 }else if(s.mode==='comprehension'){
   // Uma resposta de compreensão vale um ponto, sem penalização por voltar a ouvir.
   if(s.selected===null)return;
   correct=s.options[s.selected].correct;score=correct?100:0;detail=t.detail;
 }else if(s.mode==='listening'){
   if(s.selected===null)return;correct=s.options[s.selected].correct;score=correct?100:0;detail=correct?'Identificaste a frase certa.':'A frase ouvida era a opção assinalada a verde.';
 }else{
   if(!s.picked.length)return;const built=s.picked.map(id=>s.tiles.find(w=>w.id===id).text).join(' ');
   correct=normal(built)===normal(t.answer);score=correct?100:0;detail=correct?'Construíste a frase correta.':'Compara a ordem das palavras com o modelo.';
 }
 s.checked=true;s.answers.push({score,correct,detail});renderSession();
}
function feedbackHTML(t){
 const s=session,last=s.answers.at(-1),end=s.review?s.review.pos===s.review.queue.length-1:s.round===roundCount()-1;
 if(s.mode==='comprehension')return comprehensionFeedback(t,last,end);
 return '<div class="feedback '+(last.correct?'':'neutral')+'"><h3>'+(s.mode==='simulation'?'Feedback de vocabulário':last.correct?'✓ Muito bem!':'Vamos rever')+'</h3><p>'+esc(last.detail)+'</p><div class="model">'+(['listening','dictation'].includes(s.mode)?esc(t.prompt):esc(t.answer))+'</div>'+(!['listening','dictation'].includes(s.mode)&&state.showTranslation?'<p class="translation">'+esc(t.translation)+'</p>':'')+button('◖  Ouvir modelo','speak','data-text="'+esc(['listening','dictation'].includes(s.mode)?t.prompt:t.answer)+'"','speak-btn')+'</div><div class="response-actions">'+button(end?(s.review?'Concluir revisão':'Concluir sessão'):'Próxima interação','next-turn')+'</div>';
}
function nextTurn(){
 stopVoice();let s=session;if(!s.checked)return;
 if(s.review){nextReview();return}
 if(s.round<roundCount()-1){s.round++;prepareRound();renderSession();window.scrollTo(0,0);return}
 const score=Math.round(s.answers.reduce((n,a)=>n+a.score,0)/s.answers.length);
 s.finished=true;s.score=score;state.history.push({lesson:s.id,mode:s.mode,date:localDate(),score,minutes:Math.min(1440,Math.max(1,Math.round((Date.now()-s.started)/60000))),id:newId(),createdAt:Date.now(),answers:s.answers.map(a=>({score:a.score,correct:a.correct?1:0}))});
 if(state.draft&&state.draft.id===s.id&&state.draft.mode===s.mode)state.draft=null;
 if(s.day!==null&&!state.completed.includes(s.day))state.completed.push(s.day);persist();renderSession();window.scrollTo(0,0);
}
function renderCompleted(){
 const s=session,l=lessons[s.id];
 if(s.review){
  const done=s.review.done,right=done.filter(a=>a.correct).length;
  app.innerHTML='<div class="panel completed"><div class="big-mark">✓</div><div class="eyebrow">REVIEW COMPLETE</div><h1>Well done'+(state.name?', '+esc(state.name):'')+'!</h1><p>Reviste <strong>'+done.length+'</strong> exercícios: '+right+' certos ('+s.score+'%).</p><p class="note">Os que falhaste voltam amanhã.</p><div class="response-actions">'+button('Voltar ao início','nav','data-page="home"')+'</div></div>';
  return;
 }
 app.innerHTML='<div class="panel completed"><div class="big-mark">✓</div><div class="eyebrow">SESSION COMPLETE</div><h1>Well done'+(state.name?', '+esc(state.name):'')+'!</h1><p>Concluíste <strong>'+esc(l.title)+'</strong> no modo '+modeNames[s.mode]+'.</p><div class="stats" style="grid-template-columns:repeat(2,1fr)"><div class="stat"><span class="stat-icon">✓</span><div><strong>'+s.answers.length+'/'+roundCount()+'</strong><small>Interações</small></div></div><div class="stat"><span class="stat-icon">▥</span><div><strong>'+s.score+'%</strong><small>'+(s.mode==='simulation'?'Palavras-chave':'Pontuação')+'</small></div></div></div><p class="note">Revê as palavras úteis deste cenário ou continua o teu plano.</p><div class="response-actions">'+(s.mode==='comprehension'?button('Praticar o diálogo','start','data-id="'+s.id+'" data-mode="simulation"')+button('Mais mensagens','immersion-list','','secondary'):'')+button('Repetir treino','start','data-id="'+s.id+'" data-mode="'+s.mode+'"','secondary')+button('Voltar ao início','nav','data-page="home"')+'</div></div>';
}
// O browser escolhe a voz britânica disponível. Pode depender da instalação de vozes do sistema.
// Um único leitor de áudio: o iPhone só permite reproduzir o que começa a partir de um toque.
let player=null;
// Voz gravada escolhida: a feminina por omissão; vazio quando a pessoa prefere a voz do dispositivo.
function recordedVoice(){
 const chosen=window.Voices.preferred();
 if(!chosen)return 'bf_emma';
 return chosen.startsWith('rec:')&&window.Gravacoes.VOZES[chosen.slice(4)]?chosen.slice(4):'';
}
// Lê um texto em inglês. Se a gravação falhar (por exemplo, sem rede e sem cópia), usa a voz do dispositivo.
function speak(text,rate=state.rate){
 const recorded=recordedVoice();
 if(!recorded||typeof Audio!=='function'||!window.Gravacoes.tem(text)){speakDevice(text,rate);return}
 stopVoice();player=player||new Audio();
 player.src=window.Gravacoes.url(text,recorded);player.defaultPlaybackRate=player.playbackRate=Number(rate)||.9;
 player.play().catch(e=>{if(e.name!=='AbortError')speakDevice(text,rate)});
}
// Descarrega todas as gravações da voz escolhida, para ouvir sem ligação.
async function downloadAudio(control){
 const voice=recordedVoice();
 if(!voice||!window.caches){toast('Escolhe primeiro uma voz gravada.');return}
 const missing=window.Gravacoes.ids().map(id=>'./audio/'+voice+'/'+id+'.mp3'),total=missing.length;
 control.disabled=true;let done=0,failed=0;
 const cache=await caches.open(window.Gravacoes.CACHE);
 // Seis pedidos em paralelo; o que já está guardado não volta a ser descarregado.
 await Promise.all(Array.from({length:6},async()=>{
  while(missing.length){
   const file=missing.pop();
   try{
    if(!await cache.match(file)){const response=await fetch(file);if(!response.ok||response.redirected)throw new Error();await cache.put(file,response)}
   }catch(e){failed++}
   if(++done%25===0||done===total)control.textContent=Math.round(done*100/total)+'%';
  }
 }));
 control.disabled=false;control.textContent='Descarregar';
 toast(failed?'Ficaram '+failed+' gravações por descarregar. Tenta outra vez.':'Áudio guardado no dispositivo.');
}
function speakDevice(text,rate){
 if(!('speechSynthesis' in window)){toast('Este navegador não disponibiliza síntese de voz.');return}
 stopVoice();const utterance=new SpeechSynthesisUtterance(text);utterance.lang='en-GB';utterance.rate=Number(rate)||.9;
 // Usa a voz escolhida nas Definições ou a mais natural disponível (ver voice.js).
 const voice=window.Voices.pick(window.speechSynthesis.getVoices(),window.Voices.preferred(),navigator.onLine===false);
 if(voice)utterance.voice=voice;else toast('A voz britânica não está instalada. A pronúncia depende do navegador.');
 utterance.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))toast('Não foi possível reproduzir o áudio. Verifica as definições de voz.')};
 speechSynthesis.speak(utterance);
}
// Transcreve a fala com permissão do utilizador; a funcionalidade depende do navegador e pode usar serviços externos.
function record(){
 const API=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!API){toast('Reconhecimento de voz indisponível. Podes usar o teclado ou o ditado do dispositivo.');return}
 if(recognition){try{recognition.stop()}catch(e){}return}
 stopVoice();const rec=new API();recognition=rec;rec.lang='en-GB';rec.interimResults=true;rec.continuous=false;
 const initial=session.draft.trim();let btn=document.querySelector('[data-action="record"]');if(btn)btn.textContent='■ A ouvir…';
 rec.onresult=e=>{let text=Array.from(e.results).map(r=>r[0].transcript).join(' ');if(recognition===rec&&session&&!session.checked&&currentPage()==='session'){session.draft=(initial?initial+' ':'')+text;const f=document.getElementById('response');if(f)f.value=session.draft}};
 rec.onerror=e=>{toast(e.error==='not-allowed'?'Permite o microfone ou escreve a tua resposta.':'Não foi possível transcrever. Experimenta escrever a resposta.');};
 rec.onend=()=>{if(recognition===rec)recognition=null;const b=document.querySelector('[data-action="record"]');if(b)b.textContent='●  Falar'};
 try{rec.start()}catch(e){recognition=null;toast('Não foi possível iniciar o microfone.')}
}
// Vocabulário: todos os termos podem ser ouvidos, guardados, revistos em cartões e marcados como dominados.
function filteredWords(){const q=vocabSearch.toLowerCase();return allWords.filter(w=>(vocabFilter==='all'||vocabFilter==='saved'&&state.saved.includes(wordKey(w))||vocabFilter==='mastered'&&state.mastered.includes(wordKey(w))||w.category===vocabFilter)&&[w.en,w.pt].join(' ').toLowerCase().includes(q))}
function renderVocab(){
 if(flash.active){renderFlash();return}
 app.innerHTML=heading('O teu vocabulário','Aprende expressões úteis e revê-as através de flashcards.')+
 '<div class="panel" style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:20px;flex-wrap:wrap"><div><h2>'+allWords.length+' termos e expressões</h2><p class="context" style="margin-top:5px">'+state.saved.length+' guardados · '+state.mastered.length+' dominados</p></div>'+button('Rever 15 flashcards','flash-start')+'</div>'+
 '<div class="filter-bar">'+[{id:'all',name:'Todos'},{id:'saved',name:'★ Guardados'},{id:'mastered',name:'✓ Dominados'},...categories].map(c=>button(c.name,'vocab-filter','data-category="'+c.id+'"','pill '+(vocabFilter===c.id?'active':''))).join('')+'<input class="search-input" id="vocabSearch" aria-label="Pesquisar palavras" placeholder="Pesquisar vocabulário..." value="'+esc(vocabSearch)+'"></div><div class="vocab-list" id="vocabList"></div>';
 updateVocab();
}
function updateVocab(){const list=filteredWords();document.getElementById('vocabList').innerHTML=list.length?list.map(w=>'<div class="word-card"><div><strong>'+esc(w.en)+'</strong><small>'+esc(w.pt)+(state.mastered.includes(wordKey(w))?' · ✓':'')+'</small></div><div class="word-actions"><button title="Ouvir" aria-label="Ouvir '+esc(w.en)+'" data-action="speak" data-text="'+esc(w.en)+'">◖</button><button class="'+(state.saved.includes(wordKey(w))?'saved':'')+'" title="Guardar" aria-label="Guardar '+esc(w.en)+'" data-action="save-word" data-word="'+esc(wordKey(w))+'">'+(state.saved.includes(wordKey(w))?'★':'☆')+'</button></div></div>').join(''):'<div class="empty">Sem palavras neste filtro. Experimenta outra pesquisa.</div>'}
function renderFlash(){const f=flash,w=f.list[f.index];if(!w){flash.active=false;renderVocab();toast('Revisão terminada. Bom trabalho!');return}
 app.innerHTML=heading('Flashcards','Tenta lembrar-te do significado antes de virar o cartão.')+'<div class="panel flash-card"><div class="progress-label"><span>Cartão '+(f.index+1)+' de '+f.list.length+'</span>'+button('Terminar revisão','flash-exit','','ghost')+'</div>'+bar(f.index,f.list.length)+'<div class="eyebrow" style="margin-top:20px">'+cat(w.category).name+'</div><h2>'+esc(w.en)+'</h2>'+button('◖  Ouvir','speak','data-text="'+esc(w.en)+'"','speak-btn')+'<div class="translation">'+(f.flipped?esc(w.pt):'•••')+'</div>'+(f.flipped?'<div class="response-actions">'+button('Rever mais tarde','flash-next','data-known="false"','secondary')+button('Já sei','flash-next','data-known="true"')+'</div>':button('Mostrar significado','flash-flip'))+'</div>';
}
function renderProgress(){
 const unique=new Set(state.history.map(h=>h.lesson));const avg=state.history.length?Math.round(state.history.reduce((a,h)=>a+h.score,0)/state.history.length):0;
 app.innerHTML='<div class="progress-page">'+heading('O teu progresso','Acompanha o teu treino e revê o que já praticaste.')+stats()+
 '<div class="panel"><div class="section-title"><div><h2>Competências por contexto</h2><p>'+unique.size+' de '+lessons.length+' cenários explorados · '+duration()+' min de treino registado</p></div></div>'+categories.map(c=>{const all=lessons.filter(l=>l.category===c.id),n=all.filter(l=>unique.has(l.id)).length;return '<div class="progress-category"><strong>'+c.name+'</strong>'+bar(n,all.length)+'<span>'+n+'/'+all.length+'</span></div>'}).join('')+'</div>'+
 '<div class="panel"><div class="section-title"><div><h2>Histórico de treino</h2><p>'+state.history.length+' sessões · '+avg+'% média indicativa dos exercícios</p></div></div>'+(state.history.length?[...state.history].reverse().map(h=>'<div class="history-row"><div><strong>'+esc(lessons[h.lesson].title)+'</strong><small>'+modeNames[h.mode]+' · '+formatDate(h.date)+'</small></div><span class="score">'+h.score+'%</span></div>').join(''):'<div class="empty">Ainda não há sessões concluídas. Começa pelo plano ou escolhe um cenário.</div>')+'</div><p class="note">As pontuações dos exercícios são indicativas, não correspondem a uma classificação ICAO ou a uma avaliação profissional.</p></div>';
}
// Conta e estado da sincronização (só existe na versão publicada no Cloudflare).
function accountPanel(){
 const i=window.CFE_SYNC?.info();if(!i)return '';
 return '<div class="panel settings-panel spaced"><h2>Conta e sincronização</h2><p class="context" style="margin-top:10px">'+(i.email?'Sessão iniciada como <strong>'+esc(i.email)+'</strong>. ':'')+'Estado: '+esc(i.label)+'. Última sincronização: '+esc(i.lastSync)+'. Alterações por enviar: '+i.pending+'.</p><div class="setting"><div><strong>Terminar sessão</strong><p>O progresso continua guardado na tua conta e neste dispositivo.</p></div><a class="secondary" href="/cdn-cgi/access/logout">Terminar sessão</a></div></div>';
}
// Preferências, data de começo, exportação e reposição dos dados locais.
// Opções do seletor de voz: a automática e as vozes britânicas instaladas neste aparelho.
function voiceOptions(){
 const chosen=window.Voices.preferred(),voices='speechSynthesis' in window?window.Voices.list(window.speechSynthesis.getVoices()):[];
 const recorded=Object.entries(window.Gravacoes.VOZES).map(([id,label])=>'<option value="rec:'+id+'"'+(recordedVoice()===id?' selected':'')+'>'+label+'</option>').join('');
 return recorded+'<option value="device"'+(chosen==='device'?' selected':'')+'>Voz do dispositivo</option>'+voices.map(v=>'<option value="'+esc(v.voiceURI)+'"'+(v.voiceURI===chosen?' selected':'')+'>'+esc(v.name)+'</option>').join('');
}
// Alguns telemóveis só entregam a lista de vozes depois de a página abrir.
window.speechSynthesis?.addEventListener?.('voiceschanged',()=>{const select=document.getElementById('voice');if(select)select.innerHTML=voiceOptions()});
function renderSettings(){
 app.innerHTML=heading('Definições','Personaliza a tua experiência de aprendizagem.')+'<div class="panel settings-panel"><h2>Áudio e aprendizagem</h2><div class="setting"><div><strong>Nome de apresentação</strong><p>Opcional. É guardado com o teu progresso.</p></div><input class="settings-input" id="displayName" type="text" maxlength="40" placeholder="O teu nome" value="'+esc(state.name)+'" aria-label="Nome de apresentação"></div><div class="setting"><div><strong>Voz britânica</strong><p>Gravações ou voz deste dispositivo. A escolha não é sincronizada.</p></div><select id="voice" aria-label="Voz britânica">'+voiceOptions()+'</select></div><div class="setting"><div><strong>Áudio sem ligação</strong><p>Guarda as gravações da voz escolhida neste dispositivo (cerca de 20 MB).</p></div>'+button('Descarregar','download-audio','','secondary')+'</div><div class="setting"><div><strong>Velocidade da voz</strong><p>A voz disponível no teu dispositivo é usada com idioma en-GB.</p></div><select id="rate" aria-label="Velocidade de áudio">'+[[.7,'Lenta'],[.9,'Moderada'],[1.05,'Natural'],[1.2,'Rápida']].map(([v,label])=>'<option value="'+v+'" '+(Number(state.rate)===v?'selected':'')+'>'+label+'</option>').join('')+'</select></div><div class="setting"><div><strong>Testar áudio</strong><p>Ouve uma frase de exemplo em inglês.</p></div>'+button('◖ Ouvir','speak','data-text="Good morning. Welcome to England. How are you today?"','secondary')+'</div><div class="setting"><div><strong>Mostrar traduções</strong><p>Vê o significado português nas respostas de exemplo.</p></div><input type="checkbox" id="translations" aria-label="Mostrar traduções" '+(state.showTranslation?'checked':'')+'></div><div class="setting"><div><strong>Data de início do plano</strong><p>Define quando começa a tua preparação de 56 dias.</p></div><input id="startDate" type="date" value="'+esc(state.start)+'" aria-label="Data de início"></div><div class="setting"><div><strong>Instalar aplicação</strong><p>Adiciona ao ecrã inicial, quando suportado pelo navegador.</p></div>'+button('Instalar','install','','secondary')+'</div><div class="setting"><div><strong>Guardar uma cópia</strong><p>Exporta o histórico e as palavras aprendidas em JSON.</p></div>'+button('Exportar','export','','secondary')+'</div><div class="setting"><div><strong>Importar uma cópia</strong><p>Junta o progresso exportado noutro dispositivo ou na versão antiga.</p></div>'+button('Importar','import','','secondary')+'<input type="file" id="importFile" accept=".json,application/json" hidden></div><div class="setting"><div><strong>Recuperar cópia automática</strong><p>Criada antes de cada importação ou reposição.</p></div>'+button('Recuperar','restore-backup','','secondary')+'</div><div class="setting"><div><strong>Repor progresso</strong><p>Limpa o histórico e as palavras guardadas em todos os dispositivos sincronizados.</p></div>'+button('Repor','reset','','danger')+'</div></div>'+accountPanel()+'<div class="panel settings-panel spaced"><h2>Sobre o treino</h2><p class="context" style="margin-top:10px">Conteúdo criado para treino linguístico de inglês britânico. A aplicação funciona com exercícios pré-escritos e feedback local, sem IA conversacional. O reconhecimento de voz do navegador pode enviar áudio para os seus serviços de transcrição.</p><p class="context" style="margin-top:12px">Os exercícios aeronáuticos não substituem manuais, SOP, treino certificado ou avaliação de inglês ICAO. Para fraseologia radiotelefónica no Reino Unido consulta a <a href="https://www.caa.co.uk/data-and-publications/publications/documents/content/cap-413/" target="_blank" rel="noopener" style="text-decoration:underline">CAA CAP 413</a>.</p></div>';
}
function openModal(html){const m=document.getElementById('modal');document.getElementById('modalContent').innerHTML=html;if(!m.open)m.showModal()}
function closeModal(){document.getElementById('modal').close()}
async function install(){
 if(deferredInstall){await deferredInstall.prompt();const choice=await deferredInstall.userChoice;deferredInstall=null;if(choice.outcome==='accepted')toast('Pedido de instalação aceite.');return}
 openModal('<h2>Instalar no teu dispositivo</h2><p><strong>Android / Chrome:</strong> abre o menu do navegador e escolhe Instalar aplicação ou Adicionar ao ecrã principal.</p><p><strong>iPhone / Safari:</strong> toca em Partilhar e escolhe Adicionar ao ecrã principal.</p><p>Se o navegador não mostrar esta opção, continua a usar o site diretamente. O áudio e o microfone dependem do dispositivo e da ligação.</p>'+button('Fechar','close-modal'));
}
function exportData(){const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='cleared-english-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('Cópia de progresso criada.')}
// Valida a cópia importada; nunca executa conteúdo do ficheiro JSON.
function validateBackup(data){
 if(!data||typeof data!=='object'||Array.isArray(data)||typeof data.start!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(data.start)||!Array.isArray(data.history)||!Array.isArray(data.completed)||!Array.isArray(data.saved)||!Array.isArray(data.mastered))throw Error('Formato inválido');
 const dateOK=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&!isNaN(Date.parse(d));
 if(!dateOK(data.start))throw Error('Data inválida');
 const known=new Set(allWords.map(wordKey));
 const validDay=x=>Number.isInteger(x)&&x>=0&&x<56;
 const history=data.history.filter(h=>h&&Number.isInteger(h.lesson)&&lessons[h.lesson]&&modeNames[h.mode]&&dateOK(h.date)&&Number.isFinite(h.score)).map(h=>({lesson:h.lesson,mode:h.mode,date:h.date,score:Math.max(0,Math.min(100,h.score)),minutes:Number.isFinite(h.minutes)?Math.max(0,Math.min(h.minutes,1440)):5,...(typeof h.id==='string'&&h.id.length<=120?{id:h.id,createdAt:Number.isInteger(h.createdAt)&&h.createdAt>=0?h.createdAt:0,answers:Array.isArray(h.answers)?h.answers.slice(0,50).filter(a=>a&&Number.isFinite(a.score)).map(a=>({score:Math.max(0,Math.min(100,a.score)),correct:a.correct?1:0,...(Number.isInteger(a.round)&&a.round>=0&&a.round<50?{round:a.round}:{})})):[]}:{})}));
 if(history.length!==data.history.length)throw Error('Histórico inválido');
 return migrate({start:data.start,history,completed:[...new Set(data.completed.filter(validDay))],saved:[...new Set(data.saved.filter(k=>known.has(k)))],mastered:[...new Set(data.mastered.filter(k=>known.has(k)))],rate:[.7,.9,1.05,1.2].includes(data.rate)?data.rate:.9,showTranslation:data.showTranslation!==false,name:typeof data.name==='string'?data.name.slice(0,40):'',planVersion:data.planVersion,legacyDays:Array.isArray(data.legacyDays)?data.legacyDays.filter(validDay):[]});
}
async function importBackup(file){
 if(!file)return;
 try{
   if(file.size>5*1024*1024)throw Error('Ficheiro demasiado grande');
   const imported=validateBackup(JSON.parse(await file.text()));
   if(!confirm('Juntar esta cópia ao progresso atual? Nada do que já tens será apagado.'))return;
   await keepBackup('antes de importar');
   const before=state.history.length;
   state=SyncCore.mergeStates(state,imported);plan=buildPlan();persist();renderSettings();toast('Importação concluída: '+(state.history.length-before)+' treinos novos.');
 }catch(e){toast('Não foi possível importar. Seleciona uma cópia JSON válida da aplicação.')}
}
// Cópias de segurança automáticas: no IndexedDB (quando há sincronização) e no armazenamento local.
async function keepBackup(reason){
 try{localStorage.setItem(storageKey+':backup',JSON.stringify(state));await window.CFE_SYNC?.backup(reason)}catch(e){console.warn('Cópia de segurança não criada',e)}
}
// Recupera a última cópia automática, juntando-a ao estado atual.
function restoreBackup(){
 try{
   const raw=localStorage.getItem(storageKey+':backup');if(!raw){toast('Ainda não existe uma cópia automática.');return}
   state=SyncCore.mergeStates(state,validateBackup(JSON.parse(raw)));plan=buildPlan();persist();renderSettings();toast('Cópia recuperada.');
 }catch(e){toast('Não foi possível recuperar a cópia.')}
}
// Ponte usada pela sincronização: lê o estado, aplica a fusão e recarrega após alterações noutro separador.
function refresh(){plan=buildPlan();const p=currentPage();if(p!=='session'&&!(p==='vocab'&&flash.active))render()}
window.CFE_APP={storageKey,getState:()=>state,reload:()=>{load();refresh()},applyState:next=>{
 next.history=next.history.filter(h=>lessons[h.lesson]&&modeNames[h.mode]);
 state=next;try{localStorage.setItem(storageKey,JSON.stringify(state))}catch(e){toast('Não foi possível guardar o progresso neste navegador.')}refresh();
}};
// Trata todos os botões através de delegação de eventos para evitar duplicar listeners ao renderizar.
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-action]');if(!b||b.disabled)return;const a=b.dataset.action,d=b.dataset;
 switch(a){
 case 'nav':navigate(d.page);break;
 case 'immersion-list':showImmersion();break;
 case 'toggle-immersion':immersionOnly=!immersionOnly;renderLessons();break;
 case 'toggle-passage':session.transcript=!session.transcript;renderSession();break;
 case 'slow-passage':speak(lessons[session.id].passage,.65);break;
 case 'filter-category':immersionOnly=false;lessonFilter=d.category;lessonLevel='all';lessonSearch='';navigate('lessons');break;
 case 'lesson-filter':lessonFilter=d.category;if(lessonFilter==='all')immersionOnly=false;renderLessons();break;
 case 'start':start(Number(d.id),d.mode,d.day===undefined?null:Number(d.day));break;
 case 'leave-session':saveDraft();navigate(session?.review?'home':'lessons');break;
  case 'chat-send':chatSend();break;
  case 'chat-finish':chatFinish();break;
  case 'review':startReview(Number(d.minutes));break;
  case 'finish-review':finishReview();break;
  case 'review-words':flash={active:true,index:0,flipped:false,list:shuffle(wordsToReview()).slice(0,15)};vocabFilter='all';navigate('vocab');break;
 case 'resume':resume();break;
 case 'restore-backup':restoreBackup();break;
 case 'update-app':updateApp();break;
 case 'mode':if(session.mode===d.mode)break;start(session.id,d.mode,session.day);break;
 case 'speak':speak(d.text);break;
  case 'download-audio':downloadAudio(b);break;
 case 'record':record();break;
 case 'hint':session.hint=!session.hint;renderSession();break;
 case 'transcript':session.transcript=true;renderSession();break;
 case 'select-listen':session.selected=Number(d.index);renderSession();break;
 case 'pick-tile':session.picked.push(Number(d.id));renderSession();break;
 case 'remove-tile':session.picked=session.picked.filter(x=>x!==Number(d.id));renderSession();break;
 case 'clear-tiles':session.picked=[];renderSession();break;
 case 'check':stopVoice();evaluate();break;
 case 'next-turn':nextTurn();break;
 case 'save-word':{let word=d.word,i=state.saved.indexOf(word);if(i>=0)state.saved.splice(i,1);else state.saved.push(word);persist();toast(i>=0?'Palavra removida dos guardados.':'Palavra guardada.');if(currentPage()==='vocab')updateVocab();else renderSession();break}
 case 'vocab-filter':vocabFilter=d.category;renderVocab();break;
 case 'flash-start':{let list=filteredWords();if(!list.length){toast('Não há palavras para rever neste filtro.');break}flash={active:true,index:0,flipped:false,list:[...shuffle(list.filter(w=>!state.mastered.includes(wordKey(w)))),...shuffle(list.filter(w=>state.mastered.includes(wordKey(w))))].slice(0,15)};renderVocab();break}
 case 'flash-flip':flash.flipped=true;renderFlash();break;
 case 'flash-next':{let k=wordKey(flash.list[flash.index]);if(d.known==='true'&&!state.mastered.includes(k))state.mastered.push(k);if(d.known==='false'){state.mastered=state.mastered.filter(x=>x!==k);if(!state.saved.includes(k))state.saved.push(k)}persist();flash.index++;flash.flipped=false;renderFlash();break}
 case 'flash-exit':flash.active=false;renderVocab();break;
 case 'install':install();break;
 case 'export':exportData();break;
 case 'import':document.getElementById('importFile').click();break;
 case 'reset':openModal('<h2>Repor o progresso?</h2><p>O histórico e as palavras guardadas deixam de aparecer neste e nos outros dispositivos sincronizados. É criada uma cópia automática antes.</p><div class="response-actions">'+button('Cancelar','close-modal','','secondary')+button('Apagar progresso','confirm-reset','','danger')+'</div>');break;
 case 'close-modal':closeModal();break;
 case 'confirm-reset':keepBackup('antes de repor').then(()=>{window.CFE_SYNC?.reset();state=fresh();plan=buildPlan();persist();closeModal();renderSettings();toast('Progresso reposto.')});break;
 }
});
document.addEventListener('input',e=>{if(e.target.id==='response'&&session){session.draft=e.target.value;clearTimeout(draftTimer);draftTimer=setTimeout(saveDraft,1500)}if(e.target.id==='lessonSearch'){lessonSearch=e.target.value;updateLessons()}if(e.target.id==='vocabSearch'){vocabSearch=e.target.value;updateVocab()}});
document.addEventListener('change',e=>{if(e.target.id==='lessonLevel'){lessonLevel=e.target.value;updateLessons()}if(e.target.id==='displayName'){state.name=e.target.value.trim();persist()}if(e.target.id==='importFile'){importBackup(e.target.files[0]);e.target.value=''}if(e.target.id==='voice'){window.Voices.prefer(e.target.value);speak('Good morning. This is how I sound.')}if(e.target.id==='rate'){state.rate=Number(e.target.value);persist()}if(e.target.id==='translations'){state.showTranslation=e.target.checked;persist()}if(e.target.id==='startDate'&&e.target.value){state.start=e.target.value;persist();toast('Data de início atualizada.')}});
window.addEventListener('hashchange',()=>{stopVoice();if(currentPage()!=='vocab')flash.active=false;render();window.scrollTo(0,0)});
document.getElementById('settingsBtn').addEventListener('click',()=>navigate('settings'));
document.getElementById('installBtn').addEventListener('click',install);
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e});
window.addEventListener('appinstalled',()=>{deferredInstall=null;toast('Aplicação instalada.')});
// Mostra quando o navegador está sem ligação; as lições em cache continuam disponíveis.
function connectionStatus(){const el=document.getElementById('connection');el.textContent=navigator.onLine===false?'Offline':'Online';el.classList.toggle('offline',navigator.onLine===false)}
window.addEventListener('online',connectionStatus);window.addEventListener('offline',connectionStatus);connectionStatus();
// O service worker permite abrir os conteúdos em cache sem ligação, após o primeiro carregamento.
// Quando há uma versão nova, mostra um aviso e só atualiza quando o utilizador quiser.
function offerUpdate(worker){waitingWorker=worker;document.getElementById('update').hidden=false}
function updateApp(){
 saveDraft();if(!waitingWorker)return;
 navigator.serviceWorker.addEventListener('controllerchange',()=>location.reload(),{once:true});
 waitingWorker.postMessage('atualizar');
}
function watchUpdates(reg){
 if(reg.waiting&&navigator.serviceWorker.controller)offerUpdate(reg.waiting);
 reg.addEventListener('updatefound',()=>{const w=reg.installing;w.addEventListener('statechange',()=>{if(w.state==='installed'&&navigator.serviceWorker.controller)offerUpdate(w)})});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)reg.update().catch(()=>{})});
}
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(watchUpdates).catch(e=>console.warn('Service worker não disponível',e)))}
render();
