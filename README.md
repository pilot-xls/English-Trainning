# Cleared for English — PWA 3.0

Aplicação de treino de inglês britânico para pilotos, com 108 cenários originais, 360 interações de diálogo, 466 termos e expressões, níveis básico/intermédio/avançado e um plano de 56 dias.

## Publicar no GitHub Pages

A aplicação é completamente estática: não necessita de npm, Node.js em produção, base de dados, chave de API, servidor próprio ou bibliotecas de terceiros.

### Opção A — Pelo site do GitHub

1. Cria um repositório, por exemplo `cleared-for-english`.
2. Extrai o ZIP no teu computador.
3. No repositório, escolhe **Add file → Upload files** e carrega o conteúdo extraído (os ficheiros devem ficar na raiz do repositório, não dentro de uma pasta adicional). Inclui o ficheiro vazio `.nojekyll`; se estiver oculto, cria-o com **Add file → Create new file**.
4. Faz commit no ramo `main`.
5. Abre **Settings → Pages**.
6. Em **Build and deployment**, escolhe **Deploy from a branch**.
7. Seleciona o ramo `main`, a pasta `/(root)` e carrega em **Save**.
8. Aguarda alguns minutos. O GitHub indica o URL quando a publicação estiver pronta.

O endereço costuma ter esta forma: `https://TEU-UTILIZADOR.github.io/cleared-for-english/`.

> A aplicação não contém dados pessoais nem credenciais. Confirma a visibilidade do teu repositório e do site publicado: por regra, GitHub Pages pode ficar publicamente acessível mesmo quando o repositório é privado, consoante o plano e a configuração. Não publiques ficheiros exportados com o teu histórico.

Referência oficial: [Configuring a publishing source for your GitHub Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

### Opção B — Com Git no terminal

Cria primeiro um repositório vazio no GitHub, sem README inicial. Abre o terminal dentro da pasta onde extraíste o ZIP e executa:

```bash
# Inicializa o projeto como repositório Git e cria o ramo principal.
git init -b main

# Prepara todos os ficheiros públicos da aplicação para o primeiro commit.
git add .

# Regista a primeira versão no histórico local.
git commit -m "Publicar Cleared for English PWA v3"

# Associa o projeto ao teu próprio repositório (substitui o utilizador e o nome).
git remote add origin https://github.com/TEU-UTILIZADOR/cleared-for-english.git

# Envia o ramo main para o GitHub e estabelece a ligação remota.
git push -u origin main
```

Depois ativa GitHub Pages conforme os passos 5–8 da opção A. Não executes estes comandos sobre um repositório existente sem verificar o seu estado Git.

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

## Transferir o teu progresso

O histórico é armazenado em `localStorage` e está associado à origem (domínio) e ao dispositivo. Se mudares da versão anterior para GitHub Pages:

1. Na versão atual, abre Definições e seleciona **Exportar**.
2. Guarda o JSON apenas contigo.
3. Na versão GitHub Pages, abre Definições e seleciona **Importar**.
4. Escolhe o JSON e confirma a substituição do histórico.

O progresso das versões anteriores é aceite, preservando a referência dos dias concluídos. A importação substitui os dados locais, não os combina. O reconhecimento de voz usa as capacidades do navegador, que pode processar áudio nos serviços do seu fornecedor.

## Executar localmente antes de publicar

É necessário servir por HTTP local (ou HTTPS em produção). Abrir o index por duplo clique não ativa o service worker.

```bash
# Serve os ficheiros da pasta atual no endereço http://localhost:8000/.
python3 -m http.server 8000

# Noutro terminal, executa os testes automáticos com Node.js.
node tests/smoke.test.cjs
```

### Verificação da PWA num navegador real

1. Visita o endereço local ou publicado e permite que a aplicação carregue por completo.
2. Nas ferramentas de desenvolvimento, verifica **Application / Manifest** e **Service Workers**.
3. Recarrega o site, depois simula o modo offline. Verifica se o início, os cenários e flashcards continuam disponíveis.
4. Testa o áudio, o microfone, a instalação e a importação/exportação de dados num dispositivo compatível.

## Estrutura

| Ficheiro | Finalidade |
|---|---|
| `index.html` | Estrutura da interface e ligações para os recursos |
| `style.css` | Estilos responsivos, aplicação de computador e telemóvel |
| `content.js` | 24 cenários iniciais, categorias e estrutura do plano |
| `expansion.js` | 48 cenários adicionais, níveis e plano expandido |
| `immersion.js` | 36 cenários com mensagens, perguntas, diálogos e vocabulário |
| `practice.js` | Percurso, leitor e avaliação da compreensão oral |
| `app.js` | Exercícios, navegação, voz, progresso, importação/exportação |
| `manifest.webmanifest` | Nome, ícones e configuração de instalação |
| `sw.js` | Cache offline, atualização e delimitação do âmbito |
| `icon-192.png`, `icon-512.png` | Ícones PNG |
| `.nojekyll` | Publicação dos ficheiros estáticos sem Jekyll |
| `tests/smoke.test.cjs` | Testes de dados e lógica sem dependências |

O código está comentado em português europeu. Para adicionar novos cenários, acrescenta-os ao fim da lista em `immersion.js`, seguindo o formato existente e atualizando as contagens dos testes. Não alteres nem reutilizes os IDs de cenários publicados, para manter o histórico válido. Ao alterar ficheiros carregados pela PWA, incrementa a versão definida em `sw.js` para disponibilizar a atualização aos utilizadores.

## Nota aeronáutica

Esta aplicação destina-se exclusivamente à aprendizagem linguística. As simulações e respostas são exemplos de inglês simples e não constituem procedimentos operacionais, autorizações ATC, formação certificada nem avaliação ICAO. Para a fraseologia oficial do Reino Unido, consulta o [Radiotelephony Manual CAP 413 da CAA](https://www.caa.co.uk/data-and-publications/publications/documents/content/cap-413/) e a formação aplicável.
