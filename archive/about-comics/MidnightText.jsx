import { useEffect, useRef, useState } from 'react';
import { FiArrowRight, FiCheck, FiRotateCcw } from 'react-icons/fi';
import s from './MidnightText.module.css';

// The contest that got me into code, playable: send the birthday text at
// exactly midnight, miss by a little, then watch the script get it right.
const START = -4000; // the clock opens at 11:59:56
const GIVE_UP = 3000;
const PERFECT = 50; // milliseconds after midnight that still count as "exactly"

const clock = (ms) => {
	const t = Math.floor((((ms % 86400000) + 86400000) % 86400000) / 10);
	const two = (n) => String(n).padStart(2, '0');
	const h = Math.floor(t / 360000) % 12 || 12;
	return `${two(h)}:${two(Math.floor(t / 6000) % 60)}:${two(Math.floor(t / 100) % 60)}.${two(t % 100)}`;
};
const seconds = (ms) => (Math.max(Math.abs(ms), 10) / 1000).toFixed(2);

function verdict({ at, by }) {
	if (by === 'script') return { won: 2, head: 'Midnight, exactly.', line: 'Two chocolates, and nobody had to watch a clock.' };
	if (by === 'nobody') return { won: 1, head: 'Someone else got there first.', line: 'You get one chocolate.' };
	if (at < 0) return { won: 1, head: `${seconds(at)} seconds early.`, line: 'It isn’t their birthday yet. You get one chocolate.' };
	if (at <= PERFECT) return { won: 2, head: 'Midnight, exactly!', line: 'You win both chocolates. Could you do it every time?' };
	return { won: 1, head: `${seconds(at)} seconds late.`, line: 'Someone beat you to it. You get one chocolate.' };
}

const INK = { dark: '#74404c', steel: '#f5e9d0', yellow: '#f0b83c', pale: '#fbf9f3' };
const F = ({ d, c = 'pale', thin }) => <path d={d} fill={INK[c]} stroke="#161412" strokeWidth={thin ? 1.4 : 2.4} strokeLinejoin="round" />;
const Chocolate = ({ gone }) => (
	<svg viewBox="0 0 70 104" aria-hidden="true">
		{gone ? <path d="M8 6h54v92H8z" className={s.outline} /> : (
			<>
				<F d="M9 6h52v44H9z" c="dark" /><F d="M9 28h52M35 6v44" c="dark" thin />
				<F d="M7 46l7 5 7-5 7 5 7-5 7 5 7-5 7 5 7-5v52H7z" c="steel" /><F d="M6 60h58v38H6z" c="yellow" /><F d="M14 74h42v10H14z" thin />
			</>
		)}
	</svg>
);

export default function MidnightText() {
	const [run, setRun] = useState(null); // null, 'you' or 'script'
	const [sent, setSent] = useState(null);
	const digits = useRef(null);
	const needle = useRef(null);
	const displayTime = (ms) => {
		digits.current.textContent = clock(ms);
		needle.current.setAttribute('transform', `rotate(${ms * 0.014} 80 92)`);
	};
	const began = useRef(0);
	const now = () => performance.now() - began.current;

	useEffect(() => {
		if (!run) return undefined;
		let frame;
		const tick = () => {
			const ms = now();
			if (run === 'script' && ms >= 0) { displayTime(0); setSent({ at: 0, by: 'script' }); setRun(null); return; }
			if (ms >= GIVE_UP) { displayTime(GIVE_UP); setSent({ at: ms, by: 'nobody' }); setRun(null); return; }
			displayTime(ms);
			frame = requestAnimationFrame(tick);
		};
		frame = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(frame);
	}, [run]);

	const start = (who) => { began.current = performance.now() - (who === 'script' ? -2000 : START); setSent(null); setRun(who); };
	const press = () => {
		if (run === 'you') {
			const at = now();
			if (at < START + 500) return; // a double press on Start is not a guess
			displayTime(at);
			setSent({ at, by: 'you' });
			setRun(null);
		} else if (!run) start(sent && sent.by !== 'script' ? 'script' : 'you');
	};

	const end = sent && verdict(sent);
	const label = run === 'you' ? 'Send' : run === 'script' ? 'My script is waiting' : !sent ? 'Start the clock' : sent.by === 'script' ? 'Try to beat it' : 'Run my script';

	return (
		<div className={s.game}>
			<div className={s.words}>
				<h3>It started with two <em>chocolates</em></h3>
				<p>As a kid, my friends and I had a contest. Whoever texted “Happy Birthday” first at midnight won two chocolates. Everyone else got one.</p>
				<p className={s.dare}>Go on, try to win. Send the text at exactly 12:00.</p>
				<p className={s.buttons}>
					<button type="button" className="np-btn is-wide" aria-disabled={run === 'script'} onClick={press}>{label} {run !== 'script' && <FiArrowRight aria-hidden="true" />}</button>
					{sent && sent.by !== 'script' && <button type="button" className="np-btn is-get" onClick={() => start('you')}>Try again <FiRotateCcw aria-hidden="true" /></button>}
				</p>
			</div>
			<div className={s.table}>
				<div className={s.phone}>
					<p className={s.time} ref={digits} aria-hidden="true">{clock(START)}</p>
					<svg className={s.dial} viewBox="0 0 160 102" aria-hidden="true">
						<path d="M12 46 A82 82 0 0 1 148 46" fill="none" stroke="currentColor" />
						<path d="M74 3L86 3L80 9Z" fill="currentColor" />
						{Array.from({ length: 33 }, (_, i) => (
							<path key={i} d={i % 4 ? 'M80 14v4' : 'M80 14v11'}
								transform={`rotate(${(i - 16) * 3.5} 80 92)`}
								stroke="currentColor" strokeWidth={i % 4 ? 1 : 2} />
						))}
						<path ref={needle} d="M80 16L83 96H77Z" transform={`rotate(${START * 0.014} 80 92)`} fill="var(--press)" />
						<circle cx="80" cy="92" r="6" fill="var(--lead)" stroke="currentColor" strokeWidth="2" />
					</svg>
					<p className={`${s.text} ${sent && sent.by !== 'nobody' ? s.sent : ''}`}>Happy Birthday!</p>
					<p className={s.state}>{sent && sent.by !== 'nobody' ? <><FiCheck aria-hidden="true" /> Sent</> : 'Not sent yet'}</p>
				</div>
				<div className={s.prize}>
					<div className={s.bars}><Chocolate /><Chocolate gone={end?.won === 1} /></div>
					<p className={s.verdict} role="status">{end ? <><b>{end.head}</b> {end.line}</> : <><b>The prize.</b> First to text gets both.</>}</p>
				</div>
			</div>
		</div>
	);
}
