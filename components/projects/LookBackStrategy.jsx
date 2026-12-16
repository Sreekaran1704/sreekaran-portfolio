import { useState } from 'react';
import s from './LookBackStudy.module.css';

const products = [
	['Day One', 'Direct', 'https://dayoneapp.com/features/on-this-day/',
		'Build a journal of entries, photos and video.', 'On This Day gathers material from the same date across years.',
		'I wanted to answer the person I was a year ago. I put the reply right beside the original entry.'],
	['Apple Journal', 'Direct · iPhone', 'https://support.apple.com/en-ie/guide/iphone/iph9824e83ce/ios',
		'Begin with a suggestion or start a new entry.', 'Browse and search saved entries.',
		'I chose a single prompt on a dated page. It gets me writing quickly, though it gives less help on a blank day.'],
	['1 Second Everyday', 'Adjacent · iPhone', 'https://help.1se.co/en/articles/10290563-quick-start-guide-for-1-second-everyday-on-ios',
		'Choose a short snippet from a video or photo.', 'Combine snippets into a film spanning many days.',
		'I liked the small daily commitment. I wanted each page to stand on its own, even with weeks between entries.'],
	['FutureMe', 'Adjacent', 'https://www.futureme.org/',
		'Write a letter and choose a delay or date.', 'The letter arrives by email at the chosen time.',
		'I gave everyday entries a fixed anniversary. I put the date picker in a separate space for letters to my future self.'],
	['Google Photos', 'Substitute · Android', 'https://support.google.com/photos/answer/9454489?hl=en&co=GENIE.Platform%3DAndroid',
		'Start with photos already in the library.', 'Featured memories resurface photos. People can hide particular dates.',
		'I can already find an old picture on my phone. I wanted to hear the voice behind the camera too.'],
	['LookBack', 'Android · 2.0', null,
		'Save one editable page per day with words, a picture or a recording.', 'An anniversary letter opens onto the original page with space for a reply.',
		'I kept one page per day. The trade-off is that two completely different memories from the same day share a page.'],
];

export function CompetitiveReview() {
	return <>
		<p className={s.copy}>I looked at five products through the same everyday situation. If I save something tonight, how will I come across it again, and what will I be able to do when I find it?</p>
		<p className={s.note}>I revisited these products in December 2026. Each name links to the feature I reviewed.</p>
		<table className={s.matrix} aria-label="Competitive analysis of memory and journaling products">
			<thead><tr>{['Product', 'How capture starts', 'How a memory returns', 'What I chose for LookBack'].map(label => <th key={label} scope="col">{label}</th>)}</tr></thead>
			<tbody>{products.map(([name, kind, url, input, output, takeaway]) =>
				<tr key={name}>
					<th scope="row">{url ? <a href={url}>{name} ↗</a> : name}<small>{kind}</small></th>
					<td data-label="Capture">{input}</td><td data-label="Return">{output}</td><td data-label="My choice">{takeaway}</td>
				</tr>)}</tbody>
		</table>
		<aside className={s.verdict}><strong>Why I built the reply</strong>
			<p>If I could hear myself on the day I moved out, I know what I’d want to do next. I’d want to tell that version of me how things turned out.</p>
		</aside>
	</>;
}

const quadrants = [
	['S','Strengths','A small commitment with a clear return',
		'The date is automatic. The writer can leave a single sentence or keep the sound of a room. A reply sits beside the memory, so the original stays intact.'],
	['W','Weaknesses','The promise takes time to prove',
		'A new diary has no anniversary letters. A visible streak can also turn a deliberately light habit into a daily obligation. Earlier returns help, but their value is still unmeasured.'],
	['O','Opportunities','A place for the story behind a photo',
		'I want to explore a prompt for people who start with a photo. What was happening just outside the frame? They could record the answer while it’s still fresh.'],
	['T','Threats','Familiar alternatives set expectations',
		'Day One already resurfaces dates. Google Photos works with an existing library and lets people hide dates. An unwanted anniversary could make a writer distrust future letters.'],
];

function ReturnConcept() {
	const [mode, setMode] = useState('sealed');
	const sealed = mode === 'sealed';
	const skipped = mode === 'skipped';
	return <aside className={s.concept} aria-label="Interactive concept for an anniversary letter">
		<div>
			<div className={s.label}>Concept prototype · Unreleased</div>
			<h3>Let the reader leave it sealed</h3>
			<p>I built this example around one distinction. I might be happy to see a memory next year even if I can’t face it today. Try Skip today. The letter stays in Years, and you can undo the skip.</p>
		</div>
		<div className={s.letter}>
			<div aria-live="polite">
				<small>6 December &nbsp; / &nbsp; Sample diary</small>
				{sealed ? <>
					<svg aria-hidden="true" viewBox="0 0 180 105" width="136" fill="#efe1c4" stroke="#907a50">
						<rect x="2" y="3" width="176" height="98" rx="4"/>
						<path d="M4 99L90 38l86 61M3 5l87 60 87-60" fill="#f9ebcc"/>
						<circle cx="90" cy="62" r="14" fill="#9c3928"/><circle cx="90" cy="62" r="10" stroke="#e9a77c" fill="none"/>
					</svg>
					<b>A letter from one year ago</b>
				</> : skipped ? <><b>Skipped for today</b><p>Your page is still in Years. It can return next December 6.</p></> :
				<><b>One year ago today</b><p>Our last morning in the old apartment. I recorded the kettle because I knew I’d miss that whistle.</p></>}
			</div>
			<div className={s.actions}>
				{sealed ? <><button onClick={()=>setMode('open')}>Open letter</button><button onClick={()=>setMode('skipped')}>Skip today</button></> :
					<button onClick={()=>setMode('sealed')}>{skipped ? 'Undo skip' : 'Reset example'}</button>}
			</div>
		</div>
	</aside>;
}

export function Strategy() {
	return <>
		<div className={s.quads}>
			{quadrants.map(([letter,name,title,body]) => <div key={letter}>
				<div className={s.axis}><span aria-hidden="true">{letter}</span>{name}</div>
				<h3>{title}</h3><p>{body}</p>
			</div>)}
		</div>
		<h3>How I set priorities</h3>
		<p className={s.copy}>I put control over returning letters first. I can choose the anniversary, but I can’t know whether someone will be ready to revisit that day.</p>
		<ol className={s.queue}>
			<li><b>01</b><strong>Give the reader a choice</strong><span>I prototyped a way to skip a letter while the envelope is still closed. By the time you’ve seen the photo, that choice comes too late.</span></li>
			<li><b>02</b><strong>Make the first week count</strong><span>I added the first-page reminder so someone with a new diary can revisit an early entry without waiting a year.</span></li>
			<li><b>03</b><strong>Keep progress after a gap</strong><span>I kept the streak for consecutive days and designed monthly charms to count every day someone wrote, however far apart those days were.</span></li>
		</ol>
		<ReturnConcept />
	</>;
}
