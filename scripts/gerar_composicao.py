#!/usr/bin/env python3
"""Gera index.html e compositions/*.html do projeto HyperFrames a partir do plano aprovado.
Eventos são definidos em tempo da FONTE (original) e mapeados para o tempo de saída pelos cortes."""
import json, math, os, subprocess, struct

BASE = os.path.dirname(os.path.abspath(__file__))
HF = os.path.join(BASE, 'hf')
segs = json.load(open(os.path.join(BASE, 'cortes.json')))  # [src_ini, src_fim, saida_ini]
TOTAL = round(segs[-1][2] + segs[-1][1] - segs[-1][0], 3)


def out(t):
    for a, b, o in segs:
        if a - 1e-6 <= t <= b + 1e-6:
            return o + t - a
    for a, b, o in segs:
        if a > t:
            return o
    return TOTAL


# ----------------------------------------------------------------- ZOOMS
MAN = (690, 600)      # rosto do apresentador (1080x1920)
WOMAN = (360, 700)    # rosto da Uenice
BOTH = (540, 650)
# (src_ini, src_fim, escala, ponto, dur_in, dur_out)
ZOOMS = [
    (0.0, 2.4, 1.18, BOTH, 0.0, 0.6),
    (14.26, 17.3, 1.15, WOMAN, 0.45, 0.5),
    (29.9, 31.3, 1.22, MAN, 0.35, 0.45),
    (45.2, 45.95, 1.25, MAN, 0.25, 0.4),
    (46.9, 49.0, 1.20, MAN, 0.4, 0.5),
    (55.3, 57.8, 1.15, WOMAN, 0.45, 0.5),
    (59.0, 61.6, 1.12, WOMAN, 0.4, 0.5),
    (64.0, 65.7, 1.20, BOTH, 0.4, None),
]

# ----------------------------------------------------------------- DESTAQUES (texto grande)
# (id, src_ini, src_fim, profundidade, ícone, [(texto, tamanho, animação)], deriva)
HL = [
    ('h2', 3.60, 6.20, 'behind', None, [('Sábado e domingo', 96, 'slideUp'), ('28 e 29', 330, 'pop')], True),
    ('h3', 11.10, 13.20, 'front', None, [('Domingo', 66, 'slideUp'), ('5h', 170, 'zoom'), ('da manhã', 76, 'slideUp')], False),
    ('h4', 14.30, 17.30, 'front', 'sparkle', [('Fast Massagem', 150, 'pop')], False),
    ('h5', 18.40, 19.30, 'behind', None, [('Recovery', 260, 'zoom')], True),
    ('h6', 21.30, 22.60, 'front', None, [('Liberação', 150, 'slideL'), ('miofascial', 150, 'slideR')], False),
    ('h7', 29.90, 31.30, 'behind', None, [('Atletas de', 104, 'slideUp'), ('elite', 340, 'pop')], True),
    ('h8', 35.80, 38.40, 'front', 'bolt', [('Recovery', 160, 'slideUp'), ('após cada WOD', 96, 'slideUp')], False),
    ('h9', 39.90, 41.30, 'behind', None, [('Pacote', 310, 'zoom')], True),
    ('h10', 41.34, 42.50, 'front', None, [('Ou avulso', 170, 'slideR')], False),
    ('h11', 45.20, 46.60, 'behind', None, [('7 WODs', 340, 'pop')], True),
    ('h12', 47.70, 49.00, 'front', 'alert', [('WOD', 180, 'slideL'), ('surpresa!', 180, 'pop')], False),
    ('h13', 56.20, 57.80, 'front', 'phone', [('Me aciona', 160, 'slideL'), ('aqui', 200, 'pop')], False),
    ('h14', 59.10, 61.60, 'behind', None, [('Valor', 270, 'pop'), ('super em conta', 130, 'slideUp')], True),
]
CHAPTERS = [('a', 0.0, 19.0), ('b', 19.0, 45.5), ('c', 45.5, TOTAL)]
MATTE_MARGIN = 0.35

