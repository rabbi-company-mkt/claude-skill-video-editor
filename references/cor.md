# Correção de cor
- Vídeo de iPhone vem em HLG/HDR: o FFmpeg sem `zscale` não faz tone-mapping correto. Converta para SDR 1080x1920 com `eq` (contraste 1,08, saturação 1,3, gama 0,95) e depois a correção da cena.
- Meça numa parede branca e no piso: R,G,B. Ajuste balanço (`colorchannelmixer rr=1.017 bb=1.07`), curva (`curves`), saturação (`eq`).
- Sempre mostre **quadro antes/depois** e peça aprovação; ajustes do cliente típicos: mais escuro, mais contraste, mais cor.
- Etiquete o resultado como SDR bt709: `-color_primaries bt709 -color_trc bt709 -colorspace bt709` (e, ao remuxar, `h264_metadata` ou as mesmas flags com `-c copy`), senão o navegador trata como HDR.
- Camada preta de 20%: assets pré-escurecidos (`lutyuv=y='16+(val-16)*0.8':u='128+(val-128)*0.8':v='128+(val-128)*0.8'`) ou overlay `rgba(0,0,0,0.2)`.
- Aplique a mesma direção de cor ao B-roll (curva + saturação), com gamma extra em cenas muito escuras (`eq=gamma>1` clareia).
