// Lista todos os textos em inglês que a aplicação lê em voz alta.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..');
// Frases fixas do ecrã de Definições (teste de áudio e exemplo da voz).
const FIXAS=['Good morning. Welcome to England. How are you today?','Good morning. This is how I sound.'];
module.exports=function textos(){
  // Carrega os conteúdos pela mesma ordem do index.html, até ao ficheiro de prática.
  const ctx=vm.createContext({window:{}});
  const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
  for(const [,file] of html.matchAll(/<script src="\.\/((?:content|expansion|immersion|conteudos\/[\w-]+)\.js)"/g))
    vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),ctx);
  const lessons=vm.runInContext('window.LESSONS||lessons',ctx);
  const todos=new Set(FIXAS);
  for(const lesson of lessons){
    if(lesson.passage)todos.add(lesson.passage);
    for(const turn of lesson.turns){todos.add(turn.prompt);todos.add(turn.answer)}
    for(const word of lesson.words||[])todos.add(Array.isArray(word)?word[0]:word.en);
  }
  return [...todos];
};
if(require.main===module)process.stdout.write(JSON.stringify(module.exports().map(t=>[require('../gravacoes.js').id(t),t])));
