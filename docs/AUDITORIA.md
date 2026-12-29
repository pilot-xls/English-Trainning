# Auditoria da versão 3 (antes das alterações)

```
index.html
  └─ content.js → expansion.js → immersion.js → practice.js → app.js
                  (conteúdos)                   (compreensão)  (motor)
app.js ──► localStorage["cleared-english-v1"]
sw.js  ──► cache de todos os ficheiros
```

**Dados guardados:** `start`, `history[{lesson,mode,date,score,minutes}]`, `completed[0..55]`,
`saved[palavra]`, `mastered[palavra]`, `rate`, `showTranslation`, `name`, `planVersion`, `legacyDays`.

| Problema encontrado | Consequência | Estado |
|---|---|---|
| Treinos sem identificador | impossível juntar dispositivos sem duplicar | resolvido (ID estável) |
| Importação substituía tudo | risco de perder histórico | resolvido (combina) |
| Sessão a meio só em memória | perdia-se ao fechar | resolvido |
| Dados ilegíveis eram substituídos | perda silenciosa | resolvido (guardados à parte) |
| Service worker atualizava sem avisar | versões misturadas | resolvido (aviso) |
| Cenários identificados pela posição | reordenar estraga o histórico | manter regra: só acrescentar |
| Construção de frases e ditado reutilizam os diálogos | menos variedade | fase 5 |
