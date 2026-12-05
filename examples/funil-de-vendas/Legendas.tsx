import React, {useMemo} from 'react';
import {AbsoluteFill} from 'remotion';
import {COR} from './config';
import {PALAVRAS} from './data/palavras';
import {clamp, ease3, texto, useAnim} from './lib/ui';
import {BROLL} from './Reel1';

const DESTAQUE = new Set(['dobrou', 'mesmo', 'jeito', 'trava,', 'feeling.', 'perde', 'funil', 'ver.', '45', 'minutos', 'custo.', 'gargalo,', 'custa', 'primeiro?', 'agenda', 'estratégica']);

type Chunk = {ini: number; fim: number; palavras: {t: string; ini: number}[]};

const montar = (): Chunk[] => {
	const out: Chunk[] = [];
	let atual: Chunk | null = null;
	PALAVRAS.forEach(([t, ini, fim], i) => {
		const novo = !atual || atual.palavras.length >= 3 || ini - atual.palavras[atual.palavras.length - 1].ini > 0.9;
		if (novo) {
			atual = {ini, fim, palavras: []};
			out.push(atual);
		}
		atual!.palavras.push({t, ini});
		atual!.fim = Math.min(fim, ini + 0.7);
		if (/[.,?]$/.test(t)) atual = null; // fecha o grupo na pontuação
	});
	// cada grupo fica até o início do próximo (máx. 0,9 s de sobra)
	out.forEach((c, i) => {
		const prox = out[i + 1]?.ini ?? c.fim + 0.3;
		c.fim = Math.min(prox, c.fim + 0.9);
	});
	return out;
};

// Legenda curta (até 3 palavras), Montserrat 800, branca com palavra-chave em amarelo, pop por palavra.
export const Legendas: React.FC<{topo?: number}> = ({topo = 1415}) => {
	const {t} = useAnim();
	const chunks = useMemo(montar, []);
	const claro = BROLL.some(([, a, b]) => t >= a + 0.1 && t < b - 0.1);
	const c = chunks.find((x) => t >= x.ini && t < x.fim);
	if (!c) return null;
	return (
		<AbsoluteFill>
			<div style={{position: 'absolute', left: 0, top: topo, width: 1080, display: 'flex', justifyContent: 'center', gap: 18, flexWrap: 'nowrap'}}>
				{c.palavras.map((p, i) => {
					const k = ease3(clamp((t - p.ini) / 0.14));
					if (t < p.ini) return <span key={i} style={{opacity: 0, ...texto(60, '#fff', 700)}}>{p.t}</span>;
					const limpo = p.t.toLowerCase();
					const dest = DESTAQUE.has(limpo);
					return (
						<span key={i} style={{display: 'inline-block', transform: `scale(${0.82 + 0.18 * k})`, ...texto(60, dest ? (claro ? COR.azulVivo : COR.amarelo) : (claro ? COR.azul : COR.branco), 700), textShadow: claro ? 'none' : '0 4px 18px rgba(8,14,50,0.35)'}}>
							{p.t.replace(/[.,]$/, '')}
						</span>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};