# ----------------------------------------------------------------- SFX
# (src_trigger, arquivo, alvo_pico_dBFS, dur_max)
SFX = [
    (2.40, 'whoosh_a', -15, 1.4), (3.60, 'pop_b', -13, None),
    (7.45, 'whoosh_b', -15, 1.4), (11.10, 'pop_a', -13, None), (14.26, 'whoosh_a', -15, 1.4),
    (18.40, 'pop_b', -13, None), (21.30, 'click', -15, None), (29.90, 'impact', -10, 1.0),
    (35.80, 'pop_b', -13, None), (39.90, 'pop_a', -13, None), (41.34, 'click', -15, None),
    (45.20, 'bass_hit', -11, 1.2), (47.70, 'riser', -14, 1.0), (47.70, 'impact', -10, 1.0),
    (55.30, 'whoosh_b', -15, 1.4), (59.10, 'ding', -14, 1.2), (64.00, 'whoosh_a', -15, 1.4),
]


BROLL = json.load(open(os.path.join(BASE, 'broll_plano.json')))
# whoosh extra na entrada do B3 (tempo de saída)
SFX_OUT = [(18.5, 'whoosh_a', -15, 1.4)]
# ambiências (início e fim em tempo de saída, arquivo, pico alvo em dBFS)
AMB = [(7.45, 9.65, 'amb_gym', -26), (10.9, 13.2, 'amb_dawn', -26), (26.9, 29.0, 'amb_gym', -26),
       (34.63, 37.23, 'massage_gun', -22), (45.87, 47.97, 'amb_gym', -26)]


def peak_info(name):
    """(tempo do pico em s, pico em dBFS) de um mp3."""
    p = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(HF, 'assets/sfx', name + '.mp3'),
                        '-f', 's16le', '-ac', '1', '-ar', '16000', '-'], capture_output=True).stdout
    n = len(p) // 2
    s = struct.unpack('<%dh' % n, p[:n * 2])
    m = max(range(n), key=lambda i: abs(s[i]))
    return m / 16000.0, 20 * math.log10(max(abs(s[m]), 1) / 32768.0)


PEAK = {n: peak_info(n) for n in set([x[1] for x in SFX] + [x[1] for x in SFX_OUT] + [x[2] for x in AMB])}

FONT_FACE = ("@font-face{font-family:'Intelo';src:url('assets/fonts/Intelo-ExtraBold.ttf');"
             "font-weight:800;font-style:normal;}")


def fit(text, maxw, base, k=0.66):
    return min(base, int(maxw / (max(len(text), 1) * k)))


# ----------------------------------------------------------------- ÍCONES (SVG simples, brancos)
def _svg(inner):
    return ('<svg viewBox="0 0 64 64" width="120" height="120" fill="none" stroke="#fff" stroke-width="5" '
            'stroke-linecap="round" stroke-linejoin="round">' + inner + '</svg>')


ICONS = {
    'alert': _svg('<circle cx="32" cy="32" r="26"/><path d="M32 17v20"/><circle cx="32" cy="47" r="1.5" fill="#fff"/>'),
    'calendar': _svg('<rect x="8" y="12" width="48" height="44" rx="7"/><path d="M8 26h48M20 6v12M44 6v12"/>'
                     '<circle cx="22" cy="39" r="2" fill="#fff"/><circle cx="32" cy="39" r="2" fill="#fff"/>'
                     '<circle cx="42" cy="39" r="2" fill="#fff"/><circle cx="22" cy="49" r="2" fill="#fff"/>'),
    'clock': _svg('<circle cx="32" cy="32" r="26"/><path d="M32 16v17l11 7"/>'),
    'sparkle': _svg('<path d="M32 5l7 20 20 7-20 7-7 20-7-20-20-7 20-7z"/>'),
    'bolt': _svg('<path d="M36 4L14 36h16l-4 24 24-34H34z"/>'),
    'star': _svg('<path d="M32 6l8 18 20 2-15 13 5 20-18-10-18 10 5-20L4 26l20-2z"/>'),
    'dumbbell': _svg('<path d="M14 32h36"/><rect x="6" y="22" width="8" height="20" rx="3"/><rect x="14" y="16" width="8" height="32" rx="3"/>'
                     '<rect x="42" y="16" width="8" height="32" rx="3"/><rect x="50" y="22" width="8" height="20" rx="3"/>'),
    'phone': _svg('<rect x="18" y="5" width="28" height="54" rx="7"/><path d="M28 50h8"/>'),
    'tag': _svg('<circle cx="32" cy="32" r="26"/><text x="32" y="44" font-size="34" text-anchor="middle" fill="#fff" '
                'stroke="none" font-family="Intelo">$</text>'),
}

