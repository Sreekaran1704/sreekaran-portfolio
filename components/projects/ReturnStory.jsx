import { useState } from 'react';
import { Tries } from './CaseStory';
import s from './CaseStory.module.css';
import r from './ReturnStory.module.css';

// 100 people who came back to hospital. Blue ones were found by the model; gray
// ones are how many picking names at random would have found anyway.
function Hundred({ found, luck = 0, label }) {
	return (
		<div className={r.hundred} role="img" aria-label={label}>
			{Array.from({ length: 100 }, (_, i) => <i key={i} className={i < luck ? r.luck : i < found ? r.found : undefined} />)}
		</div>
	);
}

export function FirstVersion() {
	return (
		<figure className={r.lead}>
			<figcaption>
				<h2>Of every 100 patients who came back, it caught <mark>7</mark></h2>
				<p>My first version was right 87% of the time. Most patients don’t come back, so saying “nobody will” would have been right 89% of the time.</p>
			</figcaption>
			<Hundred found={7} label="100 patients who came back. Seven were found." />
		</figure>
	);
}

/* ---------- Who to call first ---------- */

const CALLS = [['10 in 100', 10, 22], ['30 in 100', 30, 49], ['Half of them', 52, 71]];

export function CallList() {
	const [at, setAt] = useState(1);
	const [, calls, found] = CALLS[at];
	return (
		<div className={r.call}>
			<div>
				<h3>How many patients can the team call?</h3>
				<div className={r.pills} role="group" aria-label="How many patients to call">
					{CALLS.map(([name], i) => <button key={name} type="button" aria-pressed={at === i} onClick={() => setAt(i)}>{name}</button>)}
				</div>
				<div aria-live="polite">
					<p className={r.reach}><strong>{found}</strong> of every 100 who’ll come back get a call.</p>
					<p>Calling {calls} in 100 at random would reach about {calls}. The model finds {found - calls} more.</p>
				</div>
			</div>
			<figure>
				<Hundred found={found} luck={calls} label={`100 patients who came back. Calling at random finds ${calls}. The model finds ${found}.`} />
				<figcaption><span><i className={r.luck} />Found by luck</span><span><i className={r.found} />Found by the model</span><span><i />Missed</span></figcaption>
			</figure>
		</div>
	);
}

/* ---------- What was wrong ---------- */

const Band = ({ x, y, name, note, bad }) => (
	<g transform={`translate(${x} ${y})`} className={bad ? r.bad : undefined}>
		<rect width="204" height="58" rx="29" className={r.paper} />
		<circle cx="24" cy="29" r="6" className={r.line} /><circle cx="180" cy="29" r="6" className={r.line} />
		<text x="44" y={note ? 25 : 35} className={r.name}>{name}</text>
		{note && <text x="44" y="43" className={r.tag}>{note}</text>}
	</g>
);
const Head = ({ x, children }) => <text x={x} y="40" className={r.head}>{children}</text>;

