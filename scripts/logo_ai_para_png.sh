#!/bin/zsh
# Converte um logotipo vetorial (.ai/.pdf) em PNG transparente (logo clara sobre fundo escuro).
# Uso: logo_ai_para_png.sh entrada.ai saida.png HEX_DO_FUNDO   (ex.: 3A483A)
export PATH="/opt/homebrew/bin:$PATH"
T=$(mktemp -d); cp "$1" "$T/logo.pdf"
sips -s format png "$T/logo.pdf" --resampleHeightWidthMax 3000 --out "$T/logo.png" >/dev/null 2>&1
ffmpeg -y -loglevel error -i "$T/logo.png" -vf "format=rgba,colorkey=0x${3:-3A483B}:0.18:0.12" "$2" && echo "ok: $2"
echo "Confira o resultado sobre o fundo da marca (bordas) e registre que veio do vetor oficial."
