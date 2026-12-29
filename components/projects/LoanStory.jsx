import s from './LoanStory.module.css';

// Scores are how far a model missed, as a share of how far a lazy guess missed
// (MASE against "same as this time last year"). Every one is from docs/phase2_modeling.md,
// docs/phase3_ml.md or docs/refactor_writeup.md in the repo.

export const AnswerKey = ({ className }) => (
	<svg className={className} viewBox="0 0 210 200" aria-hidden="true">
		<g transform="rotate(8 120 100)">
			<path className={s.key} d="M66 14H196V188H66Z" />
			<text className={s.keyType} x="190" y="38" textAnchor="end">ANSWERS</text>
		</g>
		<g transform="rotate(-3 90 100)">
			<path className={s.sheet} d="M18 22H116V192H18Z" />
			<text className={s.type} x="30" y="52">TEST</text>
			<path className={s.rule} d="M30 72H104M30 92H104M30 112H86M30 142H104M30 162H76" />
			<path className={s.staple} d="M92 34 109 43" />
		</g>
	</svg>
);

const SCORES = [
	['Before tuning', 18, '18%'],
	['After five rounds of tuning', 2.5, '2.5%'],
	['After I closed the leak', 62.2, '62%'],
];

export const TooGood = () => (
	<figure className={s.lead}>
		<figcaption>
			<h2>One score was <mark>too good to be true</mark></h2>
			<p>How far the model missed, next to a simple guess. Shorter is better.</p>
		</figcaption>
		<AnswerKey className={s.paper} />
		{SCORES.map(([name, v, label], i) => (
			<div key={name} className={`${s.score} ${i === 1 ? s.leaky : ''}`}>
				<p>{name}</p>
				<div><i style={{ width: `${v * 1.1}%` }} /><b>{label}</b></div>
			</div>
		))}
		<p className={s.note}>The simple guess says “same as this time last year”, and counts as 100%. All three bars are the same model on the same loans. The first score had the leak too.</p>
	</figure>
);

// FRED series DRALACBS, every quarter from January 1991 to April 2026.
const LATE = [6.05, 6.11, 5.93, 5.78, 5.51, 5.37, 5.16, 4.8, 4.47, 4.16, 3.83, 3.36, 3.14, 2.86, 2.65, 2.51, 2.52, 2.49, 2.49, 2.46, 2.42, 2.46, 2.42, 2.39, 2.36, 2.3, 2.24, 2.23, 2.21, 2.16, 2.15, 2.17, 2.16, 2.13, 2.16, 2.02, 2.05, 2.12, 2.17, 2.31, 2.39, 2.53, 2.69, 2.68, 2.68, 2.68, 2.61, 2.52, 2.48, 2.37, 2.17, 2.1, 1.91, 1.81, 1.72, 1.62, 1.58, 1.56, 1.55, 1.53, 1.5, 1.51, 1.58, 1.69, 1.73, 1.86, 2.13, 2.47, 2.86, 3.3, 3.7, 4.7, 5.59, 6.33, 6.88, 7.25, 7.35, 7.16, 6.85, 6.34, 6.16, 5.93, 5.66, 5.42, 5.24, 5.09, 5.0, 4.62, 4.37, 4.11, 3.74, 3.49, 3.28, 3.06, 2.88, 2.68, 2.47, 2.37, 2.26, 2.17, 2.16, 2.13, 2.05, 2.01, 1.92, 1.83, 1.81, 1.77, 1.7, 1.64, 1.58, 1.51, 1.52, 1.49, 1.45, 1.41, 1.49, 1.53, 1.58, 1.57, 1.46, 1.35, 1.28, 1.25, 1.23, 1.22, 1.19, 1.19, 1.2, 1.25, 1.33, 1.37, 1.42, 1.48, 1.5, 1.5, 1.51, 1.49, 1.46, 1.46, 1.45, 1.42];
const left = (i) => (i / (LATE.length - 1)) * 100;
const top = (v) => 100 - (v / 8) * 100;