ENTER = {
    'pop': ('{scale:0.7,opacity:0}', '{scale:1,opacity:1,duration:0.34,ease:"power4.out"}'),
    'zoom': ('{scale:1.5,opacity:0}', '{scale:1,opacity:1,duration:0.42,ease:"power3.out"}'),
    'slideL': ('{x:-280,opacity:0}', '{x:0,opacity:1,duration:0.44,ease:"power4.out"}'),
    'slideR': ('{x:280,opacity:0}', '{x:0,opacity:1,duration:0.44,ease:"power4.out"}'),
    'slideUp': ('{y:80,opacity:0}', '{y:0,opacity:1,duration:0.42,ease:"power4.out"}'),
}
KW = 0.58   # largura média por caractere (em em) da fonte dos destaques
CENTER_OVERRIDE = {'h6': 470}
CENTER_Y = {'front': 1010, 'behind': 480}


def hl_windows():
    return [(h, out(h[1]), out(h[2])) for h in HL]


def hl_comp(depth, key, h0, h1):
    cid = ('hb-' if depth == 'behind' else 'hf-') + key
    els, tw, n = [], [], 0
    for h, s, e in hl_windows():
        hid, _, _, dp, icon, lines, drift = h
        if dp != depth or not (h0 <= s < h1):
            continue
        n += 1
        ls, le = s - h0, e - h0
        dur = round(le - ls, 3)
        ids = f'{cid}-{hid}'
        hh = (130 if icon else 0) + sum(l[1] for l in lines) + 8 * (len(lines) - 1)
        top = int(CENTER_OVERRIDE.get(hid, CENTER_Y[depth]) - hh / 2)
        inner = f'<div class="ic" id="{ids}-i">{ICONS[icon]}</div>' if icon else ''
        for j, ln in enumerate(lines):
            txt, sz, an = ln[0], ln[1], ln[2]
            sfx = ln[3] if len(ln) > 3 else ''
            maxw = 780 if depth == 'behind' else 840
            f = min(sz, int(maxw / (len(txt) * KW + len(sfx) * KW * 0.24 + (0.3 if sfx else 0))))
            tail = f'<span class="sf" style="font-size:{int(f * 0.24)}px">{sfx}</span>' if sfx else ''
            inner += f'<div class="ln" id="{ids}-l{j}" style="font-size:{f}px">{txt}{tail}</div>'
        els.append(f'    <div id="{ids}" class="clip hl" data-start="{ls:.3f}" data-duration="{dur:.3f}" '
                   f'data-track-index="0" style="top:{top}px"><div class="blk" id="{ids}-b">{inner}</div></div>')
        t0 = ls
        if icon:
            tw.append(f'    tl.fromTo("#{ids}-i", {{scale:0,opacity:0,rotate:-24}}, '
                      f'{{scale:1,opacity:1,rotate:0,duration:0.38,ease:"back.out(1.5)"}}, {t0:.3f});')
            t0 += 0.06
        for j, ln in enumerate(lines):
            an = ln[2]
            a0, a1 = ENTER[an]
            tw.append(f'    tl.fromTo("#{ids}-l{j}", {a0}, {a1}, {t0 + 0.09 * j:.3f});')
        if drift:
            tw.append(f'    tl.fromTo("#{ids}-b", {{x:45}}, {{x:-45, duration:{dur:.3f}, ease:"none"}}, {ls:.3f});')
        tw.append(f'    tl.to("#{ids}-b", {{opacity:0, duration:0.2, ease:"power2.in"}}, {max(ls + 0.5, le - 0.22):.3f});')
    if n == 0:
        return None, cid
    html = f"""<template>
  <style>
    {FONT_FACE}
    @font-face{{font-family:'Hagmolya';src:url('assets/fonts/Hagmolya.otf');font-weight:400;font-style:normal;}}
    #root {{ position:absolute; inset:0; }}
    .hl {{ position:absolute; left:0; width:1080px; display:flex; justify-content:center; }}
    .blk {{ display:flex; flex-direction:column; align-items:center; gap:8px; }}
    .ic {{ margin-bottom:10px; }}
    .sf {{ margin-left:0.35em; letter-spacing:0.02em; }}
    .ln {{ font-family:'Hagmolya','Intelo',sans-serif; font-weight:400; color:#ffffff; line-height:1.0;
      white-space:nowrap; letter-spacing:0.01em; text-shadow:none; }}
  </style>
  <div id="root" data-composition-id="{cid}" data-width="1080" data-height="1920">
{chr(10).join(els)}
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});
{chr(10).join(tw)}
    window.__timelines["{cid}"] = tl;
  </script>
</template>
"""
    return html, cid


