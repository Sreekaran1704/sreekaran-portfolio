import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import NightWindow from './NightWindow';
import styles from './HookScenes.module.css';
import { setName } from '../../lib/nameFlight';

const STORE = 'https://play.google.com/store/apps/details?id=com.yearbook.app';
const LETTERSPLUS = '/projects/lookback-daily-memory-journal';
const SOUTHWEST = '/projects/southwest-assigned-seating';

// Where each arrow leads, in words that make sense to someone who has just arrived.
// 0 is the night window, 1 to 3 the Southwest study, 4 the letter coming home.
const STOPS = ['Next project', 'First change', 'Second change', 'Back to my app', 'Start again'];
const LAST = STOPS.length - 1;
// Measured while the page is still being read, before anything is painted, so nothing moves once the rest has loaded.
// The same two lines are in `measure` below, for when the window changes. The phone's bar comes later in the page: its height is in the CSS.
const FIRST = "(function(w){w.style.setProperty('--head',(document.querySelector('[data-site-nav]')||{offsetHeight:0}).offsetHeight+'px');w.style.setProperty('--fold',Math.round(w.getBoundingClientRect().top+scrollY)+'px')})(document.currentScript.parentElement)";
const PHONE = {
	src: '/film/phone-night.webp',
	srcSet: '/film/phone-night-s.webp 1000w, /film/phone-night-m.webp 1500w, /film/phone-night.webp 2200w',
	sizes: '(max-width: 760px) 500px, 1100px',
	width: 2200,
	height: 4618,
};
// An arrow for a story about a letter: a postage stamp, with the letter folded into a
// plane printed inside its frame. Each press sends one off and the next glides in.
function Stamp({ way }) {
	return (
		<i className={styles.stamp} aria-hidden="true">
			<b>
				<svg viewBox="0 0 76 64"><path d="M0 50C8 54 12 45 20 42" /></svg>
				{/* eslint-disable-next-line @next/next/no-img-element */}
				<img src={`/film/plane-${way}.webp`} alt="" draggable="false" />
			</b>
		</i>
	);
}

