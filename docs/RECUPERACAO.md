# Recuperar dados

| Situação | O que fazer |
|---|---|
| Repus ou importei por engano | **Definições → Recuperar cópia automática** (última antes da operação) |
| Perdi ou troquei de telemóvel | Abre a aplicação nova e inicia sessão: os dados vêm do servidor |
| Tenho um ficheiro exportado | **Definições → Importar** |
| A base de dados ficou errada | D1 **Time Travel**: repõe até 7 dias atrás no plano gratuito |

A recuperação junta a cópia ao estado atual; não remove o que foi feito depois.
A reposição de progresso só oculta os registos: continuam na base de dados.

## Time Travel (último recurso: substitui a base de dados)
```bash
npx wrangler d1 time-travel info cleared-english
```
```bash
npx wrangler d1 time-travel restore cleared-english --timestamp="2026-12-20T12:00:00Z"
```
Faz primeiro uma exportação em JSON a partir da aplicação. Os dispositivos só voltam a enviar
dados já sincronizados se importares essa cópia.