const PICTURES = [
	['Patient 2’s wristband is in both piles, the one to learn from and the one to test on', (
		<>
			<Head x="20">To learn from</Head><Head x="272">To test on</Head>
			<Band x="20" y="70" name="Patient 1" /><Band x="20" y="150" name="Patient 2" bad /><Band x="20" y="230" name="Patient 3" />
			<Band x="272" y="70" name="Patient 4" /><Band x="272" y="150" name="Patient 2" bad /><Band x="272" y="230" name="Patient 5" />
		</>
	)],
	['Three wristbands. One patient died in hospital and was counted as not coming back', (
		<>
			<Head x="20">What happened</Head><Head x="272">What it was told</Head>
			{[['Went home', 'Didn’t come back'], ['Died', 'Didn’t come back', 1], ['Came back', 'Came back']].map(([was, told, bad], i) => (
				<g key={was}><Band x="20" y={70 + i * 80} name={was} bad={bad} /><path d={`M232 ${99 + i * 80}h26m-9-8 9 8-9 8`} className={bad ? r.badLine : r.line} /><text x="272" y={106 + i * 80} className={bad ? r.badName : r.name}>{told}</text></g>
			))}
		</>
	)],
	['A weather slip whose date is made up and whose air quality is a random number', (
		<g key="slip">
			<path d="M90 30h320v258l-20 12-20-12l-20 12-20-12l-20 12-20-12l-20 12-20-12l-20 12-20-12l-20 12-20-12l-20 12-20-12l-20 12-20-12z" className={r.paper} />
			<text x="118" y="76" className={r.head}>The day they went home</text>
			{[{ k: 'Date', v: 'made up' }, { k: 'Weather', v: 'from that made-up date' }, { k: 'Air quality', v: 'a random number' }].map(({ k, v }, i) => (
				<g key={k}><text x="118" y={122 + i * 58} className={r.tag}>{k}</text><text x="118" y={145 + i * 58} className={r.badName}>{v}</text></g>
			))}
		</g>
	)],
	['An open envelope marked final test, with the page sticking out', (
		<>
			<path d="M100 150 248 40l148 110z" className={r.paper} />
			<rect x="136" y="70" width="224" height="150" className={r.paper} />
			<text x="160" y="112" className={r.badName}>The answers</text>
			<path d="M160 134h176M160 152h140" className={r.badLine} />
			<path d="M100 150v150h296V150L248 240z" className={r.paper} />
			<path d="m100 300 120-77m176 77-120-77" className={r.line} />
			<text x="248" y="284" textAnchor="middle" className={r.head}>Final test</text>
		</>
	)],
	['87 percent right, crossed out. 7 in 100 found', (
		<>
			<Head x="20">What I led with</Head><Head x="272">What mattered</Head>
			<text x="14" y="170" className={r.big}>87%</text><path d="M10 150 208 128" className={r.gap} /><path d="M10 150 208 128" className={r.strike} />
			<text x="268" y="170" className={r.big}>7</text>
			<text x="20" y="212" className={r.name}>right overall</text><text x="272" y="212" className={r.name}>found, of every 100</text>
		</>
	)],
];

export function WhatWasWrong() {
	return (
		<div className={r.wrong}>
			<Tries
				title="Five mistakes, one at a time"
				label="What was wrong with the first version"
				noun="Mistake"
				steps={[
					['The same patient was in the lesson and in the test.', 'That’s like seeing the exam early. Now each patient is on one side only, and only their first stay counts.'],
					['People who had died counted as “didn’t come back”.', 'They couldn’t come back. It was learning that some of the sickest people were safe. I left out 2,423 stays that ended in death or hospice care.'],
					['The weather was made up.', 'The records have no dates, so I’d made some up and matched weather to them. The air quality was random numbers. None of it is in the guess now.'],
					['It had already seen the test.', 'I’d used the test to decide when to stop training. Now it stays shut until the very end, and I opened it once.'],
					['I led with the wrong number.', '“Right 87% of the time” hides who it missed. Now I show how many it finds, and how many it has to flag to find them.'],
				]}
				picture={(at) => (
					<figure className={r.picture}>
						<svg viewBox="0 0 496 320" role="img" aria-label={PICTURES[at][0]}>{PICTURES[at][1]}</svg>
						<figcaption className={s.small}>Drawn to explain. These aren’t real patients.</figcaption>
					</figure>
				)}
			/>
		</div>
	);
}

/* ---------- By age ---------- */

export function ByAge() {
	return (
		<figure className={r.age}>
			<h3>It finds older patients far more often</h3>
			<dl>
				{[['Under 40', 53], ['40 to 59', 55], ['60 to 79', 74], ['80 and over', 85]].map(([name, n]) => (
					<div key={name}><dt>{name}</dt><dd><i style={{ width: `${n}%` }} aria-hidden="true" /><span>{n}</span></dd></div>
				))}
			</dl>
			<figcaption>How many it finds, of every 100 in that age group who came back.</figcaption>
		</figure>
	);
}
