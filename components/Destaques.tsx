import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import {FPS} from '../config';
import {DESTAQUES} from '../data/destaques';
import {backOut, lerp, power3Out, power4Out, progresso} from '../lib/easing';
import {ICONES} from './Icones';

type Destaque = (typeof DESTAQUES)[number];

const estiloLinha = (animacao: string, t: number, inicio: number): React.CSSProperties => {
	if (animacao === 'zoom') {
		const p = power3Out(progresso(t, inicio, 0.42));
		return {opacity: p, transform: `scale(${lerp(1.5, 1, p)})`};
	}
	if (animacao === 'slideL' || animacao === 'slideR') {
		const p = power4Out(progresso(t, inicio, 0.44));
		return {opacity: p, transform: `translateX(${lerp(animacao === 'slideL' ? -280 : 280, 0, p)}px)`};
	}
	if (animacao === 'slideUp') {
		const p = power4Out(progresso(t, inicio, 0.42));
		return {opacity: p, transform: `translateY(${lerp(80, 0, p)}px)`};
	}
	const p = power4Out(progresso(t, inicio, 0.34)); // pop
	return {opacity: p, transform: `scale(${lerp(0.7, 1, p)})`};
};

const Bloco: React.FC<{d: Destaque}> = ({d}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const dur = d.fim - d.ini;
	const saida = Math.max(0.5, dur - 0.22);
	const opacidadeSaida = 1 - Math.pow(progresso(t, saida, 0.2), 3);
	const deriva = d.deriva ? lerp(45, -45, progresso(t, 0, dur)) : 0;
	const pIcone = backOut(progresso(t, 0, 0.38));
	const inicioLinhas = d.icone ? 0.06 : 0;
	return (
		<div style={{position: 'absolute', left: 0, top: d.topo, width: 1080, display: 'flex', justifyContent: 'center'}}>
			<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, opacity: opacidadeSaida, transform: `translateX(${deriva}px)`}}>
				{d.icone ? (
					<div style={{marginBottom: 10, opacity: Math.min(1, pIcone), transform: `scale(${pIcone}) rotate(${lerp(-24, 0, pIcone)}deg)`}}>{ICONES[d.icone]}</div>
				) : null}
				{d.linhas.map((l, j) => (
					<div
						key={j}
						style={{
							fontFamily: 'Hagmolya, Intelo, sans-serif',
							fontWeight: 400,
							fontSize: l.tamanho,
							color: '#fff',
							lineHeight: 1,
							whiteSpace: 'nowrap',
							letterSpacing: '0.01em',
							...estiloLinha(l.animacao, t, inicioLinhas + 0.09 * j),
						}}
					>
						{l.texto}
					</div>
				))}
			</div>
		</div>
	);
};

// Textos em destaque. "behind" fica atrás das pessoas (abaixo do recorte); "front" fica na frente.
export const Destaques: React.FC<{profundidade: 'front' | 'behind'}> = ({profundidade}) => (
	<AbsoluteFill>
		{DESTAQUES.filter((d) => d.profundidade === profundidade).map((d) => (
			<Sequence key={d.id} name={`Destaque ${d.id}`} from={Math.round(d.ini * FPS)} durationInFrames={Math.round((d.fim - d.ini) * FPS)}>
				<Bloco d={d} />
			</Sequence>
		))}
	</AbsoluteFill>
);