// The front page opens on both stories as one, under one name: the masthead on the cover, then the
// small one at the top of every other picture (lib/nameFlight.js). A letter to a future self
// flies past a window, becomes an airliner, flies the Southwest study, and comes home a year later to the app.
// lib/openingFilm.js draws the cuts and lib/letterFilm.js the study; the words are all here.
export default function HookScenes() {
	const root = useRef(null);
	const wrap = useRef(null);
	const night = useRef(null);
	const film = useRef(null);
	const opening = useRef(null);
	const moving = useRef(false);
	const told = useRef('opening'); // whose picture is on screen, and so who sets the masthead's color
	const wanted = useRef(false); // pressed before the pictures had loaded
	// What lies over the study: the live night window ('on'), the flight out of it ('moving') or nothing ('off').
	const [view, setView] = useState('on');
	const [stop, setStop] = useState(0);
	const [departing, setDeparting] = useState(false);
	const [ready, setReady] = useState(false);
	const [still, setStill] = useState(false);

	useEffect(() => {
		const stage = root.current;
		const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
		let gone = false;
		const measure = () => {
			// The navigation floats: how much it takes at the top on a laptop, and at the foot on a phone.
			const bar = document.querySelector('[data-phone-bar]')?.getBoundingClientRect();
			wrap.current.style.setProperty('--pill', bar?.height ? `${Math.round(window.innerHeight - bar.top)}px` : '0px');
			wrap.current.style.setProperty('--head', `${document.querySelector('[data-site-nav]')?.offsetHeight || 0}px`);
			wrap.current.style.setProperty('--fold', `${Math.round(wrap.current.getBoundingClientRect().top + window.scrollY)}px`);
		};
		// White masthead over the night, black over paper.
		const tone = (night) => { const now = night ? 'night' : 'paper'; if (wrap.current && wrap.current.dataset.tone !== now) wrap.current.dataset.tone = now; };
		const resize = () => {
			measure();
			if (!opening.current || moving.current) return;
			opening.current.size();
			film.current?.measure();
		};
		const start = async () => {
			film.current?.destroy();
			opening.current?.destroy();
			setReady(false);
			setName(false, false);
			setStop(0);
			setView('on');
			told.current = 'opening';
			tone(true);
			const quiet = calm.matches || Boolean(navigator.connection?.saveData);
			stage.dataset.still = quiet;
			setStill(quiet);
			measure();
			const [{ mountFilm }, { mountOpening }] = await Promise.all([import('../../lib/letterFilm'), import('../../lib/openingFilm')]);
			if (gone) return;
			opening.current = quiet ? null : mountOpening(night.current, { landing: () => film.current?.landing(), onTone: (dark) => { if (told.current === 'opening') tone(dark); } });
			film.current = mountFilm(stage, {
				home: (box, top) => opening.current?.snapshot(box, top),
				homeReady: () => opening.current?.third(),
				onTone: (dark) => { if (told.current === 'film') tone(dark); },
				onStop: (position) => {
					// Keep labels in sync with the picture that has settled.
					if (moving.current) return;
					setDeparting(position < 0);
					if (position >= 0) setStop((now) => (now > 0 ? position + 1 : now));
				},
			});
			await opening.current?.first;
			if (gone) return;
			opening.current?.size();
			film.current.measure();
			setReady(true);
			// The flight out is fetched once the page itself has arrived, so it never slows the first look.
			if (document.readyState !== 'complete') await new Promise((r) => { window.addEventListener('load', r, { once: true }); });
			if (!gone) opening.current?.ready();
			if (process.env.NODE_ENV !== 'production') { window.letterFilm = film.current; window.openingFilm = opening.current; }
		};
		start();
		window.addEventListener('resize', resize);
		calm.addEventListener('change', start);
		return () => {
			gone = true;
			setName(false, false);
			film.current?.destroy();
			opening.current?.destroy();
			film.current = null;
			opening.current = null;
			window.removeEventListener('resize', resize);
			calm.removeEventListener('change', start);
		};
	}, []);

	// The opening's own moves, between the night window and the study.
	const fly = async (to) => {
		const o = opening.current;
		if (!o || moving.current) return;
		moving.current = true;
		setDeparting(true);
		if (to) { film.current?.need(0); await o.second(); }
		if (!film.current) return;
		told.current = 'opening';
		if (to) { o.size(); o.draw(0); }
		if (stop === LAST) {
			// The letter is home, and it is night: the window is simply there again.
			o.home();
			setView('moving');
			setName(false);
			await night.current.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 760, easing: 'ease-in-out' }).finished.catch(() => {});
			film.current?.at(0);
		} else {
			setView('moving');
			// The name leaves with the letter. On the way back it waits for the sky: it is white, and so is the paper.
			if (to) setName(true);
			else setTimeout(() => { if (film.current) setName(false); }, 1100);
			await o.play(to);
		}
		if (!film.current) return;
		if (to) told.current = 'film';
		moving.current = false;
		flushSync(() => { // what was just covered has to be back before it can take the focus
			setView(to ? 'off' : 'on');
			setStop(to);
			setDeparting(false);
		});
		if (to) o.readyHome();
		wrap.current.querySelector('[data-next]')?.focus({ preventScroll: true });
	};
	// Home means the beginning: the night window is back by the time the page has travelled up to it.
	useEffect(() => {
		if (still || view === 'on' || view === 'moving') return undefined;
		const home = (event) => {
			const link = event.target.closest?.('[data-site-nav] a, [data-phone-bar] a, .np-masthead a');
			if (!link || link.pathname !== '/' || link.hash || event.metaKey || event.ctrlKey || moving.current) return;
			told.current = 'opening';
			opening.current?.home();
			setName(false, false);
			film.current?.at(0);
			setView('on');
			setStop(0);
			setDeparting(false);
			night.current.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, easing: 'ease-out' });
		};
		document.addEventListener('click', home, true);
		return () => document.removeEventListener('click', home, true);
	}, [still, view]);
	// The chart is laid out around the controls, so it is measured again once they are there.
	useEffect(() => { if (ready) film.current?.measure(); }, [ready]);
	const go = (to) => {
		if (departing) return;
		if (still) { setName(true, false); wrap.current.dataset.tone = 'paper'; setView('off'); wrap.current.focus({ preventScroll: true }); return; }
		if (!ready) { wanted.current = true; return; }
		wanted.current = false;
		if (to === 0 || stop === 0) fly(to);
		else film.current?.goTo(to - 1);
	};
	// Pressed before the pictures had loaded: it leaves as soon as it can.
	useEffect(() => {
		if (ready && wanted.current) go(1);
	});
	const dark = stop === 0 || stop === LAST;

	return (
		<div ref={wrap} className={styles.opening} data-view={view} data-dark={dark} data-tone="night" tabIndex={-1} suppressHydrationWarning>
		<script dangerouslySetInnerHTML={{ __html: FIRST }} />
		<NightWindow ref={night} mode={view} caseStudy={LETTERSPLUS} store={STORE} />
		<div className={styles.frame} data-still={still} inert={view !== 'off'}>
		<div ref={root} className={`${styles.stage} ${still ? styles.still : ''}`} data-still="false">
			<section data-film="two" className={styles.two} aria-labelledby="hook-southwest">
				<div data-film="say" className={`${styles.wrap} ${styles.say}`}>
					<h2 id="hook-southwest">Did assigned seats slow Southwest down?</h2>
					<div>
						<div className={styles.figure}>
							<b data-film="num" aria-hidden="true">1.5</b>
							<p>minutes later than its rivals, on average</p>
						</div>
						<div className={styles.turns}>
							<p data-film-say=""><strong>My data project: Southwest, before the changes.</strong> Bags were free, and no seats were assigned.</p>
							<p data-film-say=""><strong>May&nbsp;2025: it starts charging for bags.</strong> That&rsquo;s up from 1.5.</p>
							<p data-film-say=""><strong>January&nbsp;2026: it assigns seats.</strong> That&rsquo;s up from 3.4. The timing fits. It isn&rsquo;t proof.</p>
						</div>
						<Link href={SOUTHWEST} className={styles.quiet}>See what I found</Link>
					</div>
				</div>
				<p data-film="cap" className={styles.cap}>
					<span><strong>How to read it.</strong> One bar is one month. Taller means Southwest left later.</span>{' '}
					<span>Rivals are American, Delta and United. Averages use full months only.</span>
				</p>
			</section>

			<canvas
				data-film="under"
				className={styles.under}
				role="img"
				aria-label="Bar chart of how many minutes later than American, Delta and United Southwest left, each month from January 2024 to September 2026. The average was 1.5 minutes before the changes, 3.4 minutes with bag fees from May 2025, and 7.0 minutes with assigned seats from January 2026."
			/>

			<canvas data-film="mid" className={styles.mid} aria-hidden="true" />

			<section data-film="fin" className={styles.fin} aria-labelledby="hook-return">
				{/* In motion the phone is drawn by the opening; the still version has it as a picture. */}
				{/* eslint-disable-next-line @next/next/no-img-element */}
				{still && <img data-film="glow" className={styles.glow} src="/film/moonlight.webp" width={900} height={632} alt="" />}
				{/* eslint-disable-next-line @next/next/no-img-element */}
				{still && <img data-film="phone2" className={styles.phone2} {...PHONE} loading="lazy" alt="The same window in Lettersplus, a year later" />}
				{still && <div data-film="veil" className={styles.veil} />}
				{/* eslint-disable-next-line @next/next/no-img-element */}
				{still && <img data-film="back" className={styles.letter} src="/film/letter.webp" width={900} height={1260} alt="A handwritten letter dated December 26, 2026" />}
				<div data-film="fint" className={`${styles.side} ${styles.fint}`}>
					<h2 id="hook-return">A year later, <span>your letter comes back.</span></h2>
					<p>That&rsquo;s one app and one data study. Twelve more projects are further down.</p>
					<p className={styles.links}>
						<Link href={LETTERSPLUS}>See how I made it</Link>
						<a href={STORE} target="_blank" rel="noopener noreferrer">Get the app</a>
					</p>
				</div>
			</section>

			<canvas data-film="over" className={styles.over} aria-hidden="true" />
		</div>
		</div>

		{/* One pair of controls for the whole story, in the same place on every picture. */}
		{(!still || view === 'on') && (
			<div className={styles.controls} role="group" aria-label="Move through the story">
				{/* Unseen on the first screen, but still there: the chart's small print is laid out beside it. */}
				<button type="button" className={styles.back} data-back="" data-idle={stop === 0} aria-disabled={departing} onClick={() => go(stop - 1)}>
					<Stamp way="back" />
					<span>Back</span>
				</button>
				<button type="button" className={styles.next} data-next="" aria-disabled={departing} onClick={() => go(stop < LAST ? stop + 1 : 0)}>
					<Stamp way="next" key={stop} />
					<span>{STOPS[stop]}</span>
				</button>
			</div>
		)}
		</div>
	);
}
