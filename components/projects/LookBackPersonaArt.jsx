import { Children } from 'react';
import s from './LookBackStudy.module.css';

// Persona portraits for the LookBack study, drawn the way the editorial
// cartoons in components/about/ReportCartoons.jsx are: every shape is drawn in
// five passes (watercolour wash, pencil underdrawing, a faint ghost line, the
// wobbly pressure-varying ink, then a paper grain), using the same global
// .cs-* / .ct-* classes from styles/report.css. The filters are the cartoon's,
// scaled down for a 120-unit head-and-shoulders bust. The people are made up.

const S = 120;

function Bust({ id, label, bg, children }) {
	return (
		<svg className={s.personaArt} viewBox={`0 0 ${S} ${S}`} role="img" aria-label={label}>
			<defs>
				<filter id={`${id}-ink`} x="-5%" y="-5%" width="110%" height="110%">
					<feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="3" result="wobble" />
					<feDisplacementMap in="SourceGraphic" in2="wobble" scale="1.5" xChannelSelector="R" yChannelSelector="G" result="line" />
					<feTurbulence type="fractalNoise" baseFrequency="0.14" numOctaves="1" seed="21" result="press" />
					<feColorMatrix in="press" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  4 0 0 0 -1.7" result="pressMask" />
					<feMorphology in="line" operator="dilate" radius="0.45" result="thick" />
					<feComposite in="thick" in2="pressMask" operator="in" result="pressed" />
					<feMerge>
						<feMergeNode in="line" />
						<feMergeNode in="pressed" />
					</feMerge>
				</filter>
				<filter id={`${id}-ghost`} x="-5%" y="-5%" width="110%" height="110%">
					<feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="11" result="n" />
					<feDisplacementMap in="SourceGraphic" in2="n" scale="2" xChannelSelector="G" yChannelSelector="R" />
				</filter>
				<filter id={`${id}-pencil`} x="-5%" y="-5%" width="110%" height="110%">
					<feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="29" result="n" />
					<feDisplacementMap in="SourceGraphic" in2="n" scale="3.4" xChannelSelector="B" yChannelSelector="R" />
				</filter>
				<filter id={`${id}-wash`} x="-8%" y="-8%" width="116%" height="116%">
					<feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="3" seed="17" result="blot" />
					<feDisplacementMap in="SourceGraphic" in2="blot" scale="4" xChannelSelector="R" yChannelSelector="B" result="moved" />
					<feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="1" seed="2" result="grain" />
					<feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.35 1.4" result="grainAlpha" />
					<feComposite in="moved" in2="grainAlpha" operator="in" result="granulated" />
					<feGaussianBlur in="granulated" stdDeviation="0.25" />
				</filter>
				<filter id={`${id}-paper`}>
					<feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="2" seed="40" />
					<feColorMatrix type="saturate" values="0" />
				</filter>
				<clipPath id={`${id}-round`}>
					<circle cx={S / 2} cy={S / 2} r={S / 2 - 3} />
				</clipPath>
			</defs>
			<g clipPath={`url(#${id}-round)`}>
				<rect className="cs-ground" width={S} height={S} />
				<circle className={bg} cx={S / 2} cy={S / 2} r={S / 2 - 8} filter={`url(#${id}-wash)`} />
				{Children.toArray(children).map((child, i) => (
					<g key={i}>
						<g className="cs-paint" filter={`url(#${id}-wash)`} transform="translate(1.3 1.1)">{child}</g>
						<g className="cs-pencil" filter={`url(#${id}-pencil)`} transform="translate(-1 0.8)">{child}</g>
						<g className="cs-ink cs-ghost" filter={`url(#${id}-ghost)`} transform="translate(-0.5 0.4)">{child}</g>
						<g className="cs-ink" filter={`url(#${id}-ink)`}>{child}</g>
					</g>
				))}
				<rect className="cs-grain" width={S} height={S} filter={`url(#${id}-paper)`} />
			</g>
			<circle className="cs-border" cx={S / 2} cy={S / 2} r={S / 2 - 3} filter={`url(#${id}-ink)`} />
		</svg>
	);
}

