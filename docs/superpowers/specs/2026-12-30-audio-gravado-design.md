# Áudio gravado com voz britânica

**Porquê:** no iPhone a app só recebe a voz "Daniel", que soa robótica.

**Objetivo:** ouvir todos os textos com uma voz natural, também sem ligação, sem custos.

## Abordagens consideradas
- **Gravar antecipadamente com o Kokoro** (escolhida): gratuito, licença Apache 2.0, qualidade aprovada por amostra.
- Deepgram Aura-2 na Cloudflare: pago acima da quota diária.
- Manter a voz do dispositivo: não resolve o problema.

## Decisões
- Duas vozes (`bf_emma`, `bm_george`), MP3 mono 32 kbps, um ficheiro por texto e por voz.
- Guardadas na primeira audição; botão para descarregar tudo.
- Sem gravação disponível, usa a voz do dispositivo.
- Ao acrescentar conteúdos, correr `scripts/gerar-audio.py`; o teste `tests/audio.test.cjs` falha se faltar alguma.
