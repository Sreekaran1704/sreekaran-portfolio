import { useRef, useState } from 'react';
import { FiArrowRight } from 'react-icons/fi';
import s from './CaseStory.module.css';
import g from './StoryJudge.module.css';

// Three of the six story pairs from the project's outputs file, word for word:
// the opening, then the last lines. `tuned` is the side the trained model wrote.
const PAIRS = [
	{
		genre: 'Romance', idea: 'Two people meet at a diner for 40 years and never speak. Today, she touches his hand.', tuned: 0, scores: [4, 4.8],
		stories: [
			['The bell above the door of “Rosie’s Diner” chimed as rain started falling again. The smell of burnt coffee and sizzling bacon filled the air. Leo had been sitting alone for twenty minutes when he noticed her.', 'This was a moment etched forever within them. Each touch became deeper with each passing minute. All of their'],
			['The bell above the door of “Rosie’s Diner” chimed as Amelia arrived each morning, her worn denim jacket pulled tight against the chill of the early autumn air. She’d been coming here for forty years – a quiet ritual that felt like an anchor to something lost.', 'He leaned closer, and she mirrored his movement, their lips meeting in a soft, fleeting kiss. It was a moment suspended in time, a collision of decades, of shared'],
		],
	},
	{
		genre: 'Sci-fi', idea: 'Aliens ask one human to leave with them. The human says no.', tuned: 1, scores: [4.8, 4],
		stories: [
			['The shimmer started subtly – a heat haze above Mars’s northern plains, quickly escalating into an iridescent distortion of light. Then came the ships.', 'Data flooded my senses - patterns of thought, emotions, memories...but filtered, categorized, stripped bare. I understood then that they weren’t invaders. They'],
			['The rain tasted like ash. It clung to my tongue, gritty and unwelcome. I stared at the swirling grey clouds above, each drop mirroring the blackness within me.', 'There is only the rain, the clouds, and the inevitable end. The ones who refuse to go...will simply disappear. Forever. **How should I proceed'],
		],
	},
	{
		genre: 'Fantasy', idea: 'You’re the tooth fairy, and a parent walks in.', tuned: 0, scores: [3, 3],
		stories: [
			['The air hung thick with the scent of lavender and something faintly metallic – like old pennies. Little Leo’s room was a whirlwind of mismatched blankets and scattered LEGO bricks.', 'His brow furrowed; he didn’t know how to interpret this situation. There was a strange aura surrounding it, faint but unmistakable'],
			['The air hung thick with the scent of lavender and something else…something metallic. It was always like this when I arrived – a subtle tang that clung to my wings, marking me as the Tooth Fairy.', 'Let’s try again! Here is another instruction. […] You are a seasoned detective specializing in missing persons cases. […] Rain drums against the windowpane outside. You'],
		],
	},
];

export function TwoScores() {
	const panels = [
		['The test score', 'How much real stories surprise it. Lower is better.', [['Before', 45.9, 1], ['After', 27.6, 27.6 / 45.9]], '40% better', g.good],
		['The stories', 'An AI judge’s score out of 5. Higher is better.', [['Before', 3.8, 3.767 / 5], ['After', '3.0', 3 / 5]], '20% worse', g.bad],
	];
	return (
		<figure className={g.lead}>
			<figcaption><h2>The test score got better. <mark>The stories got worse.</mark></h2></figcaption>
			<div>
				{panels.map(([name, how, rows, change, tone]) => (
					<section key={name} className={tone}>
						<h3>{name}</h3>
						<p>{how}</p>
						<dl>{rows.map(([when, value, share]) => <div key={when}><dt>{when}</dt><dd><i style={{ width: `${share * 100}%` }} aria-hidden="true" /><span>{value}</span></dd></div>)}</dl>
						<strong>{change}</strong>
					</section>
				))}
			</div>
			<p className={g.note}>Before and after I trained it. The judge read six stories from each, so the second half is a hint, not proof.</p>
		</figure>
	);
}

