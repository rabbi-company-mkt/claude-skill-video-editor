#!/usr/bin/env python3
"""Exporta os dados aprovados (cortes, legendas, destaques, zoom, B-roll, SFX, ducking) do pipeline HyperFrames
para arquivos TypeScript do projeto Remotion, para que cada parte possa ser editada individualmente."""
import importlib.util, json, math, os, re, struct, subprocess, sys

BASE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(BASE, '..', 'fast-massagem-remotion', 'src', 'data')
os.makedirs(OUT, exist_ok=True)

spec = importlib.util.spec_from_file_location('gc', os.path.join(BASE, 'gerar_composicao.py'))
gc = importlib.util.module_from_spec(spec)
spec.loader.exec_module(gc)          # (regera hf/ com o mesmo conteúdo, sem efeitos colaterais)

FPS = 30
R = lambda x: round(x, 3)


def write(name, header, obj):
    with open(os.path.join(OUT, name), 'w') as f:
        f.write(header + '\nexport const ' + obj[0] + ' = ' + json.dumps(obj[1], ensure_ascii=False, indent=1) + ' as const;\n')


# ------------------------------------------------------------------ cortes
cortes = [{'ini': R(a), 'fim': R(b), 'saida': R(o)} for a, b, o in gc.segs]
write('cortes.ts', '// Trechos mantidos do vídeo original (segundos). Remove silêncios maiores que 0,25 s.', ('CORTES', cortes))

# ------------------------------------------------------------------ legendas (palavra por palavra)
leg = []
for i, (a, b, t) in enumerate(gc.words):
    txt = t.replace(',', '').replace('.', '').replace(';', '').replace(':', '')
    s = gc.out(a)
    e = min(gc.out(a) + (b - a), gc.TOTAL)
    if e - s <= 0.02:
        continue
    if any(s < wb and e > wa for wa, wb in gc.HL_WIN):     # some durante os destaques
        continue
    in_split = any(x['layout'] == 'split' and x['ini'] <= s < x['fim'] for x in gc.BROLL)
    leg.append({'texto': txt, 'ini': R(s), 'fim': R(e), 'tamanho': gc.fit(txt, 700, 72, 0.56), 'topo': 860 if in_split else 1090})
write('legendas.ts', '// Legendas palavra por palavra (tempo do vídeo final). Intelo ExtraBold, branco.', ('LEGENDAS', leg))

# ------------------------------------------------------------------ destaques
dest = []
for h, s, e in gc.hl_windows():
    hid, _, _, depth, icon, lines, drift = h
    hh = (130 if icon else 0) + sum(l[1] for l in lines) + 8 * (len(lines) - 1)
    top = int(gc.CENTER_OVERRIDE.get(hid, gc.CENTER_Y[depth]) - hh / 2)
    ls = []
    for ln in lines:
        txt, sz, an = ln[0], ln[1], ln[2]
        f = min(sz, int((780 if depth == 'behind' else 840) / (len(txt) * gc.KW)))
        ls.append({'texto': txt, 'tamanho': f, 'animacao': an})
    dest.append({'id': hid, 'ini': R(s), 'fim': R(e), 'profundidade': depth, 'icone': icon, 'linhas': ls, 'deriva': drift, 'topo': top})
write('destaques.ts', '// Textos em destaque (Hagmolya, branco). profundidade: "front" = na frente das pessoas, "behind" = atrás.', ('DESTAQUES', dest))

# ------------------------------------------------------------------ câmera (zoom e split)
tw = []
for sa, sb, sc, (px, py), din, dout in gc.ZOOMS:
    s, e = gc.out(sa), gc.out(sb)
    x, y = (1 - sc) * (px - 540), (1 - sc) * (py - 960)
    if din == 0:
        tw.append({'t': 0, 'dur': 0, 'escala': sc, 'x': R(x), 'y': R(y), 'ease': 'set'})
    else:
        tw.append({'t': R(s), 'dur': din, 'escala': sc, 'x': R(x), 'y': R(y), 'ease': 'out3'})
    if dout:
        tw.append({'t': R(max(e, s + din)), 'dur': dout, 'escala': 1, 'x': 0, 'y': 0, 'ease': 'inout2'})
for b in gc.BROLL:
    if b['layout'] == 'split':
        tw.append({'t': R(b['ini']), 'dur': 0, 'escala': 1, 'x': 0, 'y': 440, 'ease': 'set'})
        tw.append({'t': R(b['fim']), 'dur': 0, 'escala': 1, 'x': 0, 'y': 0, 'ease': 'set'})
