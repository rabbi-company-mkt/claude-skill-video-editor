import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {COR} from '../config';
import {clamp, ease3, texto, useAnim} from '../lib/ui';

// Textos grandes que passam POR TRÁS da apresentadora (recorte por cima). Tempos em segundos do vídeo.
type Linha = {t: string; tam: number; cor?: string; peso?: number};
type Item = {ini: number; fim: number; y: number; linhas: Linha[]; dir?: 1 | -1};

// Só a palavra-chave fica grande atrás dela (tempos do vídeo, em segundos)
export const ITENS: Item[] = [
	{ini: 0.7, fim: 2.2, y: 60, linhas: [{t: 'Dobrou', tam: 220, cor: COR.amarelo, peso: 900}], dir: 1},
	{ini: 12.3, fim: 13.9, y: 55, linhas: [{t: 'Jeito', tam: 230, cor: COR.coral, peso: 900}], dir: -1},
	{ini: 19.2, fim: 20.9, y: 60, linhas: [{t: 'Feeling', tam: 210, cor: COR.coral, peso: 900}], dir: 1},
	{ini: 31.2, fim: 32.6, y: 60, linhas: [{t: 'Gargalo', tam: 210, cor: COR.amarelo, peso: 900}], dir: -1},
	{ini: 32.4, fim: 33.8, y: 55, linhas: [{t: 'Custa?', tam: 230, cor: COR.amarelo, peso: 900}], dir: 1},
	{ini: 35.9, fim: 37.4, y: 80, linhas: [{t: 'Estratégica', tam: 150, cor: COR.amarelo, peso: 900}], dir: -1},
];

// Entrada: cada letra sobe de baixo com mola (overshoot), gira de leve e sai do blur; o brilho estoura na chegada.
const TextoAtras: React.FC<{item: Item}> = ({item}) => {
	const {t, sp} = useAnim(); // tempo local (dentro da Sequence)
	const d = item.fim - item.ini;
	const sai = clamp((d - t) / 0.3);
	const deriva = (item.dir ?? 1) * (-28 + 56 * (t / d));
	const flash = 1 + 2.2 * (1 - ease3(clamp(t / 0.6)));
	let n = 0;
	return (
		<AbsoluteFill style={{opacity: sai}}>
			<div style={{position: 'absolute', left: 0, width: 1080, top: item.y, textAlign: 'center', transform: `translateX(${deriva}px)`}}>
				{item.linhas.map((l, li) => {
					const cor = l.cor ?? '#ffffff';
					return (
						<div key={li} style={{...texto(l.tam, cor, l.peso ?? 800), lineHeight: 0.98, letterSpacing: -l.tam * 0.03, whiteSpace: 'pre'}}>
							{l.t.split('').map((ch, ci) => {
								const k = sp(0.04 * n++, 9, 190);
								const vis = clamp(k * 1.4);
								return (
									<span key={ci} style={{display: 'inline-block', opacity: vis, transform: `translateY(${(1 - k) * 150}px) rotate(${(1 - k) * -9}deg) scale(${0.6 + 0.4 * k})`, filter: `blur(${(1 - vis) * 10}px)`, textShadow: `0 0 ${28 * flash}px ${cor}${flash > 1.5 ? 'cc' : '88'}, 0 0 ${70 * flash}px ${cor}55`}}>
										{ch}
									</span>
								);
							})}
						</div>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};

// Faixa azul que varre a tela nos cortes de zoom (dinamismo, passa atrás dela)
export const Varredura: React.FC<{d: number}> = ({d}) => {
	const {t} = useAnim();
	const p = clamp(t / d);
	const x = -1300 + 2700 * ease3(p);
	return (
		<AbsoluteFill style={{opacity: 1 - Math.abs(p - 0.5) * 1.2}}>
			<div style={{position: 'absolute', left: x, top: -200, width: 520, height: 2400, transform: 'rotate(18deg)', background: `linear-gradient(90deg, transparent, ${COR.azulVivo}aa, ${COR.azul}cc, transparent)`, filter: 'blur(8px)'}} />
		</AbsoluteFill>
	);
};

export const VARREDURAS: number[] = [];

export const TextosAtras: React.FC<{fps: number}> = ({fps}) => (
	<>
		{ITENS.map((it, i) => (
			<Seq key={i} item={it} fps={fps} />
		))}
	</>
);

const Seq: React.FC<{item: Item; fps: number}> = ({item, fps}) => (
	<Sequence name={`Atrás: ${item.linhas.map((l) => l.t).join(' ')}`} from={Math.round(item.ini * fps)} durationInFrames={Math.round((item.fim - item.ini) * fps)}>
		<TextoAtras item={item} />
	</Sequence>
);
