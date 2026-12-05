import {Audio} from '@remotion/media';
import React from 'react';
import {Sequence, staticFile} from 'remotion';
import {FPS} from '../config';
import {MUSICA} from '../data/musica';
import {SFX} from '../data/sfx';
import {limita} from '../lib/easing';

// Efeitos sonoros (SFX) e ambiências, sempre abaixo da voz.
export const EfeitosSonoros: React.FC = () => (
	<>
		{SFX.map((s, i) => {
			const dur = Math.max(1, Math.round(s.dur * FPS));
			const fadeIn = s.tipo === 'ambiencia' ? 0.12 * FPS : 0;
			const fadeOut = (s.tipo === 'ambiencia' ? 0.2 : 0.12) * FPS;
			return (
				<Sequence key={i} name={`${s.tipo === 'sfx' ? 'SFX' : 'Ambiência'} ${s.arquivo.split('/')[1].replace('.mp3', '')}`} from={Math.round(s.ini * FPS)} durationInFrames={dur}>
					<Audio
						src={staticFile(s.arquivo)}
						trimBefore={Math.round(s.cortaInicio * FPS)}
						volume={(f) => s.volume * limita(f / Math.max(fadeIn, 1)) * limita((dur - f) / fadeOut)}
					/>
				</Sequence>
			);
		})}
	</>
);

// Trilha sonora com ducking sob a voz (curva por quadro em data/musica.ts), fade in e fade out.
export const Trilha: React.FC<{duracao: number}> = ({duracao}) => (
	<Audio
		src={staticFile(MUSICA.arquivo)}
		trimBefore={Math.round(MUSICA.iniNaMusica * FPS)}
		volume={(f) => {
			const g = Math.pow(10, (MUSICA.curvaDb[Math.min(f, MUSICA.curvaDb.length - 1)] ?? -12) / 20);
			return limita(g * limita(f / (MUSICA.fadeIn * FPS)) * limita((duracao - f) / (MUSICA.fadeOut * FPS)));
		}}
	/>
);
