import s from './SouthwestStory.module.css';

const signed = (v) => (v === 0 ? '0.0' : `${v < 0 ? '−' : '+'}${Math.abs(v).toFixed(1)}`);

// The average gap in each period, full months only (notebooks/phas2_explore.ipynb).
// Gray is lateness that was already there. Only the part that came after the
// bag-fee months, once seats were assigned, gets the strong color.
const PERIODS = [
	['Before the changes', 'January 2024 to April 2025', 1.5],
	['When bags cost money', 'June 2025 to January 2026', 3.4],
	['When seats were assigned', 'February to July 2026', 7.0],
];

export function GapChart({ children }) {
	return (
		<figure className={s.gap}>
			<figcaption>
				<h2>The gap doubled <mark>once seats were assigned</mark></h2>
				<p>How many minutes later than its rivals Southwest left, on average. Same routes, same months.</p>
			</figcaption>
			<div className={s.rows}>
				<p className={s.start}>Rivals leave here</p>
				{PERIODS.map(([name, dates, v], n) => (
					<div key={name} className={s.period}>
						<p><strong>{name}</strong> <span>{dates}</span></p>
						<div className={s.late}>
							<i style={{ '--share': v / 7 }}>
								{n === 2 && <b style={{ width: `${(3.6 / 7) * 100}%` }}><span>+3.6 min<em> after the seats changed</em></span></b>}
							</i>
							<span><strong>{v.toFixed(1)}</strong> min later</span>
						</div>
					</div>
				))}
				{children}
			</div>
			<p className={s.read}>The rivals are American, Delta and United. Every single month is in the notebook at the end.</p>
		</figure>
	);
}

export const BagTag = () => (
	<svg viewBox="0 0 110 240" aria-hidden="true">
		<path className={s.line} d="M55 34C30 8 34 2 55 2S80 8 55 34" />
		<path className={s.slip} d="M20 30H90L104 46V238H6V46Z" />
		<circle cx="55" cy="46" r="6" className={s.line} />
		<text className={s.type} x="55" y="82" textAnchor="middle">1 BAG</text>
		<text className={s.type} x="55" y="106" textAnchor="middle" textDecoration="line-through">FREE</text>
		<text className={s.loud} x="55" y="140" textAnchor="middle">PAID</text>
		<path className={s.ink} d="M18 160H92V164H18zM18 168H92V170H18zM18 175H92V182H18zM18 186H92V188H18zM18 192H92V198H18zM18 202H92V204H18zM18 209H92V213H18zM18 218H92V224H18z" />
	</svg>
);

export const BoardingPass = () => (
	<svg viewBox="0 0 130 240" aria-hidden="true">
		<path className={s.slip} d="M4 4H126V152A9 9 0 0 0 126 170V236H4V170A9 9 0 0 0 4 152Z" />
		<path className={s.ink} d="M4 4H126V34H4Z" />
		<path className={s.line} strokeDasharray="5 5" d="M16 161H114" />
		<text className={s.type} x="16" y="62">SEAT</text>
		<text className={s.type} x="16" y="86" textDecoration="line-through">ANY</text>
		<text className={s.loud} x="16" y="118">YOURS</text>
		<path className={s.ink} d="M16 184H20V222H16zM24 184H26V222H24zM31 184H37V222H31zM41 184H43V222H41zM48 184H54V222H48zM58 184H60V222H58zM65 184H69V222H65zM74 184H80V222H74zM84 184H86V222H84zM91 184H97V222H91zM101 184H103V222H101zM108 184H114V222H108z" />
	</svg>
);

export function GateStops() {
	const most = 75;
	return (
		<dl className={s.bars}>
			{[['Southwest', 48, '48 min', s.her], ['Rivals', 75, '68 to 75 min', '']].map(([who, v, label, cls]) => (
				<div key={who} className={cls}><dt>{who}</dt><dd><i style={{ '--share': v / most }} />{label}</dd></div>
			))}
		</dl>
	);
}

// One real turnaround. The planned stop is drawn at Southwest's usual 48 minutes.
export const OnePlane = () => (
	<figure className={s.gate}>
		<div className={s.track}><div className={s.planned}>The planned stop</div></div>
		<div className={s.track}><div className={s.real}>What the plane really did</div></div>
		<p className={s.ends}><span>Landed 19 minutes early</span><span>Left 2 minutes late</span></p>
		<figcaption>My formula said the gate ran 21 minutes over. The planned stop is drawn at Southwest’s usual 48 minutes.</figcaption>
	</figure>
);

// [what was run, minutes added after seating began, the step that shows it, is it a fake]
const RUNS = [
	['My main answer', 3.6, 0],
	['Without four messy months', 3.0, 1],
	['Starting in August 2024', 3.7, 2],
	['Against American only', 3.3, 3],
	['Against Delta only', 4.7, 3],
	['Against United only', 3.3, 3],
	['Pretend it was American', 0.2, 4, true],
	['Pretend it was Delta', -0.2, 4, true],
	['Pretend it was United', 0, 4, true],
];
const BAGS = [['Southwest, the real one', 2.1], ['Pretend it was American', 2.8]];
const across = (v) => `${((v + 1) / 6) * 100}%`;

const Row = ([name, v, step, fake], at) => (
	<div key={name} className={`${s.row} ${step > at ? s.later : ''} ${step === at ? s.now : ''} ${fake ? s.fake : ''}`}>
		<span>{name}</span><div className={s.rail}><i style={{ left: across(v) }} /></div><b>{step > at ? '' : signed(v)}</b>
	</div>
);

export const checks = [
	['Southwest slipped 3.6 minutes further behind after the seats changed.', 'That’s on top of the bag-fee months, comparing route by route and month by month. It’s the number I had to test.'],
	['I left out four messy months.', 'An outage or a wave of cancellations can look like a change. The answer dropped to 3.0, but it stayed.'],
	['I started the data later.', 'If an answer depends on where I start counting, it isn’t an answer. It came out at 3.7.'],
	['I compared it with one rival at a time.', 'One odd airline could make Southwest look worse than it is. All three gave the same story: 3.3, 4.7 and 3.3.'],
	['Then I pretended a rival was the one that changed.', 'They changed nothing, so a fair test should find nothing. It found almost nothing: every fake landed next to zero.'],
	['The bag fees failed that same test.', 'Pretending American had changed gave a bigger number than Southwest’s real one. So I don’t say bag fees slowed anything down.'],
];

export const Tests = ({ at }) => (
	<div className={s.tests}>
		<div className={at < 5 ? s.show : undefined}>
			{RUNS.map((run) => Row(run, at))}
			<p className={s.key}><i /><span>extra minutes after the seats changed</span></p>
		</div>
		<div className={`${s.bag} ${at === 5 ? s.show : ''}`}>
			{BAGS.map(([name, v], i) => Row([name, v, 5, i > 0], 5))}
			<p className={s.key}><i /><span>extra minutes in the bag-fee months</span></p>
		</div>
	</div>
);
