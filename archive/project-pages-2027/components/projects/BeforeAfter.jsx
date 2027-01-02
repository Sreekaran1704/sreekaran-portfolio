import { useId, useState } from 'react';

// One screen, old and new, stacked in the same frame. Dragging the handle (or
// using the arrow keys on the slider) wipes from the old screen to the new one.
// A screen with no "before" (something that did not exist) shows on its own.
export function BeforeAfter({ before, after, title, caption }) {
	const [split, setSplit] = useState(50);
	const id = useId();

	if (!before) {
		return (
			<figure className="ba-figure">
				<div className="ba-frame">
					<img src={after} alt={`${title}, redesigned`} loading="lazy" />
					<span className="ba-tag ba-tag-after ba-tag-new">New</span>
				</div>
				{caption && <figcaption>{caption}</figcaption>}
			</figure>
		);
	}

	return (
		<figure className="ba-figure">
			<div className="ba-frame" style={{ '--ba-split': `${split}%` }}>
				<img src={before} alt={`${title}, current Nothing X app`} loading="lazy" />
				<img className="ba-after" src={after} alt={`${title}, redesigned`} loading="lazy" />
				<span className="ba-line" aria-hidden="true" />
				<span className="ba-tag ba-tag-before" aria-hidden="true">Before</span>
				<span className="ba-tag ba-tag-after" aria-hidden="true">After</span>
				<input
					id={id}
					className="ba-range"
					type="range"
					min="0"
					max="100"
					value={split}
					onChange={(e) => setSplit(Number(e.target.value))}
					aria-label={`${title}: drag to compare the current screen with the redesign`}
				/>
			</div>
			{caption && <figcaption>{caption}</figcaption>}
		</figure>
	);
}

// A row of comparisons (one, two or three across).
export default function BeforeAfterGroup({ items }) {
	return (
		<div className={`ba-group ba-group-${Math.min(items.length, 3)}`}>
			{items.map((item) => (
				<BeforeAfter key={item.after} {...item} />
			))}
		</div>
	);
}