// The face shape every bust shares (the cartoon's own), centred on 0,0.
const FACE = 'M-24 2 Q-25 -30 0 -31 Q25 -30 24 2 Q24 30 13 40 Q0 48 -13 40 Q-24 30 -24 2Z';
const EARS = 'M-24 2 Q-31 2 -30 10 Q-29 16 -23 15 M24 2 Q31 2 30 10 Q29 16 23 15';
const NECK = 'M-9 36 V50 Q0 54 9 50 V36Z';

// Priya, 26: long hair, kind but tired eyes, a mustard kurta.
export function PriyaArt() {
	return (
		<Bust id="pp" bg={s.artBgPriya} label="Hand-drawn portrait of Priya, a made-up persona: long dark hair, tired eyes and a soft smile, in a mustard kurta.">
			<g transform="translate(60 58) scale(0.95)">
				<path className="ct-hair cs-line" d="M-30 -2 Q-36 -42 0 -44 Q36 -42 30 -2 Q34 34 30 62 H-30 Q-34 34 -30 -2Z" />
				<path className={`${s.artPriyaTop} cs-line`} d="M-58 80 Q-56 52 -20 46 Q0 54 20 46 Q56 52 58 80Z" />
				<path className="cs-line cs-thin" d="M0 52 V68 M-4 58 h0" />
				<path className="cs-hatch" d="M-48 74 l8 -8 M-44 78 l10 -10 M36 74 l8 -8" />
				<path className="cs-skin cs-line" d={NECK} />
				<path className="cs-skin cs-line" d={FACE} />
				<path className="cs-skin cs-line" d={EARS} />
				<path className="ct-hair cs-line" d="M-25 2 Q-27 -34 0 -35 Q27 -34 25 2 Q22 -16 8 -22 Q-6 -10 -25 2Z" />
				<path className="cs-line" d="M-17 -9 Q-11 -12 -5 -9 M5 -9 Q11 -12 17 -9" />
				<path className="cs-line" d="M-16 1 Q-10.5 5 -5 1 M5 1 Q10.5 5 16 1" />
				<ellipse className="ct-ink" cx="-10.5" cy="2.6" rx="2.6" ry="1.8" />
				<ellipse className="ct-ink" cx="10.5" cy="2.6" rx="2.6" ry="1.8" />
				<path className="cs-line cs-thin" d="M-15 8 Q-10.5 10 -6 8 M6 8 Q10.5 10 15 8" />
				<circle className="cs-bindi" cx="0" cy="-11" r="1.6" />
				<path className="cs-line cs-thin" d="M0 6 Q-1.5 11 0.5 12.5" />
				<path className="cs-line" d="M-7 21 Q0 25 7 21" />
				<circle className="cs-line cs-thin" cx="-28" cy="17" r="1.8" />
				<circle className="cs-line cs-thin" cx="28" cy="17" r="1.8" />
			</g>
		</Bust>
	);
}

