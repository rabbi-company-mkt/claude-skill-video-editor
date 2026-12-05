import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {CAMERA} from '../data/camera';
import {lerp, power2InOut, power3Out} from '../lib/easing';

type Estado = {escala: number; x: number; y: number};

// Calcula zoom/posição da câmera no instante t (segundos) a partir da linha do tempo em data/camera.ts.
export const cameraEm = (t: number): Estado => {
	let atual: Estado = {escala: 1, x: 0, y: 0};
	for (const tw of CAMERA) {
		if (t < tw.t) break;
		const alvo = {escala: tw.escala, x: tw.x, y: tw.y};
		if (tw.dur === 0 || t >= tw.t + tw.dur) {
			atual = alvo;
			continue;
		}
		const bruto = (t - tw.t) / tw.dur;
		const p = tw.ease === 'inout2' ? power2InOut(bruto) : power3Out(bruto);
		atual = {escala: lerp(atual.escala, alvo.escala, p), x: lerp(atual.x, alvo.x, p), y: lerp(atual.y, alvo.y, p)};
		break;
	}
	return atual;
};

// Envolve camadas que devem acompanhar o zoom do apresentador (vídeo e recortes das pessoas).
export const Camera: React.FC<{children: React.ReactNode}> = ({children}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const c = cameraEm(frame / fps);
	return (
		<AbsoluteFill style={{transformOrigin: '50% 50%', transform: `translate(${c.x}px, ${c.y}px) scale(${c.escala})`}}>
			{children}
		</AbsoluteFill>
	);
};
