# Skill `video-editor` (Claude Code)

Editor audiovisual para Reels/TikTok/Shorts e vídeos de marca. A skill em si está em `SKILL.md`.

## Instalar em outra máquina

```bash
git clone https://github.com/rabbi-company-mkt/claude-skill-video-editor.git ~/.claude/skills/video-editor
```

Depois, reinicie o Claude Code. A skill aparece como `video-editor`.

## Dependências

- Skills de apoio: `hyperframes`, `hyperframes-cli`, `hyperframes-registry`, `media-use`, `remotion-*`. Instale-as na outra máquina também.
- Ferramentas: Node.js, ffmpeg, Python 3. Rode `scripts/verificar_ambiente.sh` para conferir.
- Pasta de clientes: defina `VIDEO_EDITOR_CLIENTS_DIR` se o caminho for diferente de `/Volumes/HD /MATHEUS DESIGNER VIDEOS/clients`.

## Atualizar

```bash
cd ~/.claude/skills/video-editor && git pull
```
