import Image from 'next/image';
import southwest from '../../data/southwestMonthly.json';
import s from './ProjectCards.module.css';

// One picture per card: a real screen, a real object, or a chart of the real
// numbers. Each is labelled in words, so its colors never speak alone.

function Letters() {
	return (
		<div className={s.letters}>
			<Image src="/images/design/shelf-4.webp" alt="The Flashback screen in Lettersplus: a window with a bare tree outside and the 2026 diary on the sill" width={660} height={1100} sizes="260px" />
			<div className={s.envelope}>
				<Image src="/images/hook/envelope.webp" alt="A sealed letter, to open on 26 December 2026" width={926} height={592} sizes="340px" />
			</div>
		</div>
	);
}

// The same three periods, in the same three colors, as the front page's chart.
const PERIODS = [
	{ from: 0, to: 15, value: '1.5', name: 'Before', at: 7.5 },
	{ from: 16, to: 24, value: '3.4', name: 'Bag fees', at: 20 },
	{ from: 25, to: 40, value: '7.0', name: 'Assigned seats', at: 28.8 },
];

function Southwest() {
	const months = southwest.months;
	const W = 560;
	const H = 330;
	const step = W / months.length;
	const y = (v) => 256 - v * 11;
	return (
		<svg className={s.chart} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Minutes later than its rivals that Southwest left, month by month. On average 1.5 before the changes, 3.4 with bag fees, and 7.0 with assigned seats.">
			{[5, 10].map((v) => (
				<line key={v} x1="0" x2={W} y1={y(v)} y2={y(v)} className={s.guide} />
			))}
			{PERIODS.map((p, n) => (
				<g key={p.name}>
					{months.map((m, i) => i >= p.from && i <= p.to && (
						<rect key={m.month} x={i * step + 2.5} width={step - 5} y={Math.min(y(0), y(m.dep))} height={Math.max(1.5, Math.abs(y(0) - y(m.dep)))} className={s[`period${n}`]} />
					))}
					{n > 0 && <line x1={p.from * step} x2={p.from * step} y1="36" y2={y(0)} className={s.guide} />}
					<text className={s.big} x={(p.at + 0.5) * step} y="78" textAnchor="middle">{p.value}</text>
					<text className={s.tag} x={(p.at + 0.5) * step} y="110" textAnchor="middle">{p.name}</text>
				</g>
			))}
			<line x1="0" x2={W} y1={y(0)} y2={y(0)} className={s.axis} />
			<text className={s.note} x={W / 2} y="20" textAnchor="middle">Minutes later than its rivals</text>
		</svg>
	);
}

function NothingX() {
	return (
		<div className={s.phones}>
			{[['before', 'Before', 'The current Nothing X home screen, with its buttons in the top corners'], ['after', 'After', 'My redesign, with the buttons in a bar at the bottom']].map(([key, label, alt]) => (
				<figure key={key}>
					<span>
						<Image src={`/images/nothing-x/${key}-home.webp`} alt={alt} width={780} height={1718} sizes="150px" />
					</span>
					<figcaption>{label}</figcaption>
				</figure>
			))}
		</div>
	);
}

function ConnectHead() {
	return (
		<div className={s.headphones}>
			<div className={s.mac}>
				<Image src="/images/connect-head/mac-overview-light.jpg" alt="Connect Head on a Mac, showing the headphones at 57% battery" width={1400} height={1026} sizes="380px" />
			</div>
			<Image src="/images/connect-head/headphones.png" alt="" width={287} height={300} sizes="170px" />
		</div>
	);
}

function DialHack() {
	return (
		<div className={s.screen}>
			<Image src="/images/dialhack/dial-light.jpg" alt="DialHack on a Mac, drawn like a comic, with the dial and its current mode" width={1600} height={1112} sizes="380px" />
		</div>
	);
}

// A contact sheet, the way a picture desk picks: twins crossed out, one ringed.
const FRAMES = [[0, 0], [3, 1], [-4, 0], [1, -1], [0, 0], [5, 1], [-2, 1], [2, 0], [-5, -1]];
const KEEP = 4;
const frameAt = (i) => ({ x: 12 + (i % 3) * 116, y: 14 + Math.floor(i / 3) * 75 });

function ContactSheet() {
	return (
		<svg className={s.sheet} viewBox="0 0 366 246" role="img" aria-label="A drawn contact sheet of nine near-identical photos. One is ringed to keep and the other eight are crossed out.">
			<rect width="366" height="246" className={s.film} />
			{FRAMES.map(([dx, dy], i) => (
				<svg key={i} {...frameAt(i)} width="110" height="68" viewBox="0 0 110 68">
					<g className={i === KEEP ? undefined : s.twin}>
						<rect width="110" height="68" fill="#e9e6e0" />
						<circle cx={84 + dx} cy={17 + dy} r="8" fill="#fff" />
						<path d={`M${-10 + dx} 50 L${26 + dx} ${20 + dy} L${48 + dx} 40 L${66 + dx} ${27 + dy} L${124 + dx} 56 V70 H-10Z`} fill="#8d8a85" />
						<path d="M0 52 Q55 44 110 53 V68 H0Z" fill="#55524d" />
					</g>
				</svg>
			))}
			{FRAMES.map(([dx, dy], i) => {
				const { x, y } = frameAt(i);
				const spot = { x: x + 44 + dx * 1.6, y: y + 62 };
				return (
					<g key={i} transform={`translate(${spot.x} ${spot.y})`}>
						<g className={i === KEEP ? undefined : s.twin}>
							<circle cy={dy - 26} r="4.6" fill="#1d1b19" />
							<path d="M-8 0 q0 -20 8 -20 t8 20Z" fill="#1d1b19" />
						</g>
					</g>
				);
			})}
			{FRAMES.map((_, i) => i !== KEEP && (
				<path key={i} transform={`translate(${frameAt(i).x} ${frameAt(i).y})`} d="M10 8 L100 60 M100 8 L10 60" pathLength="1" className={s.cross} />
			))}
			<path className={s.ring} pathLength="1" d="M122 122 C120 84 156 82 186 83 C226 84 246 92 244 124 C243 158 214 162 180 161 C146 160 120 156 124 114" />
		</svg>
	);
}

