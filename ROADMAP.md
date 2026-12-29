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
| Cenários | 108 | 300 |
| Interações de diálogo | 360 | 1500 |
| Palavras e expressões | 466 | 2000 |
| Exercícios de compreensão oral (mensagens) | 36 | 150 |
| Perguntas de compreensão | 72 | 500 |
| Construção de frases (interações reutilizadas) | 360 | 500 |
| Ditado (interações reutilizadas) | 360 | 200 ✔ |
| Situações anormais/emergência | por recontar | 100 |

- [ ] Modularizar os ficheiros por categoria
- [ ] Lote 1: compreensão oral e ATC em linguagem simples (prioridade para a viagem)
- [ ] Restantes categorias, em lotes revistos

## Fase 6 — Aprendizagem adaptativa
- [~] Resultado de cada interação já é guardado (base para detetar erros)
- [ ] Repetição espaçada e revisões diárias
- [ ] Sessões de 15/30/45/60 minutos
- [ ] Níveis A1–C1 e competências ICAO (sem certificação)

## Fase 7 — Estatísticas
- [ ] Dashboard (tempo, semanas, competências, calendário)
- [ ] Data da viagem e contagem decrescente

## Fase 8 — Testes, documentação e publicação
- [x] Testes: dados, fusão, API, dois dispositivos em browser
- [x] Documentação da infraestrutura
- [ ] Guia final e passagem para produção (só com a tua autorização)