# ----------------------------------------------------------------- CAPTIONS
words = json.load(open(os.path.join(BASE, '..', 'ref', 'words_sync.json')))
MIN = 0.09
for k in range(len(words)):
    d = words[k][1] - words[k][0]
    if d < MIN:
        need = MIN - d
        if k > 0 and abs(words[k - 1][1] - words[k][0]) < 0.02 and (words[k - 1][1] - words[k - 1][0]) - need >= MIN:
            words[k][0] -= need
            words[k - 1][1] = words[k][0]
        elif k + 1 < len(words) and abs(words[k + 1][0] - words[k][1]) < 0.02 and (words[k + 1][1] - words[k + 1][0]) - need >= MIN:
            words[k][1] += need
            words[k + 1][0] = words[k][1]
        else:
            words[k][1] = words[k][0] + MIN

HL_WIN = [(out(h[1]) - 0.05, out(h[2])) for h in HL]


def in_highlight(t):
    return any(a <= t < b for a, b in HL_WIN)


def captions_comp():
    els, tw, hidden = [], [], 0
    for i, (a, b, t) in enumerate(words):
        txt = t.replace(',', '').replace('.', '').replace(';', '').replace(':', '')
        s = out(a)
        e = min(out(a) + (b - a), TOTAL)
        dur = round(e - s, 3)
        if dur <= 0.02:
            continue
        if any(s < wb and e > wa for wa, wb in HL_WIN):          # a legenda some enquanto o texto em destaque está na tela
            hidden += 1
            continue
        fs = fit(txt, 700, 72, 0.56)
        in_split = any(b['layout'] == 'split' and b['ini'] <= s < b['fim'] for b in BROLL)
        topstyle = ' style="top:860px"' if in_split else ''
        els.append(f'    <div id="cw{i}" class="clip cw" data-start="{s:.3f}" data-duration="{dur:.3f}" '
                   f'data-track-index="0"{topstyle}><span id="cw{i}-s" style="font-size:{fs}px">{txt}</span></div>')
        tw.append(f'    tl.fromTo("#cw{i}-s", {{scale:0.9}}, {{scale:1,duration:0.14,ease:"power3.out"}}, {s:.3f});')
    print('legendas ocultas durante destaques:', hidden, 'palavras')
    return f"""<template>
  <style>
    {FONT_FACE}
    #root {{ position:absolute; inset:0; }}
    .cw {{ position:absolute; left:0; top:1090px; width:1080px; display:flex; justify-content:center; }}
    .cw span {{ display:inline-block; font-family:'Intelo',sans-serif; font-weight:800; color:#fff;
      line-height:1.1; white-space:nowrap; text-shadow:0 3px 14px rgba(0,0,0,0.55); }}
  </style>
  <div id="root" data-composition-id="captions" data-width="1080" data-height="1920">
{chr(10).join(els)}
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});
{chr(10).join(tw)}
    window.__timelines["captions"] = tl;
  </script>
</template>
"""


