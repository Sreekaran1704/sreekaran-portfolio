import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import s from './RoomStory.module.css';

const PHONE = '(max-width: 760px) and (max-aspect-ratio: 4/5)';

// A project's own room. The wall stays still while one scrolls, and what stands in front of it changes.
// Without script the first screen shows; every sentence is always there for a screen reader.
export function Room({ shots }) {
	const room = useRef(null);
	const [at, setAt] = useState(0);

	useEffect(() => {
		let frame = 0;
		const read = () => {
			frame = 0;
			const el = room.current;
			if (!el) return; // the page was left while it scrolled
			const screen = el.firstElementChild.offsetHeight;
			setAt(Math.max(0, Math.min(shots.length - 1, Math.round(-el.getBoundingClientRect().top / screen))));
		};
		const soon = () => { if (!frame) frame = requestAnimationFrame(read); };
		read();
		window.addEventListener('scroll', soon, { passive: true });
		window.addEventListener('resize', soon);
		return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', soon); window.removeEventListener('resize', soon); };
	}, [shots.length]);

	return (
		<section ref={room} className={s.room} style={{ '--n': shots.length }} data-at={at}>
			<div className={s.stage}>
				{shots.map(({ photo, alt, lift }, i) => (
					<picture key={photo} className={s.photo} data-on={i <= at} data-lift={lift}>
						<source media={PHONE} srcSet={`/projects/${photo}-tall.webp`} width={877} height={1899} />
						<img src={`/projects/${photo}-wide-s.webp`} srcSet={`/projects/${photo}-wide-s.webp 1600w, /projects/${photo}-wide.webp 2880w`} sizes="100vw" width={2880} height={1800} alt={alt} decoding="async" fetchPriority={i ? 'low' : 'high'} />
					</picture>
				))}
				{shots.map(({ photo, title, line }, i) => {
					const Title = i ? 'h2' : 'h1';
					return (
						<div key={photo} className={s.words} data-on={i === at}>
							{!i && <Link href="/#projects" className={s.back}>All projects</Link>}
							<Title>{Array.isArray(title) ? title.map((part) => <span key={part}>{part} </span>) : title}</Title>
							<p>{line}</p>
						</div>
					);
				})}
			</div>
		</section>
	);
}

export const Sheet = ({ children }) => <section className={s.sheet}>{children}</section>;

// Two big numbers side by side. The true one is in the pen's blue.
export const Numbers = ({ children }) => <dl className={s.numbers}>{children}</dl>;
export const Big = ({ before, after, truth, children }) => <div data-true={truth}><dt>{before}</dt><dd><b>{children}</b> <span>{after}</span></dd></div>;

// The last sheet: the answer, where to read on, and the next project.
export const Ending = ({ ask, answer, line, links, next }) => (
	<section className={`${s.sheet} ${s.ending}`}>
		<h2><span>{ask}</span> {answer}</h2>
		<p>{line}</p>
		<p className={s.links}>
			{links.map(([name, href]) => (href.startsWith('/') ? <Link key={name} href={href}>{name}</Link> : <a key={name} href={href} target="_blank" rel="noopener noreferrer">{name}</a>))}
		</p>
		<p className={s.next}><Link href={`/projects/${next.url}`}>Next project: {next.title}</Link></p>
	</section>
);

// `gray`: the Nothing X room. Without it the walls are marigold.
export const Story = ({ gray, children }) => <article className={`${s.story} ${gray ? s.gray : ''}`} data-room-page="">{children}</article>;
