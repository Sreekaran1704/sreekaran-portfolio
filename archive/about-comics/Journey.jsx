import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { FiArrowLeft, FiArrowRight, FiMail } from 'react-icons/fi';
import { journey } from '../../data/journeyData';
import s from './Journey.module.css';

// The parts of a picture that move, in the order they lie on it. Pictures and
// parts are painted by design/comic.js, all on the same 800 by 270 sheet.
const PARTS = { script: ['fly'], school: ['hop', 'later', 'front'], look: ['peel', 'hand'], rock: ['wave', 'pop'], letter: ['glide'] };
const Sheet = ({ name }) => <image href={`/comic/${name}.webp`} width="800" height="270" />;

// One panel. Its one small move plays the first time it is seen.
function Panel({ art, alt, open, near }) {
	const ref = useRef(null);
	useEffect(() => {
		const el = ref.current;
		if (!el || typeof IntersectionObserver === 'undefined') return undefined;
		const watch = new IntersectionObserver(([seen]) => { if (seen.isIntersecting) { el.setAttribute('data-play', ''); watch.disconnect(); } }, { threshold: 0.55 });
		watch.observe(el);
		return () => watch.disconnect();
	}, []);
	return (
		<div ref={ref} className={`${s.art} ${open ? s.open : ''}`}>
			<svg viewBox="0 0 800 270" preserveAspectRatio="xMidYMid slice" role="img" aria-label={alt}>
				{near && <Sheet name={art} />}
				{near && PARTS[art]?.map((part) => <g key={part} className={s[part]}><Sheet name={`${art}-${part}`} /></g>)}
			</svg>
		</div>
	);
}

// A laptop shows every panel at once. A phone shows one at a time, each as wide as
// the page: the buttons turn it, and so does a swipe.
export default function Journey() {
	const strip = useRef(null);
	const [at, setAt] = useState(0);
	const last = journey.length - 1;
	// The pictures load together, a little before the strip comes into view.
	const [near, setNear] = useState(false);
	useEffect(() => {
		const watch = new IntersectionObserver(([seen]) => { if (seen.isIntersecting) { setNear(true); watch.disconnect(); } }, { rootMargin: '1200px 0px' });
		watch.observe(strip.current);
		return () => watch.disconnect();
	}, []);
	const step = () => strip.current.children[1].offsetLeft - strip.current.children[0].offsetLeft;
	const turn = (to) => {
		if (to < 0 || to > last) return;
		const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		strip.current.scrollTo({ left: to * step(), behavior: still ? 'auto' : 'smooth' });
	};

	return (
		<>
			<div className={s.reel}>
			<ol ref={strip} className={s.strip} onScroll={() => setAt(Math.max(0, Math.min(last, Math.round(strip.current.scrollLeft / step()) || 0)))}>
				{journey.map(({ art, size, when, title, text, link, alt }, i) => (
					<li key={art} className={s[size]} data-current={i === at}>
						<Panel art={art} alt={alt} near={near} />
						<p className={s.when}>{when}</p>
						<h4>{title}</h4>
						<p className={s.text}>{text}</p>
						{link && <p className={s.link}><Link href={link[1]}>{link[0]} <FiArrowRight aria-hidden="true" /></Link></p>}
					</li>
				))}
			</ol>
			<div className={s.turn}>
				<button type="button" className="np-btn is-reach" aria-label="Previous part of my story" aria-disabled={at === 0} onClick={() => turn(at - 1)}><FiArrowLeft aria-hidden="true" /></button>
				<span role="status">{at + 1} of {journey.length}</span>
				<button type="button" className="np-btn is-get" aria-label="Next part of my story" aria-disabled={at === last} onClick={() => turn(at + 1)}>Next <FiArrowRight aria-hidden="true" /></button>
			</div>
			</div>
			<div className={s.next}>
				<Panel art="next" open near={near} alt="Me at a laid table with four empty chairs, still only pen lines" />
				<div>
					<p className={s.when}>Next</p>
					<h4>This panel is still <em>empty</em></h4>
					<p className={s.text}>I trained in data, and I love to design. I’m looking for a team where I can do both: find what the numbers say, then make something people enjoy using.</p>
					<dl className={s.roles}>
						<div><dt>Data roles</dt><dd>Data analyst, business analyst, data scientist, analytics engineer, applied AI</dd></div>
						<div><dt>Design roles</dt><dd>Where knowing the data makes the design better</dd></div>
						<div><dt>Where</dt><dd>Anywhere in the US</dd></div>
					</dl>
					<p className={s.buttons}>
						<Link href="/#contact" className="np-btn">Write to me <FiMail aria-hidden="true" /></Link>
						<Link href="/resume" className="np-btn is-get">See my resume <FiArrowRight aria-hidden="true" /></Link>
					</p>
				</div>
			</div>
		</>
	);
}
