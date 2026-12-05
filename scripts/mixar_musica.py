#!/usr/bin/env python3
"""Mistura a trilha no vídeo: alinha as batidas aos cortes, aplica ducking sob a voz e fades.
Uso: mixar_musica.py TRILHA.mp3 SAIDA.mp4 [duracao]   (sem duracao = vídeo inteiro de áudio v8 e vídeo v8)"""
import json, subprocess, sys, os
BASE = os.path.dirname(os.path.abspath(__file__))
HF = os.path.join(BASE, 'hf')
V8 = os.path.join(BASE, '..', '..', '05-final', 'Fast Massagem Parauapebas - Reels v8 audio tratado.mp4')
VOZ = os.path.join(HF, 'assets/audio/treated/IMG_4474_tratado_cortes.wav')
# momentos visuais (tempo do vídeo final) com peso: cortes de B-roll e zooms valem mais
EVENTOS = [(2.40, 1), (3.60, 1), (7.45, 3), (9.65, 2), (10.90, 3), (13.20, 3), (13.73, 1), (17.57, 1), (18.50, 3), (20.47, 1),
           (21.90, 3), (26.90, 3), (29.07, 3), (34.63, 3), (37.23, 2), (38.73, 1), (43.63, 2), (45.87, 3), (47.97, 3),
           (52.90, 1), (56.50, 1), (61.40, 1)]

def beats_of(path):
    env = dict(os.environ, PATH=os.path.expanduser('~/.local/node/bin') + ':/opt/homebrew/bin:' + os.environ['PATH'])
    out = subprocess.run(['node', os.path.expanduser('~/.claude/skills/hyperframes/scripts/plugin-cli.mjs'), 'beats', os.path.abspath(path), '--json'],
                         capture_output=True, text=True, cwd=HF, env=env).stdout
    d = json.loads(out[out.index('{'):])
    return d['bpm'], d['beatTimes']

def melhor_inicio(beats, limite=63.0):
    """Início (s) dentro da música que faz mais batidas caírem nos cortes (±60 ms)."""
    best = (-1, 0.0)
    m0 = 0.0
    while m0 <= 12.0:
        score = 0
        for t, w in EVENTOS:
            tm = t + m0
            nearest = min(abs(b - tm) for b in beats if abs(b - tm) < 1.0) if any(abs(b - tm) < 1.0 for b in beats) else 1
            if nearest <= 0.06:
                score += w
        if score > best[0]:
            best = (score, m0)
        m0 += 0.01
    return best

if __name__ == '__main__':
    trilha, saida = sys.argv[1], sys.argv[2]
    dur = float(sys.argv[3]) if len(sys.argv) > 3 else 63.1
    bpm, beats = beats_of(trilha)
    score, m0 = melhor_inicio(beats)
    total = sum(w for _, w in EVENTOS)
    print(f'BPM {bpm} | início na música {m0:.2f}s | batidas nos cortes: {score}/{total} (peso)')
    LUFS = os.environ.get('MUSICA_LUFS', '-22'); RATIO = os.environ.get('DUCK_RATIO', '4'); THR = os.environ.get('DUCK_THR', '0.04')
    fade_out_start = max(0.5, dur - 1.6)
    fc = (f"[1:a]atrim=start={m0:.3f},asetpts=PTS-STARTPTS,atrim=0:{dur:.2f},aformat=sample_fmts=fltp:channel_layouts=stereo,"
          f"loudnorm=I={LUFS}:TP=-4:LRA=7,afade=t=in:st=0:d=0.6,afade=t=out:st={fade_out_start:.2f}:d=1.5[mus];"
          f"[2:a]atrim=0:{dur:.2f},asetpts=PTS-STARTPTS,aformat=channel_layouts=stereo[voz];"
          f"[mus][voz]sidechaincompress=threshold={THR}:ratio={RATIO}:attack=15:release=500:makeup=1:level_sc=1[duck];"
          f"[0:a]atrim=0:{dur:.2f},asetpts=PTS-STARTPTS[orig];[orig][duck]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.84:level=disabled[a]")
    cmd = ['ffmpeg', '-y', '-loglevel', 'error', '-t', str(dur), '-i', V8, '-i', trilha, '-i', VOZ,
           '-filter_complex', fc, '-map', '0:v:0', '-map', '[a]', '-t', str(dur), '-c:v', *(['copy'] if len(sys.argv) <= 3 else ['libx264', '-crf', '22', '-preset', 'fast', '-pix_fmt', 'yuv420p']), '-c:a', 'aac', '-b:a', '192k', saida]
    subprocess.run(cmd, check=True)
    print('ok', saida)
