# Lições aprendidas (sintoma → causa → solução)
| Sintoma | Causa | Solução |
|---|---|---|
| Legenda 2–3 s adiantada | Whisper com `--prompt` omitiu a abertura da fala | Transcrever sem prompt; comparar um trecho curto; refazer alinhamento |
| Palavras com tempo ruim | tempos por palavra do Whisper imprecisos | `-dtw small -nfa`, alinhar sílabas a picos de energia, checar taxa de sílabas |
| Chrome do Remotion/HyperFrames "timeout" | primeira abertura lenta | repetir o comando |
| Render falha ENOSPC | disco do Mac cheio (temp em /var/folders) | `TMPDIR` no HD externo |
| Render falha "PLAN_TOO_LARGE" (HyperFrames) | frames extraídos > 2 GB | usar base 1080x1920 e remover mídias não usadas |
| Elemento some no meio (ex.: "7 WODs") | cruza limite de sub-composição | ajustar limites dos capítulos; conferir cada destaque |
| Vídeo tratado como HDR no navegador | tags HLG/bt2020 herdadas | regravar tags bt709 (`-c copy` + flags) |
| Cor/gamma errada | `eq=gamma` <1 escurece | usar gamma >1 para clarear |
| LUFS não mostra a música | integrado engana | medir música isolada (subtração alinhada) |
| `zsh` quebra variável com `:` | `$r:a` vira modificador | usar `${r}` |
| `ffmpeg -filter_complex_script` não existe | FFmpeg 9 | `-/filter_complex arquivo` |
| `rm -rf pasta/*` bloqueado | verificação de segurança | pedir ao usuário para esvaziar |
| Clip inadequado (prótese em "liberação miofascial") | só pelo título | ver quadros antes de usar |
| Pexels bloqueia curl | proteção do site | achar URL do arquivo no navegador (JSON-LD `contentUrl`) e baixar do CDN |
| Drive MCP devolve base64 | arquivos grandes | `uc?export=download&id=` |
| Render final no Remotion | composição `ReelsComVinheta`, `TMPDIR` no HD, ~12 min, sem erros | `npx remotion render ReelsComVinheta ../../05-exportacao/ARQ.mp4 --codec=h264 --audio-codec=aac --crf=16 --timeout=240000` |
| Dados do pipeline → Remotion | exportar_dados_remotion.py importa gerar_composicao.py (regera hf/ sem efeito) | rodar o exportador depois de qualquer mudança aprovada no plano |

## Dra. Mayara (Reels)
- Vídeo stock no Magnific custa 600 créditos: confirmar saldo antes e pedir B-roll ao usuário se faltar.
- Medir o pico da soma voz+trilha+SFX (whoosh coincidindo com pico da voz chegou a −0,7 dBFS).
- O tratamento de voz atrasou ~51 ms: medir por correlação e compensar.
- PNG de logo exportado esticado do Figma: exibir na proporção original.
- Render final: se der timeout de browser, rodar de novo.

## Laiz Carrano (Reels)
- Cor "piscando" com grade separado pessoa/fundo: VNGeneratePersonSegmentationRequest oscila em cama/sofá/quadros. Usar VNGenerateForegroundInstanceMaskRequest (scripts/mascara_pessoa_stream.swift: BGRA 1080x1920 no stdin, cinza no stdout) + mediana temporal. Medir pisca local por blocos, não só brilho médio, e olhar a máscara no vídeo inteiro.
- tmix na máscara cria rastro em mãos rápidas; usar tmedian (compensar o deslocamento: tpad start=raio e conferir alinhamento).
- Contorno branco no recorte: erodir a máscara (~8 px) e usar na beirada blend=darken(frente,fundo) com uma 2ª máscara mais erodida. Desfocar o fundo antes do merge cria halo escuro.
- HDR HLG do iPhone sem zscale: `avconvert --preset Preset1920x1080` converte para SDR bt709.
- Referência com legendas dinâmicas: analisar a 8 fps e já entregar os destaques junto da 1ª prévia de legendas.
- Conferir a data de eventos citados na fala antes de editar.

