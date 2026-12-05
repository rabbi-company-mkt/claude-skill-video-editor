#!/bin/zsh
# Cria a biblioteca de um novo cliente. Uso: novo_cliente.sh nome-do-cliente
RAIZ="${VIDEO_EDITOR_CLIENTS_DIR:-/Volumes/HD /MATHEUS DESIGNER VIDEOS/clients}"
N="$1"; [ -z "$N" ] && { echo "uso: novo_cliente.sh nome-do-cliente"; exit 1; }
D="$RAIZ/$N"; [ -e "$D" ] && { echo "já existe: $D"; exit 0; }
mkdir -p "$D"/{brand/logos,brand/fonts,references,intros,outros,music,sfx,broll/stock,broll/generated,broll/custom,templates,decisions}
cp ~/.claude/skills/video-editor/templates/cliente/brand.json "$D/brand/brand.json"
cp ~/.claude/skills/video-editor/templates/cliente/preferences.md "$D/preferences.md"
echo "# Histórico de decisões — $N" > "$D/decisions/historico.md"
echo "criado: $D"
