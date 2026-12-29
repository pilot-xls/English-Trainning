# Ponto de continuação

**Ramo de trabalho:** `claude/quirky-maxwell-zz7nck`. O ramo `main` (GitHub Pages) não foi alterado.

## Feito
Fases 1–4 em código, com testes locais. Ver `ROADMAP.md`.

## Próximos passos, por ordem
1. Seguir `CLOUDFLARE_SETUP.md` e validar login e sincronização no endereço real.
2. Testar no telemóvel (instalação, voz, offline, atualização).
3. Importar o progresso da aplicação antiga (`docs/MIGRACAO.md`).
4. Fase 5: lote 1 feito (`conteudos/`). Faltam os lotes seguintes (ver tabela no `ROADMAP.md`).
5. Fases 6 e 7. A repetição espaçada precisa de uma migração nova (`migrations/0002_…sql`).
   Nunca editar `0001_inicial.sql` depois de aplicada.

## Notas técnicas
- `sync-core.js` é a fonte das regras de fusão; o SQL em `src/worker/index.mjs` repete-as.
- Os cenários são identificados pela posição (0, 1, 2…): lotes novos em ficheiros novos, carregados no fim.
- Ficheiros novos da aplicação: juntar em `index.html`, `sw.js` (ASSETS) e `scripts/build.mjs`.
