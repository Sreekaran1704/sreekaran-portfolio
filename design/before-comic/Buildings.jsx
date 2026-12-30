import { Kid, Me, Parent } from './ReportCartoons';
import b from './Buildings.module.css';

// Three buildings with the front wall off. A dark room is flat gray with only
// its furniture; press it and the light comes on, the colour comes back, and I
// am in there doing the job. Shapes that take colour go through <F>, so a dark
// room can drain them all at once (Buildings.module.css).

export const C = {
	wood: '#c9a27b', dark: '#8a5a34', steel: '#9aa4ae', pale: '#fffdf6', board: '#2f4a3a', blue: '#1a5aa6',
	sky: '#cde6f4', yellow: '#f0c24a', green: '#7fae86', brick: '#d08a68', ink: '#1d1916', sand: '#e6d2ad', rose: '#e9a2b6',
};
export const F = ({ d, c = 'pale', thin }) => <path d={d} data-f="" fill={C[c]} className={thin ? b.fine : b.ink} />;
export const L = ({ d, thin }) => <path d={d} fill="none" className={thin ? b.fine : b.ink} />;
export const box = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}z`;
export const dot = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
export const each = (n, draw) => Array.from({ length: n }, (_, i) => draw(i));
export const T = ({ x, y, size = 11, light, children }) => <text x={x} y={y} fontSize={size} textAnchor="middle" className={light ? b.wordLight : b.word}>{children}</text>;

const Table = ({ x, y, w, h }) => <><F d={box(x, y, w, 7)} c="wood" /><L d={`M${x + 8} ${y + 7}v${h - 7}M${x + w - 8} ${y + 7}v${h - 7}`} /></>;
const Desk = ({ x, y, w, h }) => <F d={box(x, y, w, h)} c="wood" />;
export const Laptop = ({ x, y, w = 34 }) => <><F d={box(x, y - 23, w, 21)} c="steel" /><F d={box(x + 4, y - 19, w - 8, 13)} c="sky" thin /><F d={`M${x - 4} ${y - 2}h${w + 8}v3h${-w - 8}z`} c="steel" thin /></>;
const Chair = ({ x, y }) => <><L d={`M${x} ${y - 40}V${y}M${x} ${y - 20}h17V${y}`} /><F d={box(x - 2, y - 42, 5, 22)} c="wood" /></>;

// Each room gets lit, its width and the height of its floor. `lit` adds people.
const SCHOOL = [
	({ lit, h }) => {
		const treated = new Set([0, 3, 4, 7, 9, 10, 13, 14, 17, 18, 21, 22, 25, 26, 28]);
		return (
			<>
				<F d={box(96, 22, 166, 84)} />
				<F d="M100 26l54 8 40-8 64 12v26l-50 8-46-10-62 14z" c="green" thin />
				{each(30, (i) => <F key={i} d={dot(110 + (i % 10) * 15.4, 40 + Math.floor(i / 10) * 25, 5)} c={treated.has(i) ? 'blue' : 'pale'} thin />)}
				<Table x={278} y={h - 42} w={92} h={42} />
				<F d={box(296, h - 80, 56, 36)} c="steel" /><F d={box(302, h - 74, 44, 24)} c="yellow" thin />
				<L d={`M314 ${h - 80}l-10-16M328 ${h - 80}l12-17M308 ${h - 67}h32M308 ${h - 59}h20`} thin />
				{lit && <Me x={58} y={h - 97} s={0.58} pose="pin" look={2} />}
				{!lit && <L d={`M52 ${h}V${h - 80}M36 ${h}l16-80 16 80M42 ${h - 30}h20`} />}
			</>
		);
	},
	({ lit, h }) => (
		<>
			<F d={box(14, 20, 60, 40)} c="board" />
			<path d="M22 52q14-4 22-14t22-10" className={b.chalk} />
			{[104, 130, 156].map((x) => <Chair key={x} x={x} y={h} />)}
			{lit && <Me x={48} y={h - 83} s={0.5} look={2} />}
			<Desk x={18} y={h - 28} w={72} h={28} />
			<F d={box(26, h - 40, 26, 12)} /><F d={box(24, h - 34, 30, 6)} c="yellow" thin />
		</>
	),
	({ lit, h }) => (
		<>
			<L d="M96 34h78M96 62h78" /><F d={box(102, 18, 14, 16)} c="brick" /><F d={box(122, 14, 12, 20)} c="yellow" /><F d={box(142, 20, 20, 14)} c="green" />
			<F d={box(104, 46, 24, 16)} c="sand" /><F d={box(140, 42, 12, 20)} c="brick" />
			<Table x={90} y={h - 36} w={88} h={36} />
			<F d={`M106 ${h - 58}h40v18q-2 4-8 4h-24q-6 0-8-4z`} c="steel" /><L d={`M102 ${h - 58}h48M116 ${h - 66}q4-6 0-12M130 ${h - 66}q4-6 0-12`} thin />
			<F d={`M152 ${h - 36}q-2-22 10-22t10 22z`} c="sand" />
			{lit ? <Me x={46} y={h - 83} s={0.5} look={2} /> : <F d={`M22 ${h}q-6-44 16-46 22 2 16 46z`} c="sand" />}
			{lit && <g><F d={dot(82, h - 50, 10)} c="sky" /><L d={`M75 ${h - 43}l-8 8`} /></g>}
		</>
	),
	({ lit, h }) => (
		<>
			<F d={box(70, 16, 104, 52)} c="board" />
			<T x={122} y={40} size={12} light>print(</T><T x={122} y={56} size={12} light>“hello”)</T>
			{lit && <><Me x={36} y={h - 83} s={0.5} look={2} /><Kid x={98} y={h - 62} s={0.52} hair="plaits" /><Kid x={150} y={h - 62} s={0.52} flip /></>}
			<Desk x={78} y={h - 24} w={40} h={24} /><Desk x={130} y={h - 24} w={40} h={24} />
		</>
	),
	({ lit, h }) => (
		<>
			{[116, 148].map((x) => <g key={x}><F d={box(x, h - 92, 30, 92)} c="steel" /><L d={`M${x} ${h - 62}h30M${x} ${h - 32}h30M${x + 10} ${h - 78}h10M${x + 10} ${h - 48}h10M${x + 10} ${h - 18}h10`} thin /></g>)}
			<F d={`M70 ${h}l4-10 30-2 6 12z`} /><F d={`M76 ${h - 10}l-2-9 26 2 2 7z`} c="yellow" /><F d={`M82 ${h - 19}l4-8 18 4-2 6z`} />
			{lit && <Me x={36} y={h - 83} s={0.5} pose="raise" look={2} />}
			{lit && <g><L d={`M54 ${h - 98}L72 ${h - 16}`} /><F d={`M64 ${h - 18}l14-3 6 18-18 3z`} c="yellow" /></g>}
			{!lit && <L d={`M30 ${h}V${h - 86}M22 ${h - 10}h16`} />}
		</>
	),
];

export const Hat = ({ x, y, c }) => <><F d={`M${x - 9} ${y}q0-12 9-12t9 12z`} c={c} /><L d={`M${x - 12} ${y}h24`} /></>;
const SITE = [
	({ lit, h }) => (
		<>
			<F d={box(20, 24, 92, 62)} c="blue" /><path d="M30 76V48l20-12 20 12v28zM70 58h28v18H70M30 58h40" className={b.chalk} />
			<Table x={146} y={h - 46} w={146} h={46} />
			<F d={box(158, h - 72, 24, 22)} c="ink" /><F d={box(182, h - 62, 74, 10)} c="yellow" />
			<L d={`${each(9, (i) => `M${190 + i * 8} ${h - 62}v${i % 2 ? 4 : 6}`).join('')}M256 ${h - 66}v18`} thin />
			<F d={dot(262, 40, 22)} />{lit ? <><path d="M262 40V18a22 22 0 0 1 0 44z" fill={C.yellow} className={b.fine} /><L d="M262 40V24M262 40v14" /></> : <L d="M262 40V24M262 40h12" />}
			<L d={`M366 ${h}V8M352 ${h}V8M352 24l14 14M352 52l14 14M352 80l14 14M352 108l14 14`} thin />
			{lit ? <><Me x={124} y={h - 97} s={0.58} pose="raise" look={2} /><g transform={`translate(151 ${h - 94}) rotate(-8)`}><F d={box(-15, -12, 30, 22)} c="ink" /><F d={box(-12, -9, 24, 16)} c="sky" thin /></g><Parent x={320} y={h - 74} s={0.62} hair="cap" pose="gasp" flip /></> : <Hat x={318} y={h - 30} c="yellow" />}
			<Desk x={294} y={h - 30} w={50} h={30} />
		</>
	),
	({ lit, h }) => (
		<>
			<L d="M104 40h74M104 74h74" />
			{each(6, (i) => <F key={i} d={box(108 + i * 11, 18, 9, 22)} c={i % 2 ? 'blue' : 'yellow'} thin />)}{each(6, (i) => <F key={i} d={box(108 + i * 11, 52, 9, 22)} c={i % 2 ? 'green' : 'brick'} thin />)}
			<F d={`M92 ${h}l8-14 22-4 8 18z`} /><F d={`M118 ${h}l2-20 26 6 6 14z`} /><F d={`M104 ${h - 16}l10-14 22 8-6 8z`} c="yellow" />
			{lit ? <Me x={50} y={h - 83} s={0.5} look={2} /> : <L d={`M40 ${h}v-44h24v44M40 ${h - 22}h24`} />}
		</>
	),
	({ lit, h }) => (
		<>
			<F d={box(60, 16, 78, 54)} /><F d={box(70, 48, 10, 14)} c="sky" thin /><F d={box(86, 40, 10, 22)} c="sky" thin /><F d={box(102, 32, 10, 30)} c="sky" thin /><F d={box(118, 24, 10, 38)} c="blue" thin />
			<L d={`M82 70L74 ${h}M116 70l8 ${h - 70}`} />
			{lit && <><Me x={32} y={h - 83} s={0.5} look={2} /><Parent x={156} y={h - 72} s={0.56} hair="cap" pose="gasp" flip /></>}
			<Desk x={132} y={h - 26} w={48} h={26} />
		</>
	),
	({ lit, h }) => (
		<>
			<L d="M66 40h112M66 70h112" />
			{each(10, (i) => <Hat key={i} x={80 + (i % 5) * 21} y={36 + Math.floor(i / 5) * 30} c={i < 8 ? 'yellow' : 'blue'} />)}
			{lit && <><Me x={34} y={h - 83} s={0.5} look={2} /><Parent x={128} y={h - 58} s={0.5} hair="bun" pose="whisper" /></>}
			<Desk x={90} y={h - 22} w={82} h={22} /><F d={box(98, h - 28, 22, 6)} />
		</>
	),
	({ lit, h }) => (
		<>
			<F d={box(14, 18, 44, 32)} c="yellow" /><path d="M31 26v16l14-8z" fill={C.ink} />
			<L d={`M152 ${h - 52}L136 ${h}M152 ${h - 52}l16 52M152 ${h - 52}v52`} />
			<F d={box(134, h - 80, 38, 28)} c="ink" /><F d={`M134 ${h - 74}l-14-6v28l14-6z`} c="steel" /><F d={dot(162, h - 86, 8)} c="steel" />
			{lit ? <Me x={80} y={h - 83} s={0.5} pose="raise" look={2} /> : <L d={`M70 ${h}v-36h26v36M66 ${h - 36}h34`} />}
		</>
	),
];

const CAMPUS = [
	({ lit, h }) => (
		<>
			<Table x={90} y={h - 40} w={88} h={40} />
			<F d={box(102, h - 74, 62, 34)} c="steel" /><F d={`M112 ${h - 74}l4-18h32l4 18z`} /><F d={`M112 ${h - 56}h42l4 26-12-4-10 6-12-6-14 6z`} /><F d={dot(156, h - 66, 3)} c="brick" thin />
			{lit ? <Me x={48} y={h - 83} s={0.5} pose="raise" look={2} /> : <F d={box(26, h - 34, 40, 34)} c="brick" />}
			{lit && <g transform={`translate(71 ${h - 84}) rotate(20)`}><F d="M-3 14V-12l-6-6v-9l5 4h8l5-4v9l-6 6v26z" c="steel" /></g>}
		</>
	),
	({ lit, h }) => (
		<>
			<F d={box(70, 18, 100, 42)} />{[[82, 50], [94, 44], [104, 46], [116, 36], [130, 34], [144, 26], [156, 28]].map(([x, y]) => <F key={x} d={dot(x, y, 3)} c="blue" thin />)}<L d="M78 54L162 24" thin />
			{lit && <><Me x={34} y={h - 83} s={0.5} look={2} /><Kid x={100} y={h - 62} s={0.52} /><Kid x={154} y={h - 62} s={0.52} flip hair="plaits" /></>}
			<Desk x={74} y={h - 26} w={104} h={26} /><Laptop x={108} y={h - 27} w={30} />
		</>
	),
];

/* ---------- The buildings ---------- */

const wide = (y, h) => [8, y, 384, h];
const left = (y, h) => [8, y, 188, h];
const right = (y, h) => [204, y, 188, h];
const FIVE = [wide(74, 150), left(250, 126), right(250, 126), left(402, 126), right(402, 126)];

const SchoolRoof = () => (
	<><F d="M-4 74L200 18 404 74z" c="brick" /><L d="M200 18V-6" /><F d="M200-6h30l-7 8 7 8h-30z" c="yellow" /><F d={dot(200, 50, 13)} /><L d="M200 50v-8M200 50h6" thin /></>
);
const Crane = () => (
	<>
		<L d="M14 74V52M60 74V56M108 74V50M154 74V58M388 74V54" />
		<F d="M308 74V-14h18v88z" c="yellow" /><L d="M308 58l18-14M308 36l18-14M308 14l18-14M308 74V-14" thin />
		<F d="M172-22h200v12H172z" c="yellow" /><L d="M190-10l12-12M214-10l12-12M238-10l12-12M262-10l12-12M286-10l12-12M317-22l-62 0M317-38L190-22M317-38l50 16" thin />
		<F d="M344-10h24v18h-24z" c="steel" /><L d="M208-10V26" /><F d="M190 26h36v16h-36z" c="brick" />
	</>
);
const Dome = () => (
	<><F d="M150 60q0-46 50-46t50 46z" c="green" /><L d="M200 14V0" /><F d="M-4 84L30 60h340l34 24z" c="sand" /><L d="M60 72h280" thin /></>
);

export const BUILDINGS = {
	avanthi: { rooms: SCHOOL, plan: FIVE, Roof: SchoolRoof, box: [-10, -44, 420, 602], wall: 'brick' },
	'sree-nirman': { rooms: SITE, plan: FIVE, Roof: Crane, box: [-10, -44, 420, 602], wall: 'steel' },
	umkc: { rooms: CAMPUS, plan: [left(92, 126), right(92, 126)], Roof: Dome, box: [-10, -8, 420, 256], wall: 'sand' },
};
export const SLAB = 26;

// A hand-held pen: every straight line wanders a little.
export const Pen = ({ id }) => (
	<filter id={id} x="-2%" y="-2%" width="104%" height="104%">
		<feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="1" seed="3" />
		<feDisplacementMap in="SourceGraphic" scale="3" xChannelSelector="R" yChannelSelector="G" />
	</filter>
);

const Inside = ({ Room, lit, w, h }) => (
	<>
		{lit && <path d={`M${w / 2 - 14} 14L${w * 0.08} ${h}H${w * 0.92}L${w / 2 + 14} 14z`} className={b.glow} />}
		<Room lit={lit} w={w} h={h} />
		<L d={`M${w / 2} 0v7`} thin /><path d={`M${w / 2 - 13} 15q2-9 13-9t13 9z`} className={b.lamp} />
	</>
);

// One room on its own, lit, for the top of its full story.
export function RoomPicture({ id, at }) {
	const [, , w, h] = BUILDINGS[id].plan[at];
	return (
		<svg className={`${b.building} ${b.lit}`} viewBox={`-3 -3 ${w + 6} ${h + 6}`} aria-hidden="true">
			<defs><Pen id="pen-room" /><clipPath id="room-edge"><rect width={w} height={h} /></clipPath></defs>
			<g filter="url(#pen-room)">
				<g clipPath="url(#room-edge)"><rect width={w} height={h} className={b.wall} /><Inside Room={BUILDINGS[id].rooms[at]} lit w={w} h={h} /></g>
				<rect width={w} height={h} className={b.frame} />
			</g>
		</svg>
	);
}

export default function Building({ id, signs, at }) {
	const { rooms, plan, Roof, box: view, wall } = BUILDINGS[id];
	const top = plan[0][1];
	const foot = view[1] + view[3] - 4;
	return (
		<svg className={b.building} viewBox={view.join(' ')} aria-hidden="true">
			<defs>
				<Pen id={`pen-${id}`} />
				{plan.map(([x, y, w, h], i) => <clipPath key={i} id={`${id}-${i}`}><rect x={x} y={y} width={w} height={h} /></clipPath>)}
			</defs>
			<g filter={`url(#pen-${id})`}>
				<Roof />
				<path d={box(0, top - 4, 400, foot - top + 4)} fill={C[wall]} className={b.ink} />
				{plan.map(([x, y, w, h], i) => {
					const lit = at === i;
					const Room = rooms[i];
					return (
						<g key={i} className={lit ? b.lit : b.dark} data-room={i}>
							<g clipPath={`url(#${id}-${i})`}>
								<rect x={x} y={y} width={w} height={h} className={b.wall} />
								<g transform={`translate(${x} ${y})`}><Inside Room={Room} lit={lit} w={w} h={h} /></g>
							</g>
							<rect x={x} y={y} width={w} height={h} className={b.frame} />
							<rect x={x} y={y + h} width={w} height={SLAB} className={b.slab} />
						</g>
					);
				})}
			</g>
			{plan.map(([x, y, w, h], i) => <text key={i} x={x + w / 2} y={y + h + 18} textAnchor="middle" className={at === i ? b.signLit : b.sign}>{signs[i]}</text>)}
		</svg>
	);
}
