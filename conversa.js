/* SIMULAÇÃO EM CONVERSA
   O interlocutor fala, tu respondes por texto ou voz. Com rede, a IA (POST /api/chat) continua a conversa;
   sem IA (sem rede, quota esgotada ou GitHub Pages), a conversa segue as falas do cenário. */
// Número máximo de respostas por conversa: mantém o pedido pequeno e poupa a quota.
const CHAT_TURNS=8;
function chatStart(s){
 if(!s.chat)Object.assign(s,{chat:[{who:'them',text:lessons[s.id].turns[0].prompt}],scripted:false,waiting:false,chatDone:false});
}
const chatReplies=s=>s.chat.filter(m=>m.who==='me').length;
// Pede a resposta à IA. Devolve null quando não está disponível, para a conversa continuar pelo guião.
async function askAI(s,final){
 if(typeof fetch!=='function'||navigator.onLine===false||String(location.hostname).endsWith('github.io'))return null;
 const l=lessons[s.id],abort=new AbortController(),timer=setTimeout(()=>abort.abort(),20000);
 try{
  const response=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json','X-CFE':'1'},redirect:'manual',signal:abort.signal,
   body:JSON.stringify({scenario:{title:l.title,context:l.context,role:l.role},final,messages:s.chat.slice(-20)})});
  return response.ok?(await response.json()).reply||null:null;
 }catch(e){return null}finally{clearTimeout(timer)}
}
// Ecrã: contexto, balões da conversa e caixa de resposta.
function chatHTML(l){
 const s=session,replies=chatReplies(s),last=s.chat.at(-1);
 const bubbles=s.chat.map(m=>'<div class="bubble '+m.who+'"><span class="label">'+(m.who==='me'?'Tu':esc(l.role))+'</span><p lang="en-GB">'+esc(m.text)+'</p>'+(m.who==='them'?button('◖ Ouvir','speak','data-text="'+esc(m.text)+'"','speak-btn'):'')+'</div>').join('');
 const next=l.turns[replies];
 return '<div class="chat-context"><strong>Cenário:</strong> '+esc(l.context)+' Falas com: '+esc(l.role)+'.</div>'+
  (s.scripted?'<p class="note">IA indisponível: a conversa segue o guião do cenário.</p>':'')+
  '<div class="chat" role="log" aria-live="polite">'+bubbles+(s.waiting?'<p class="note">A escrever…</p>':'')+'</div>'+
  (s.chatDone?'<p class="note">A conversa terminou.</p>':'<label for="response" class="response-title">A tua resposta em inglês</label><textarea class="response-input" id="response" maxlength="400" placeholder="Write or speak your answer in English…">'+esc(s.draft)+'</textarea>')+
  '<div class="response-actions">'+(s.chatDone?'':button('●  Falar','record','','secondary')+button('Pista','hint','','ghost')+button('Enviar','chat-send',s.waiting?'disabled':'','primary'))+
  (replies?button('Terminar conversa','chat-finish',s.waiting?'disabled':'',s.chatDone?'primary':'ghost'):'')+'</div>'+
  (s.hint&&next&&last.who==='them'?'<div class="hint">Podes usar: <strong>'+next.keywords.map(esc).join(' · ')+'</strong><br>'+esc(next.translation)+'</div>':'')+
  '<p class="note" style="margin-top:10px">Treino de inglês com IA: pode errar e não é fraseologia nem procedimento operacional. O que escreves é processado na Cloudflare.</p>';
}
// Envia a resposta e acrescenta a fala seguinte (da IA ou do guião).
async function chatSend(){
 const s=session;
 chatStart(s);
 const text=s.draft.trim().slice(0,400);
 if(s.waiting||s.chatDone)return;
 if(!text){toast('Escreve ou dita uma resposta em inglês primeiro.');return}
 stopVoice();s.chat.push({who:'me',text});s.draft='';s.hint=false;s.waiting=true;renderSession();
 const reply=s.scripted?null:await askAI(s,false);
 // A pessoa pode ter saído ou mudado de exercício entretanto.
 if(session!==s||s.finished)return;
 s.waiting=false;
 const replies=chatReplies(s),turns=lessons[s.id].turns;
 if(!reply)s.scripted=true;
 const line=reply||turns[replies]?.prompt;
 if(line)s.chat.push({who:'them',text:line});
 s.chatDone=replies>=CHAT_TURNS||(s.scripted&&!line);
 if(currentPage()!=='session')return;
 renderSession();
 if(line)speak(line);
}
// Guarda o treino (a pontuação é a percentagem de palavras-chave do cenário que usaste) e pede o feedback.
async function chatFinish(){
 const s=session,l=lessons[s.id];
 if(s.finished||s.waiting||!chatReplies(s))return;
 stopVoice();
 const words=normal(s.chat.filter(m=>m.who==='me').map(m=>m.text).join(' ')).split(' ');
 const keywords=[...new Set(l.turns.flatMap(t=>t.keywords.map(normal)))];
 s.finished=true;s.score=percent(keywords.filter(k=>words.includes(k)).length,keywords.length);s.feedback=null;s.waiting=true;
 state.history.push({lesson:s.id,mode:'simulation',date:localDate(),score:s.score,minutes:Math.min(1440,Math.max(1,Math.round((Date.now()-s.started)/60000))),id:newId(),createdAt:Date.now(),answers:[]});
 if(state.draft&&state.draft.id===s.id&&state.draft.mode===s.mode)state.draft=null;
 if(s.day!==null&&!state.completed.includes(s.day))state.completed.push(s.day);
 persist();renderSession();window.scrollTo(0,0);
 const feedback=await askAI(s,true);
 s.feedback=feedback;s.waiting=false;
 if(session===s&&currentPage()==='session')renderSession();
}
// Ecrã final: feedback da IA ou, sem IA, as respostas-modelo do cenário.
function chatCompletedHTML(l){
 const s=session;
 const models=l.turns.map(t=>'<div class="model"><strong>'+esc(t.prompt)+'</strong><br>'+esc(t.answer)+'</div>').join('');
 return '<div class="panel completed"><div class="big-mark">✓</div><div class="eyebrow">CONVERSATION COMPLETE</div><h1>Well done'+(state.name?', '+esc(state.name):'')+'!</h1><p>Usaste <strong>'+s.score+'%</strong> das palavras-chave de <strong>'+esc(l.title)+'</strong>.</p>'+
  (s.waiting?'<p class="note">A preparar o feedback…</p>':s.feedback?'<div class="feedback chat-feedback">'+esc(s.feedback)+'</div>':'<p class="note">Sem feedback da IA. Compara com as respostas-modelo:</p>'+models)+
  '<div class="response-actions">'+button('Nova conversa','start','data-id="'+l.id+'" data-mode="simulation"','secondary')+button('Voltar ao início','nav','data-page="home"')+'</div></div>';
}
