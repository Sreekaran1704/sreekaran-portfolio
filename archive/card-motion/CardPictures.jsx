import Image from 'next/image';
import southwest from '../../data/southwestMonthly.json';
import s from './ProjectCards.module.css';

// One picture per card: a real screen, a real object, or a chart of the real
// numbers. Each is labelled in words, so its colors never speak alone.
// Parts marked data-m can move; what they do is in cardMoves.js.

function Letters() {
	return (
		<div className={s.letters}>
			<Image src="/images/design/shelf-2.webp" alt="The Years screen in Lettersplus: a wooden shelf with one book for each year" width={660} height={1100} sizes="260px" />
			<div className={s.envelope} data-m="envelope">
				<Image src="/images/hook/envelope.webp" alt="A sealed letter, to open on 26 December 2026" width={926} height={592} sizes="340px" />
				<svg className={s.extra} data-m="inside" viewBox="0 0 926 592" aria-hidden="true">
					<circle cx="463" cy="300" r="92" fill="#f6f1e4" />
					<path d="M0 0H926L463 318Z" fill="#4a3320" />
					<path d="M150 0H776V103L463 318L150 103Z" fill="#fffdf6" />
					<path d="M250 96H676M250 138H676M300 180H626M360 222H566" stroke="#2a3560" strokeWidth="7" strokeLinecap="round" opacity="0.55" />
				</svg>
				<div className={`${s.extra} ${s.flap}`} data-m="flap">
					<Image src="/images/hook/envelope.webp" alt="" width={926} height={592} sizes="340px" />
					<svg viewBox="0 0 926 592" aria-hidden="true">
						<circle cx="463" cy="297" r="77" fill="#85002d" />
						<circle cx="463" cy="297" r="58" fill="#fff" />
						<path d="M463 335V346M415 297H426M500 297H511" stroke="#262322" strokeWidth="8" strokeLinecap="round" />
						<path data-m="minute" className={s.clockHand} d="M463 297V249" stroke="#262322" strokeWidth="9" strokeLinecap="round" />
						<path data-m="hour" className={s.clockHand} d="M463 297L485 311" stroke="#262322" strokeWidth="13" strokeLinecap="round" />
					</svg>
				</div>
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
	const H = 300;
	const step = W / months.length;
	const y = (v) => 190 - v * 11;
	return (
		<>
		<svg className={s.chart} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Minutes later than its rivals that Southwest left, month by month. On average 1.5 before the changes, 3.4 with bag fees, and 7.0 with assigned seats.">
			{PERIODS.map((p, n) => (
				<g key={p.name}>
					{months.map((m, i) => i >= p.from && i <= p.to && (
						<rect key={m.month} x={i * step + 2.5} width={step - 5} y={Math.min(y(0), y(m.dep))} height={Math.max(1.5, Math.abs(y(0) - y(m.dep)))} className={s[`period${n}`]} data-m="bar" style={{ transformOrigin: `0 ${y(0)}px` }} />
					))}
					<text className={s.big} x={(p.at + 0.5) * step} y={p.value === '7.0' ? 48 : p.value === '3.4' ? 98 : 122} textAnchor="middle">{p.value}</text>
					<text className={s.tag} x={n === 2 ? W : (p.at + 0.5) * step} y={292} textAnchor={n === 2 ? 'end' : 'middle'}>{p.name}</text>
				</g>
			))}
			<line x1="0" x2={W} y1={y(0)} y2={y(0)} className={s.axis} />
			<text className={s.note} x="0" y="20">Minutes later than its rivals</text>
		</svg>
		{/* Seen from above, nose up. Only ever a shadow. */}
		<svg className={`${s.extra} ${s.plane}`} data-m="plane" viewBox="0 0 200 200" aria-hidden="true">
			<path d="M100 6C108 6 111 24 111 40V74L194 124V138L111 114V160L136 180V190L100 180L64 190V180L89 160V114L6 138V124L89 74V40C89 24 92 6 100 6Z" />
			<path d="M48 88h9v22h-9zM143 88h9v22h-9z" />
		</svg>
		</>
	);
}

// The account, add and device buttons: where they were, and where they are now,
// with the color of the screen behind each.
const BUTTONS = {
	before: [[91.4, 8.8, '#000'], [91.4, 15.9, '#000'], [7.95, 15.9, '#000']],
	after: [[86.6, 92.5, '#1c1c1c'], [41.4, 92.5, '#1c1c1c'], [15.4, 92.5, '#363636']],
};

function NothingX() {
	return (
		<div className={s.phones}>
			{[['before', 'Before', 'The current Nothing X home screen, with its buttons in the top corners'], ['after', 'After', 'My redesign, with the buttons in a bar at the bottom']].map(([key, label, alt]) => (
				<figure key={key}>
					<span data-m="phone">
						<Image src={`/images/nothing-x/${key}-home.webp`} alt={alt} width={780} height={1718} sizes="150px" />
						{BUTTONS[key].map(([x, y, fill]) => (
							<i key={`${x}${y}`} className={s.spot} data-m={key === 'before' ? 'empty' : 'waiting'} style={{ left: `${x}%`, top: `${y}%`, background: fill }} />
						))}
						{key === 'before' && BUTTONS.before.map(([x, y]) => (
							<Image key={`${x}${y}`} className={s.extra} data-m="button" src="/images/nothing-x/before-home.webp" alt="" width={780} height={1718} sizes="150px" style={{ clipPath: `circle(2.95% at ${x}% ${y}%)`, transformOrigin: `${x}% ${y}%` }} />
						))}
					</span>
					<figcaption>{label}</figcaption>
				</figure>
			))}
		</div>
	);
}

// The same screen cut into strips, so it can ripple.
const STRIPS = 36;

function ConnectHead() {
	return (
		<div className={s.headphones}>
			<div className={s.mac}>
				<Image data-m="screen" src="/images/connect-head/mac-overview-light.jpg" alt="Connect Head on a Mac, showing the headphones at 57% battery" width={1400} height={1026} sizes="380px" />
				{Array.from({ length: STRIPS }, (_, i) => (
					<Image key={i} className={s.extra} data-m="strip" src="/images/connect-head/mac-overview-light.jpg" alt="" width={1400} height={1026} sizes="380px" style={{ clipPath: `inset(${(i / STRIPS) * 100}% 0 ${Math.max(0, 100 - ((i + 1) / STRIPS) * 100 - 0.4)}% 0)` }} />
				))}
			</div>
			<Image data-m="cans" src="/images/connect-head/headphones.png" alt="" width={287} height={300} sizes="170px" />
		</div>
	);
}

function DialHack() {
	return (
		<div className={s.screen}>
			<Image src="/images/dialhack/dial-light.jpg" alt="DialHack on a Mac, drawn like a comic, with the dial and its current mode" width={1600} height={1112} sizes="380px" />
			{/* The screenshot's own blue hand, lifted out so it can turn. */}
			<svg className={`${s.extra} ${s.dial}`} data-m="dial" viewBox="0 0 1600 1112" aria-hidden="true">
				<rect x="229" y="873" width="28" height="78" fill="#fcfaf2" />
				<rect className={s.hand} data-m="hand" x="236.5" y="881" width="13" height="63" rx="6.5" fill="#2f5bc8" stroke="#14120f" strokeWidth="4" />
			</svg>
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
					<g className={i === KEEP ? undefined : s.twin} data-m={i === KEEP ? undefined : 'frame'}>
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
				const goal = { x: frameAt(KEEP).x + 44, y: frameAt(KEEP).y + 62 };
				return (
					<g key={i} transform={`translate(${spot.x} ${spot.y})`}>
						<g className={i === KEEP ? undefined : s.twin} data-m="person" data-keep={i === KEEP || undefined} data-x={goal.x - spot.x} data-y={goal.y - spot.y}>
							<circle cy={dy - 26} r="4.6" fill="#1d1b19" />
							<path d="M-8 0 q0 -20 8 -20 t8 20Z" fill="#1d1b19" />
						</g>
					</g>
				);
			})}
			{FRAMES.map((_, i) => i !== KEEP && (
				<path key={i} transform={`translate(${frameAt(i).x} ${frameAt(i).y})`} d="M10 8 L100 60 M100 8 L10 60" pathLength="1" className={s.cross} data-m="cross" />
			))}
			<path className={s.ring} data-m="ring" pathLength="1" d="M122 122 C120 84 156 82 186 83 C226 84 246 92 244 124 C243 158 214 162 180 161 C146 160 120 156 124 114" />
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

