/* Formato compacto dos cenários de compreensão oral (lotes a partir da versão 4.1).
   REGRA: o identificador é a posição na biblioteca. Um ficheiro já publicado nunca pode ganhar,
   perder ou reordenar cenários; os novos entram num ficheiro novo, carregado no fim.
   Todos os textos são exemplos de linguagem simples para treino: não são fraseologia nem procedimentos. */
window.addListening = function (category, level, title, context, role, passage, questions, turns, words) {
  window.LESSONS.push({
    id: window.LESSONS.length, category, level, title, context, role, passage,
    // Cada pergunta: [enunciado, resposta certa, errada, errada, explicação em português].
    questions: questions.map(([prompt, answer, b, c, detail]) => ({ prompt, answer, choices: [answer, b, c], detail })),
    // Cada fala: [pergunta, resposta modelo, palavras-chave, tradução].
    turns: turns.map(([prompt, answer, keywords, translation]) => ({ prompt, answer, keywords: keywords.split('|'), translation })),
    words: words.map(([en, pt]) => ({ en, pt }))
  });
};