# ----------------------------------------------------------------- MATTES (recorte das pessoas)
MATTES = []
for h, s, e in hl_windows():
    if h[3] == 'behind':
        MATTES.append((max(0.0, s - MATTE_MARGIN), min(TOTAL, e + MATTE_MARGIN)))
json.dump([[round(a, 3), round(b, 3)] for a, b in MATTES], open(os.path.join(BASE, 'matte_windows.json'), 'w'))


# ----------------------------------------------------------------- ROOT
def zoom_js():
    lines = []
    for sa, sb, sc, (px, py), din, dout in ZOOMS:
        s, e = out(sa), out(sb)
        x, y = (1 - sc) * (px - 540), (1 - sc) * (py - 960)
        if din == 0:
            lines.append(f'      tl.set("#cam, #cam2", {{scale:{sc}, x:{x:.1f}, y:{y:.1f}}}, 0);')
        else:
            lines.append(f'      tl.to("#cam, #cam2", {{scale:{sc}, x:{x:.1f}, y:{y:.1f}, duration:{din}, ease:"power3.out"}}, {s:.3f});')
        if dout:
            lines.append(f'      tl.to("#cam, #cam2", {{scale:1, x:0, y:0, duration:{dout}, ease:"power2.inOut"}}, {max(e - 0.0, s + din):.3f});')
    for b in BROLL:
        if b['layout'] == 'split':
            lines.append(f'      tl.set("#cam", {{x:0, y:440, scale:1}}, {b["ini"]:.3f});')
            lines.append(f'      tl.set("#cam", {{x:0, y:0, scale:1}}, {b["fim"]:.3f});')
    return '\n'.join(lines)


def _fdur(name):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0',
                                 os.path.join(HF, 'assets/sfx', name + '.mp3')], capture_output=True, text=True).stdout)


def audio_tags():
    tags = []
    items = [(out(t), n, tg, dm) for t, n, tg, dm in SFX] + list(SFX_OUT)
    for i, (to, name, target, dmax) in enumerate(items):
        peak_t, peak_db = PEAK[name]
        vol = min(1.0, 10 ** ((target - peak_db) / 20))
        start = to + 1 / 30 - peak_t          # pico um quadro depois da imagem
        mstart = 0.0
        if start < 0:
            mstart, start = -start, 0.0
        d = min(_fdur(name) - mstart, dmax if dmax else 99)
        trk = 4 if name == 'riser' else 3
        tags.append(f'      <audio id="sfx{i}" class="clip" src="assets/sfx/{name}.mp3" data-start="{start:.3f}" '
                    f'data-duration="{d:.3f}" data-media-start="{mstart:.3f}" data-track-index="{trk}" '
                    f'data-volume="{vol:.3f}" data-fade-out="0.12"></audio>')
    for k, (a, b2, name, target) in enumerate(AMB):
        peak_t, peak_db = PEAK[name]
        vol = min(1.0, 10 ** ((target - peak_db) / 20))
        d = min(_fdur(name), b2 - a + 0.2)
        tags.append(f'      <audio id="amb{k}" class="clip" src="assets/sfx/{name}.mp3" data-start="{a:.3f}" '
                    f'data-duration="{d:.3f}" data-media-start="0" data-track-index="8" '
                    f'data-volume="{vol:.3f}" data-fade-in="0.12" data-fade-out="0.2"></audio>')
    return '\n'.join(tags)


def broll_tags():
    tags = []
    for b in BROLL:
        dur = b['fim'] - b['ini']
        if b['layout'] == 'split':
            tags.append(f'      <div id="brw_{b["id"]}" style="position:absolute;left:0;top:0;width:1080px;height:960px;overflow:hidden;z-index:3">\n'
                        f'        <video id="{b["id"]}" class="clip" src="assets/broll/stock/prep_{b["id"]}.mp4" data-start="{b["ini"]:.3f}" '
                        f'data-duration="{dur:.3f}" data-track-index="7" muted playsinline '
                        f'style="position:absolute;left:0;top:0;width:1080px;height:960px;object-fit:cover"></video>\n      </div>')
        else:
            tags.append(f'      <video id="{b["id"]}" class="clip" src="assets/broll/stock/prep_{b["id"]}.mp4" data-start="{b["ini"]:.3f}" '
                        f'data-duration="{dur:.3f}" data-track-index="7" muted playsinline '
                        f'style="position:absolute;left:0;top:0;width:1080px;height:1920px;object-fit:cover;z-index:3"></video>')
    return '\n'.join(tags)


