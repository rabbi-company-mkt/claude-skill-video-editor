# Projeto Remotion modular
Estrutura: `src/config.ts` (formato, marca), `src/data/*.ts` (dados editáveis: cortes, legendas, destaques, câmera, recortes, B-roll, SFX, trilha), `src/components/*` (Camera, VideoPrincipal, CamadaPreta, Recortes, Broll, Destaques, Legendas, MixagemAudio, Vinheta), `src/Reels.tsx` (ordem das camadas), `src/Root.tsx` (composições: Reels, VinhetaFast, ReelsComVinheta), `public/` (mídias locais).
Criar: `npx create-video@latest --yes --blank --no-tailwind NOME`; `npx remotion add @remotion/media @remotion/transitions @remotion/fonts`.
Dados: `scripts/exportar_dados_remotion.py` gera `src/data/*.ts` a partir do pipeline (cortes.json, words_sync.json, plano de destaques, B-roll, SFX).
Regras: `<Video>`/`<Audio>` de `@remotion/media`; vídeo do apresentador mudo + voz tratada separada nos mesmos cortes; WebM com alfa via `<Video>`; fontes por `@remotion/fonts`; `Sequence` com `name`; sem `from={0}`.
Studio: iniciar em aba do Terminal (`run_in_terminal`) com `TMPDIR` no HD e abrir o URL no navegador; manter ativo durante a revisão.
Render final só após "APROVADO": `npx remotion render Reels 05-exportacao/ARQ.mp4 --codec=h264 --audio-codec=aac --crf=16` (use `TMPDIR` no HD).
