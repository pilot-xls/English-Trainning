// Prepara a pasta "dist" com apenas os ficheiros públicos (nada de testes, SQL ou código do servidor).
// A versão da cache do service worker é calculada a partir do conteúdo, por isso cada alteração gera uma atualização.
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const files = ['index.html', 'style.css', 'content.js', 'expansion.js', 'immersion.js',
  'conteudos/base.js', 'conteudos/lote01-aviacao.js', 'conteudos/lote01-emergencias.js', 'conteudos/lote01-briefings.js', 'conteudos/lote01-quotidiano.js',
  'audio/indice.js', 'gravacoes.js', 'voice.js', 'revisoes.js', 'practice.js',
  'sync-core.js', 'conversa.js', 'app.js', 'sync.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', '_headers'];

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist);
const hash = createHash('sha256');
for (const file of files) {
  hash.update(readFileSync(join(root, file)));
  mkdirSync(dirname(join(dist, file)), { recursive: true });
  cpSync(join(root, file), join(dist, file));
}
// As gravações são copiadas à parte: o nome de cada uma já identifica o seu texto.
for (const voice of ['bf_emma', 'bm_george']) cpSync(join(root, 'audio', voice), join(dist, 'audio', voice), { recursive: true });
const sw = readFileSync(join(root, 'sw.js'), 'utf8');
hash.update(sw);
writeFileSync(join(dist, 'sw.js'), sw.replace(/PREFIX\+'v[^']*'/, `PREFIX+'${hash.digest('hex').slice(0, 12)}'`));
console.log('dist/ preparado com ' + (files.length + 1) + ' ficheiros.');
