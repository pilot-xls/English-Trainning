# Configurar a Cloudflare (cerca de 30 minutos)

```
GitHub (ramo) ──push──► Workers Builds ──► Worker + ficheiros ──► D1
Telemóvel/PC ──► Access (login) ──► Aplicação + /api
```

## Custos
Workers, D1 e Access têm plano gratuito, suficiente para uso pessoal.
**Atenção:** ao ativar o Zero Trust, a Cloudflare pede um **método de pagamento mesmo no plano Free** (não cobra).
Não mudes para planos pagos. Limites gratuitos: 100 000 pedidos à API/dia; D1: 100 000 linhas escritas/dia.

## 1. Criar a base de dados
1. [dash.cloudflare.com](https://dash.cloudflare.com) → **Storage & Databases → D1 SQL Database → Create**.
2. Nome: `cleared-english`. Cria e copia o **Database ID**.

## 2. Colocar o ID no projeto
No GitHub, **no ramo `claude/quirky-maxwell-zz7nck`**, abre `wrangler.jsonc`, carrega no lápis,
substitui `00000000-0000-0000-0000-000000000000` pelo teu ID e faz commit. O ID não é secreto.

## 3. Ligar o GitHub (publicação automática)
1. **Workers & Pages → Create application → GitHub** e autoriza o repositório `English-Trainning`.
2. Configura:
   - Nome do projeto: `cleared-for-english` (tem de ser igual ao do `wrangler.jsonc`)
   - Ramo de produção: `claude/quirky-maxwell-zz7nck` (durante os testes)
   - Build command: vazio
   - Deploy command: `npm run deploy`
   - **Desativa** as builds de outros ramos (as pré-visualizações usariam a mesma base de dados).
3. Se o formulário não deixar escolher o ramo, muda depois em **Settings → Builds → Branch control**.
   Se a Cloudflare abrir sozinha um pull request de configuração, **não o aceites**.

## 4. Dar permissão ao D1 (sem isto a primeira publicação falha)
1. Ícone do perfil → **My Profile → API Tokens**.
2. Edita o token criado pelo Workers Builds e acrescenta **Account · D1 · Edit**. Guarda.
3. No Worker, abre o histórico de builds e repete a publicação.

Até terminares o passo 6, a aplicação abre mas a API recusa todos os pedidos (é intencional).

## 5. Ativar o Zero Trust e os métodos de login
1. No menu, **Zero Trust**: escolhe um nome de equipa e o plano **Free** (pede o pagamento, não cobra).
2. **Zero Trust → Integrations → Identity providers → Add new → One-time PIN**.
3. Google (opcional, pode ficar para depois): **Add new → Google**. Precisas de um "OAuth client" na
   [consola Google Cloud](https://console.cloud.google.com), com:
   - Authorized JavaScript origins: `https://A-TUA-EQUIPA.cloudflareaccess.com`
   - Redirect URI: `https://A-TUA-EQUIPA.cloudflareaccess.com/cdn-cgi/access/callback`

   O *Client secret* cola-se **apenas** no painel da Cloudflare.

## 6. Proteger a aplicação
1. **Workers & Pages → cleared-for-english → Access → Protect this Worker behind Access → All traffic**.
2. Depois edita a aplicação criada em **Zero Trust → Access controls → Applications**:
   - Política **Allow → Include → Emails →** o teu email (remove outras regras mais abertas).
   - Métodos de login: One-time PIN (e Google).
   - Duração da sessão: 1 month.
3. Em **Additional settings**, copia o **Application Audience (AUD) Tag**.
4. No Worker → **Settings → Variables and Secrets**, acrescenta (tipo *Secret*):

| Nome | Valor |
|---|---|
| `TEAM_DOMAIN` | `https://A-TUA-EQUIPA.cloudflareaccess.com` |
| `POLICY_AUD` | o AUD copiado |
| `ALLOWED_EMAILS` | o teu email (segunda barreira) |

## 7. Confirmar
1. Abre `https://cleared-for-english.O-TEU-SUBDOMINIO.workers.dev` numa janela privada: deve pedir login.
2. Depois de entrar, o ponto no topo fica verde ("Sincronizado").
3. Treina no computador, abre no telemóvel e confirma que aparece.

## Adicionar utilizadores
Acrescenta o email à política do Access **e** a `ALLOWED_EMAILS`. Cada email tem dados separados.

## Publicação automática e produção
Cada commit no ramo de produção publica sozinho e aplica as migrações novas.
Quando tudo estiver validado, e **só com a tua decisão**: junta o ramo ao `main` e muda o ramo de produção
para `main`. O GitHub Pages continua a funcionar em modo local, sem sincronização.

## Problemas comuns
| Sintoma | Solução |
|---|---|
| Build falha com erro de autorização no D1 | passo 4 |
| Build falha com `database_id` inválido | passo 2 |
| "Iniciar sessão" não desaparece | confirma `TEAM_DOMAIN`, `POLICY_AUD` e `ALLOWED_EMAILS` |
| Email com código não chega | o teu email tem de estar na política; vê o spam (`noreply@notify.cloudflare.com`) |

## Testar no teu computador (opcional)
```bash
npm install
cp .dev.vars.example .dev.vars
npm run dev
```
