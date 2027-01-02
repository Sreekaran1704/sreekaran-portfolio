import Link from 'next/link';
import { Fragment, useEffect, useRef, useState } from 'react';
import { journey } from '../../data/journeyData';
import Photo, { preload } from '../experience/Photo';
import { BOX } from './boxPlan';
import { PIECES } from './piecePlan';
import s from './About.module.css';
import b from '../shared/Buttons.module.css';

// The clock on the laptop turns from 11:59 to 12:00 once, when the first screen comes into view.
function Bed() {
	const ref = useRef(null);
	const [early, setEarly] = useState(false);
	useEffect(() => {
		const el = ref.current;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || el.getBoundingClientRect().top < window.innerHeight * 0.5) return undefined;
		setEarly(true);
		let turn;
		const see = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { turn = setTimeout(() => setEarly(false), 900); see.disconnect(); } }, { rootMargin: '0px 0px -60% 0px' });
		see.observe(el);
		return () => { clearTimeout(turn); see.disconnect(); };
	}, []);
	return (
		<div ref={ref} className={s.screen}>
			<div className={s.frame}>
				<Photo name="about/bed" alt="Two giant chocolate bars in blue “Happy Birthday” wrappers. I’m asleep under the first wrapper, and on the second my laptop shows 12:00." />
				{early && <Photo name="about/bed-before" alt="" />}
			</div>
			<div className={s.words}>
				<h2>About</h2>
				<p className={s.big}>It started with two chocolates</p>
				<p>As a kid, my friends and I had a contest. Whoever texted “Happy Birthday” first at midnight won two. Everyone else got one.</p>
				<p>I didn’t want to stare at a clock, so I wrote a script that sent mine at exactly 12:00. It was my first real code.</p>
			</div>
		</div>
	);
}

// One chocolate per moment. The open one is in blue foil, as the open room is blue in Experience.
function Box() {
	const [at, setAt] = useState(1);
	const [last, setLast] = useState(null);
	const screen = useRef(null);
	const words = useRef(null);
	const { when, title, text, link } = journey[at];
	const show = (i) => {
		if (i !== at) { setLast(at); setAt(i); }
		// On a short phone the lower pieces are pressed with the words scrolled away: bring them back.
		if (words.current.getBoundingClientRect().top < 0) screen.current.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
	};
	useEffect(() => {
		const near = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { near.disconnect(); journey.forEach((_, i) => preload(`about/box-${i}`)); } });
		near.observe(screen.current);
		return () => near.disconnect();
	}, []);

	const stack = last === null ? [at] : [last, at];
	const spot = (i) => Object.fromEntries(BOX[i].flatMap((shape, k) => ['x', 'y', 'w', 'h', 'n'].map((key, j) => [`--${key}${k ? 2 : ''}`, `${shape[j]}%`])));
	// Each piece again, cut out and lying exactly over the photo, so it can lift under the mouse.
	const lift = ([x, y, w, h], i) => (
		<div className={s.lift} style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%`, '--turn': `${i % 2 ? 4 : -4}deg` }}>
			<img src={`/about/piece-${i}${i === at ? '-blue' : ''}.webp`} alt="" loading="lazy" decoding="async" />
		</div>
	);
	return (
		<div ref={screen} className={`${s.screen} ${s.box}`}>
			<div className={s.frame}>
				{stack.map((i, n) => <Photo key={i} name={`about/box-${i}`} alt={n === stack.length - 1 ? `A blue box of chocolates, one shaped like each moment. “${journey[i].sign}” is in blue foil, and the last paper cup is empty.` : ''} over={n === 1} />)}
				<div role="group" aria-label="Moments so far">
					{journey.map(({ sign }, i) => (
						<Fragment key={sign}>
							<button type="button" className={`${s.piece} ${i === at ? s.open : ''}`} style={spot(i)} aria-pressed={i === at} onClick={() => show(i)}><span>{sign}</span></button>
							{lift(PIECES[i], i)}
						</Fragment>
					))}
					<a href="#next-team" className={s.piece} style={spot(7)}><span>Still empty</span></a>
					{lift(PIECES[7], 7)}
				</div>
			</div>
			<div className={s.words}>
				<h3 className={s.big}>Seven pieces <br />so far</h3>
				<p>Press one to hear about it.</p>
				<div ref={words} className={s.now} aria-live="polite">
					<p>{when}</p>
					<h4>{title}</h4>
					<p>{text}</p>
				</div>
				<p className={s.links}>
					<button type="button" onClick={() => show((at + 1) % journey.length)}>Next piece</button>
					{link && <Link href={link[1]}>{link[0]}</Link>}
				</p>
			</div>
		</div>
	);
}

// Who I am, told in chocolate: the contest I first wrote code for, a box with one piece
// for each moment since, and an empty paper cup for the next team. Words in data/journeyData.js.
export default function About() {
	return (
		<div className={s.about} data-chocolate="">
			<Bed />
			<Box />
			<div id="next-team" className={`${s.screen} ${s.cup}`}>
				<div className={s.frame}><Photo name="about/cup" alt="I’m standing beside a giant empty paper cup, one hand on its rim." /></div>
				<div className={s.words}>
					<h3 className={s.big}>The last one is still empty</h3>
					<p>I’m keeping it for the next team, and for whatever we make together.</p>
					<dl>
						<div><dt>Data roles</dt><dd>Data analyst, business analyst, data scientist, analytics engineer, applied AI</dd></div>
						<div><dt>Design roles</dt><dd>Where knowing the data makes the design better</dd></div>
					</dl>
					<p className={`${b.buttons} ${s.ways}`}><Link className={`${b.button} ${b.main}`} href="/#contact">Write to me</Link></p>
				</div>
			</div>
		</div>
	);
}
