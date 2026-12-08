import { useEffect, useRef, useState } from 'react';
import styles from './DiaryOpening.module.css';

const chapters = [
	{
		date: '7 December 2025',
		title: 'One small thing, kept for later.',
		text: 'In LookBack, something you write today comes back on the same day next year. Open the diary to see what that feels like.',
		action: 'Open the diary',
	},
	{
		date: '7 December 2026',
		title: 'A letter from a year ago.',
		text: 'The date on the envelope is the day it came back. The words inside belong to this day last year.',
		action: 'Break the seal',
	},
	{
		date: 'Written 7 December 2025',
		title: 'Dear future me,',
		text: 'I took the long way home today. It was cold enough to see my breath, but I kept walking until the streetlights came on. I hope you still take the long way sometimes.',
		action: 'Turn to the reply',
	},
	{
		date: 'Answered 7 December 2026',
		title: 'Dear past me,',
		text: 'I walked that way again tonight. The bakery’s gone and there’s a bike shop in its place. I still stop at the same corner when the lights come on.',
	},
];

export default function DiaryOpening() {
	const [step, setStep] = useState(0);
	const headingRef = useRef(null);
	const moved = useRef(false);
	const chapter = chapters[step];

	useEffect(() => {
		if (moved.current) headingRef.current?.focus({ preventScroll: true });
	}, [step]);

	const show = (next) => {
		moved.current = true;
		setStep(next);
	};

	return (
		<section className={styles.opening} aria-labelledby="lookback-opening-title">
			<div className={styles.scene} data-step={step} aria-hidden="true">
				<div className={styles.book}>
					<div className={styles.leftPage} />
					<div className={styles.rightPage} />
					<div className={styles.cover}>
						<div className={styles.leather}>
							<span className={styles.ornament}>✦</span>
							<span>LookBack</span>
							<small>A page a day</small>
						</div>
						<div className={styles.lining} />
					</div>
					<div className={styles.envelope}>
						<div className={styles.flap} />
						<span className={styles.seal}>L</span>
						<span className={styles.address}>7 December 2026</span>
					</div>
					<div className={styles.letter} />
					<div className={styles.replyPage} />
					<div className={styles.turn} key={step} />
				</div>
			</div>
			<div className={styles.panel} data-letter={step >= 2}>
				<p className={styles.date}>{chapter.date} <span>·</span> Sample diary</p>
				<h2 id="lookback-opening-title" ref={headingRef} tabIndex={-1}>{chapter.title}</h2>
				<p className={styles.copy}>{chapter.text}</p>
				<div className={styles.actions}>
					{chapter.action ? (
						<button type="button" className={styles.primary} onClick={() => show(step + 1)}>
							{chapter.action} <span aria-hidden="true">→</span>
						</button>
					) : (
						<a className={styles.primary} href="#live-prototype">Try the app in your browser <span aria-hidden="true">↓</span></a>
					)}
					{step < 3 ? (
						<a href="#live-prototype">Jump to the app preview</a>
					) : (
						<button type="button" className={styles.replay} onClick={() => show(0)}>Read from the beginning</button>
					)}
				</div>
			</div>
		</section>
	);
}
