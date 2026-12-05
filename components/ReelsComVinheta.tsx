import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {Vinheta} from './components/Vinheta';
import {DURACAO_FRAMES, DURACAO_VINHETA} from './config';
import {Reels} from './Reels';

// Versão do vídeo com a vinheta de encerramento (para aprovação). Só entra no vídeo final depois de aprovada.
export const ReelsComVinheta: React.FC = () => (
	<AbsoluteFill style={{backgroundColor: '#000'}}>
		<Sequence name="Vídeo" durationInFrames={DURACAO_FRAMES}>
			<Reels />
		</Sequence>
		<Sequence name="Vinheta" from={DURACAO_FRAMES} durationInFrames={DURACAO_VINHETA}>
			<Vinheta slogan="Massagem sem hora marcada" local="Parauapebas" />
		</Sequence>
	</AbsoluteFill>
);
