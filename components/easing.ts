import {Easing} from 'remotion';

// Curvas equivalentes às do GSAP/HyperFrames usadas nas animações aprovadas.
export const saidaPotencia = (p: number) => (t: number) => 1 - Math.pow(1 - t, p);
export const power4Out = saidaPotencia(5);
export const power3Out = saidaPotencia(4);
export const power2InOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const backOut = Easing.out(Easing.back(1.5));
export const limita = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const progresso = (t: number, inicio: number, duracao: number) => limita((t - inicio) / duracao);
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
