#!/usr/bin/env python3
"""Prepara os B-rolls: recorta o trecho, enquadra em 1080x1920 (ou 1080x960 no split), 30 fps,
aplica a mesma direção de cor do vídeo principal (curva + saturação) e a camada preta de 20%."""
import subprocess, os, json
BASE = os.path.dirname(os.path.abspath(__file__))
D = os.path.join(BASE, 'hf/assets/broll/stock')
BROLL = json.load(open(os.path.join(BASE, 'broll_plano.json')))
COR = ("curves=master='0/0 0.12/0.085 0.25/0.205 0.5/0.52 0.81/0.865 0.95/0.985 1/1',eq=saturation=1.12,"
       "format=yuv420p,lutyuv=y='16+(val-16)*0.8':u='128+(val-128)*0.8':v='128+(val-128)*0.8'")
for b in BROLL:
    w, h = (1080, 960) if b['layout'] == 'split' else (1080, 1920)
    dur = round(b['fim'] - b['ini'] + 0.3, 3)
    g = b.get("gamma", 1.0)
    vf = f"scale={w}:{h}:force_original_aspect_ratio=increase:flags=lanczos,crop={w}:{h},fps=30,eq=gamma={g},{COR}"
    out = os.path.join(D, f"prep_{b['id']}.mp4")
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', str(b['corte']), '-t', str(dur), '-i', os.path.join(D, b['arquivo']),
                    '-an', '-vf', vf, '-c:v', 'libx264', '-crf', '15', '-g', '30', '-pix_fmt', 'yuv420p',
                    '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', out], check=True)
    print('ok', b['id'], f'{w}x{h}', dur, 's')
