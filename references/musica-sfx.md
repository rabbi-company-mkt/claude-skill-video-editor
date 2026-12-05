# Trilha, SFX e mixagem
## Trilha
- Escolha 3 opções (nome, estilo, BPM, origem/licença, link, justificativa). Fontes: biblioteca local → Drive "Trilhas sonoras" → Mixkit/Pixabay → ElevenLabs Music/Magnific (só com aprovação).
- `hyperframes beats ARQUIVO --json` dá BPM e batidas. Escolha o ponto de entrada que alinha mais batidas a cortes/B-roll/zooms (±60 ms, pesos maiores para cortes).
- Prévia de 15 s de cada trilha sobre o mesmo trecho; só aplique no vídeo completo depois da escolha.
- Ducking: `sidechaincompress` com a voz como chave; alvo: música ~14 dB abaixo da voz durante a fala. **Meça a música isolada** (subtrair o áudio sem música alinhado por correlação), pois LUFS integrado engana.
- Fade in 0,6 s, fade out 1,5 s. Master pico ≤ −1,5 dBTP.
## SFX
Whoosh, pop, impact, bass hit, riser, ding, click só quando há causa visual. Pico do efeito 1 quadro depois da imagem; abaixo da voz (pico −10 a −15 dBFS); rotacionar 2–3 takes. Reutilize `clients/<cliente>/sfx/` antes de gerar (ElevenLabs ≈17 créditos cada; gerar com `generations_count` 1). Ambiências em volume bem baixo.
