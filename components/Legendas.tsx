import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {LEGENDAS} from '../data/legendas';
import {power3Out, progresso, lerp} from '../lib/easing';

// Legenda palavra por palavra (Intelo ExtraBold, branca) com pop de 90% a 100%. Some durante os textos em destaque.
export const Legendas: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const palavra = LEGENDAS.find((p) => t >= p.ini && t < p.fim);
	if (!palavra) return null;
	const escala = lerp(0.9, 1, power3Out(progresso(t, palavra.ini, 0.14)));
	return (
		<AbsoluteFill>
			<div style={{position: 'absolute', left: 0, top: palavra.topo, width: 1080, display: 'flex', justifyContent: 'center'}}>
				<span
					style={{
						display: 'inline-block',
						fontFamily: 'Intelo, sans-serif',
						fontWeight: 800,
						fontSize: palavra.tamanho,
						color: '#fff',
						lineHeight: 1.1,
						whiteSpace: 'nowrap',
						textShadow: '0 3px 14px rgba(0,0,0,0.55)',
						transform: `scale(${escala})`,
					}}
				>
					{palavra.texto}
				</span>
			</div>
		</AbsoluteFill>
	);
};
