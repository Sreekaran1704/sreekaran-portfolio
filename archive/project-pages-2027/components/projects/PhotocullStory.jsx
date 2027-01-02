import s from './PhotocullStory.module.css';

// Every number is from the repo's docs/duplicate-evaluation.md and docs/phase3-report.md.
// The test pictures there were generated, so the photos here are drawings too.

// One drawn photo. jump and arms move the person; extra adds something to the scene.
export const Photo = ({ jump = 0, arms = 0, extra, dim, className }) => (
	<svg className={className} viewBox="0 0 120 84" aria-hidden="true">
		<rect width="120" height="84" fill={dim ? '#77726b' : '#e9e6e0'} />
		<circle cx="94" cy="19" r="9" fill={dim ? '#a8a39b' : '#fff'} />
		<path d="M-4 60 26 26 48 48 68 33 126 66V84H-4Z" fill={dim ? '#514d48' : '#a5a19a'} />
		<path d="M0 63Q60 53 120 64V84H0Z" fill={dim ? '#34312d' : '#6a665f'} />
		{extra && <path d="M80 72V44M66 47Q80 27 94 47Z" fill="#1d1b19" stroke="#1d1b19" strokeWidth="2.5" />}
		<g transform={`translate(46 ${72 - jump})`} fill="none" stroke="#1d1b19" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
			<circle cx="0" cy="-27" r="4.6" fill="#1d1b19" stroke="none" />
			<path d={`M0 -19V-9M0 -9 ${jump ? '-7 -3' : '-4 0'}M0 -9 ${jump ? '8 -4' : '4 0'}M0 -18 -8 ${-12 - arms}M0 -18 8 ${-12 - arms}`} />
		</g>
	</svg>
);

const Cross = () => <svg className={s.cross} viewBox="0 0 10 10" aria-hidden="true"><path d="M2 2 8 8M8 2 2 8" /></svg>;
const Ring = () => <svg className={s.ring} viewBox="0 0 120 84" preserveAspectRatio="none" aria-hidden="true"><path d="M10 46C6 14 40 4 66 5 100 6 116 20 113 46 110 74 84 81 58 79 28 78 12 68 11 40" /></svg>;

const Sheet = ({ wrong }) => (
	<div className={s.sheet} aria-hidden="true">
		{Array.from({ length: 79 }, (_, i) => <span key={i} className={wrong.includes(i) ? s.wrong : undefined}>{wrong.includes(i) && <Cross />}</span>)}
	</div>
);

export const TwoSheets = () => (
	<figure className={s.lead}>
		<figcaption>
			<h2>The smarter model was <mark>wrong more often</mark></h2>
			<p>I showed both the same 79 pairs of different photos. A crossed frame is a pair wrongly called twins.</p>
		</figcaption>
		<div className={s.sheets}>
			<div>
				<p className={s.count}><strong>1</strong> wrong, my simple rule</p>
				<Sheet wrong={[34]} />
			</div>
			<div>
				<p className={`${s.count} ${s.bad}`}><strong>7</strong> wrong, the smarter model</p>
				<Sheet wrong={[8, 21, 34, 39, 52, 67, 70]} />
			</div>
		</div>
		<p className={s.note}>The smarter model did find more real twins: 170 of 180, against 108. The test photos were computer-made, not from a real camera roll.</p>
	</figure>
);

export const Kinds = () => (
	<div className={s.kinds}>
		<div>
			<div className={s.prints}><Photo /><Photo /></div>
			<h3>The same file, twice</h3>
			<p>Every byte matches. One of them is spare.</p>
		</div>
		<div>
			<div className={`${s.prints} ${s.smaller}`}><Photo /><Photo /></div>
			<h3>Near-twins</h3>
			<p>One photo, saved again smaller or squashed by a chat app.</p>
		</div>
		<div>
			<div className={`${s.prints} ${s.burst}`}><Photo /><Photo jump={9} arms={8} /><Photo jump={17} arms={14} /></div>
			<h3>A burst</h3>
			<p>One moment, different photos. These are <strong>not</strong> spare.</p>
		</div>
	</div>
);

export const Fooled = () => (
	<figure className={s.fooled}>
		<div><Photo /><Photo extra /></div>
		<figcaption>
			<strong>0.998</strong>
			<span>That’s how alike the smarter model scored a pair like this, where 1 is identical. But something was added to the second one.</span>
			<small>Redrawn from the idea of my test, not the test picture itself.</small>
		</figcaption>
	</figure>
);

// [what was tried, why, twins found, twins there, wrong matches]
const ROUNDS = [
	['I started loose.', 'I wanted to see how many twins I could catch. It caught most of them, and matched 16 pairs it shouldn’t have.', 75, 84, 16, 'Practice photos'],
	['Then I made it strict.', 'One wrong match could cost someone a photo they love. The mistakes went to zero, and it still caught 60.', 60, 84, 0, 'Practice photos'],
	['Then I tried a smarter model.', 'My rule misses copies that were cropped or tilted. On new photos the model caught all 84, with one mistake. My rule also made one.', 84, 84, 1, 'New photos'],
	['So I made the test harder.', 'A perfect score can mean the test is too easy. I added more tricky look-alikes, and its mistakes went from one to seven.', 170, 180, 7, 'Harder test'],
	['I went back to the simple rule.', 'It finds fewer, but I can trust what it finds. A missed twin only costs a little space.', 108, 180, 1, 'Harder test'],
];
export const rounds = ROUNDS.map(([line, why]) => [line, why]);

export const Rounds = ({ at }) => {
	const [, , found, all, wrong, test] = ROUNDS[at];
	return (
		<div className={s.round}>
			<p className={s.test}>{test}</p>
			<p className={s.label}>Twins it found</p>
			<div className={s.found}><div><i style={{ width: `${(found / all) * 100}%` }} /></div><b>{found} <small>of {all}</small></b></div>
			<p className={s.label}>Wrong matches</p>
			<div className={s.mistakes}>
				<div>{Array.from({ length: 16 }, (_, i) => <span key={i} className={i < wrong ? s.wrong : undefined}>{i < wrong && <Cross />}</span>)}</div>
				<b className={wrong ? s.hot : undefined}>{wrong}</b>
			</div>
		</div>
	);
};

const WEIGHTS = [['Sharpness', 40], ['Light', 25], ['Contrast', 20], ['Size', 15]];

export const Pick = () => (
	<div className={s.pick}>
		<div className={s.strip} role="img" aria-label="Three photos from one burst. The middle one is ringed as the pick.">
			<div><Photo dim /></div>
			<div className={s.kept}><Photo jump={17} arms={14} /><Ring /></div>
			<div className={s.soft}><Photo jump={9} arms={8} /></div>
		</div>
		<div>
			<h3>What the score is made of</h3>
			<div className={s.weights}>
				{WEIGHTS.map(([name, v]) => <div key={name} style={{ flexGrow: v }}><i /><b>{v}%</b><span>{name}</span></div>)}
			</div>
		</div>
	</div>
);
