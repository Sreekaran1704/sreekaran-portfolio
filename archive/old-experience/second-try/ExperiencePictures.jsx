import { AdmissionsCartoon, PricingCartoon } from './ReportCartoons';
import p from './ExperiencePictures.module.css';

// One job each: blue (black in black & white) is the thing the picture is
// about, quiet gray is what it is compared with. Every mark has its own label.

const Draw = ({ w = 460, h, label, children }) => (
	<svg className={p.draw} viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label}>{children}</svg>
);
const Words = ({ x = 0, y, end, mid, as = 'note', children }) => (
	<text x={x} y={y} className={p[as]} textAnchor={end ? 'end' : mid ? 'middle' : undefined}>{children}</text>
);

/* ---------- The picture beside each job ---------- */

// A builder's tape. data-m names the parts components/projects/cardMoves.js moves.
const Tape = ({ y, id, long, now }) => (
	<g transform={`translate(0 ${y})`}>
		<clipPath id={id}><rect x="68" y="-20" width="392" height="80" /></clipPath>
		<g clipPath={`url(#${id})`}>
			<g transform={`translate(${long - 380} 0)`}>
				<g data-m={now ? 'blade' : undefined}>
					<rect x="68" y="14" width="380" height="34" className={now ? p.main : p.quiet} />
					<path d={Array.from({ length: 37 }, (_, i) => `M${78 + i * 10} 14v${i % 4 === 3 ? 17 : 9}`).join('')} className={now ? p.ticksOn : p.ticks} />
					<path d="M448 8v46" className={p.hook} />
				</g>
			</g>
		</g>
		<g data-m={now ? 'case' : undefined}>
			<rect x="2" y="-8" width="70" height="66" rx="13" className={p.case} />
			<circle cx="37" cy="25" r="16" className={p.wheel} />
		</g>
	</g>
);

export const BidTape = () => (
	<Draw h={246} label="Two measuring tapes. The one for before is pulled all the way out. The one for after the tool reaches half as far.">
		<Words y={18}>Before the tool</Words>
		<Tape y={44} id="tape-then" long={380} />
		<Words y={146} as="strong">With the tool</Words>
		<Tape y={174} id="tape-now" long={190} now />
		<text x="286" y="211" className={p.big} data-m="half">Half</text>
	</Draw>
);

const Ask = ({ x, y, on, m }) => (
	<g transform={`translate(${x} ${y})`}>
		<g data-m={m}>
			<path d="M4 0h26a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4H16l-9 9v-9H4a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4z" className={on ? p.main : p.quiet} />
			<text x="17" y="22" textAnchor="middle" className={on ? p.askOn : p.ask}>?</text>
		</g>
	</g>
);

export const ElevenAsks = () => (
	<Draw h={246} label="Areas with the usual ad: 10 enquiries. Areas that also saw the test and its last date: about 11.">
		<Words y={36}>Saw the usual ad</Words>
		{Array.from({ length: 10 }, (_, i) => <Ask key={i} x={i * 42} y={54} />)}
		<Words y={156} as="strong">Also saw the test and its last date</Words>
		{Array.from({ length: 11 }, (_, i) => <Ask key={i} x={i * 42} y={174} on m={i === 10 ? 'late' : 'ask'} />)}
	</Draw>
);

/* ---------- Sree Nirman, a step at a time ---------- */

const Crossing = () => (
	<Draw h={290} label="An example. The price past bids suggest slopes down, today’s cost climbs, and the two cross.">
		<path d="M20 80L440 190" className={p.lineQuiet} />
		<path d="M20 236C170 226 290 160 440 60" className={p.lineMain} />
		<circle cx="292" cy="151" r="8" className={p.meet} />
		<Words x={20} y={60}>What past bids say</Words>
		<Words x={440} y={40} end as="strongMain">What it costs today</Words>
		<path d="M20 262H440" className={p.base} />
		<Words x={20} y={284}>Then</Words><Words x={440} y={284} end>Now</Words>
	</Draw>
);

// Real bids are solid; the ones made from their pattern are dashed.
const Slips = () => (
	<Draw h={290} label="A few solid slips for real bids, and many dashed slips for made-up bids that follow their pattern.">
		{Array.from({ length: 24 }, (_, i) => {
			const real = i % 8 < 2 && i < 16;
			return (
				<g key={i} transform={`translate(${(i % 8) * 58 + 2} ${Math.floor(i / 8) * 74 + 6})`}>
					<path d="M0 0h32l12 12v46H0z" className={real ? p.real : p.made} />
					<path d="M9 24h26M9 34h26M9 44h16" className={real ? p.linesOn : p.lines} />
				</g>
			);
		})}
		<path d="M2 244h22v26H2z" className={p.real} /><Words x={34} y={263} as="strong">Real bids</Words>
		<path d="M172 244h22v26h-22z" className={p.made} /><Words x={204} y={263}>Made to match</Words>
	</Draw>
);

