import { useState } from 'react';
import Image from 'next/image';

const VERDICTS = {
	kept: 'Kept',
	changed: 'Changed',
	cut: 'Cut',
};

// The top of every case study answers the same three questions, so a reader
// who stops here still leaves with the whole story.
export function CaseBrief({ study }) {
	if (!study) return null;

	return (
		<section className="cs-brief" aria-label="The short version">
			<div>
				<h2>The problem</h2>
				<p>{study.problem}</p>
			</div>
			<div>
				<h2>How I approached it</h2>
				<p>{study.approach}</p>
			</div>
			<div className="is-after">
				<h2>What happened after</h2>
				<p>{study.after}</p>
			</div>
		</section>
	);
}

// The working board: the ideas pinned up along the way, stamped with whether
// each one stayed. The reader can pull out only what was kept or cut.
export function WorkingBoard({ study }) {
	const [show, setShow] = useState('all');
	const notes = study?.board;
	if (!notes?.length) return null;

	const count = (verdict) => notes.filter((note) => note.verdict === verdict).length;
	const filters = [['all', 'All ideas', notes.length], ...Object.entries(VERDICTS).map(([key, label]) => [key, label, count(key)])]
		.filter(([, , total]) => total > 0);
	const visible = notes.filter((note) => show === 'all' || note.verdict === show);

	return (
		<section className="cs-board" aria-labelledby="cs-board-title">
			<header className="cs-board-head">
				<div>
					<h2 id="cs-board-title">The working board</h2>
					<p>What I tried, what I threw out, and why.</p>
				</div>
				<div className="np-filter cs-board-filter" role="group" aria-label="Show ideas">
					{filters.map(([key, label, total]) => (
						<button key={key} type="button" className={show === key ? 'is-active' : ''} aria-pressed={show === key} onClick={() => setShow(key)}>
							{label} <span>{total}</span>
						</button>
					))}
				</div>
			</header>

			<ul className="cs-notes">
				{visible.map((note) => (
					<li key={note.idea} className={`cs-note is-${note.verdict}`}>
						{note.img && (
							<Image src={note.img} alt={note.alt} width={300} height={608} sizes="120px" className="cs-note-img" />
						)}
						<div>
							<span className="cs-stamp">{VERDICTS[note.verdict]}</span>
							<h3>{note.idea}</h3>
							<p>{note.why}</p>
						</div>
					</li>
				))}
			</ul>
		</section>
	);
}