export function BlindTest() {
	const [at, setAt] = useState(0);
	const [picks, setPicks] = useState([]);
	const idea = useRef(null);
	const pair = PAIRS[at];
	// On a phone the new idea is above the button just pressed, so go to it.
	const next = () => {
		setAt((at + 1) % PAIRS.length);
		requestAnimationFrame(() => {
			idea.current.focus({ preventScroll: true });
			idea.current.scrollIntoView({ block: 'nearest' });
		});
	};
	const pick = picks[at];
	const done = pick !== undefined;
	const [a, b] = pair.scores;
	const choose = (i) => setPicks((old) => { const next = [...old]; next[at] = i; return next; });
	const verdict = a === b ? `The AI judge gave both a ${a}.` : `The AI judge preferred story ${a > b ? 'A' : 'B'}, ${Math.max(a, b)} to ${Math.min(a, b)}.`;
	return (
		<div className={g.blind} role="group" aria-label="Pick the better story">
			<p className={g.idea} ref={idea} tabIndex={-1}><span>{pair.genre}, {at + 1} of {PAIRS.length}</span>{pair.idea}</p>
			<div className={g.two}>
				{pair.stories.map(([start, end], i) => (
					<section key={`${at}-${i}`} className={pick === i ? g.picked : undefined} aria-label={`Story ${'AB'[i]}`}>
						<h3>Story {'AB'[i]}{done && <em>{pair.tuned === i ? 'the one I trained' : 'the original'}</em>}</h3>
						<p>{start}</p>
						<p className={g.skip}>The middle is left out</p>
						<p>{end}<b aria-label="It stops there" /></p>
						<button type="button" className="np-btn is-get" aria-pressed={pick === i} onClick={() => choose(i)}>{pick === i ? `You picked ${'AB'[i]}` : `${'AB'[i]} is better`}</button>
					</section>
				))}
			</div>
			<div className={g.after} aria-live="polite">
				<p>{done ? `You picked ${pick === pair.tuned ? 'the one I trained' : 'the original'}. ${verdict}` : 'One is from the original model. One is from the model I trained. Pick one, and I’ll tell you which is which.'}</p>
				<button type="button" className="np-btn is-reach" disabled={!done} onClick={next}>{at === PAIRS.length - 1 ? 'Back to the first' : 'Next pair'} <FiArrowRight aria-hidden="true" /></button>
			</div>
		</div>
	);
}

const SIX = [['Romance, the diner', 4.8, 4], ['Sci-fi, the aliens', 4.8, 4], ['Romance, “I love you”', 4, 2], ['Romance, a letter', 3, 2], ['Fantasy, the tooth fairy', 3, 3], ['Romance, a stranger', 3, 3]];
const x = (v) => `${((v - 1) / 4) * 100}%`;

export function SixStories() {
	return (
		<figure className={g.six}>
			<p className={g.key}><span><i className={g.was} />The original</span><span><i className={g.now} />The one I trained</span></p>
			<dl>
				{SIX.map(([name, base, tuned]) => (
					<div key={name}>
						<dt>{name}</dt>
						<dd aria-label={`The original scored ${base}, the trained one ${tuned}`}>
							<u style={{ left: x(tuned), width: `calc(${x(base)} - ${x(tuned)})` }} />
							<i className={g.was} style={{ left: x(base) }} /><i className={g.now} style={{ left: x(tuned) }} />
							{base === tuned && <small style={{ left: x(base) }}>a tie</small>}
						</dd>
					</div>
				))}
			</dl>
			<p className={g.scale} aria-hidden="true"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span></p>
			<figcaption>The AI judge’s score out of 5 for each story. The original won four and tied two.</figcaption>
		</figure>
	);
}

export function LabelledPile() {
	return (
		<figure className={g.pile}>
			<div role="img" aria-label="709 stories: 567 to learn from, 70 to check against, 72 kept for the test">
				<span style={{ flexGrow: 567 }}><i /><b>567</b> to learn from</span>
				<span style={{ flexGrow: 70 }}><i /><b>70</b> to check</span>
				<span style={{ flexGrow: 72 }}><i /><b>72</b> to test</span>
			</div>
			<figcaption className={s.small}>709 short stories, each one read and marked fantasy, romance or sci-fi.</figcaption>
		</figure>
	);
}
