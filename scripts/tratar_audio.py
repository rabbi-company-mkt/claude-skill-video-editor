#!/usr/bin/env python3
"""Tratamento da voz (FFmpeg): declip, rumble, ruído, EQ, de-esser, compressão, expansor de respiração, loudness.
Uso: tratar_audio.py ENTRADA.wav SAIDA.wav [inicio duracao]"""
import subprocess, sys
CHAIN = ",".join([
    "aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=mono",
    "adeclip=threshold=10:hsize=1000:method=a",          # repara os picos cortados (clipping)
    "volume=-6dB",                                         # folga para não clipar de novo
    "highpass=f=80:poles=2",                               # tira ronco/vento
    "anlmdn=s=6:p=0.002:m=15",                             # redução de ruído de fundo (non-local means)
    "agate=threshold=0.007:ratio=2.5:range=0.3:attack=6:release=260",  # suaviza respirações e ambiente entre as palavras
    "equalizer=f=250:t=q:w=1.0:g=-2.5",                    # menos 'caixa'/reverberação grave
    "equalizer=f=3000:t=q:w=0.9:g=2.5",                    # presença e clareza
    "equalizer=f=8500:t=h:w=1:g=1.5",                      # ar
    "deesser=i=0.4:m=0.5:f=0.5:s=o",                       # controla sibilância
    "acompressor=threshold=-22dB:ratio=2.5:attack=10:release=150:makeup=2:knee=4",
    "alimiter=limit=0.89:attack=3:release=60",
    "loudnorm=I=-16:TP=-1.5:LRA=7",
])
if __name__ == '__main__':
    src, dst = sys.argv[1], sys.argv[2]
    cut = ['-ss', sys.argv[3], '-t', sys.argv[4]] if len(sys.argv) > 4 else []
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *cut, '-i', src, '-af', CHAIN, '-ar', '48000', '-ac', '1', '-c:a', 'pcm_s24le', dst], check=True)
    print('ok', dst)
