# Legendas palavra por palavra e sincronia
## Transcrição e tempo
1. Whisper (`whisper-cli -m ggml-small.bin -l pt`). **Não use `--prompt`** com vocabulário: ele fez o modelo omitir a abertura da fala e deslocou o texto 2–3 s. Rode sem prompt, compare com uma rodada curta do trecho inicial e corrija nomes manualmente.
2. `-dtw small -nfa` (DTW exige flash-attention desligado) dá tempos por token melhores que `-ml 1`.
3. Refine com o áudio: detecte silêncios (`silencedetect`), divida em regiões, aloque palavras por sílabas e alinhe sílabas aos picos de energia (DP monotônico). Verifique taxa de sílabas por região (3–8/s).
4. Mapeie para o tempo do vídeo cortado. Confira por quadros-chave e por correlação de envoltória.
## Estilo aprovado (Fast Massagem)
Intelo ExtraBold, branca, sem traçado, sem caixa-alta, ~72 px máx., centrada, um pouco abaixo do centro (y≈1130), pop 90→100% em 0,14 s. Não exibir legenda em silêncios nem durante textos em destaque. Corrigir acentuação e nomes próprios sem mudar o sentido.
## Cuidados
- Nomes próprios e termos do segmento: confirme com o usuário e liste as dúvidas.
- Palavra que atravessa o início de um destaque deve ser ocultada (critério de sobreposição, não só de início).
- Safe zone do Reels: conteúdo entre y 288 e 1248.