def host_tag(cid, h0, h1, track, z):
    return (f'      <div id="{cid}" data-composition-id="{cid}" data-composition-src="compositions/{cid}.html"\n'
            f'        data-start="{h0:.3f}" data-duration="{h1 - h0:.3f}" data-track-index="{track}" data-track-kind="graphics"\n'
            f'        style="position:absolute;inset:0;z-index:{z}" data-width="1080" data-height="1920"></div>')


def index_html(hosts_behind, hosts_front):
    hb = '\n'.join(host_tag(c, a, b, 1, 2) for c, a, b in hosts_behind)
    hf_ = '\n'.join(host_tag(c, a, b, 2, 4) for c, a, b in hosts_front)
    mats = '\n'.join(
        f'        <video id="mat{k}" class="clip" src="assets/matte/m{k}.webm" data-start="{a:.3f}" '
        f'data-duration="{b - a:.3f}" data-track-index="6" muted playsinline data-layout-allow-occlusion></video>'
        for k, (a, b) in enumerate(MATTES))
    return f"""<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>
      * {{ margin:0; padding:0; box-sizing:border-box; }}
      html, body {{ margin:0; width:1080px; height:1920px; overflow:hidden; background:#000; }}
      #root {{ position:relative; width:1080px; height:1920px; overflow:hidden; }}
      #cam, #cam2 {{ position:absolute; left:0; top:0; width:1080px; height:1920px; transform-origin:50% 50%; }}
      #cam {{ z-index:1; }}
      #cam2 {{ z-index:3; pointer-events:none; }}
      #base, #cam2 video {{ position:absolute; left:0; top:0; width:1080px; height:1920px; object-fit:cover; }}
      #captions {{ position:absolute; inset:0; z-index:5; }}
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="{TOTAL:.3f}" data-width="1080" data-height="1920">
      <div id="cam">
        <video id="base" class="clip" src="assets/base_dark.mp4" data-start="0" data-duration="{TOTAL:.3f}"
          data-track-index="0" data-has-audio="true" playsinline></video>
      </div>
{hb}
      <div id="cam2">
{mats}
      </div>
{broll_tags()}
{hf_}
      <div id="captions" data-composition-id="captions" data-composition-src="compositions/captions.html"
        data-start="0" data-duration="{TOTAL:.3f}" data-track-index="5" data-track-kind="captions"
        data-width="1080" data-height="1920"></div>
{audio_tags()}
    </div>
    <script>
      const tl = gsap.timeline({{ paused: true }});
{zoom_js()}
      window.__timelines["main"] = tl;
      tl.seek(0);
    </script>
  </body>
</html>
"""


os.makedirs(os.path.join(HF, 'compositions'), exist_ok=True)
for f in os.listdir(os.path.join(HF, 'compositions')):
    if f.endswith('.html'):
        os.remove(os.path.join(HF, 'compositions', f))
hosts = {'behind': [], 'front': []}
for depth in ('behind', 'front'):
    for key, h0, h1 in CHAPTERS:
        html, cid = hl_comp(depth, key, h0, h1)
        if html:
            open(os.path.join(HF, 'compositions', cid + '.html'), 'w').write(html)
            hosts[depth].append((cid, h0, h1))
open(os.path.join(HF, 'compositions', 'captions.html'), 'w').write(captions_comp())
open(os.path.join(HF, 'index.html'), 'w').write(index_html(hosts['behind'], hosts['front']))
print('duração', TOTAL, '| palavras', len(words), '| sfx', len(SFX), '| destaques', len(HL), '| recortes', len(MATTES))
for k, (a, b) in enumerate(MATTES):
    print(f'  recorte m{k}: {a:.2f}-{b:.2f} s ({b - a:.2f} s)')