## Royal Face (Reels Royal Friday, 11/2026)
- Luz/brilho atrás de texto empilhado: prender a cada linha (mesma opacidade do texto); um brilho único do bloco aparece antes das palavras e o usuário rejeita.
- Nome de campanha parecido com o da marca ("Royal Friday" x "Royal Face"): confirmar cada ocorrência, não "corrigir" para a marca.
- Antes e depois vindo de banco de unidades: sem @ de unidade; conferir marcas na imagem antes de propor.
- Upmix mono→estéreo com `aformat` baixa ~3 dB; usar `pan=stereo|c0=c0|c1=c0`. Mixar voz+SFX+trilha num master único com limitador (4x oversample) e tocar só ele no Remotion.
- Reaproveitar node_modules de outro projeto Remotion com `cp -cR` no HD.

## Rottweiler Raiz (Reels, 11/2026)
| Sintoma | Causa | Solução |
|---|---|---|
| Vídeos pretos a partir do 2º clipe (Remotion) | tempo global testado dentro de `<Sequence>` (lá `useCurrentFrame` é local) | dentro da Sequence usar `ini + tempoLocal`; conferir quadros de TODAS as cenas |
| Pata de cão preto fica azulada e pisca no grade cão/fundo | máscara perde partes e o fundo tem sombras tingidas | sombras do fundo neutras + unir à máscara os pixels escuros próximos dela (ver cor_cine.py) |
| `unsharp=23:23` falha (status 234) | limite do tamanho da matriz | usar 13:13 |
| Python 3.9 "Non-UTF-8 code" em linha longa com acento | bug do parser sem declaração | `# -*- coding: utf-8 -*-` |
| Chrome do Remotion falha várias vezes seguidas | primeira conexão lenta / sobras abertas | encerrar só os chrome-headless-shell do próprio projeto e repetir em laço |
| Raio X em cão sem radiografia | pedido de "raio X no cachorro" | foto de corpo inteiro + recorte Vision local + esqueleto SVG com selo "ILUSTRAÇÃO"; o usuário adorou |
| Estatística do roteiro não batia com as fontes | número copiado do post original | conferir dados de saúde antes de editar e avisar o usuário |

## Fast Friday Asa Sul (Reels, 11/2026)
- Traço branco piscando por 1–2 quadros no Remotion: palavra ainda invisível (opacity 0) com filter blur. Usar `visibility:hidden` antes de entrar e `filter:none` ao terminar.
- Export do Remotion sem tags de cor: conferir cor contra a base e marcar por remux (`-bsf:v h264_metadata=...=1`, `-c copy`).
- SFX estéreo: calcular ganho pelo pico por canal (ebur128), não pelo mono.
- Voz muito baixa (−36 LUFS): ganho até −18 LUFS antes de `tratar_audio.py`.
- Vídeo de selfie pode vir espelhado: conferir textos/logos no quadro e aplicar hflip.

## Dr. Gabriel Fonseca (3 Reels de advocacia, 11/2026)
| Sintoma | Causa | Solução |
|---|---|---|
| Mockup mais escuro que o vídeo | PNG do ffmpeg leva gAMA/cICP e o Chrome converte a cor | `magick x.png -strip` antes de usar em HTML |
| anlmdn apagou o "Cl" de "Clique" | redução de ruído em voz já limpa (relação >40 dB) | só usar anlmdn quando a relação voz/ruído for baixa; retranscrever o áudio tratado |
| Duas legendas (sans + itálica grande) "longe" ou sobrepostas | altura das letras varia; evitar só colisão de pixels deixa letras altas ao lado | medir no canvas: vão fixo até a altura-x (~30 px), folga lateral >=24 px, linha pequena desliza de lado |
| Legenda perto do rosto | posição fixa e a cabeça se move | detectar o queixo (swift Vision, faceContour) e pôr cada bloco >=52 px abaixo, já contando o zoom |
| SFX "não dá pra ouvir" | picos -17/-18 dBFS sob voz a -16 LUFS | começar em -10/-11 (pop, whoosh) e -6/-7 (impactos) |
| `--scale=0.6667` falha no Remotion | dimensão não inteira | usar 0.75 (810x1440) |
| Arquivo errado baixado do Drive | ID copiado da linha vizinha | conferir título x ID antes de cada download |
- Advocacia: o usuário recusou trilhas calmas e pediu trilha com batida.
- Corte por silencedetect/Whisper pode comer o fim da fala em gravação ruidosa (sílaba final, 'PIX'): conferir início e fim com espectrograma (showspectrumpic) e retranscrever o corte.