export const LateLoans = () => (
	<figure className={s.late}>
		<div className={s.plot} role="img" aria-label="Share of U.S. bank loans that were late, 1991 to 2026. It started at 6 percent, fell, peaked at 7.35 percent in early 2010, and is now 1.42 percent.">
			<svg viewBox="0 0 100 100" preserveAspectRatio="none">
				<path className={s.fill} d={`M0 100L${LATE.map((v, i) => `${left(i).toFixed(2)} ${top(v).toFixed(2)}`).join('L')}L100 100Z`} />
				<path className={s.trace} d={`M${LATE.map((v, i) => `${left(i).toFixed(2)} ${top(v).toFixed(2)}`).join('L')}`} />
			</svg>
			<p style={{ left: `${left(76)}%`, top: `${top(7.35)}%` }}><strong>7.35%</strong> early 2010</p>
			<p className={s.now} style={{ top: `${top(1.42)}%` }}><strong>1.42%</strong> spring 2026</p>
		</div>
		<p className={s.years}>{[[0, 1991], [36, 2000], [76, 2010], [116, 2020]].map(([i, y]) => <span key={y} style={{ left: `${left(i)}%` }}>{y}</span>)}</p>
		<figcaption>The share of all U.S. bank loans that were late, every quarter. From the Federal Reserve’s public data (FRED).</figcaption>
	</figure>
);

export const Classic = () => (
	<svg viewBox="0 0 170 130" aria-hidden="true">
		<path className={s.axis} d="M12 8V118H162" />
		<path className={s.past} d="M20 40 40 52 60 46 80 66 100 76" />
		<path className={s.next} d="M100 76 122 88 146 98" />
		<circle className={s.blue} cx="100" cy="76" r="6" />
	</svg>
);

export const Trees = () => (
	<svg viewBox="0 0 170 130" aria-hidden="true">
		<path className={s.axis} d="M85 24 45 66M85 24 125 66M45 66 24 108M45 66 66 108M125 66 104 108M125 66 146 108" />
		{[[85, 24], [45, 66], [125, 66]].map(([x, y]) => <g key={x}><circle className={s.ask} cx={x} cy={y} r="14" /><text className={s.type} x={x} y={y + 5} textAnchor="middle">?</text></g>)}
		{[24, 66, 104, 146].map((x) => <rect key={x} className={s.gray} x={x - 9} y="100" width="18" height="18" />)}
	</svg>
);

// One round, for the model that guesses four quarters ahead. Its last four practice
// questions had their answers inside the test.
const cell = (i) => 6 + i * 50 + (i > 7 ? 14 : 0);
const Round = ({ closed }) => (
	<svg viewBox="0 0 622 196" role="img" aria-label={closed ? 'After: the last four practice quarters are left out, so no answer comes from the test.' : 'Before: the last four practice quarters take their answers from the four test quarters.'}>
		<text className={s.big} x="6" y="22">Practice</text>
		<text className={s.big} x={cell(8)} y="22">Test</text>
		{!closed && [4, 5, 6, 7].map((i) => <path key={i} className={s.arc} d={`M${cell(i) + 21} 146C${cell(i) + 30} 196 ${cell(i + 4) + 10} 196 ${cell(i + 4) + 21} 150`} />)}
		{Array.from({ length: 12 }, (_, i) => (
			<rect key={i} className={i > 7 ? s.test : i > 3 ? (closed ? s.out : s.leak) : s.practice} x={cell(i)} y="40" width="42" height="104" />
		))}
		<path className={s.cut} d={`M${cell(8) - 11} 32V154`} />
	</svg>
);

export const Leak = () => (
	<div className={s.rounds}>
		<figure><Round /><figcaption><strong>Before.</strong> The last practice questions took their answers from the test.</figcaption></figure>
		<figure><Round closed /><figcaption><strong>After.</strong> Those questions are gone. Practice stops before the test begins.</figcaption></figure>
	</div>
);

