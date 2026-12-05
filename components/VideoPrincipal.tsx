import {Audio, Video} from '@remotion/media';
import React from 'react';
import {Sequence, staticFile} from 'remotion';
import {FPS, MIDIA} from '../config';
import {CORTES} from '../data/cortes';

// Vídeo do apresentador com os cortes de silêncio. Cada trecho é um item independente na linha do tempo.
export const VideoPrincipal: React.FC = () => (
	<>
		{CORTES.map((c, i) => {
			const ini = Math.round(c.ini * FPS);
			const dur = Math.round((c.fim - ini / FPS) * FPS);
			return (
				<Sequence key={i} name={`Trecho ${i + 1}`} from={Math.round(c.saida * FPS)} durationInFrames={dur}>
					<Video
						name={`Vídeo ${i + 1}`}
						src={staticFile(MIDIA.video)}
						trimBefore={ini}
						muted
						objectFit="cover"
						style={{width: '100%', height: '100%'}}
					/>
				</Sequence>
			);
		})}
	</>
);

// Voz tratada (limpeza, EQ, compressão), cortada nos mesmos trechos do vídeo.
export const VozTratada: React.FC = () => (
	<>
		{CORTES.map((c, i) => {
			const ini = Math.round(c.ini * FPS);
			const dur = Math.round((c.fim - ini / FPS) * FPS);
			return (
				<Sequence key={i} name={`Voz ${i + 1}`} from={Math.round(c.saida * FPS)} durationInFrames={dur}>
					<Audio src={staticFile(MIDIA.voz)} trimBefore={ini} />
				</Sequence>
			);
		})}
	</>
);
