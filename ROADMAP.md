# Roteiro

`[x]` = implementado **e testado**. `[~]` = parcial. `[ ]` = por fazer.

## Fase 1 — Auditoria
- [x] Análise do código, dados e riscos (`docs/AUDITORIA.md`)

## Fase 2 — Cloudflare Workers e D1
- [x] Worker com ficheiros estáticos e API na mesma origem
- [x] Migração SQL, índices e relações (testada em D1 local)
- [x] Queries parametrizadas, sem duplicação de registos
- [x] Validação no servidor, CSRF, cabeçalhos de segurança
- [~] Limite de pedidos (configurado; só se verifica na Cloudflare)
- [ ] Publicação real na conta Cloudflare (depende de ti: `CLOUDFLARE_SETUP.md`)

## Fase 3 — Autenticação e sincronização
- [x] Validação dos tokens do Access no servidor (testada com chaves simuladas)
- [ ] Access configurado: código por email, Google, só o teu email (painel Cloudflare)
- [x] Dados separados por utilizador; terminar sessão
- [x] Fila persistente, sincronização incremental, novas tentativas
- [x] Fusão de conflitos entre dispositivos
- [x] Indicador de estado, última sincronização e botão manual
- [x] Retomar o exercício interrompido noutro dispositivo

## Fase 4 — Migração e offline
- [x] Migração automática do `localStorage` na mesma origem
- [x] Importação que combina históricos, com validação e cópia prévia
- [x] Exportação em JSON e recuperação da última cópia automática
- [x] IndexedDB, funcionamento offline, aviso de nova versão
- [ ] Transferência automática do GitHub Pages para o Cloudflare (exige alterar a versão em produção; até lá usa Exportar/Importar)
- [ ] Testes em Android, iPhone e Windows reais; rever ícone "maskable"

## Fase 5 — Conteúdos (atual → meta)
Antes de escrever conteúdos: separar os ficheiros por categoria sem mudar os IDs numéricos dos cenários.

| Conteúdo | Atual | Meta |
|---|---|---|
| Cenários | 138 | 300 |
| Interações de diálogo | 480 | 1500 |
| Palavras e expressões | 602 | 2000 |
| Exercícios de compreensão oral (mensagens) | 66 | 150 |
| Perguntas de compreensão | 162 | 500 |
| Construção de frases (interações reutilizadas) | 480 | 500 |
| Ditado (interações reutilizadas) | 480 | 200 ✔ |
| Situações anormais/emergência | 26 cenários de categoria "emergency" | 100 |

- [~] Ficheiros por categoria (os lotes novos sim, em `conteudos/`; os 108 antigos ainda não)
- [x] Lote 1: 30 cenários de compreensão oral, aviação em linguagem simples e quotidiano
- [ ] Restantes categorias, em lotes revistos

## Fase 6 — Aprendizagem adaptativa
- [~] Resultado de cada interação já é guardado (base para detetar erros)
- [x] Repetição espaçada (3, 7, 14 dias) e revisão diária (`revisoes.js`)
- [x] Sessões de 15/30/45/60 minutos (20 a 80 exercícios)
- [ ] Datas de revisão próprias para as palavras (hoje: palavras guardadas e não dominadas)
- [ ] Níveis A1–C1 e competências ICAO (sem certificação)

## Fase 7 — Estatísticas
- [ ] Dashboard (tempo, semanas, competências, calendário)
- [ ] Data da viagem e contagem decrescente

## Fase 8 — Testes, documentação e publicação
- [x] Testes: dados, fusão, API, dois dispositivos em browser
- [x] Documentação da infraestrutura
- [x] Passagem para o `main` / GitHub Pages (autorizada)
- [ ] Guia final depois de validar na Cloudflare

## Simulação em conversa

- [x] Cenário, contexto e conversa em balões, com guião quando não há IA (`conversa.js`).
- [x] Endpoint `POST /api/chat` (Workers AI, quota gratuita diária), testado com um modelo simulado.
- [ ] Confirmar os modelos com a IA verdadeira, depois de publicar, e medir o consumo de neurónios.
