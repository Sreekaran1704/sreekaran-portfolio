import s from './FanhouseStory.module.css';

// Every number here is from CASE_STUDY.md in the repo or data/fanhouseCharts.json,
// shown in cents per customer per day.

const signed = (v) => `${v < 0 ? '−' : v > 0 ? '+' : ''}${Math.abs(v).toFixed(1)}¢`;

export const MemberCard = ({ className }) => (
	<svg className={className} viewBox="0 0 320 202" aria-hidden="true">
		<rect className={s.cardFace} x="1" y="1" width="318" height="200" rx="14" />
		<text className={s.cardName} x="24" y="54">FanHouse</text>
		<text className={s.cardSmall} x="24" y="150">MEMBER SINCE</text>
		<text className={s.cardBig} x="24" y="176">OCT 2024</text>
		<text className={s.cardSmall} x="296" y="176" textAnchor="end">10% OFF</text>
	</svg>
);

// What everyone else spent in a day, and the extra the members spent on top.
const GAPS = [
	['Before the membership existed', 'January to September 2024', 65.6, 92.2, '40.6% more', 'future members'],
	['After it opened', 'October 2024 to December 2025', 78.5, 96, '22.3% more', 'members'],
];

export const BeforeAfter = () => (
	<figure className={s.gap}>
		<figcaption>
			<h2>The gap was there <mark>before the membership</mark></h2>
			<p>What a customer spent in a day, on average.</p>
		</figcaption>
		<MemberCard className={s.card} />
		{GAPS.map(([when, dates, others, members, more, who]) => (
			<div key={when} className={s.when}>
				<p><strong>{when}</strong> <span>{dates}</span></p>
				<div className={s.bar}>
					<i className={s.others} style={{ '--v': others }}><span>Everyone else</span></i>
					<i className={s.extra} style={{ '--v': members - others }}><span>{more}</span></i>
					<b><strong>{Math.round(members)}¢</strong> {who}<em>{more}</em></b>
				</div>
			</div>
		))}
	</figure>
);

export const TenOff = () => (
	<svg viewBox="0 0 150 150" aria-hidden="true">
		<path className={s.slip} d="M8 62 62 8H134A8 8 0 0 1 142 16V88L88 142A8 8 0 0 1 77 142L8 73A8 8 0 0 1 8 62Z" />
		<circle className={s.line} cx="117" cy="33" r="8" />
		<g transform="rotate(-45 76 78)" textAnchor="middle"><text className={s.loud} x="76" y="82">10%</text><text className={s.type} x="76" y="101">OFF</text></g>
	</svg>
);

export const Coins = () => (
	<svg viewBox="0 0 150 150" aria-hidden="true">
		{[118, 103, 88].map((y) => <path key={y} className={s.slip} d={`M18 ${y}V${y + 14}C18 ${y + 34} 132 ${y + 34} 132 ${y + 14}V${y}`} />)}
		<ellipse className={s.slip} cx="75" cy="76" rx="57" ry="28" />
		<ellipse className={s.line} cx="75" cy="76" rx="45" ry="20" />
		<text className={s.type} x="75" y="81" textAnchor="middle">10% BACK</text>
	</svg>
);

export const Ticket = () => (
	<svg viewBox="0 0 150 150" aria-hidden="true">
		<path className={s.slip} d="M6 30H144V62A11 11 0 0 0 144 86V120H6V86A11 11 0 0 0 6 62Z" />
		<path className={s.line} strokeDasharray="4 5" d="M18 74H132" />
		<text className={s.loud} x="75" y="62" textAnchor="middle">$99</text>
		<text className={s.type} x="75" y="106" textAnchor="middle">A YEAR</text>
	</svg>
);

