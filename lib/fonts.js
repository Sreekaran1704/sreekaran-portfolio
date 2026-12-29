import {
	Caveat, Cormorant_Garamond, IM_Fell_English, Inter, Merriweather, Merriweather_Sans, Source_Serif_4,
} from 'next/font/google';
import localFont from 'next/font/local';

// The site is set in two typefaces, drawn as a pair: Merriweather for headlines
// and reading, Merriweather Sans for labels. Served from this site. Styles use
// them by name through --np-display, --np-body and --np-label, so importing this
// file is all a page needs. The nameplate is drawn, not set (see Nameplate.jsx).
//
// Merriweather's optical size axis ('opsz') draws headlines tighter than text;
// without it every headline runs wide.
export const merriweather = Merriweather({ subsets: ['latin'], style: ['normal'], weight: 'variable', axes: ['opsz'], display: 'swap' });
export const labels = Merriweather_Sans({ subsets: ['latin'], style: ['normal'], display: 'swap' });
export const italics = Merriweather({ subsets: ['latin'], style: ['italic'], weight: 'variable', axes: ['opsz'], display: 'swap', preload: false });
export const labelItalics = Merriweather_Sans({ subsets: ['latin'], style: ['italic'], display: 'swap', preload: false });

// The front page's lead headline: Merriweather again, in its narrowest, blackest cut
// (width 87, weight 900, drawn for large sizes), so it stands up to the engraved
// nameplate. Only those two styles and the basic letters, about 20 KB each.
export const headline = localFont({
	src: [
		{ path: '../styles/fonts/headline-black.woff2', weight: '900', style: 'normal' },
		{ path: '../styles/fonts/headline-italic.woff2', weight: '400', style: 'italic' },
	],
	declarations: [{ prop: 'font-family', value: 'Merriweather Headline' }],
	display: 'swap',
	adjustFontFallback: 'Times New Roman',
});

// Not the site's type: these belong to the two apps, and are fetched only when a
// working demo is on screen. Inter and Source Serif 4 are Connect Head's; Caveat,
// Cormorant Garamond and IM Fell English are Lettersplus's.
export const connectSans = Inter({ subsets: ['latin'], display: 'swap', preload: false });
export const connectSerif = Source_Serif_4({ subsets: ['latin'], axes: ['opsz'], style: ['normal', 'italic'], display: 'swap', preload: false });
export const hand = Caveat({ subsets: ['latin'], display: 'swap', preload: false });
export const gilt = Cormorant_Garamond({ subsets: ['latin'], weight: ['600', '700'], style: ['normal', 'italic'], display: 'swap', preload: false });
export const print = IM_Fell_English({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], display: 'swap', preload: false });
