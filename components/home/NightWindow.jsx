import Link from 'next/link';
import { forwardRef, useEffect } from 'react';
import b from '../shared/Buttons.module.css';
import styles from './NightWindow.module.css';

// The first screen: the window from Lettersplus at night, with a letter flying past. The masthead lies
// over it in white (styles/night.css). "Next project" (HookScenes.jsx) sends the letter out of it,
// drawn on the canvas here by lib/openingFilm.js.
const NightWindow = forwardRef(function NightWindow({ mode, caseStudy, store }, root) {
	// The view shifts a little as the pointer moves, as it does when you lean at a real window.
	useEffect(() => {
		const el = root.current;
		if (mode !== 'on' || !window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return undefined;
		const layers = [...el.querySelectorAll('[data-depth]')];
		let raf = 0;
		let x = 0;
		let y = 0;
		let toX = 0;
		let toY = 0;
		const tick = () => {
			x += (toX - x) * 0.06;
			y += (toY - y) * 0.06;
			for (const layer of layers) layer.style.translate = `${(-x * layer.dataset.depth).toFixed(2)}px ${(-y * layer.dataset.depth * 0.6).toFixed(2)}px`;
			raf = Math.abs(toX - x) + Math.abs(toY - y) > 0.001 ? requestAnimationFrame(tick) : 0;
		};
		const look = (event) => {
			toX = event.clientX / window.innerWidth - 0.5;
			toY = event.clientY / window.innerHeight - 0.5;
			if (!raf) raf = requestAnimationFrame(tick);
		};
		window.addEventListener('pointermove', look, { passive: true });
		return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', look); };
	}, [mode, root]);

	return (
		<section ref={root} className={styles.night} data-night={mode} inert={mode !== 'on'} aria-labelledby="night-title">
			{/* Plain images: each is a layer of one picture, sized by the screen. */}
			{/* eslint-disable @next/next/no-img-element */}
			<div className={styles.sky} data-open="sky" data-depth="6" />
			<img className={styles.moon} data-open="moon" data-depth="14" src="/film/l/moon.webp" width={384} height={384} alt="" />
			<img className={styles.clouds} data-open="clouds" data-depth="22" src="/night/clouds.webp" width={1600} height={341} alt="" />
			<img className={styles.plane} data-open="plane" data-depth="46" src="/night/plane.webp" alt="" />
			<picture>
				<source media="(max-width: 719px), (max-aspect-ratio: 1/1)" srcSet="/night/window-s.webp" />
				<img data-open="window" className={styles.window} src="/night/window.webp" width={1579} height={1068} fetchPriority="high" alt="A window at night. A letter folded into a paper plane flies past the moon, a 2026 diary stands on the sill, and an ikat curtain hangs to the right." />
			</picture>
			<canvas className={styles.canvas} data-open="canvas" aria-hidden="true" />
			<div className={styles.curtain} data-open="curtain" data-depth="-16"><img src="/night/curtain.webp" width={760} height={1700} alt="" /></div>
			{/* eslint-enable @next/next/no-img-element */}
			<div className={styles.shade} data-open="shade" />
			<div className={`np-wrap ${styles.words}`} data-open="words" inert={mode !== 'on'}>
				<div>
					<p className={styles.hello}>Here to see my work? Here&rsquo;s my favorite.</p>
					<h2 id="night-title">I built an app to write <span>to your future self.</span></h2>
					<p className={`${b.buttons} ${styles.links}`}>
						<Link href={caseStudy} className={`${b.button} ${b.main}`}>See how I made it</Link>
						<a href={store} className={styles.also} target="_blank" rel="noopener noreferrer">Get the app</a>
					</p>
				</div>
			</div>
		</section>
	);
});

export default NightWindow;
