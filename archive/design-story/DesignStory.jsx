import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { FiArrowRight } from 'react-icons/fi';
import styles from './DesignStory.module.css';

// One screen of Lettersplus, from its first look to the finished one. The
// third is the pen drawing that turned a bookshelf into a window.
const STAGES = [
	{ label: 'Bunny', note: 'First, a bunny. Sweet, but wrong for a hard day.', alt: 'The first shelf: a pink page with cartoon diaries and a bunny.' },
	{ label: 'Wood', note: 'Then dark wood. Grown up, but still flat.', alt: 'The second shelf: leather-look books on dark wood.' },
	{ label: 'Pen', note: 'So I went back to paper, and drew a sun behind the shelf.', alt: 'My pen sketch: a window with a sun behind it and one book on the sill.' },
	{ label: 'Window', note: 'Now it’s a window. Your years stand in front of the real sky.', alt: 'The finished screen: a 2026 diary on a window sill, with sky and a bare tree outside.' },
];

export default function DesignStory() {
	const [stage, setStage] = useState(0);
	const frame = useRef(null);
	const timer = useRef(null);

	// Plays through once when the screen comes into view. A click takes over.
	useEffect(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
		const watcher = new IntersectionObserver(([entry]) => {
			if (!entry.isIntersecting) return;
			watcher.disconnect();
			if (timer.current === 'off') return;
			let next = 0;
			timer.current = setInterval(() => {
				next += 1;
				setStage(next);
				if (next === STAGES.length - 1) clearInterval(timer.current);
			}, 1900);
		}, { threshold: 0.6 });
		watcher.observe(frame.current);
		return () => { watcher.disconnect(); clearInterval(timer.current); };
	}, []);

	const pick = (index) => {
		clearInterval(timer.current);
		timer.current = 'off';
		setStage(index);
	};

	return (
		<section className={`np-wrap ${styles.design}`} aria-labelledby="design-title">
			<div className={styles.head}>
				<h2 id="design-title" className={styles.title}>It took a bunny, a leather diary and a lot of paper to find <em>this window.</em></h2>
				<p className={styles.lead}>
					I love designing, too. This is one screen of Lettersplus, my Android app, and the four tries it took.
				</p>
			</div>

			<div ref={frame} className={`np-app-phone ${styles.frame}`}>
				{STAGES.map(({ label, alt }, index) => (
					<Image
						key={label}
						unoptimized
						src={`/images/design/shelf-${index + 1}.webp`}
						alt={index === stage ? alt : ''}
						width={660}
						height={1100}
						className={index === stage ? styles.shown : ''}
					/>
				))}
			</div>

			<div className={styles.steps}>
				<div className={styles.prints} role="group" aria-label="Four versions of the same screen">
					{STAGES.map(({ label }, index) => (
						<button key={label} type="button" aria-pressed={index === stage} onClick={() => pick(index)}>
							<Image unoptimized src={`/images/design/shelf-${index + 1}.webp`} alt="" width={660} height={1100} />
							<span>{label}</span>
						</button>
					))}
				</div>
				<p className={styles.note}>{STAGES[stage].note}</p>
				<Link href="/projects/lookback-daily-memory-journal" className={styles.more}>See how I designed it <FiArrowRight aria-hidden="true" /></Link>
				<p className={styles.also}>
					I also redesigned 12 screens of the <Link href="/projects/nothing-x-one-handed-redesign">Nothing X app for one hand</Link>.
				</p>
			</div>
		</section>
	);
}
