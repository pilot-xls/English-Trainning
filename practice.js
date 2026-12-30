// Escolhe um exercício ainda por fazer, alternando entre os seis contextos.
function immersionQueue(){
  const groups=categories.map(category=>lessons.filter(l=>l.passage&&l.category===category.id));
  const order=[];
  for(let i=0;i<Math.max(...groups.map(g=>g.length));i++){
    for(const group of groups)if(group[i])order.push(group[i]);
  }
  // Uma sessão incompleta não é marcada como concluída.
  const done=new Set(state.history.filter(h=>h.mode==='comprehension'&&(!h.answers?.length||h.answers.length>=lessons[h.lesson].questions.length)).map(h=>h.lesson));
  return {order,done,next:order.find(l=>!done.has(l.id))||order[0]};
}
// A entrada principal dá acesso ao percurso complementar sem alterar o plano original.
function immersionEntry(){
  const {order,done,next}=immersionQueue();
  return '<section class="immersion"><div class="immersion-copy"><div class="eyebrow">Compreensão oral · '+done.size+' de '+order.length+'</div><h2>'+esc(next.title)+'</h2><p>'+esc(next.context)+'</p></div><div class="immersion-actions">'+
    button(done.size===order.length?'Rever mensagem':'Ouvir e responder','start','data-id="'+next.id+'" data-mode="comprehension"')+
    button('Ver os '+order.length+' cenários','immersion-list','','ghost')+'</div></section>';
}
// Os cenários recentes começam pela mensagem completa e podem ser abertos em qualquer outro modo.
function showImmersion(){
  lessonFilter='all';lessonSearch='';lessonLevel='all';immersionOnly=true;
  navigate('lessons');
}
// Conta as questões do modo ativo, incluindo os diálogos de quatro falas.
function roundCount(){
  const l=lessons[session.id];
  return session.mode==='comprehension'?l.questions.length:l.turns.length;
}
// O leitor usa a voz do dispositivo, com repetição lenta e transcrição opcional.
function passageHTML(l){
  const s=session;
  return '<section class="passage"><div class="eyebrow">'+esc(l.role)+'</div><div class="response-actions">'+
   button('▶ Ouvir mensagem','speak','data-text="'+esc(l.passage)+'"')+
   button('Ouvir devagar','slow-passage','','secondary')+
   button(s.transcript?'Ocultar texto':'Ver transcrição','toggle-passage','','ghost')+
   '</div>'+(s.transcript?'<p class="passage-text" lang="en-GB">'+esc(l.passage)+'</p>':'')+'</section>';
}
// A mensagem e as perguntas são distintas. As opções são baralhadas apenas no início de cada pergunta.
function comprehensionHTML(l,t){
  const s=session;
  const answers=s.options.map((o,i)=>{
    const selected=i===s.selected;
    const css=s.checked?(o.correct?'correct':selected?'incorrect':''):selected?'selected':'';
    return button('<span class="option-letter">'+String.fromCharCode(65+i)+'</span>'+esc(o.text)+(s.checked&&o.correct?' ✓':''),'select-listen','data-index="'+i+'" lang="en-GB" aria-pressed="'+selected+'" '+(s.checked?'disabled':''),'radio-option '+css);
  }).join('');
  return passageHTML(l)+'<h3 lang="en-GB">'+esc(t.prompt)+'</h3>'+answers+
    (s.checked?'':'<div class="response-actions">'+button('Confirmar resposta','check',s.selected===null?'disabled':'')+'</div>');
}
// Devolve a justificação em português apenas depois de o aluno confirmar a resposta.
function comprehensionFeedback(t,last,end){
  return '<div class="feedback '+(last.correct?'':'neutral')+'" role="status"><h3>'+
    (last.correct?'Resposta certa':'Resposta correta: '+esc(t.answer))+'</h3><p>'+esc(t.detail)+'</p></div>'+
    '<div class="response-actions">'+button(end?(session.review?'Concluir revisão':'Concluir compreensão'):'Pergunta seguinte','next-turn')+'</div>';
}
