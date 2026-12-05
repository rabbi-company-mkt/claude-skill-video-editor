import {Video} from '@remotion/media';
import React from 'react';
import {Sequence, staticFile} from 'remotion';
import {FPS} from '../config';
import {MATTES} from '../data/mattes';

// Recortes das pessoas (WebM com transparência): ficam à frente dos textos que passam "atrás" delas.
export const Recortes: React.FC = () => (
	<>
		{MATTES.map((m, i) => (
			<Sequence key={i} name={`Recorte ${i + 1}`} from={Math.round(m.ini * FPS)} durationInFrames={Math.round((m.fim - m.ini) * FPS)}>
				<Video src={staticFile(m.arquivo)} muted objectFit="cover" style={{width: '100%', height: '100%'}} />
			</Sequence>
		))}
	</>
);
