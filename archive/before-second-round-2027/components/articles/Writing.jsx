import { useEffect, useRef, useState } from 'react';
import { articlesData } from '../../data/articlesData';
import Photo, { preload } from '../experience/Photo';
import screens from '../about/About.module.css';
import { BOOKS, TABLE } from './bookPlan';
import { SPINES } from './pilePlan';
import s from './Writing.module.css';

const find = (id) => articlesData.find((article) => article.id === id);
const popular = find(6);
// From the top of the pile down, as design/writing-draft/writing.py stacks them.
const pile = [7, 1, 2, 3, 4, 5].map(find);

const Read = ({ article }) => <a href={article.url} target="_blank" rel="noopener noreferrer" aria-label={`Read it on LinkedIn: ${article.title} (opens in a new tab)`}>Read it on LinkedIn</a>;

const place = ([x, y, w, h]) => ({ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` });
const OUT = 0.55; // how far the mouse pulls a book, as a share of the way out when it is pressed

// The pile again in whole books, lying exactly over the photo. The book under the mouse slides out. The ones resting on it
// are dragged along for a moment, until they slip. Only the books from the pulled one up are redrawn; the photo shows the rest.
function Pull({ at, held }) {
	const root = useRef(null);
	const [ready, setReady] = useState(false); // all its pictures are in: never show half a pile
	const [deep, setDeep] = useState(held); // the lowest book still moving
	useEffect(() => {
		let live = true;
		Promise.all([...root.current.querySelectorAll('img')].map((img) => img.decode())).then(() => live && setReady(true), () => {});
		return () => { live = false; };
	}, []);
	if (held !== null && (deep === null || held > deep)) setDeep(held);
	useEffect(() => { const done = setTimeout(() => setDeep(held), 480); return () => clearTimeout(done); }, [held]);
	const spot = (i) => BOOKS[i][i === at ? 'open' : 'shut'];
	const book = (i, style, way) => <img key={i} src={`/writing/books/${at}-${i}.webp`} alt="" loading="lazy" decoding="async" data-way={way} style={{ ...place(spot(i)), ...style }} />;
	const up = deep === null ? [] : pile.map((_, i) => i).filter((i) => i <= deep);
	const list = (of) => up.map((i) => of(spot(i), i)).join(', ');
	const mask = { maskImage: list((_, i) => `url(/writing/books/edge-${i}${i === at ? '-open' : ''}.webp)`), maskSize: list(([, , w, h]) => `${w}% ${h}%`), maskPosition: list(([x, y, w, h]) => `${(x / (100 - w)) * 100}% ${(y / (100 - h)) * 100}%`) };
	const order = [5, 4, 3, 2, 1, 0];
	return (
		<div ref={root} className={s.pull} data-on={(ready && deep !== null) || undefined} aria-hidden="true">
			<div className={s.behind} style={mask}>
				<img src={`/writing/books/${at}-table.webp`} alt="" loading="lazy" decoding="async" style={place(TABLE)} />
				{order.map((i) => book(i, { visibility: i > (deep ?? -1) ? undefined : 'hidden' }))}
			</div>
			{order.map((i) => {
				const far = (-SPINES[i][0].from / BOOKS[i].shut[2]) * 100 * OUT;
				return book(i, { visibility: i <= (deep ?? -1) ? undefined : 'hidden', '--far': `${i === held ? far : i < held ? far * 0.14 : 0}%` }, i === held ? 'out' : i < held ? 'drag' : undefined);
			})}
		</div>
	);
}

// Six books, each as thick as its reading time. The open one is blue and pulled out of the pile.
function Pile() {
	const [at, setAt] = useState(4);
	const [last, setLast] = useState(null);
	const [held, setHeld] = useState(null); // the book under the mouse
	const screen = useRef(null);
	const words = useRef(null);
	const { title, readTime, line } = pile[at];
	const show = (i) => {
		if (i !== at) { setLast(at); setAt(i); setHeld(null); }
		// On a short phone the lower books are pressed with the words scrolled away: bring them back.
		if (words.current.getBoundingClientRect().top < 0) screen.current.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
	};
	useEffect(() => {
		const near = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { near.disconnect(); pile.forEach((_, i) => preload(`writing/pile-${i}`)); } });
		near.observe(screen.current);
		return () => near.disconnect();
	}, []);

	const stack = last === null ? [at] : [last, at];
	const spot = (i) => Object.fromEntries(SPINES[i].flatMap(({ box }, k) => ['x', 'y', 'w', 'h'].map((key, j) => [`--${key}${k ? 2 : ''}`, `${box[j]}%`])));
	const [wide, tall] = SPINES[at];
	return (
		<div ref={screen} className={`${screens.screen} ${screens.box} ${s.pile}`}>
			<div className={screens.frame}>
				{stack.map((i, n) => <Photo key={i} name={`writing/pile-${i}`} alt={n === stack.length - 1 ? `Me reading on top of a pile of six giant books, one per article. “${pile[i].title}” is blue and pulled out.` : ''} over={n === 1} />)}
				{last !== null && <div key={`slide-${at}`} className={s.slide} style={{ '--cut': wide.cut, '--cut2': tall.cut, '--from': `${wide.from}%`, '--near': `${wide.from * (1 - OUT)}%`, '--from2': `${tall.from}%` }}><Photo name={`writing/pile-${at}`} alt="" early /></div>}
				<Pull key={`pull-${at}`} at={at} held={held} />
				<div role="group" aria-label="Six more articles">
					{pile.map((article, i) => (
						<button key={article.id} type="button" className={s.book} style={spot(i)} aria-pressed={i === at} aria-label={`${article.title}, ${article.readTime}`} onClick={() => show(i)} onMouseEnter={() => setHeld(i === at ? null : i)} onMouseLeave={() => setHeld(null)} onFocus={(e) => e.currentTarget.matches(':focus-visible') && setHeld(i === at ? null : i)} onBlur={() => setHeld(null)} />
					))}
				</div>
			</div>
			<div className={screens.words}>
				<h3 className={screens.big}>Six more, <br />before bed</h3>
				<p>The thicker the book, the longer the read. Press one to open it.</p>
				<div ref={words} className={screens.now} aria-live="polite">
					<p>{readTime}</p>
					<h4>{title}</h4>
					<p>{line}</p>
				</div>
				<p className={screens.links}>
					<Read article={pile[at]} />
					<button type="button" onClick={() => show((at + 1) % pile.length)}>Next book</button>
				</p>
			</div>
		</div>
	);
}

// What I've written: a plain ruler through marbles for the most popular article, then a pile
// of books for the other six. Words in data/articlesData.js; the screens share About's layout.
export default function Writing() {
	return (
		<div className={`${screens.about} ${s.writing}`} data-books="">
			<div className={screens.screen}>
				<div className={screens.frame}><Photo name="writing/ruler" alt="A plain wooden ruler laid through a scatter of glass marbles, like a straight line through the dots of a chart." /></div>
				<div className={screens.words}>
					<h2>Writing</h2>
					<p className={screens.big}>Hard ideas, told simply</p>
					<p>I write about cause and effect, and about how AI works.</p>
					<div className={screens.now}>
						<p>My most popular article, {popular.readTime}</p>
						<h3>{popular.title}</h3>
						<p>{popular.line}</p>
					</div>
					<p className={screens.links}><Read article={popular} /></p>
				</div>
			</div>
			<Pile />
		</div>
	);
}
