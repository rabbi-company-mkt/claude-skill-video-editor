# Zoom, textos animados e B-roll
## Zoom/câmera
110–125% em momentos de impacto, ancorado no rosto de quem fala (translação `(1−s)·(ponto−centro)`), easing power3.out na entrada e power2.inOut no retorno. Alterne o apresentador. Não cubra rosto.
## Textos em destaque
- Só o que está na narração; números, benefícios, datas. Nunca destacar o nome da pessoa sem pedido.
- Estilo aprovado: Hagmolya branca, 1ª letra maiúscula, sem sombra/traçado. Não encher o corpo todo.
- Animações: pop, slide, zoom, fade; atrás e na frente das pessoas.
- **Atrás das pessoas:** recorte local `hyperframes remove-background` (CoreML ≈3–7 fps), WebM com transparência por trecho; texto na altura da cabeça, tamanho grande, deriva ±45 px. Camadas: vídeo → texto atrás → recorte → texto na frente.
- Janelas de B-roll **não** podem coincidir com textos "atrás" (o recorte precisa do apresentador).
- Respeite capítulos/limites de sub-composições: um elemento que cruza o limite é cortado (bug do "7 WODs").
## B-roll
- Relação direta com a fala, 2–5 s, tela cheia ou dividida (B-roll em cima e câmera deslocada 440 px).
- Fontes: biblioteca do cliente → Drive/Essential Pack → Pexels/Pixabay/Mixkit (licença comercial) → Magnific/IA (só com aprovação e saldo).
- Prefira clips verticais ou 4K; não corte paisagem 720p para vertical.
- Veja o quadro de cada clip antes de usar (sensibilidade: ex.: reabilitação com prótese não serve para "liberação miofascial").
- Mostre nomes, origem e tamanho e peça autorização antes de baixar. Registre licença em `LICENCAS.md`.
