import Image from 'next/image';
import Link from 'next/link';
import { Children, cloneElement, useEffect, useRef, useState } from 'react';
import PagesMetaHead from '../PagesMetaHead';
import Showcase, { proofOf } from './Showcase';
import s from './LightStory.module.css';

// A tall window gets the tall photo, whatever its width.
const TALL = '(max-aspect-ratio: 4/5)';

const Photo = ({ photo, alt, ...rest }) => (
	<picture {...rest}>
		<source media={TALL} srcSet={`/projects/${photo}-tall.webp`} width={877} height={1899} />
		<img src={`/projects/${photo}-wide-s.webp`} srcSet={`/projects/${photo}-wide-s.webp 1600w, /projects/${photo}-wide.webp 2880w`} sizes="100vw" width={2880} height={1800} alt={alt} decoding="async" fetchPriority="high" />
	</picture>
);

const Credits = ({ list }) => <dl className={s.credits}>{list.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>;
const Away = ([name, href]) => (href.startsWith('/') ? <Link key={name} href={href}>{name}</Link> : <a key={name} href={href} target="_blank" rel="noopener noreferrer">{name}</a>);
// A project's own place on the front page (the spots in ProjectsGrid.jsx).
const placeOf = (story) => `/#project-${story.url.split('/').pop()}`;
// The ways on and back, at the end of both versions. The short one already has its button to the long one.
const Around = ({ story, other }) => (
	<nav className={s.around} aria-label="Other pages">
		<Link href={story.next[0]}><span>Next project</span> {story.next[1]}</Link>
		<Link href={story.before[0]}><span>Project before</span> {story.before[1]}</Link>
		{other && <Link href={other[0]}><span>This project</span> {other[1]}</Link>}
		<Link href={placeOf(story)}><span>Everything</span> All projects</Link>
	</nav>
);

// One picture, one page of words, one ending. The words are in data/lightStories.js.
export function ShortStory({ story }) {
	const { ask, answer, line } = story.ending;
	return (
		<article>
			<PagesMetaHead {...story.meta} />
			<div className={s.light}>
				<header className={s.cover} data-tone={story.tone} style={{ '--room': story.wall, '--ink': story.ink }}>
					<Photo photo={story.photo} alt={story.alt} className={s.photo} />
					<div>
						<p className={s.back}><Link href={placeOf(story)}>All projects</Link></p>
						<h1>{story.title}</h1>
						<p>{story.line}</p>
					</div>
				</header>
				<section className={s.story}>
					<div>{story.story.map((text) => <p key={text}>{text}</p>)}</div>
					<Credits list={story.credits} />
				</section>
			</div>
			<Showcase story={story} />
			<div className={`${s.light} ${s.rest}`}>
				<section className={s.ending}>
					<h2><span>{ask}</span> {answer}</h2>
					<p>{line}</p>
					<p className={s.links}><Link href={`${story.url}/long-version`}>Read the long version</Link>{story.app && Away(story.app)}</p>
					<Around story={story} />
				</section>
			</div>
		</article>
	);
}

const idOf = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// The list of parts stays beside the text and marks the one being read. On a phone it waits behind a line at the top.
function Contents({ parts, all, toggle }) {
	const [current, setCurrent] = useState(parts[0]);
	const [open, setOpen] = useState(false);
	const list = useRef(null);
	const button = useRef(null);
	useEffect(() => {
		const watch = new IntersectionObserver((seen) => {
			const now = seen.find((entry) => entry.isIntersecting);
			if (now) setCurrent(now.target.dataset.part);
		}, { rootMargin: '-28% 0px -71% 0px' });
		document.querySelectorAll('[data-part]').forEach((part) => watch.observe(part));
		return () => watch.disconnect();
	}, []);
	// A list taller than the screen follows along, without moving the page.
	useEffect(() => {
		const box = list.current;
		const here = box.querySelector('[aria-current]');
		box.scrollTop = here.offsetTop - box.clientHeight / 2;
	}, [current, open]);
	const close = (e) => { if (e.key === 'Escape' && open) { setOpen(false); button.current.focus(); } };
	return (
		<nav className={s.side} aria-label="Contents" onKeyDown={close}>
			<button ref={button} type="button" className={s.menu} aria-expanded={open} onClick={() => setOpen(!open)}><span>Contents</span> {current}</button>
			<div ref={list} className={s.list} data-open={open}>
				<p>Contents</p>
				<ol>{parts.map((part) => <li key={part}><a href={`#${idOf(part)}`} aria-current={part === current ? 'true' : undefined} onClick={() => setOpen(false)}>{part}</a></li>)}</ol>
				<button type="button" className={s.all} onClick={() => { toggle(); setOpen(false); }}>{all ? 'Close all the details' : 'Open all the details'}</button>
			</div>
		</nav>
	);
}

// The full case study: its strongest evidence first, then the credits, a list of its parts and the parts themselves.
// `opening` is that evidence. Without one, it is the project's `proof` in Showcase.jsx.
// `heading`, `back` and `other` are for a page that isn't the long version itself: its own headline, and where it came from.
export function LongStory({ story, title, description, intro, heading = story.title, opening = proofOf(story), back = [story.url, 'Back to the short version'], other = [story.url, 'The short version'], children }) {
	const parts = Children.toArray(children).map((child) => child.props.title);
	const page = useRef(null);
	const [all, setAll] = useState(false);
	const folds = () => [...page.current.querySelectorAll('details')];
	const toggle = () => {
		folds().forEach((fold) => { fold.open = !all; });
		setAll(!all);
	};
	// Paper can't be pressed: everything opens for printing and closes again after.
	useEffect(() => {
		let closed = [];
		const open = () => { closed = folds().filter((fold) => !fold.open); closed.forEach((fold) => { fold.open = true; }); };
		const close = () => closed.forEach((fold) => { fold.open = false; });
		window.addEventListener('beforeprint', open);
		window.addEventListener('afterprint', close);
		return () => { window.removeEventListener('beforeprint', open); window.removeEventListener('afterprint', close); };
	}, []);
	return (
		<article ref={page}>
			<PagesMetaHead {...story.meta} title={title} description={description} />
			<div className={`${s.light} ${s.long} ${s.first}`}>
				<header>
					<p className={s.back}><Link href={back[0]}>{back[1]}</Link></p>
					<h1>{heading}</h1>
					<p className={s.intro}>{intro}</p>
				</header>
				{opening && <div className={s.opening}>{opening}</div>}
				<Credits list={story.credits} />
			</div>
			<Showcase story={story} long />
			<div className={`${s.light} ${s.long} ${s.rest}`}>
				<div className={s.body}>
					<Contents parts={parts} all={all} toggle={toggle} />
					<div>{Children.map(children, (child, i) => cloneElement(child, { before: parts[i - 1], after: parts[i + 1] }))}</div>
			</div>
			<footer className={s.foot}>
				<p className={s.links}>{[story.app, ...story.more].filter(Boolean).map(Away)}</p>
				<Around story={story} other={other} />
			</footer>
			</div>
		</article>
	);
}

// `before` and `after` come from LongStory and show on a phone, where the list of parts is out of sight.
export const Part = ({ title, before, after, children }) => (
	<section id={idOf(title)} data-part={title} className={s.part}>
		<h2>{title}</h2>
		<div>{children}</div>
		<nav className={s.steps} aria-label={`Around ${title}`}>
			{before && <a href={`#${idOf(before)}`}><span>Before</span> {before}</a>}
			{after && <a href={`#${idOf(after)}`}><span>Next</span> {after}</a>}
		</nav>
	</section>
);

// Details that stay folded until their line is pressed.
export const Fold = ({ title, children }) => <details className={s.fold}><summary>{title}</summary><div>{children}</div></details>;

// On a phone each row becomes a small block. `head` is then the label in front of each cell.
export const Table = ({ head, rows }) => (
	<table className={s.table}>
		<thead><tr>{head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
		<tbody>{rows.map((row, r) => <tr key={r}>{row.map((cell, i) => (i ? <td key={i} data-label={head[i]}>{cell}</td> : <th key={i} scope="row">{cell}</th>))}</tr>)}</tbody>
	</table>
);

// One picture with its caption. Pressing it opens it as large as the screen allows.
export function Shot({ src, alt, caption, width, height, across, sizes = `(max-width: 760px) ${across > 2 ? 90 : 45}vw, ${Math.round(740 / across)}px` }) {
	const [large, setLarge] = useState(false);
	return (
		<figure>
			<button type="button" className={s.open} style={{ '--shape': width / height }} aria-label={`See larger: ${alt}`} onClick={() => setLarge(true)}><Image src={src} alt="" width={width} height={height} sizes={sizes} /></button>
			{caption && <figcaption>{caption}</figcaption>}
			{large && (
				<dialog ref={(box) => { if (box && !box.open) box.showModal(); }} className={s.large} aria-label={alt} onClick={(e) => e.currentTarget.close()} onClose={() => setLarge(false)}>
					<Image src={src} alt={alt} width={width} height={height} unoptimized />
					<button type="button">Close</button>
				</dialog>
			)}
		</figure>
	);
}

// Things side by side. On a phone, a row with `swipe` shows one whole thing at a time, with Back and Next under it. A swipe works too.
export function Row({ across, swipe, className = '', children }) {
	const row = useRef(null);
	const [at, setAt] = useState(0);
	const count = Children.count(children);
	const turn = (to) => {
		const box = row.current;
		box.scrollTo({ left: box.children[to].offsetLeft - box.children[0].offsetLeft, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
	};
	const seen = ({ currentTarget: box }) => { if (box.scrollWidth > box.clientWidth) setAt(Math.min(count - 1, Math.round(box.scrollLeft / box.clientWidth))); };
	return (
		<div className={s.set}>
			<div ref={row} className={`${s.row} ${className}`} data-across={across} data-swipe={swipe} onScroll={swipe ? seen : undefined} {...(swipe && { role: 'group', 'aria-label': `${count} side by side` })}>{children}</div>
			{swipe && (
				<div className={s.turn}>
					<button type="button" disabled={at === 0} onClick={() => turn(at - 1)}>Back</button>
					<p aria-live="polite">{at + 1} of {count}</p>
					<button type="button" disabled={at === count - 1} onClick={() => turn(at + 1)}>Next</button>
				</div>
			)}
		</div>
	);
}

// Pictures side by side: [src, alt, caption, width, height]. `across`: how many in a row on a laptop.
export const Pictures = ({ list, across = 2, sizes }) => (
	<Row across={across} swipe={across > 2 || undefined} className={s.pictures}>
		{list.map(([src, alt, caption, width, height]) => <Shot key={src} {...{ src, alt, caption, width, height, across, sizes }} />)}
	</Row>
);

// Three points next to each other: [title, text].
export const Points = ({ list, across = 3 }) => <Row across={across}>{list.map(([title, text]) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}</Row>;

// A list whose lines start with the point in bold: [point, the rest].
export const Lines = ({ list }) => <ul>{list.map(([point, text]) => <li key={point}><b>{point}</b> {text}</li>)}</ul>;

// A formula or a line of code, with its name above it.
export const Formula = ({ name, children }) => <figure className={s.formula}><figcaption>{name}</figcaption><code>{children}</code></figure>;

// Ideas kept, changed and cut, from data/caseStudies.js.
const verdicts = { kept: 'Kept', changed: 'Changed', cut: 'Cut' };
export const Ideas = ({ board }) => <Fold title="Ideas I kept, changed and cut"><Table head={['Idea', 'What happened', 'Why']} rows={board.map(({ idea, verdict, why }) => [idea, verdicts[verdict], why])} /></Fold>;

export const Quote = ({ from, children }) => <figure className={s.quote}><blockquote>{children}</blockquote>{from && <figcaption>{from}</figcaption>}</figure>;
