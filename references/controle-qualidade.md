# Controle de qualidade (antes de mostrar a prévia)
Legendas sincronizadas · SFX e animações no tempo · cor · áudio claro e equilibrado · volume da trilha · enquadramentos/zooms · consistência visual · logo correta · paleta fiel · margens de segurança (y 288–1248, x 120–888 para texto) · qualidade/relevância do B-roll · vinheta · arquivos carregando · sem erros de composição.
## Rotina
1. `npx tsc --noEmit` e `npx eslint src`.
2. Stills (`remotion still`) em cada tipo de momento: gancho, destaque atrás, destaque na frente, cada B-roll, split, fim.
3. Medições: duração, LUFS, pico, clipping, loudness por trecho, atraso áudio×vídeo (correlação).
4. Contact sheet para olhar tudo de uma vez.
5. Corrija e só então mostre ao usuário.
