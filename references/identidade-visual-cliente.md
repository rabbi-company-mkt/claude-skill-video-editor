# Identidade visual do cliente
## Onde procurar (nesta ordem)
1. Biblioteca do cliente: `clients/<cliente>/brand/`.
2. Pastas locais do cliente (ex.: `/Volumes/HD /<CLIENTE>/`, procurar `*logo*`, `*.ai`, `*.svg`, `*manual*`, vinhetas existentes).
3. Google Drive (disco montado em `~/Library/CloudStorage/GoogleDrive-.../`; listagens grandes costumam dar timeout, prefira o conector do Drive: `search_files` com `parentId`).
4. Site oficial e redes sociais (o site pode bloquear `curl`; use o navegador).
5. Documentos/manual de identidade visual.

## O que levantar
Logotipo principal e variações, símbolo, paleta (HEX), tipografia, elementos gráficos, manual, posicionamento, tom de comunicação.

## Logo
- Preferir SVG ou PNG transparente em alta resolução. **Não distorcer, redesenhar ou recolorir sem autorização.**
- `.ai` costuma ser PDF: `scripts/logo_ai_para_png.sh arquivo.ai saida.png` (sips + remoção do fundo por colorkey). Registre que o PNG veio do vetor oficial.
- Cores inferidas (de logo, vinheta ou pedidos do cliente) devem ser marcadas como "inferida" em `brand.json` até confirmação.
- Se faltar material oficial: peça ao usuário ou apresente proposta visual para aprovação.

## Onde aplicar
Legendas, textos animados, motion graphics, destaques, ícones, lower thirds, transições, CTAs, vinhetas. Não altere elementos **já aprovados** por causa da marca sem pedir.
