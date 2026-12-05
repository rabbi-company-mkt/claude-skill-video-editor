# Mixagem do Reel 1: voz + trilha (ducking por sidechain) + SFX. Saída: public/audio/mix.wav (48 kHz estéreo).
import subprocess, sys
RAIZ = '/Volumes/HD /MATHEUS DESIGNER VIDEOS'
APP = RAIZ + '/04-projeto/funil-reel1-app/public/audio'
SFX = RAIZ + '/clients/funil-de-vendas/sfx/'
MUSICA = RAIZ + '/clients/funil-de-vendas/music/elegante-113-majestic.mp3'
TOTAL = 39.97
# (arquivo, tempo de início s, ganho dB)
EFEITOS = [
 ('whoosh_a.mp3', 13.6, -4), ('broll_whoosh.wav', 16.6, -9),
 ('whoosh_b.mp3', 20.6, -4), ('broll_whoosh.wav', 24.7, -9),
 ('whoosh_a.mp3', 25.6, -4), ('ding.mp3', 26.1, -7), ('pop_a.mp3', 28.2, -4),
 ('broll_whoosh.wav', 30.5, -9),
 ('pop_a.mp3', 0.75, -6), ('pop_a.mp3', 12.35, -6), ('pop_a.mp3', 19.25, -6), ('pop_a.mp3', 31.25, -6), ('pop_a.mp3', 32.45, -6), ('pop_a.mp3', 35.95, -6),
 ('riser.mp3', 36.45, -9), ('impact.mp3', 37.45, -9), ('vinheta_ding.wav', 37.5, 4),
]
ins = ['-i', APP + '/voz.wav', '-i', MUSICA]
fc = [f'[0:a]apad=whole_dur={TOTAL},aformat=channel_layouts=stereo[voz]',
      f'[1:a]atrim=0:{TOTAL},volume=0.55,afade=t=in:d=0.6,afade=t=out:st={TOTAL-1.5}:d=1.5,aformat=channel_layouts=stereo[m]',
      '[voz]asplit=2[v1][v2]',
      '[m][v1]sidechaincompress=threshold=0.02:ratio=8:attack=20:release=300[mc]']
rot = ['[v2]', '[mc]']
for i, (f, t, g) in enumerate(EFEITOS):
    ins += ['-i', SFX + f]
    ms = int(t * 1000)
    fc.append(f'[{i+2}:a]aformat=channel_layouts=stereo,volume={g}dB,adelay={ms}|{ms}[s{i}]')
    rot.append(f'[s{i}]')
fc.append(''.join(rot) + f'amix=inputs={len(rot)}:normalize=0:duration=longest,atrim=0:{TOTAL},loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000[out]')
cmd = ['ffmpeg', '-y', '-loglevel', 'error'] + ins + ['-filter_complex', ';'.join(fc), '-map', '[out]', '-ar', '48000', APP + '/mix.wav']
subprocess.run(cmd, check=True)
print('ok')
