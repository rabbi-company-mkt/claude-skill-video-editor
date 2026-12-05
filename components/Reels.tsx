import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Broll} from './components/Broll';
import {Camera} from './components/Camera';
import {CamadaPreta} from './components/CamadaPreta';
import {Destaques} from './components/Destaques';
import {Legendas} from './components/Legendas';
import {EfeitosSonoros, Trilha} from './components/MixagemAudio';
import {Recortes} from './components/Recortes';
import {VideoPrincipal, VozTratada} from './components/VideoPrincipal';
import {DURACAO_FRAMES} from './config';
import {useFontes} from './lib/fontes';

// Composição principal. A ordem das camadas (de trás para frente) é:
// vídeo (com zoom) → camada preta 20% → textos "atrás" → recortes das pessoas → B-roll → textos "na frente" → legendas.
export const Reels: React.FC = () => {
	useFontes();
	return (
		<AbsoluteFill style={{backgroundColor: '#000'}}>
			<Camera>
				<VideoPrincipal />
			</Camera>
			<CamadaPreta opacidade={0.2} />
			<Destaques profundidade="behind" />
			<Camera>
				<Recortes />
			</Camera>
			<Broll />
			<Destaques profundidade="front" />
			<Legendas />
			<VozTratada />
			<EfeitosSonoros />
			<Trilha duracao={DURACAO_FRAMES} />
		</AbsoluteFill>
	);
};
