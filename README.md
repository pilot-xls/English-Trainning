# Cleared for English — PWA 4.0

Aplicação de treino de inglês britânico para pilotos, com 138 cenários originais, 480 interações de diálogo, 602 termos e expressões, níveis básico/intermédio/avançado e um plano de 56 dias.

## Onde corre

| Versão | Endereço | Progresso |
|---|---|---|
| Atual (ramo `main`) | GitHub Pages | só no dispositivo |
| Nova (Cloudflare) | `workers.dev` | sincronizado, com login |

- [Configurar a Cloudflare e a publicação automática](CLOUDFLARE_SETUP.md)
- [Trazer o progresso antigo](docs/MIGRACAO.md) · [Recuperar dados](docs/RECUPERACAO.md)
- [Adicionar conteúdos](docs/CONTEUDOS.md) · [Roteiro](ROADMAP.md) · [Continuação](CONTINUATION.md)

## Instalar como aplicação no telemóvel

Abre o endereço HTTPS publicado num navegador compatível.

- **Android / Chrome:** menu de três pontos → *Instalar aplicação* ou *Adicionar ao ecrã principal*.
- **iOS / Safari:** Partilhar → *Adicionar ao ecrã principal*.
- **Computador / Chrome ou Edge:** usa o ícone de instalação na barra de endereços, quando disponível.

O manifest e o service worker são relativos à pasta: funcionam tanto num domínio próprio como no endereço de projeto `utilizador.github.io/repositorio/`. O primeiro acesso precisa de internet; depois de o service worker concluir a instalação, o conteúdo fica em cache. A voz offline requer uma voz en-GB instalada; o reconhecimento de voz pode requerer internet, permissões e um navegador compatível.

## Novidades da versão 3

O percurso de compreensão oral complementa o plano de 56 dias sem modificar as lições já concluídas. O ecrã inicial apresenta a próxima mensagem por treinar. Podes também abrir **Cenários → Com mensagem** e escolher um contexto ou nível.

1. Ouve uma das 36 mensagens com a voz inglesa do dispositivo. Usa a repetição lenta ou consulta a transcrição se precisares.
2. Responde a duas perguntas sobre os pormenores da mensagem. Lê a explicação em português depois de confirmares cada resposta.
3. Seleciona **Praticar o diálogo** para responder a quatro intervenções do interlocutor. Podes também praticar ditado ou ordenar as palavras da resposta.
4. Guarda as expressões que quiseres rever. Cada um dos novos cenários inclui cinco termos ou expressões.

Os 36 cenários acrescentam 72 perguntas de compreensão e 144 interações de diálogo. As mensagens são lidas por síntese de voz. A disponibilidade de áudio sem internet depende das vozes instaladas no dispositivo.

## Usar o treino

- **Plano de 8 semanas:** 56 dias com cenários diferentes para um treino variado.
- **Simulações:** responde em inglês por escrito ou por voz; compara a tua resposta com um modelo.
- **Listening:** ouve e escolhe a frase correta.
- **Ditado:** escreve o que ouves e compara ao nível das palavras.
- **Construir frases:** ordena os blocos de texto.
- **Vocabulário:** ouve termos, guarda favoritos e revê 15 flashcards de cada vez.
- **Definições:** ajusta a velocidade, nome local, traduções e data de início.

O feedback é calculado localmente, não por IA. A simulação verifica palavras-chave; não corrige integralmente gramática, significado ou pronúncia. As vozes são fornecidas pelo sistema/navegador e podem variar.

## Testes

```bash
npm install
```
```bash
npm test
```

O teste com dois dispositivos (`npm run test:e2e`) precisa ainda do Playwright com Chromium.

## Estrutura

| Ficheiro | Finalidade |
|---|---|
| `index.html`, `style.css` | Interface |
| `content.js`, `expansion.js`, `immersion.js` | Conteúdos |
| `conteudos/` | Lotes novos de compreensão oral, por categoria |
| `practice.js`, `app.js` | Exercícios e motor |
| `sync-core.js` | Regras de fusão e migração (navegador e servidor) |
| `sync.js` | IndexedDB, fila offline e indicador |
| `sw.js`, `manifest.webmanifest` | PWA |
| `src/worker/`, `migrations/`, `wrangler.jsonc` | API, autenticação e base de dados |
| `scripts/build.mjs`, `_headers` | Preparação e cabeçalhos de segurança |
| `tests/` | Testes automáticos |

## Nota aeronáutica

Esta aplicação destina-se exclusivamente à aprendizagem linguística. As simulações e respostas são exemplos de inglês simples e não constituem procedimentos operacionais, autorizações ATC, formação certificada nem avaliação ICAO. Para a fraseologia oficial do Reino Unido, consulta o [Radiotelephony Manual CAP 413 da CAA](https://www.caa.co.uk/data-and-publications/publications/documents/content/cap-413/) e a formação aplicável.