// Ananya, 23: wavy shoulder-length hair with a clip, a big laugh, a teal top.
export function AnanyaArt() {
	return (
		<Bust id="pa" bg={s.artBgAnanya} label="Hand-drawn portrait of Ananya, a made-up persona: wavy shoulder-length hair with a clip, laughing, in a teal top and hoop earrings.">
			<g transform="translate(60 58) scale(0.95)">
				<path className="ct-hair cs-line" d="M-30 0 Q-38 -42 0 -44 Q38 -42 30 0 Q38 14 32 26 Q36 38 26 44 L-26 44 Q-36 38 -32 26 Q-38 14 -30 0Z" />
				<path className={`${s.artAnanyaTop} cs-line`} d="M-58 80 Q-56 52 -20 46 Q0 58 20 46 Q56 52 58 80Z" />
				<path className="cs-line cs-thin" d="M-14 48 Q0 60 14 48" />
				<path className="cs-hatch" d="M38 74 l8 -8 M44 78 l10 -10 M-50 76 l8 -8" />
				<path className={`${s.artSkinAnanya} cs-line`} d={NECK} />
				<path className={`${s.artSkinAnanya} cs-line`} d={FACE} />
				<path className={`${s.artSkinAnanya} cs-line`} d={EARS} />
				<path className="ct-hair cs-line" d="M-26 4 Q-30 -34 0 -36 Q30 -34 26 4 Q24 -12 14 -20 Q4 -12 -6 -20 Q-16 -12 -26 4Z" />
				<path className={`${s.artClip} cs-line`} d="M14 -26 L26 -20 L24 -16 L12 -22Z" />
				<path className="cs-line" d="M-17 -12 Q-11 -17 -5 -12 M5 -12 Q11 -17 17 -12" />
				<path className="cs-line" d="M-15 2 Q-10.5 -4 -6 2 M6 2 Q10.5 -4 15 2" />
				<path className="cs-line cs-thin" d="M0 6 Q-1.5 11 0.5 12.5" />
				<path className="ct-mouth-open cs-line" d="M-12 18 Q0 36 12 18 Q0 22 -12 18Z" />
				<path className="ct-teeth" d="M-10.5 19 Q0 22.5 10.5 19 L9.5 22 Q0 25 -9.5 22Z" />
				<circle className="cs-line cs-thin" cx="-29" cy="20" r="4" />
				<circle className="cs-line cs-thin" cx="29" cy="20" r="4" />
			</g>
		</Bust>
	);
}

// Rahul, 29: short hair, round specs, stubble, one eyebrow up, a grey hoodie.
export function RahulArt() {
	return (
		<Bust id="pr" bg={s.artBgRahul} label="Hand-drawn portrait of Rahul, a made-up persona: short hair, round glasses and stubble, one eyebrow raised, in a grey hoodie.">
			<g transform="translate(60 58) scale(0.95)">
				<path className={`${s.artRahulTop} cs-line`} d="M-58 80 Q-56 50 -22 44 Q0 52 22 44 Q56 50 58 80Z" />
				<path className={`${s.artRahulTop} cs-line`} d="M-24 44 Q-30 34 -22 30 Q0 46 22 30 Q30 34 24 44 Q0 58 -24 44Z" />
				<path className="cs-line cs-thin" d="M-8 52 V66 M8 52 V64" />
				<path className="cs-hatch" d="M-48 74 l8 -8 M-44 78 l10 -10 M40 74 l8 -8 M44 78 l10 -10" />
				<path className={`${s.artSkinRahul} cs-line`} d={NECK} />
				<path className={`${s.artSkinRahul} cs-line`} d={FACE} />
				<path className={`${s.artSkinRahul} cs-line`} d={EARS} />
				<path className="ct-hair cs-line" d="M-25 -2 Q-28 -36 0 -37 Q28 -36 25 -2 Q24 -16 18 -22 Q8 -18 -2 -24 Q-14 -18 -20 -20 Q-24 -12 -25 -2Z" />
				<path className="cs-line" d="M-17 -12 Q-11 -14 -5 -11 M5 -15 Q11 -20 17 -15" />
				<circle className="ct-ink" cx="-10" cy="1" r="2.4" />
				<circle className="ct-ink" cx="10" cy="0.5" r="2.4" />
				<circle className="cs-spark" cx="-9.2" cy="0" r="0.8" />
				<circle className="cs-spark" cx="10.8" cy="-0.5" r="0.8" />
				<circle className="cs-specs cs-line" cx="-10" cy="1" r="8" />
				<circle className="cs-specs cs-line" cx="10" cy="1" r="8" />
				<path className="cs-line cs-thin" d="M-2 0 Q0 -2 2 0 M-18 0 L-24 -1 M18 0 L24 -1" />
				<path className="cs-line cs-thin" d="M0 8 Q-1.5 13 0.5 14.5" />
				<path className="cs-line" d="M-7 23 Q1 21 8 24" />
				<path className="cs-hatch" d="M-16 22 l1 2 M-12 28 l1 2 M-6 32 l1 2 M2 33 l1 2 M8 30 l1 2 M14 25 l1 2 M-17 28 l1 2 M16 30 l1 2" />
			</g>
		</Bust>
	);
}

export const PERSONA_ART = { keeper: PriyaArt, connector: AnanyaArt, drifter: RahulArt };
