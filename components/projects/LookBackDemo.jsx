import { useEffect, useRef, useState } from 'react';
import PrototypeWindow from './PrototypeWindow';
import LookBackApp from './lookback/App';
import { DEFAULT_LOOK } from './lookback/theme';
import { loadStored, saveStored } from './lookback/lib';

// The leather diary and its later screens, adapted for the portfolio from the React Native app.

/** The phone's screen in dp (the 20:9 Android phone it was built on) and its bezel. */
const SCREEN = { w: 363, h: 800 };
const BEZEL = 6;
const DEVICE = { w: SCREEN.w + BEZEL * 2, h: SCREEN.h + BEZEL * 2 };
const LOOK_KEY = 'lb-demo-look';
const TRIALS = [
	['letter', 'Open a letter'],
	['write', 'Write today’s page'],
	['years', 'Browse the bookshelf'],
	['chat', 'Open a sample chat'],
	['look', 'Change paper and cassette'],
];

/** Scales the phone as a whole to fit its window (and the pop-out / full screen). */
function PhoneFit({ children }) {
	const ref = useRef(null);
	const [scale, setScale] = useState(1);
	useEffect(() => {
		const el = ref.current;
		const box = el?.parentElement;
		if (!el || !box || typeof ResizeObserver === 'undefined') return undefined;
		const fit = () => {
			const contained = el.closest('.is-pip') || document.fullscreenElement?.contains(el);
			const style = getComputedStyle(box);
			const width = box.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
			const height = contained
				? box.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom)
				: Math.max(460, window.innerHeight - (window.innerWidth > 820 ? 204 : 120));
			const next = Math.min(1, width / DEVICE.w, height / DEVICE.h);
			setScale(next > 0 ? next : 1);
		};
		fit();
		const observer = new ResizeObserver(fit);
		observer.observe(box);
		window.addEventListener('resize', fit);
		document.addEventListener('fullscreenchange', fit);
		return () => {
			observer.disconnect();
			window.removeEventListener('resize', fit);
			document.removeEventListener('fullscreenchange', fit);
		};
	}, []);
	return (
		<div ref={ref} className="lbd-fit" style={{ width: DEVICE.w * scale, height: DEVICE.h * scale }}>
			<div className="lbd-device" style={{ width: DEVICE.w, height: DEVICE.h, transform: `scale(${scale})` }}>
				{children}
			</div>
		</div>
	);
}

export default function LookBackDemo() {
	const [look, setLookState] = useState(DEFAULT_LOOK);
	const controls = useRef(null);
	const phone = useRef(null);
	useEffect(() => {
		setLookState({ ...DEFAULT_LOOK, ...loadStored(LOOK_KEY, null) });
	}, []);
	const setLook = (next) => {
		setLookState(next);
		saveStored(LOOK_KEY, next);
	};
	const launch = (destination) => {
		controls.current?.launch(destination);
		phone.current?.focus({ preventScroll: true });
		const preview = phone.current?.getBoundingClientRect();
		if (preview && (preview.top < 55 || preview.bottom > window.innerHeight)) {
			phone.current.scrollIntoView({ block: 'start' });
		}
	};

	return (
		<div className="chd-wrap lbd-wrap" id="live-prototype" tabIndex={-1}>
			<section className="chd-stage lbd-stage lbd-stage-app" aria-label="Live prototype · Android app">
				<h2 className="lbd-try-heading">Try LookBack</h2>
				<div className="lbd-try-grid">
					<div className="lbd-try-panel">
						<p>Tap or swipe inside the phone to use LookBack, or jump straight to one of these screens.</p>
						<div className="lbd-try-actions" role="group" aria-label="Jump to an app screen">
							{TRIALS.map(([key, label]) => (
								<button key={key} type="button" onClick={() => launch(key)}>{label}<span aria-hidden="true">↗</span></button>
							))}
						</div>
					</div>
					<div className="lbd-try-phone" ref={phone} tabIndex={-1} aria-label="Interactive LookBack phone">
						<PrototypeWindow
							className="lbd-window"
							label="Android app"
							title="LookBack · Android"
							storageKey="lbd-pip-android"
							size={{ width: DEVICE.w, height: DEVICE.h }}
							scale={0.52}
							autoPopOut={false}
						>
							<PhoneFit>
								<LookBackApp look={look} onLook={setLook} controlsRef={controls} />
							</PhoneFit>
						</PrototypeWindow>
					</div>
				</div>
			</section>

			<p className="chd-caption">
				The browser preview leaves out some Android UI components and animations to keep the portfolio lightweight.
				{' '}It starts with sample memories and a sample friend. Entries, replies, letters, and chat edits you make here are saved locally.
				{' '}You can test native sharing, sync, and notifications in the Android version.
			</p>
		</div>
	);
}
