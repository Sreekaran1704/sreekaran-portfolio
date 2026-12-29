import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import styles from './HookScenes.module.css';

const STORE = 'https://play.google.com/store/apps/details?id=com.yearbook.app';
const LETTERSPLUS = '/projects/lookback-daily-memory-journal';
const SOUTHWEST = '/projects/southwest-assigned-seating';

// Where each arrow leads, in words that make sense to someone who has just arrived.
const STOPS = ['Start again', 'Next project', 'First change', 'Second change', 'Back to my app'];
const LAST = STOPS.length - 1;
const SCREEN = {
	day: 'The Flashback page of Lettersplus: a window with a bare tree outside and a 2026 diary on the sill',
	night: 'The same window in Lettersplus at night, a year later',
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

// The front page opens on both stories as one: a letter to a future self folds
// into a plane, flies the Southwest study from sunrise to night, and comes home
// a year later. lib/letterFilm.js moves the pictures; the words are all here.
export default function HookScenes() {
	const root = useRef(null);
	const film = useRef(null);
	const [stop, setStop] = useState(0);
	const [ready, setReady] = useState(false);
	const [still, setStill] = useState(false);

	useEffect(() => {
		const stage = root.current;
		const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
		let gone = false;
		const measure = () => {
			const nav = document.querySelector('.np-sections');
			const fixed = nav && getComputedStyle(nav).position === 'fixed';
			stage.parentElement.style.setProperty('--bar-top', nav && !fixed ? `${nav.offsetHeight}px` : '0px');
			stage.parentElement.style.setProperty('--bar-bottom', fixed ? `${nav.offsetHeight}px` : '0px');
			stage.parentElement.style.setProperty('--fold', `${Math.round(stage.getBoundingClientRect().top + window.scrollY)}px`);
		};
		const start = async () => {
			film.current?.destroy();
			setReady(false);
			const quiet = calm.matches || Boolean(navigator.connection?.saveData);
			stage.dataset.still = quiet;
			setStill(quiet);
			measure();
			const { mountFilm } = await import('../../lib/letterFilm');
			if (gone) return;
			film.current = mountFilm(stage, { onStop: (_, aim) => setStop(aim), onReady: () => setReady(true) });
			if (process.env.NODE_ENV !== 'production') window.letterFilm = film.current;
		};
		start();
		window.addEventListener('resize', measure);
		calm.addEventListener('change', start);
		return () => {
			gone = true;
			film.current?.destroy();
			film.current = null;
			window.removeEventListener('resize', measure);
			calm.removeEventListener('change', start);
		};
	}, []);

	const go = (i) => film.current?.goTo(i);
	const live = ready && !still;
	const to = STOPS[stop < LAST ? stop + 1 : 0];

	return (
		<div className={styles.frame} data-open="false" data-still={still}>
		<div ref={root} className={`${styles.stage} ${still ? styles.still : ''}`} data-still="false">
			<section data-film="two" className={styles.two} aria-labelledby="hook-southwest">
				<i data-film="line" aria-hidden="true" />
				<div data-film="say" className={`${styles.wrap} ${styles.say}`}>
					<h2 id="hook-southwest">Did assigned seats make Southwest <em>late?</em></h2>
					<div>
						<div className={styles.turns}>
							<p data-film-say=""><strong>My data project: Southwest, the airline that had free bags and no assigned seats.</strong> Back then, its flights left about 1.5 minutes later than its rivals&rsquo;.</p>
							<p data-film-say=""><strong>First change, May&nbsp;2025: Southwest starts charging for bags.</strong> Now its flights leave 3.4 minutes later than its rivals&rsquo;.</p>
							<p data-film-say=""><strong>Second change, January&nbsp;2026: it assigns seats.</strong> Now they leave 7.0 minutes later. The timing fits. It isn&rsquo;t proof.</p>
						</div>
						<p className={styles.links}><Link href={SOUTHWEST} className="np-btn">See what I found <FiArrowRight aria-hidden="true" /></Link></p>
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
				{/* Plain images: the film zooms far into this one, so it needs its full size. */}
				{/* eslint-disable-next-line @next/next/no-img-element */}
				<img data-film="phone2" className={styles.phone2} src="/film/phone-night.webp" srcSet="/film/phone-night-s.webp 1000w, /film/phone-night.webp 2200w" sizes="(max-width: 760px) 500px, 1100px" width={2200} height={4618} loading="lazy" alt={SCREEN.night} />
				{/* eslint-disable-next-line @next/next/no-img-element */}
				{still && <img data-film="back" className={styles.letter} src="/film/letter.webp" width={900} height={1260} alt="A handwritten letter dated December 26, 2026" />}
				<div className={styles.wrap}>
					<div data-film="fint" className={styles.fint}>
						<h2 id="hook-return">A year later, your letter <em>comes back.</em></h2>
						<p className={styles.deck}>That&rsquo;s Lettersplus, the Android app I designed and built.</p>
						<p>That&rsquo;s one app and one data study. Twelve more projects are just below.</p>
						<p className={styles.links}>
							<Link href={LETTERSPLUS} className="np-btn">See how I made it <FiArrowRight aria-hidden="true" /></Link>
							<a href={STORE} className="np-btn is-get" target="_blank" rel="noopener noreferrer">Get the app <FiArrowUpRight aria-hidden="true" /></a>
						</p>
					</div>
				</div>
			</section>

			<section data-film="page" className={styles.page} aria-labelledby="hook-lettersplus">
				<div data-film="slot" className={styles.slot} aria-hidden="true" />
				<div className={`${styles.wrap} ${styles.hero}`}>
					<div>
						<p className={styles.who}><span>Here to see my work?</span> <span>Here&rsquo;s my favorite.</span></p>
						<h2 id="hook-lettersplus" className={styles.title}>I built an app to write to your <em>future self.</em></h2>
						<p className={styles.deck}><span>Write a letter today.</span> <span>It comes back in a year.</span></p>
						<p className={styles.more}>It&rsquo;s called Lettersplus, and it&rsquo;s live on Google Play. I&rsquo;m a data scientist by training and a designer by habit, so it got both.</p>
						<p className={styles.links}>
							<Link href={LETTERSPLUS} className="np-btn">See how I made it <FiArrowRight aria-hidden="true" /></Link>
							<a href={STORE} className="np-btn is-get" target="_blank" rel="noopener noreferrer">Get the app <FiArrowUpRight aria-hidden="true" /></a>
						</p>
					</div>
					{/* eslint-disable-next-line @next/next/no-img-element */}
					<img data-film="phone" className={styles.phone} src="/film/phone-day.webp" srcSet="/film/phone-day-s.webp 1000w, /film/phone-day.webp 2200w" sizes="(max-width: 760px) 500px, 1100px" width={2200} height={4618} fetchPriority="high" alt={SCREEN.day} />
				</div>
			</section>

			<canvas data-film="over" className={styles.over} aria-hidden="true" />
			<p data-film="date" className={styles.date} aria-hidden="true" />
		</div>

			{live && (
				<div className={styles.controls} role="group" aria-label="Move through the story">
					{stop > 0 && (
						<button type="button" className={styles.back} aria-label="Back" onClick={() => go(stop - 1)}>
							<Stamp way="back" key={stop} />
							<span>Back</span>
						</button>
					)}
					<button type="button" className={styles.next} onClick={() => go(stop < LAST ? stop + 1 : 0)}>
						<Stamp way="next" key={stop} />
						<span>{to}</span>
					</button>
				</div>
			)}
		</div>
	);
}