// Members and their twins, before and after. The scale runs from 86 to 95 cents.
const y = (v) => 262 - (v - 86) * 26;
export const Twins = () => (
	<figure className={s.twins}>
		<svg viewBox="0 0 560 300" role="img" aria-label="Members and their twins both started at 87 cents a day. Members rose to 93 cents and their twins to 94.">
			<path className={s.post} d="M130 24V270M370 24V270" />
			<text className={s.when2} x="130" y="292" textAnchor="middle">Before</text>
			<text className={s.when2} x="370" y="292" textAnchor="middle">After</text>
			<path className={s.twinLine} d={`M130 ${y(87.41)}L370 ${y(94.03)}`} />
			<path className={s.memberLine} d={`M130 ${y(87.5)}L370 ${y(93.1)}`} />
			<circle className={s.both} cx="130" cy={y(87.45)} r="9" />
			<circle className={s.twinDot} cx="370" cy={y(94.03)} r="8" />
			<circle className={s.memberDot} cx="370" cy={y(93.1)} r="8" />
			<text className={s.num} x="112" y={y(87.45) + 8} textAnchor="end">87¢</text>
			<text className={s.num} x="390" y={y(94.03) + 2}>94¢ <tspan className={s.who}>Twins</tspan></text>
			<text className={s.num} x="390" y={y(93.1) + 14}>93¢ <tspan className={s.who}>Members</tspan></text>
		</svg>
		<figcaption>What each group paid in a day. The scale starts at 86¢, so a small gap can be seen.</figcaption>
	</figure>
);

export const Receipt = () => (
	<div className={s.receipt}>
		<p className={s.shop}>FanHouse</p>
		<p className={s.sub}>One member, one day, compared with their twin</p>
		<dl>
			<div><dt>Put in the bag</dt><dd className={s.up}>+13.7¢</dd></div>
			<div><dt>Discounts and coins</dt><dd>−14.7¢</dd></div>
			<div className={s.total}><dt>Paid</dt><dd>−1.0¢</dd></div>
		</dl>
		<p className={s.sub}>Paid could be anywhere from −2.3¢ to +0.3¢</p>
		<svg viewBox="0 0 200 34" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H4V34H0zM8 0H10V34H8zM14 0H21V34H14zM25 0H27V34H25zM31 0H37V34H31zM41 0H43V34H41zM48 0H52V34H48zM56 0H63V34H56zM67 0H69V34H67zM73 0H79V34H73zM84 0H86V34H84zM90 0H97V34H90zM101 0H103V34H101zM107 0H111V34H107zM116 0H122V34H116zM126 0H128V34H126zM132 0H139V34H132zM143 0H145V34H143zM150 0H156V34H150zM160 0H162V34H160zM166 0H173V34H166zM177 0H181V34H177zM185 0H187V34H185zM192 0H200V34H192z" /></svg>
	</div>
);

// [what was run, change in cents a day, lowest, highest, the step that shows it]
const RUNS = [
	['My main answer', -1.03, -2.32, 0.27, 0],
	['Stricter twins', -0.98, -2.28, 0.32, 1],
	['Looser twins', -1.32, -2.61, -0.02, 2],
	['If members were already slipping', -0.03, -1.32, 1.27, 3],
	['If members were already climbing', -2.03, -3.32, -0.73, 3],
	['The true answer', -1.13, null, null, 4],
];
const at100 = (v) => ((v + 3.5) / 5) * 100;

export const checks = [
	['Members paid about a cent less a day than their twins.', 'The line shows how far off that could be. It crosses zero, so I can’t say if they paid less, more or the same.'],
	['I matched the twins more strictly.', 'A bad match could fake an answer. With much closer twins, it barely moved.'],
	['Then I matched them more loosely.', 'Now it looks like a real drop, but only just. An answer that changes with one setting isn’t settled, so I don’t call it one.'],
	['What if the pairs were already drifting apart?', 'One of seven checks on the months before launch raised a flag. So I tried a drift of one cent a day, each way. That’s enough to change the story.'],
	['Last, I looked at the true answer.', 'I made these customers up, so I could run the same store without the benefits. The truth was −1.1¢. I had said −1.0¢. In 40 smaller stores, my range held the truth every time.'],
];

export const Tests = ({ at }) => (
	<div className={s.tests}>
		<p className={s.sides}><span>Paid less</span><span>Paid more</span></p>
		{RUNS.map(([name, v, low, high, step]) => (
			<div key={name} className={`${s.row} ${step > at ? s.later : ''} ${step === at ? s.now : ''}`}>
				<span>{name}</span>
				<div className={s.rail}>
					{low !== null && <u style={{ left: `${at100(low)}%`, width: `${at100(high) - at100(low)}%` }} />}
					<i className={low === null ? s.truth : undefined} style={{ left: `${at100(v)}%` }} />
				</div>
				<b>{step > at ? '' : signed(Math.abs(v) < 0.05 ? 0 : v)}</b>
			</div>
		))}
		<p className={s.key}>Cents a day. The black line is no change.</p>
	</div>
);