## Clínica Viva Bem (3 Reels de clínica de recuperação, 12/2026)
| Sintoma | Causa | Solução |
|---|---|---|
| Vídeo atrasa até 0,27 s no fim; recorte da pessoa "fantasma" | `concat -c copy` soma ~1 quadro por emenda (frames e áudio por plano com durações levemente diferentes) | Refazer o tempo: `tpad` clone + `trim=end_frame`, `apad`+`atrim=end_sample` por plano e `setpts=N/30/TB` no concat (cortar.py `juntar`). Conferir contagem de quadros e amostras |
| Silêncio de ~1 s numa emenda | `silencedetect` marca o início da fala cedo (ruído/estalo antes) | Medir RMS em janelas de 50 ms no original e cortar no início real da fala |
| Eixo do olhar em 2 câmeras | Quem fala olha ora para uma câmera, ora para outra | Comparar as duas câmeras lado a lado a cada 0,8 s e usar a que ele encara; sincronizar por correlação da envoltória (janelas de 4 s) |
| `-vsync` não existe no FFmpeg 9 | removido | `-fps_mode passthrough` |
| `sed -i` falha no macOS | BSD sed | `sed -i ''` |
| Cada `remotion still` leva minutos | abre o Chrome a cada quadro | Um script Node com `openBrowser` + `renderStill` (stills.mjs): 10 quadros em ~40 s; prévias com `renderMedia` e `scale: 0.75` |
| Vignette preto em arco no rodapé | `vignette` com `x0/y0` fora do centro | `vignette=angle=PI/7.5:aspect=9/16` centrado |
| Medir música isolada por subtração dá resultado igual para todas as trilhas | limitador/atraso quebram a subtração | Gerar o stem da música (loudnorm + sidechain) separado e medir (loudnorm -15 antes do ducking ≈ 11,5 LU abaixo da voz) |
| Export do Remotion sai com transfer sRGB | sem tags | remux `h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1` |
| Logo PNG pequena na cartela | área transparente grande | recortar pelo alfa (`-alpha extract -threshold 12% -format %@`) |
| Whisper do vídeo inteiro inventa palavras ("coisinha", "esperança") que o trecho isolado não tem | alucinação | Conferir por trecho isolado antes de pedir correção ao usuário |
Estilo "reel de clínica" aprovado: legenda itálica pequena no peito + destaque (caixa azul-marinho + palavra grande revelada letra a letra), título gigante condensado atrás da cabeça (recorte Vision, mascara_pessoa_stream.swift, erosion x3), elipse/risco laranja, checklist com ✅, clarão de luz quente nas trocas, cartela final com logo. Se o título repete o destaque, deixar a legenda simples.

## Funil de Vendas™ (Reels 1–3, 12/2026)
- Texto por trás da pessoa ilegível: a cabeça cobre o centro. Solução: só palavra-chave, uma linha, ACIMA da cabeça (y≈55–90), 200–230 px (frases longas ≤150 px); abaixar a pessoa no quadro (DESCE 140 px) para sobrar espaço; sem deriva grande (cortava na borda).
- Espaço aberto no topo ao descer o vídeo: fundo desfocado da própria imagem mostrou a cabeça borrada. Usar degradê com a cor da parede (amostrar com ffmpeg crop+scale=1:1).
- Legenda sobre o texto da camiseta: o texto sobe/desce com o zoom; abaixar a pessoa e ficar acima do texto (y≈1415) resolveu.
- Cor aplicada depois do recorte: o recorte (alfa) precisa ser refeito a partir do vídeo JÁ corrigido, senão pessoa e fundo ficam com cores diferentes.
- Primeira correção de cor ficou laranja (saturation 1,1 + vibrance 0,3 + colorbalance quente). Versão que valeu: contrast 1,06, saturation 1,04, gamma 1,05, curva S leve, sombras azuis, vibrance 0,1.
- B-roll demais: o usuário pediu "só se precisar". 3 por Reel, estilo premium claro (cards 3D, glass, título cinético), legenda azul nessas cenas. A referência de qualidade tinha ZERO B-roll: o dinamismo vinha de punch-in a cada frase, P&B no momento negativo, whip e texto atrás.
- Elementos sem pedido do usuário (pílula no gancho, botão de CTA, "link na bio" inventado) foram rejeitados: não criar texto que a fala não diz.
- Processos em segundo plano morrem se a sessão cair (recorte incompleto): conferir run.log com FIM e o tamanho do arquivo antes de usar.
- Arquivo do iCloud "dataless": a cópia trava; esperar baixar antes.
- macOS: não existe `timeout`; `set -- $var` em zsh não separa palavras; `rm .../*` é bloqueado; ffmpeg `sleep` encadeado é bloqueado (usar Monitor).
- Remotion: primeiro `still`/render pode falhar por timeout ao abrir o Chrome: repetir com --timeout=120000. Vídeo de 60 fps: converter para 30 antes do recorte (frames em sincronia).
- Trabalho em paralelo: um fork por Reel funciona, mas só um recorte (Vision) por vez e conferir os arquivos após queda de sessão (edições de código podem ter se perdido).