// Where each row leaks, beside its blue dot.
const DRIPS = [12, -10, 32, 62, -14];

function Loans() {
	const x = (v) => 92 + v * 150;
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
						<text className={s.tag} x="0" y={y + 4}>{name}</text>
						<line x1={x(classic)} x2={x(Math.max(a, b))} y1={y} y2={y} className={s.stem} data-m="stem" style={{ transformOrigin: `${x(classic)}px 0` }} />
						{[a, b].map((v) => <rect key={v} data-m="rival" data-x={x(classic) - x(v)} x={x(v) - 5} y={y - 5} width="10" height="10" fill="var(--d-compare)" stroke="var(--np-paper)" />)}
						<circle cx={x(classic)} cy={y} r="7.5" fill="var(--d-blue)" />
						<g className={`${s.extra} ${s.drip}`} data-m="drip" transform={`translate(${x(classic) + DRIPS[i]} ${y})`}>
							<path data-m="trail" d="M0 0V320" />
							<ellipse data-m="bead" rx="3.4" ry="5" />
						</g>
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
			<path d={`M${x(0)} 24V222`} className={s.zero} data-m="string" data-x={x(0)} data-rest={`M${x(0)} 24V222`} />
			<text className={s.note} x={x(0)} y="15" textAnchor="middle">No change</text>
			{rows.map((r) => (
				<g key={r.name}>
					<text className={s.key} x={x(0) + 14} y={r.y - 27}>{r.name} <tspan className={s.verdict}>{r.verdict}</tspan></text>
					<g data-m="estimate" data-x={x(0) - x(r.mid)}>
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
