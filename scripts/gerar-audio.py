"""Gera as gravações MP3 (modelo aberto Kokoro, licença Apache 2.0). Só grava o que falta.

Utilização:  python3 scripts/gerar-audio.py PASTA_DO_MODELO
Precisa de:  pip install kokoro-onnx soundfile   e do programa ffmpeg.
"""
import json, os, pathlib, subprocess, sys
from multiprocessing import Pool

RAIZ = pathlib.Path(__file__).resolve().parent.parent
VOZES = ('bf_emma', 'bm_george')
modelo = None


def iniciar(pasta):
    """Carrega o modelo uma vez por processo, com um só fio de execução."""
    global modelo
    import onnxruntime as ort
    from kokoro_onnx import Kokoro
    opcoes = ort.SessionOptions()
    opcoes.intra_op_num_threads = 1
    sessao = ort.InferenceSession(os.path.join(pasta, 'kokoro-v1.0.int8.onnx'), opcoes, providers=['CPUExecutionProvider'])
    modelo = Kokoro.from_session(sessao, os.path.join(pasta, 'voices-v1.0.bin'))


def gravar(tarefa):
    """Sintetiza um texto e converte-o para MP3 mono a 32 kbps."""
    voz, ident, texto = tarefa
    destino = RAIZ / 'audio' / voz / (ident + '.mp3')
    amostras, ritmo = modelo.create(texto, voice=voz, speed=0.95, lang='en-gb')
    provisorio = destino.with_suffix('.tmp')
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'f32le', '-ar', str(ritmo), '-ac', '1', '-i', '-',
                    '-b:a', '32k', '-f', 'mp3', str(provisorio)], input=amostras.astype('float32').tobytes(), check=True)
    provisorio.rename(destino)


def main():
    textos = json.loads(subprocess.check_output(['node', str(RAIZ / 'scripts/textos-audio.cjs')]))
    validos = {ident for ident, _ in textos}
    tarefas = []
    for voz in VOZES:
        pasta = RAIZ / 'audio' / voz
        pasta.mkdir(parents=True, exist_ok=True)
        # Apaga gravações de textos que já não existem.
        for ficheiro in pasta.iterdir():
            if ficheiro.suffix != '.mp3' or ficheiro.stem not in validos:
                ficheiro.unlink()
        tarefas += [(voz, i, t) for i, t in textos if not (pasta / (i + '.mp3')).exists()]
    print(len(tarefas), 'gravações em falta', flush=True)
    with Pool(os.cpu_count(), iniciar, (sys.argv[1],)) as grupo:
        for n, _ in enumerate(grupo.imap_unordered(gravar, tarefas), 1):
            if n % 200 == 0:
                print(n, 'feitas', flush=True)
    (RAIZ / 'audio/indice.js').write_text("// Gerado por scripts/gerar-audio.py: textos que têm gravação.\nwindow.AUDIO_INDICE='"
                                          + ' '.join(sorted(validos)) + "';\n", encoding='utf-8')
    print('concluído')


if __name__ == '__main__':
    main()