const Models = () => (
	<ol className={p.models}>
		<li><strong>A plain line</strong><span>The one to beat</span></li>
		<li><strong>Ridge</strong><span>Keeps every clue, but calms them down</span></li>
		<li><strong>Lasso</strong><span>Drops the clues that don’t help</span></li>
	</ol>
);

const Range = () => (
	<Draw h={290} label="An example answer: a price between 36.2 and 42.4 lakh rupees, pushed most by materials, then labor, location and time.">
		<path d="M20 70H440" className={p.base} />
		<rect x="140" y="52" width="180" height="36" className={p.main} />
		<Words x={140} y={36} mid as="strong">₹36.2L</Words><Words x={320} y={36} mid as="strong">₹42.4L</Words>
		<Words y={138} as="strong">What’s pushing it</Words>
		{[['Materials', 280], ['Labor', 216], ['Location', 164], ['Time', 100]].map(([name, size], i) => (
			<g key={name}><Words y={176 + i * 34}>{name}</Words><rect x="120" y={162 + i * 34} width={size} height="18" className={p.quiet} /></g>
		))}
	</Draw>
);

/* ---------- Avanthi, a step at a time ---------- */

const House = ({ x, y }) => <path transform={`translate(${x} ${y})`} d="M0 26L24 4l24 22v32H0zM18 58V38h12v20" className={p.item} />;
const School = ({ x, y }) => <path transform={`translate(${x} ${y})`} d="M0 74V34h28L50 12l22 22h28v40zM42 74V52h16v22M12 46h12M76 46h12M50 12V-6h16v9H50" className={p.item} />;
const Go = ({ d }) => <path d={d} className={p.arrow} />;

const Areas = () => (
	<Draw h={290} label="In older areas, families go to the school. In newer areas, the school goes to families.">
		<Words y={22} as="strong">Older areas</Words>
		<House x={4} y={52} /><Go d="M76 86H312M298 74l14 12-14 12" /><School x={340} y={36} />
		<Words y={172} as="strong">Newer areas</Words>
		<House x={4} y={202} /><Go d="M312 236H76M90 224l-14 12 14 12" /><School x={340} y={186} />
	</Draw>
);

// An example split; fifteen of the thirty are marked.
const TREATED = new Set([0, 3, 4, 7, 9, 10, 13, 14, 17, 18, 21, 22, 25, 26, 28]);
const Pins = () => (
	<Draw h={290} label="Thirty PIN codes, split by chance: fifteen saw the usual ad, fifteen also saw the test and its last date.">
		{Array.from({ length: 30 }, (_, i) => (
			<path key={i} transform={`translate(${(i % 10) * 46 + 6} ${Math.floor(i / 10) * 64 + 6})`} d="M16 46C4 30 0 24 0 16a16 16 0 0 1 32 0c0 8-4 14-16 30zM16 10a6 6 0 1 0 .1 0z" fillRule="evenodd" className={TREATED.has(i) ? p.main : p.quiet} />
		))}
		<rect x="6" y="216" width="20" height="20" className={p.quiet} /><Words x={36} y={232}>15 saw the usual ad</Words>
		<rect x="6" y="250" width="20" height="20" className={p.main} /><Words x={36} y={266} as="strong">15 also saw the test and its last date</Words>
	</Draw>
);

const Open = () => (
	<ul className={p.models}>
		<li><strong>Is 30 enough?</strong><span>It’s small</span></li>
		<li><strong>Could it be luck?</strong><span>I didn’t test for that</span></li>
		<li><strong>The test, or the last date?</strong><span>I changed both together</span></li>
	</ul>
);

const Bus = ({ y, on }) => (
	<g transform={`translate(0 ${y})`}>
		<path d="M2 4h200q34 0 38 46v42H2z" className={on ? p.busOn : p.item} />
		{[16, 62, 108, 154].map((x) => <rect key={x} x={x} y="18" width="32" height="26" className={p.window} />)}
		{on && <path d="M2 62h237v12H2z" className={p.paper} />}
		<circle cx="54" cy="94" r="17" className={p.tyre} /><circle cx="186" cy="94" r="17" className={p.tyre} />
	</g>
);
const Buses = () => (
	<Draw h={290} label="A plain school bus with the old branding, and a bold one with the new branding.">
		<Bus y={8} /><Words x={264} y={66}>Old branding</Words>
		<Bus y={158} on /><Words x={264} y={216} as="strong">New branding</Words>
	</Draw>
);

export const LEADS = { 'sree-nirman': BidTape, avanthi: ElevenAsks };
export const STEPS = {
	'sree-nirman': [PricingCartoon, Crossing, Slips, Models, Range],
	avanthi: [AdmissionsCartoon, Areas, Pins, ElevenAsks, Open, Buses],
};
