/* AUTENTICAÇÃO
   O Cloudflare Access faz o início de sessão; aqui confirmamos no servidor que o token é autêntico.
   Com ficheiros estáticos o Worker não recebe "ctx.access", por isso validamos o JWT manualmente. */

let keyCache = { url: '', keys: [], until: 0 };

const decode = part => Uint8Array.from(atob(part.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const decodeJSON = part => JSON.parse(new TextDecoder().decode(decode(part)));

// Obtém as chaves públicas da equipa (mudam periodicamente, por isso ficam em cache só 1 hora).
async function publicKeys(team, force) {
  const url = team + '/cdn-cgi/access/certs';
  if (!force && keyCache.url === url && Date.now() < keyCache.until) return keyCache.keys;
  const response = await fetch(url);
  if (!response.ok) throw new Error('Não foi possível obter as chaves do Access');
  const { keys } = await response.json();
  keyCache = { url, keys, until: Date.now() + 3600000 };
  return keys;
}

// Valida assinatura, emissor, destinatário (AUD) e validade. Devolve o email ou null.
export async function verifyToken(token, team, audience) {
  try {
    const [head, body, signature] = token.split('.');
    const header = decodeJSON(head), claims = decodeJSON(body);
    if (header.alg !== 'RS256') return null;
    let jwk = (await publicKeys(team)).find(k => k.kid === header.kid);
    if (!jwk) jwk = (await publicKeys(team, true)).find(k => k.kid === header.kid);
    if (!jwk) return null;
    const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
    const valid = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, decode(signature), new TextEncoder().encode(head + '.' + body));
    const now = Date.now() / 1000;
    const audiences = [].concat(claims.aud);
    if (!valid || claims.iss !== team || !audiences.includes(audience) || !(claims.exp > now) || (claims.nbf && claims.nbf > now + 60)) return null;
    return typeof claims.email === 'string' && claims.email ? claims.email.toLowerCase() : null;
  } catch (error) {
    console.error('Token recusado', error.message);
    return null;
  }
}

// Identifica o utilizador de um pedido. Sem configuração completa, recusa tudo (falha fechada).
export async function identify(request, env) {
  const host = new URL(request.url).hostname;
  // Apenas para desenvolvimento no próprio computador (ficheiro .dev.vars, nunca publicado).
  if (env.DEV_USER_EMAIL && (host === 'localhost' || host === '127.0.0.1')) return env.DEV_USER_EMAIL.toLowerCase();
  const token = request.headers.get('Cf-Access-Jwt-Assertion');
  if (!token || !env.TEAM_DOMAIN || !env.POLICY_AUD) return null;
  const email = await verifyToken(token, env.TEAM_DOMAIN.replace(/\/$/, ''), env.POLICY_AUD);
  // Segunda barreira opcional: lista de emails autorizados, separados por vírgulas.
  if (email && env.ALLOWED_EMAILS) {
    const allowed = env.ALLOWED_EMAILS.toLowerCase().split(',').map(e => e.trim());
    if (!allowed.includes(email)) return null;
  }
  return email;
}
