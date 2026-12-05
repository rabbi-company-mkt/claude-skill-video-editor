import React from 'react';

// Ícones simples (traço branco) usados nos textos em destaque. Desenhados para este projeto, sem direitos de terceiros.
const base = {viewBox: '0 0 64 64', width: 120, height: 120, fill: 'none', stroke: '#fff', strokeWidth: 5, strokeLinecap: 'round', strokeLinejoin: 'round'} as const;

export const ICONES: Record<string, React.ReactNode> = {
	alert: (
		<svg {...base}>
			<circle cx="32" cy="32" r="26" />
			<path d="M32 17v20" />
			<circle cx="32" cy="47" r="1.5" fill="#fff" />
		</svg>
	),
	sparkle: (
		<svg {...base}>
			<path d="M32 5l7 20 20 7-20 7-7 20-7-20-20-7 20-7z" />
		</svg>
	),
	bolt: (
		<svg {...base}>
			<path d="M36 4L14 36h16l-4 24 24-34H34z" />
		</svg>
	),
	phone: (
		<svg {...base}>
			<rect x="18" y="5" width="28" height="54" rx="7" />
			<path d="M28 50h8" />
		</svg>
	),
	clock: (
		<svg {...base}>
			<circle cx="32" cy="32" r="26" />
			<path d="M32 16v17l11 7" />
		</svg>
	),
	star: (
		<svg {...base}>
			<path d="M32 6l8 18 20 2-15 13 5 20-18-10-18 10 5-20L4 26l20-2z" />
		</svg>
	),
};