tw.sort(key=lambda d: (d['t'], d['dur']))
write('camera.ts', '// Zoom e movimento de câmera. ease: out3 = saída suave, inout2 = entra e sai suave, set = salto instantâneo.', ('CAMERA', tw))

# ------------------------------------------------------------------ recortes das pessoas (texto atrás)
mattes = [{'arquivo': f'matte/m{k}.webm', 'ini': R(a), 'fim': R(b)} for k, (a, b) in enumerate(gc.MATTES)]
write('mattes.ts', '// Recortes das pessoas (WebM com transparência) que ficam à frente dos textos "atrás".', ('MATTES', mattes))

# ------------------------------------------------------------------ B-roll
broll = [{'id': b['id'], 'arquivo': f"broll/prep_{b['id']}.mp4", 'ini': b['ini'], 'fim': b['fim'], 'layout': b['layout']} for b in gc.BROLL]
write('broll.ts', '// Cenas complementares (Pexels, licença gratuita comercial). layout: full = tela cheia, split = dividida.', ('BROLL', broll))

# ------------------------------------------------------------------ SFX e ambiências
sfx = []
items = [(gc.out(t), n, tg, dm) for t, n, tg, dm in gc.SFX] + list(gc.SFX_OUT)
for to, name, target, dmax in items:
    peak_t, peak_db = gc.PEAK[name]
    vol = min(1.0, 10 ** ((target - peak_db) / 20))
    start = to + 1 / 30 - peak_t
    mstart = 0.0
    if start < 0:
        mstart, start = -start, 0.0
    d = min(gc._fdur(name) - mstart, dmax if dmax else 99)
    sfx.append({'arquivo': f'sfx/{name}.mp3', 'ini': R(start), 'dur': R(d), 'cortaInicio': R(mstart), 'volume': R(vol), 'tipo': 'sfx'})
for a, b, name, target in gc.AMB:
    peak_t, peak_db = gc.PEAK[name]
    vol = min(1.0, 10 ** ((target - peak_db) / 20))
    sfx.append({'arquivo': f'sfx/{name}.mp3', 'ini': R(a), 'dur': R(min(gc._fdur(name), b - a + 0.2)), 'cortaInicio': 0, 'volume': R(vol), 'tipo': 'ambiencia'})
write('sfx.ts', '// Efeitos sonoros (ElevenLabs) e ambiências. Pico do efeito 1 quadro depois da imagem.', ('SFX', sfx))

# ------------------------------------------------------------------ trilha + ducking
MUSIC = os.path.join(BASE, 'hf/assets/audio/music/mixkit_rising_forest_471.mp3')
VOZ = os.path.join(BASE, 'hf/assets/audio/treated/IMG_4474_tratado_cortes.wav')
INI_MUSICA = 0.40
lufs = subprocess.run(['ffmpeg', '-hide_banner', '-ss', str(INI_MUSICA), '-t', '63.1', '-i', MUSIC, '-af', 'ebur128', '-f', 'null', '-'],
                      capture_output=True, text=True).stderr
medido = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', lufs)[-1])
ganho_db = -22 - medido                      # trilha em -22 LUFS (antes do ducking)
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', VOZ, '-f', 's16le', '-ac', '1', '-ar', '16000', '-'], capture_output=True).stdout
n = len(raw) // 2
s16 = struct.unpack('<%dh' % n, raw[:n * 2])
w = 16000 // FPS
voz_db = [20 * math.log10(max(math.sqrt(sum(v * v for v in s16[i:i + w]) / w), 1) / 32768) for i in range(0, n - w, w)]
frames = int(round(gc.TOTAL * FPS))
ativ, y = [], 0.0
atk, rel = 1 - math.exp(-1 / (0.015 * FPS)), 1 - math.exp(-1 / (0.5 * FPS))
for f in range(frames):
    alvo = 1.0 if (f < len(voz_db) and voz_db[f] > -42) else 0.0
    y += (atk if alvo > y else rel) * (alvo - y)
    ativ.append(y)
DUCK_DB = -8.0
curva = [round(ganho_db + DUCK_DB * a, 2) for a in ativ]
write('musica.ts', '// Trilha: Rising Forest (Mixkit). curvaDb = ganho em dB por quadro (já inclui ducking sob a voz).',
      ('MUSICA', {'arquivo': 'music/mixkit_rising_forest_471.mp3', 'iniNaMusica': INI_MUSICA, 'fadeIn': 0.6, 'fadeOut': 1.5, 'curvaDb': curva}))
print('ok: cortes', len(cortes), '| legendas', len(leg), '| destaques', len(dest), '| camera', len(tw), '| mattes', len(mattes),
      '| broll', len(broll), '| sfx', len(sfx), '| quadros', frames, '| ganho musica %.1f dB' % ganho_db)
