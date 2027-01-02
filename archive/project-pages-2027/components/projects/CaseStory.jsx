import { useState } from 'react';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import s from './CaseStory.module.css';

// The pieces every redone case study is told with: numbered parts, a set of tries
// with the reason for each, and folds for the work behind the story.

export function Part({ no, title, children, id }) {
	return (
		<section className={s.part} aria-labelledby={id}>
			<header className={s.partHead}>
				<p>Part {no}</p>
				<h2 id={id}>{title}</h2>
			</header>
			{children}
		</section>
	);
}

// steps: [what changed, why]. picture(at) draws the step being read.
// plain: underlined words instead of drawn buttons, for the pages in the new look.
export function Tries({ title, label, noun = 'Try', steps, picture, plain }) {
	const [at, setAt] = useState(0);
	const last = steps.length - 1;
	return (
		<div className={s.flip} role="group" aria-label={label} onKeyDown={(e) => {
			if (e.key === 'ArrowRight') setAt(Math.min(last, at + 1));
			if (e.key === 'ArrowLeft') setAt(Math.max(0, at - 1));
		}}>
			{picture(at)}
			<div className={s.flipWords}>
				<h3>{title}</h3>
				<div className={s.reasons} aria-live="polite">
					{steps.map(([line, why], i) => (
						<div key={line} className={i === at ? s.up : undefined}>
							<p className={s.flipLine}>{line}</p>
							<p className={s.why}><strong>Why</strong> {why}</p>
						</div>
					))}
				</div>
				<div className={s.turn}>
					<button type="button" className={plain ? undefined : 'np-btn is-reach'} onClick={() => setAt(at - 1)} disabled={at === 0} aria-label={`Previous ${noun.toLowerCase()}`}><FiArrowLeft aria-hidden="true" /></button>
					<span>{noun} {at + 1} of {steps.length}</span>
					<button type="button" className={plain ? undefined : 'np-btn is-get'} onClick={() => setAt(at === last ? 0 : at + 1)}>{at === last ? 'Start again' : `Next ${noun.toLowerCase()}`} <FiArrowRight aria-hidden="true" /></button>
				</div>
			</div>
		</div>
	);
}

export function Fold({ label, children }) {
	return (
		<details className={s.fold}>
			<summary><span>{label}</span><i aria-hidden="true">+</i></summary>
			<div className="reader"><div className="rd-body">{children}</div></div>
		</details>
	);
}
