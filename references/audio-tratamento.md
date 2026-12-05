# Tratamento de áudio da voz (FFmpeg local)
Script: `scripts/tratar_audio.py ENTRADA SAIDA [inicio duracao]`.
Cadeia aprovada: `adeclip` (repara picos cortados) → `volume -6dB` → `highpass 80 Hz` → `anlmdn` (ruído) → `agate` suave (respirações/ambiente) → EQ (−2,5 dB em 250 Hz, +2,5 dB em 3 kHz, +1,5 dB shelf em 8,5 kHz) → `deesser` → `acompressor 2,5:1` → `alimiter` → `loudnorm −16 LUFS`.
## Diagnóstico antes de tratar
- `ebur128` (LUFS, LRA, pico), `astats` (Peak count, Flat factor = clipping), ruído em silêncios por banda, relação voz/ruído.
- Caso Fast Massagem: −10,8 LUFS, 2.215 picos cortados, voz ~30 dB acima do ruído → depois −16 LUFS, 0 picos, ~41 dB.
## Lições
- `afftdn` sozinho melhora pouco; `anlmdn` + gate subiu a relação voz/ruído de 30 para ~41 dB.
- FFmpeg não remove reverberação de verdade: reduza graves e "rabo" e avise. O isolamento de voz do ElevenLabs exige envio manual do arquivo e pode soar artificial.
- Compare antes/depois **no mesmo volume** (loudness igualado) e meça: SNR, sibilância, graves, caixa, presença.
- O tratamento pode atrasar ~10 ms: medir por correlação e compensar. Não consigo ouvir: diga que a avaliação é por medição e peça o ouvido do usuário.
- Preserve o original em `assets/audio/original/` e salve o tratado em `assets/audio/treated/`. Mostre amostra de 15 s antes/depois e espere aprovação.
