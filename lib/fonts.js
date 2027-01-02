import localFont from 'next/font/local';

export const sentient = localFont({
	src: '../styles/fonts/sentient/Sentient-Variable.woff2',
	weight: '200 700',
	display: 'swap',
	adjustFontFallback: 'Times New Roman',
	variable: '--sentient',
});
