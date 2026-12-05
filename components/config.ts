// Configurações globais do projeto (formato do vídeo e identidade visual do cliente).
export const FPS = 30;
export const LARGURA = 1080;
export const ALTURA = 1920;
export const DURACAO_FRAMES = 1893; // 63,1 s
export const DURACAO_VINHETA = 105; // 3,5 s

// Identidade Fast Massagem (cores extraídas do logotipo oficial e da vinheta da marca).
export const MARCA = {
	nome: 'Fast Massagem',
	verdeEscuro: '#193A1C',
	verdeFloresta: '#0C1E0F',
	verdeMusgo: '#3A483A',
	verdeDestaque: '#308357',
	branco: '#FFFFFF',
	fonteTitulo: 'Hagmolya',
	fonteTexto: 'Intelo',
	logoBranca: 'brand/logo_fast_branca.png',
} as const;

// Arquivos de mídia do projeto (pasta public/).
export const MIDIA = {
	video: 'video/principal_1080_cor.mp4',
	voz: 'audio/voz_tratada.wav',
} as const;
