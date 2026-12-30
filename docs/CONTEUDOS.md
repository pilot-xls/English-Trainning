# Adicionar conteúdos

O identificador de um cenário é a sua posição na biblioteca, por isso **um ficheiro publicado não muda
de número de cenários nem de ordem** (podes corrigir textos).

1. Cria um ficheiro novo, por exemplo `conteudos/lote02-aviacao.js`, no formato de `conteudos/base.js`.
2. Carrega-o **depois de todos os outros** em `index.html`, `sw.js` (ASSETS), `scripts/build.mjs`
   e na lista de `tests/smoke.test.cjs`.
3. No teste, atualiza as contagens e acrescenta a impressão digital do novo lote. Corre `npm test`.
4. No GitHub Pages, aumenta a versão em `sw.js` (no Cloudflare é automática).

Exercícios aeronáuticos são treino linguístico: não inventes procedimentos nem fraseologia.
Referência: [CAA CAP 413](https://www.caa.co.uk/data-and-publications/publications/documents/content/cap-413/).

## Gravar o áudio dos conteúdos novos
Depois de criares o lote, grava os textos novos (só os que faltam) e corre os testes:

```bash
pip install kokoro-onnx soundfile
python3 scripts/gerar-audio.py PASTA_DO_MODELO
```

`PASTA_DO_MODELO` tem os ficheiros `kokoro-v1.0.int8.onnx` e `voices-v1.0.bin`, disponíveis em
https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0. É preciso ter o `ffmpeg`.
