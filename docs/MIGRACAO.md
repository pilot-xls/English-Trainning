# Trazer o progresso da aplicação antiga

O navegador não deixa um endereço ler os dados de outro (`github.io` e `workers.dev` são origens
diferentes), por isso a transferência faz-se com um ficheiro:

```
App antiga ─► Exportar (.json) ─► App nova ─► Importar ─► combina ─► sincroniza
```

1. Em https://pilot-xls.github.io/English-Trainning/#settings toca em **Exportar**.
2. Na aplicação nova (já com sessão iniciada): **Definições → Importar** e escolhe o ficheiro.
3. Confirma a mensagem "Importação concluída: N treinos novos" e o número em **Progresso**.
4. Repete em cada dispositivo que tenha progresso diferente. Importar duas vezes não duplica.

- Nada é apagado na aplicação antiga. Não a removas antes de confirmar.
- Antes de importar é criada uma cópia automática.
- O ficheiro tem o teu histórico: não o coloques no GitHub.
- Caso raro: dois treinos feitos em separado, no mesmo dia, com o mesmo cenário, modo, nota e duração,
  contam como um só.
