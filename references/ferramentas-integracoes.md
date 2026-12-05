# Ferramentas e integrações (verifique antes de usar)
Rode `scripts/verificar_ambiente.sh`. Se algo faltar, informe como configurar:
| Ferramenta | Para quê | Como configurar |
|---|---|---|
| Node.js 22+ | Remotion, HyperFrames | baixar do nodejs.org e extrair em `~/.local/node` (PATH no `~/.zshrc`) |
| Homebrew + FFmpeg | cortes, cor, áudio, mixagem | instalar Homebrew, depois `brew install ffmpeg` (precisa de afftdn, anlmdn, deesser, acompressor, sidechaincompress) |
| Whisper (whisper.cpp) | transcrição local | `brew install whisper-cpp` + modelo `ggml-small.bin` em `~/.local/share/whisper/` (pedir autorização: 466 MB) |
| Remotion | projeto editável e render final | `npx create-video@latest --blank` + `npx remotion add @remotion/media @remotion/transitions @remotion/fonts` |
| HyperFrames | animações, render por HTML, recorte de pessoas, beats | skill `hyperframes` + launcher `~/.claude/skills/hyperframes/scripts/plugin-cli.mjs` |
| ElevenLabs (ElevenCreative MCP) | SFX, ambiências, música gerada | conector MCP autenticado; gerar só com aprovação (≈17 créditos por SFX) |
| Magnific (MCP) | stock, imagens/vídeos IA | conector MCP; verificar saldo com `account_balance` antes |
| Google Drive | Essential Pack, materiais do cliente | conector MCP do Drive (`search_files`); download direto por `drive.google.com/uc?export=download&id=` quando o arquivo é público |
| Bancos livres | B-roll, música, SFX | Pexels (CDN `videos.pexels.com` acessível por curl; páginas bloqueiam), Mixkit (curl funciona), Pixabay |
| Terminal MCP / Browser | manter o Remotion Studio rodando e abrir a prévia | `run_in_terminal` + `preview_start` com URL |

## Essential Pack (Drive)
Pasta compartilhada "Trilhas sonoras" (Funk, Hip-hop, Synthwave, Beat trap, Lo-fi...), "SFX" (Wooshes, Risers, Hits, Bells, UI...), "Overlays", "Transições Luma key", "Fontes", "Emojis". Consulte primeiro; confira a licença (a pasta traz aviso para YouTube).

## Limites aprendidos
- Pexels/Google bloqueiam `curl` nas páginas; use o navegador para achar o arquivo e baixe do CDN.
- O MCP do Drive devolve arquivos em base64 (inviável para áudio/vídeo grandes): use o link `uc?export=download`.
- O disco do Mac pode estar cheio: usar `TMPDIR` no HD (`scripts/renderizar.sh`).