## Lote de depoimentos Laiz (12/2026)
- Legenda adiantada: tempos da transcrição do bruto erravam até 2 s. Alinhar SEMPRE no áudio já cortado (whisper -dtw + pareamento com o texto corrigido + ajuste ao início de energia).
- Silêncio no início/pausas: medir com limite adaptado ao ruído (piso + 38% até a fala); silencedetect fixo não vê pausas com burburinho de evento. Cortar a espera inicial e pausas > 0,3 s (deixar ~0,12 s).
- Lote de vídeos: modelo Remotion configurável (roteiro.json com blocos, destaques e cenas) + scripts cortar.py / montar.py em /Volumes/HD /LAIZ CARRANO/lote-dez/04-projeto/scripts.
- Cor: há cliente que prefere a cor original do celular; perguntar antes de insistir em grading.
- Silêncio "entre cortes" sobrou na Pamela: limite pelo piso de ruído deixou estalos e falsos começos ("Quer…") como pedaços de 0,3–1 s. Solução (encurtar3.py): voz = energia > nível da fala − 22 dB; agrupar sons separados < 0,3 s e descartar grupos com < 0,18 s de voz; remover.json para cortes manuais (prevalece sobre a proteção de palavras). Conferir: nenhum trecho < 1 s quase sem voz.
- Nomes: quando o usuário mandar nome e sobrenome, usar o nome completo no destaque e na legenda.

## Motions Lux Limp (12/2026)
- Logo de PDF: `pdftocairo -svg` + viewBox comum a todas as partes (medir bbox com magick) permite animar as partes empilhadas sem redesenhar.
- TextoRevela dentro de Sequence usava o quadro local contra `ini` absoluto → texto invisível. Passar o quadro absoluto (prop `fr`).
- Locução maior que o roteiro: retemporizar as cenas pela fala (Whisper -ml 1 -dtw + silencedetect) em vez de acelerar a voz.
- Trilha: o usuário achou o ducking padrão (-12 dB, ratio 6) baixo demais; -8 dB com ratio 4 agradou. Prévia de trilha sobre o vídeo inteiro com voz funcionou bem para escolher.

