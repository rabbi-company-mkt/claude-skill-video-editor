import React from 'react';
import {Composition} from 'remotion';
import {Vinheta} from './components/Vinheta';
import {ALTURA, DURACAO_FRAMES, DURACAO_VINHETA, FPS, LARGURA} from './config';
import {Reels} from './Reels';
import {ReelsComVinheta} from './ReelsComVinheta';

export const RemotionRoot: React.FC = () => {
	return (
		<>
			<Composition id="Reels" component={Reels} durationInFrames={DURACAO_FRAMES} fps={FPS} width={LARGURA} height={ALTURA} />
			<Composition
				id="VinhetaFast"
				component={Vinheta}
				durationInFrames={DURACAO_VINHETA}
				fps={FPS}
				width={LARGURA}
				height={ALTURA}
				defaultProps={{slogan: 'Massagem sem hora marcada', local: 'Parauapebas'}}
			/>
			<Composition id="ReelsComVinheta" component={ReelsComVinheta} durationInFrames={DURACAO_FRAMES + DURACAO_VINHETA} fps={FPS} width={LARGURA} height={ALTURA} />
		</>
	);
};
