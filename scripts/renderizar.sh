#!/bin/zsh
# Renderiza o projeto HyperFrames com TODOS os arquivos temporários no HD externo (o disco do Mac é pequeno).
# Uso: ./renderizar.sh [opções do hyperframes render]   ex.: ./renderizar.sh --start 0 --end 14 -o ../previa/teste.mp4
export PATH="$HOME/.local/node/bin:/opt/homebrew/bin:$PATH"
BASE="/Volumes/HD /MATHEUS DESIGNER VIDEOS/04-projeto/edicao-dinamica"
export TMPDIR="$BASE/tmp_render"
mkdir -p "$TMPDIR"
cd "$BASE/hf" || exit 1
node "$HOME/.claude/skills/hyperframes/scripts/plugin-cli.mjs" render --sdr --skill=hyperframes "$@"