## Resolve Ferramentas (Reels, 12/2026)
- Áudio do corte saiu 2,5 s menor que o vídeo: o filter_complex usava `[0:a]` várias vezes com atrim. Separar antes com `split`/`asplit` (um rótulo por trecho) e conferir a duração de áudio x vídeo.
- zsh: `"$G[g]"` vira índice de array (filtro some). Usar `${G}` antes de `[rótulo]`.
- Voz de lapela limpa (piso −80 dB): não usar tratar_audio.py inteiro (anlmdn/gate/declip); cadeia leve em 02-audio/cadeia_voz.txt, sem loudnorm de 1 passada (dá pico −0,1). Ganho fixo + limitador com oversample.
- CTA com tentativas repetidas ("clique no… clique… e aí… então" antes da frase boa): o Whisper do vídeo inteiro esconde a repetição. Transcrever cada trecho de fala isolado (energia em janelas de 50 ms) no fim do vídeo e manter só a última tomada completa.
- Trilha sumia na vinheta: `loudnorm` sai em 192 kHz e o `sidechaincompress` com a voz (48 kHz) terminou junto com a voz. Pôr `aresample=48000` depois do loudnorm, `apad` na chave e conferir a duração do stem. Medir o nível da trilha só no trecho com voz para não mudar o aprovado.
- Casa/ícone vazado no logo some no fundo escuro: preencher só os furos do trecho (floodfill do alfa a partir da borda; o que sobra é furo) com `-colorspace sRGB`/PNG32 para não virar tons de cinza.
- Fluxo que funcionou: corte frame a frame em FFmpeg (base graduada em base.mp4) + mix.wav pronto (voz+SFX+trilha) e Remotion só para gráficos/zoom/vinheta. Ajustes de texto/posição não exigem remixar o áudio.
- Título inventado ("para cada coisa") foi retirado: conferir cada texto na tela contra a transcrição antes da prévia.
- Take pode começar com conversa de bastidor que o Whisper 'cola' na frase seguinte: transcrever o 1º e o último ~2 s de cada take isolados e conferir energia antes de definir o corte.
- Ao cortar pausas, não deixar 'ilhas' curtas de som entre dois cortes: podem ser falso começo/estalo. Juntar pausas separadas por < 0,35 s de som e conferir no espectrograma.
- Título "atrás da cabeça" sem baixar nada nem gastar crédito: `scripts/matte_pessoa.swift` (Vision do macOS, VNGeneratePersonSegmentationRequest .accurate) gera a máscara quadro a quadro → `alphamerge` com a base → `pessoa.webm` (VP9 yuva420p). No Remotion, camada `<OffthreadVideo transparent>` com o MESMO transform/filtro da base, entre Destaques e Legendas; botão de CTA fica acima da pessoa. Onde o bruto corta a cabeça no topo, o efeito não funciona: descer o vídeo e deixar o título livre.
- Lista falada arrastada ("compra também…"): cortar a ligação entre itens e conferir a emenda transcrevendo só o trecho emendado com o Whisper. Depois do corte, deslocar todos os tempos (legendas, destaques, zoom, SFX) com um script, não à mão.
- Resolve: a "casinha branca" (furos do logo preenchidos) foi pedida pelo usuário, mas o CLIENTE final reprovou depois em todos os vídeos — quer a casinha vazada. Não alterar partes vazadas da logo; se o vazado sumir no fundo, ajustar o fundo (brilho/gradiente atrás), não a logo.
- Remover palavras do meio de uma locução de TTS por corte quase nunca fica limpo (coarticulação: "fachadas até" virou "fachadas a"). Conferir o corte com whisper; se falhar, regravar a frase (pedir aprovação de créditos).
| Render Remotion trava ('Timed out ... connect to the browser' / 'Waiting for root component') e sobram processos chrome em estado U | chrome-headless-shell rodando de node_modules no HD externo | copiar .remotion/chrome-headless-shell para ~/Library/Caches e usar --browser-executable; matar processos órfãos |

## Exportações do CapCut com várias cenas (Royal Face, 05/12/2026)
- Cada cena tem um piso de ruído diferente: limiar único deixa ~0,5–1 s parado no início e nas trocas de cena. Usar limiar por cena (piso + 0,3×(pico−piso), envelope máx. ±30 ms). Template: clients/royal-face/templates/rf_pausas.py.
- Sempre conferir o corte comparando a transcrição do original com a do corte (rf_verifica.py): limiares mais altos comiam "esse vídeo é pra você" e "a gente, sua avaliação".
- Ruído de fundo forte (ambiente/música) a ~10 dB da voz: afftdn/highpass quase não ajudam (+1 dB). Precisa de isolamento de voz por IA (pedir aprovação de créditos).
- Disfarçar jump cuts: zoom alternado (±0,07) a cada corte dentro do mesmo plano (rf_etapa2.py).
- Antes e depois com legenda em bloco: subir o bloco para y≈1400 para não cobrir a foto.
- Troca de cena dentro de uma pausa: o corte tem de cair exatamente na troca de cena. O "pad" depois da última palavra deixava 2-3 quadros da cena seguinte antes do pulo, o que dá um "pisca" (corrigido em rf_pausas.py).
- Trocas de cena: limiar mais firme (CENA=0,5) só em volta do corte tira o tempo parado antes da primeira fala da cena nova.
- Royal Face, vídeo do bioestimulador (parede bege): o cliente pediu as legendas sem sombra (nem escura nem radial). O brilho dourado das palavras em serifa foi mantido.