// [loan, classic, the two newer models alone, the two trained on all five loans]
const LOANS = [
	['All loans', 27, [60, 51], [41, 41]],
	['Credit cards', 33, [77, 83], [68, 71]],
	['Business', 24, [66, 64], [65, 65]],
	['Mortgages', 35, [166, 149], [94, 108]],
	['Commercial property', 14, [54, 52], [38, 39]],
];
const at175 = (v) => `${v / 1.75}%`;

export const Board = ({ pooled }) => (
	<div className={s.board}>
		<p className={s.legend}><span><i className={s.dot} /> Classic</span><span><i className={s.box} /> Two newer models{pooled && ', learning together'}</span></p>
		{LOANS.map(([name, classic, alone, together]) => (
			<div key={name} className={s.row}>
				<span>{name}</span>
				<div className={s.rail}>
					{(pooled ? together : alone).map((v, i) => <i key={i} className={s.box} style={{ left: at175(v) }} />)}
					<i className={s.dot} style={{ left: at175(classic) }} />
				</div>
				<b>{classic}%</b>
			</div>
		))}
		<p className={s.lazy}><span>← Better</span><span>Simple guess</span></p>
	</div>
);

// Did tuning help? XGBoost then LightGBM, from outputs/phase3_tuning_results.csv.
const TUNED = [['All loans', 1, 1], ['Credit cards', 0, 1], ['Business', 0, 0], ['Mortgages', 0, 1], ['Commercial property', 0, 0]];
const Tuning = () => (
	<div className={s.tuned}>
		<p className={s.tunedHead}><span /><span>XGBoost</span><span>LightGBM</span></p>
		{TUNED.map(([name, ...both]) => <p key={name}><span>{name}</span>{both.map((yes, i) => <b key={i} className={yes ? s.yes : undefined}>{yes ? 'Better' : 'Worse'}</b>)}</p>)}
	</div>
);

const Bars = ({ rows, line, note }) => (
	<div className={s.bars}>
		{rows.map(([name, v, label, blue]) => (
			<div key={name}><p>{name}</p><div className={s.track}><i className={blue ? s.blueBar : undefined} style={{ width: `${v}%` }} />{line && <u style={{ left: `${line}%` }} />}</div><b>{label}</b></div>
		))}
		<p className={s.note}>{note}</p>
	</div>
);

const PICTURES = [
	<Board key="a" pooled />,
	<Tuning key="b" />,
	<Bars key="c" note="How much each clue counted, on average. Last quarter’s number ranged from 47 to 59%." rows={[['Last quarter’s number', 54, '54%'], ['The other six clues, added up', 46, '46%']]} />,
	<Bars key="d" line={80} note="How far the classic missed. The black line is a guess of “same as last quarter”." rows={[['Commercial property', 52 * 0.8, '52%', true], ['Business', 87 * 0.8, '87%', true], ['Credit cards', 100 * 0.8, '100%', true], ['All loans', 102 * 0.8, '102%', true], ['Mortgages', 115 * 0.8, '115%', true]]} />,
	<Bars key="e" line={95 * 0.96} note="How often the real number landed in the range. The black line is the promise, 95%." rows={[['Classic', 98 * 0.96, '98 to 100%', true], ['Two newer models', 75 * 0.96, '75 to 83%']]} />,
];

export const chances = [
	['I let the newer models learn from all five loans together.', '142 quarters isn’t much to learn from. Together they had about 700. It helped in nine of ten cases, but they still lost on every loan.'],
	['I tuned their settings, 20 rounds each.', 'Maybe I had just set them up badly. Tuning helped four times and hurt six, so more tuning wasn’t the answer.'],
	['I checked what they were looking at.', 'I wanted to know what they had learned. Mostly, it was one thing: last quarter’s number.'],
	['Then I tested the winner against an even lazier guess.', 'It’s only fair. Just repeating last quarter’s number was about as good, or better, on three of the five loans.'],
	['Last, I checked how sure each model was.', 'A bank plans around the range, not only the guess. The classic kept its promise of 95%. The newer two didn’t.'],
];

export const Chances = ({ at }) => (
	<div className={s.stage}>{PICTURES.map((picture, i) => <div key={i} className={i === at ? s.show : undefined}>{picture}</div>)}</div>
);
