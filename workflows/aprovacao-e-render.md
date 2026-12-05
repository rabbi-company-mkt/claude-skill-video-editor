# Workflow: aprovação e render final
- Enquanto não houver "APROVADO": trabalhar só no projeto editável, no Studio e na skill. Renders de **prévia curta** são permitidos; o vídeo final completo, não.
- Depois de "APROVADO":
  1. `TMPDIR` no HD. `npx remotion render <Composição> <projeto>/../05-exportacao/<nome>.mp4 --codec=h264 --audio-codec=aac --crf=16`.
  2. Conferir: duração, resolução, fps, LUFS/pico, quadros-chave.
  3. Atualizar a skill e a biblioteca do cliente. Entregar: caminhos do projeto, do vídeo, da skill, da biblioteca e da vinheta; referências; identidade aplicada; ferramentas; aprendizados; como acionar a skill.
- Ao falhar com "Chrome demorou": repetir (primeira abertura é lenta). Disco cheio (ENOSPC): `TMPDIR` no HD.
