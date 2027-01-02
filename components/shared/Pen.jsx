import styles from './Pen.module.css';

// A word, with room kept for its bolder self, and a ballpoint circle around it when it is the one.
// `sign` is a small mark after the word, kept inside the circle.
export default function Pen({ on, children, sign }) {
	return (
		<span className={styles.word} data-on={on} data-word={children}>
			{children}
			{sign}
			{on && (
				<svg className={styles.ring} viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
					<path vectorEffect="non-scaling-stroke" d="M66 2.5C36-1.5 5 4 2 19 0 33 27 38.5 54 38 82 37.5 99 32 98.5 19 98 6 72 1 35 6" />
				</svg>
			)}
		</span>
	);
}
