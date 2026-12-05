import {Video} from '@remotion/media';
import React from 'react';
import {AbsoluteFill, Sequence, staticFile} from 'remotion';
import {FPS} from '../config';
import {BROLL} from '../data/broll';

// Cenas complementares. layout "full" = tela cheia; "split" = B-roll em cima e apresentadores embaixo (a câmera desce 440 px).
export const Broll: React.FC = () => (
	<>
		{BROLL.map((b) => (
			<Sequence key={b.id} name={`B-roll ${b.id}`} from={Math.round(b.ini * FPS)} durationInFrames={Math.round((b.fim - b.ini) * FPS)}>
				{b.layout === 'split' ? (
					<AbsoluteFill style={{height: 960, overflow: 'hidden'}}>
						<Video src={staticFile(b.arquivo)} muted objectFit="cover" style={{width: 1080, height: 960}} />
					</AbsoluteFill>
				) : (
					<Video src={staticFile(b.arquivo)} muted objectFit="cover" style={{width: '100%', height: '100%'}} />
				)}
			</Sequence>
		))}
	</>
);
