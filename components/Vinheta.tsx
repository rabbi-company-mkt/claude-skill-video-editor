import {Audio} from '@remotion/media';
import React from 'react';
import {AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {MARCA} from '../config';
import {limita, lerp, power3Out, power4Out, progresso} from '../lib/easing';
import {useFontes} from '../lib/fontes';

export type VinhetaProps = {
	slogan: string;
	local: string;
	cta?: string;
};

// Vinheta de encerramento da Fast Massagem (3,5 s): fundo verde da marca, logotipo oficial (sem alterações),
// slogan em Hagmolya e local em Intelo. Reutilizável: troque `slogan`, `local` e `cta` por vídeo.
export const Vinheta: React.FC<VinhetaProps> = ({slogan, local, cta}) => {
	useFontes();
	const frame = useCurrentFrame();
	const {fps, durationInFrames} = useVideoConfig();
	const t = frame / fps;
	const total = durationInFrames / fps;
	const pLogo = power3Out(progresso(t, 0.1, 0.9));
	const pSlogan = power4Out(progresso(t, 1.0, 0.7));
	const pLocal = power4Out(progresso(t, 1.35, 0.7));
	const pCta = power4Out(progresso(t, 1.7, 0.7));
	const saida = 1 - limita((t - (total - 0.4)) / 0.4);
	const respiro = lerp(1, 1.035, progresso(t, 0.1, total));
	const aneis = [380, 560, 760, 980];
	return (
		<AbsoluteFill style={{background: `linear-gradient(180deg, ${MARCA.verdeEscuro} 0%, ${MARCA.verdeFloresta} 100%)`, opacity: saida}}>
			<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
				{aneis.map((r, i) => (
					<circle
						key={r}
						cx={540}
						cy={860}
						r={r * lerp(0.86, 1, power3Out(progresso(t, 0.05 * i, 1.4)))}
						fill="none"
						stroke="#fff"
						strokeOpacity={0.06 - i * 0.01}
						strokeWidth={2}
					/>
				))}
			</svg>
			<div style={{position: 'absolute', left: 0, top: 560, width: 1080, display: 'flex', justifyContent: 'center'}}>
				<Img
					src={staticFile(MARCA.logoBranca)}
					style={{width: 760, height: 760, opacity: pLogo, transform: `scale(${lerp(0.92, 1, pLogo) * respiro})`}}
				/>
			</div>
			<div style={{position: 'absolute', left: 0, top: 1290, width: 1080, textAlign: 'center', color: '#fff'}}>
				<div style={{fontFamily: 'Hagmolya, serif', fontSize: 66, opacity: pSlogan, transform: `translateY(${lerp(40, 0, pSlogan)}px)`}}>{slogan}</div>
				<div
					style={{
						marginTop: 26,
						fontFamily: 'Intelo, sans-serif',
						fontWeight: 800,
						fontSize: 30,
						letterSpacing: '0.42em',
						textTransform: 'uppercase',
						color: 'rgba(255,255,255,0.78)',
						opacity: pLocal,
						transform: `translateY(${lerp(30, 0, pLocal)}px)`,
					}}
				>
					{local}
				</div>
				{cta ? (
					<div style={{marginTop: 44, fontFamily: 'Hagmolya, serif', fontSize: 46, color: '#fff', opacity: pCta, transform: `translateY(${lerp(30, 0, pCta)}px)`}}>{cta}</div>
				) : null}
			</div>
			<Sequence durationInFrames={Math.round(1.6 * fps)} name="SFX whoosh">
				<Audio src={staticFile('sfx/whoosh_a.mp3')} volume={0.22} />
			</Sequence>
			<Sequence from={Math.round(0.75 * fps)} durationInFrames={Math.round(1.6 * fps)} name="SFX ding">
				<Audio src={staticFile('sfx/ding.mp3')} volume={0.28} />
			</Sequence>
			<Sequence from={Math.round(1.0 * fps)} durationInFrames={Math.round(0.6 * fps)} name="SFX pop">
				<Audio src={staticFile('sfx/pop_b.mp3')} volume={0.3} />
			</Sequence>
		</AbsoluteFill>
	);
};
