# Workflow: novo vídeo
1. **Ambiente**: `scripts/verificar_ambiente.sh`.
2. **Contexto**: pedir/ler objetivo, público, cliente. Transcrever (Whisper, sem prompt). Resumir narrativa e momentos-chave.
3. **Cliente**: abrir `clients/<cliente>/` (brand.json, preferences.md, decisions/historico.md, vinhetas, trilhas, SFX, B-roll). Se novo: `scripts/novo_cliente.sh`.
4. **Referências e direção** (`pesquisa-e-direcao.md`). Apresentar 3–5 referências + direção própria. Aprovar.
5. **Projeto**: criar pasta em `04-projeto/`, copiar originais para `01-bruto` (nunca sobrescrever). Remotion modular (`references/remotion-projeto.md`).
6. **Etapas com prévia e aprovação** (uma por vez): cor (quadro antes/depois) → áudio da voz (amostra 15 s) → legendas → zooms/destaques/B-roll (timeline, depois prévia 10–15 s) → SFX → trilha (3 opções + prévias 15 s) → vinheta (aprovação) → mixagem.
7. **Controle de qualidade** (`references/controle-qualidade.md`).
8. **Studio**: abrir Remotion Studio, informar a URL, manter ativo; aceitar alterações por timestamp.
9. **Aprovação**: aguardar "APROVADO". Só então render (`aprovacao-e-render.md`).
10. **Aprendizado**: `atualizar-aprendizados.md`.
