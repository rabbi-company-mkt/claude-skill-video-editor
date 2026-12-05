import {loadFont} from '@remotion/fonts';
import {useEffect, useState} from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';

// Carrega as fontes da marca/edição (Hagmolya para títulos, Intelo para legendas).
export const useFontes = () => {
	const [handle] = useState(() => delayRender('Carregando fontes'));
	useEffect(() => {
		Promise.all([
			loadFont({family: 'Intelo', url: staticFile('fonts/Intelo-ExtraBold.ttf'), weight: '800'}),
			loadFont({family: 'Hagmolya', url: staticFile('fonts/Hagmolya.otf'), weight: '400'}),
		])
			.then(() => continueRender(handle))
			.catch(() => continueRender(handle));
	}, [handle]);
};
