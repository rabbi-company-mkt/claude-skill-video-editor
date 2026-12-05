#!/bin/zsh
# Verifica as ferramentas necessárias para a skill video-editor e diz como configurar o que faltar.
export PATH="$HOME/.local/node/bin:/opt/homebrew/bin:$PATH"
ok(){ echo "  [ok]   $1"; }; falta(){ echo "  [FALTA] $1  ->  $2"; }
echo "Ambiente da skill video-editor"
command -v node >/dev/null && { v=$(node -v); n=${v#v}; n=${n%%.*}; [ "$n" -ge 22 ] && ok "Node.js $v" || falta "Node $v (precisa 22+)" "instalar Node 22 em ~/.local/node"; } || falta "Node.js" "baixar de nodejs.org e extrair em ~/.local/node"
command -v npx >/dev/null && ok "npx" || falta "npx" "vem com o Node.js"
command -v ffmpeg >/dev/null && { ok "FFmpeg $(ffmpeg -version | head -1 | awk '{print $3}')"; for f in afftdn anlmdn deesser acompressor sidechaincompress loudnorm adeclip; do ffmpeg -hide_banner -filters 2>/dev/null | grep -q " $f " || falta "filtro FFmpeg $f" "brew reinstall ffmpeg"; done; } || falta "FFmpeg" "brew install ffmpeg"
command -v whisper-cli >/dev/null && ok "whisper-cli" || falta "whisper.cpp" "brew install whisper-cpp"
[ -f ~/.local/share/whisper/ggml-small.bin ] && ok "modelo Whisper small" || falta "modelo ggml-small.bin" "baixar (466 MB, pedir autorização) em ~/.local/share/whisper/"
command -v python3 >/dev/null && ok "python3" || falta "python3" "xcode-select --install"
[ -f ~/.claude/skills/hyperframes/scripts/plugin-cli.mjs ] && ok "HyperFrames (skill)" || falta "HyperFrames" "npx skills add heygen-com/hyperframes -g -y"
[ -d ~/.claude/skills/remotion-best-practices ] && ok "Skills do Remotion" || falta "Skills do Remotion" "npx skills add remotion-dev/skills -g -y"
command -v sips >/dev/null && ok "sips (logo .ai/PDF)" || falta "sips" "só macOS"
fc-list >/dev/null 2>&1; ls ~/Library/Fonts 2>/dev/null | grep -qi hagmolya && ok "fonte Hagmolya" || echo "  [aviso] Hagmolya não está em ~/Library/Fonts (copie de clients/<cliente>/brand/fonts)"
ls ~/Library/Fonts 2>/dev/null | grep -qi intelo && ok "fonte Intelo" || echo "  [aviso] Intelo não está em ~/Library/Fonts"
ls ~/Library/CloudStorage 2>/dev/null | grep -q GoogleDrive && ok "Google Drive montado (listagens grandes dão timeout; use o conector MCP)" || echo "  [aviso] Drive não montado"
[ -d "/Volumes/HD " ] && ok "HD externo /Volumes/HD (temporários e exportações)" || echo "  [aviso] HD externo não encontrado; use um disco com espaço para TMPDIR"
df -h /System/Volumes/Data 2>/dev/null | tail -1 | awk '{print "  [info] disco do Mac livre: "$4" ("$5" usado)"}'
echo "  [info] Conectores MCP (ElevenLabs, Magnific, Google Drive) precisam ser conferidos na sessão do Claude Code (/mcp)."
