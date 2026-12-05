import React from 'react';
import {AbsoluteFill} from 'remotion';

// Camada preta por cima do vídeo (opacidade 20%) para dar contraste aos textos brancos.
export const CamadaPreta: React.FC<{opacidade?: number}> = ({opacidade = 0.2}) => (
	<AbsoluteFill style={{backgroundColor: `rgba(0,0,0,${opacidade})`}} />
);