// Error against a simple seasonal guess, from the study: further left is better.
const LOANS = [
	['All loans', 0.269, 0.601, 0.51],
	['Credit card', 0.325, 0.77, 0.833],
	['Business', 0.236, 0.66, 0.643],
	['Mortgage', 0.348, 1.663, 1.49],
	['Real estate', 0.135, 0.537, 0.515],
];

function Loans() {
	const x = (v) => 102 + v * 150;
	return (
		<svg className={s.chart} viewBox="0 0 366 246" role="img" aria-label="Forecast error for five loan types. The classic model has the smallest error on all five: 0.269, 0.325, 0.236, 0.348 and 0.135.">
			<circle cx="8" cy="10" r="6" fill="var(--d-blue)" />
			<text className={s.key} x="20" y="15">Classic</text>
			<rect x="83" y="5" width="10" height="10" fill="var(--d-compare)" />
			<text className={s.key} x="99" y="15">Two newer models</text>
			{LOANS.map(([name, classic, a, b], i) => {
				const y = 52 + i * 39;
				return (
					<g key={name}>
						<line x1={x(0)} x2="362" y1={y} y2={y} className={s.guide} />
						<text className={s.tag} x="0" y={y + 4}>{name}</text>
						<line x1={x(classic)} x2={x(Math.max(a, b))} y1={y} y2={y} className={s.stem} />
						{[a, b].map((v) => <rect key={v} x={x(v) - 5} y={y - 5} width="10" height="10" fill="var(--d-compare)" stroke="var(--np-paper)" />)}
						<circle cx={x(classic)} cy={y} r="7.5" fill="var(--d-blue)" />
					</g>
				);
			})}
			<text className={s.note} x={x(0)} y="243">← Smaller error is better</text>
		</svg>
	);
}

// Matched estimates with their 95% intervals, in dollars per customer per day.
function FanHouse() {
	const x = (v) => 46 + (v + 0.03) * 1650;
	const rows = [
		{ name: 'What they bought', verdict: 'went up', low: 0.1226, mid: 0.1367, high: 0.1509, label: '+$0.1367 a day', color: 'var(--d-blue)', y: 78 },
		{ name: 'What they paid', verdict: 'can’t tell', low: -0.0232, mid: -0.0103, high: 0.0027, label: '−$0.0103 a day', color: 'var(--d-compare)', y: 178 },
	];
	return (
		<svg className={s.chart} viewBox="0 0 366 246" role="img" aria-label="Change per customer per day. What they bought: up 13.67 cents, between 12.26 and 15.09. What they paid: down 1.03 cents, between down 2.32 and up 0.27, so it could be no change.">
			<path d={`M${x(0)} 24V222`} className={s.zero} />
			<text className={s.note} x={x(0)} y="15" textAnchor="middle">No change</text>
			{rows.map((r) => (
				<g key={r.name}>
					<line x1={r.mid > 0 ? 12 : 245} x2={r.mid > 0 ? 174 : 354} y1={r.y} y2={r.y} className={s.guide} />
					<text className={s.key} x={x(0) + 14} y={r.y - 27}>{r.name} <tspan className={s.verdict}>{r.verdict}</tspan></text>
					<g>
						<line x1={x(r.low)} x2={x(r.high)} y1={r.y} y2={r.y} stroke={r.color} strokeWidth="6" strokeLinecap="round" />
						<circle cx={x(r.mid)} cy={r.y} r="9" fill={r.color} stroke="var(--np-paper)" strokeWidth="2" />
					</g>
					<text className={s.tag} x={r.mid > 0 ? x(r.low) - 12 : x(r.high) + 14} y={r.y + 4} textAnchor={r.mid > 0 ? 'end' : 'start'}>{r.label}</text>
				</g>
			))}
		</svg>
	);
}

export const PICTURES = {
	'lookback-daily-memory-journal': Letters,
	'southwest-assigned-seating': Southwest,
	'nothing-x-one-handed-redesign': NothingX,
	'connect-head-sony-ult-wear': ConnectHead,
	'dialhack-cmf-buds-dial': DialHack,
	photocull: ContactSheet,
	'loan-default-forecasting': Loans,
	'fanhouse-membership-analysis': FanHouse,
};
