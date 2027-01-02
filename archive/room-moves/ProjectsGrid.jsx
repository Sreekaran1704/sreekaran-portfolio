import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { rooms, shelf } from '../../data/projectCards';
import { playRooms } from '../../lib/roomMoves';
import { gravity } from '../../lib/shelfGravity';
import { PROPS } from './shelfPlan';
import s from './Projects.module.css';

const PHONE = '(max-width: 760px) and (max-aspect-ratio: 4/5)'; // the same as in Projects.module.css

// A photo with one cut for laptops and one for phones, each as wide as the screen.
function Photo({ name, alt, tall }) {
	return (
		<picture>
			<source media={PHONE} srcSet={`/projects/${name}-tall.webp`} width={877} height={tall} />
			<img className={s.photo} src={`/projects/${name}-wide-s.webp`} srcSet={`/projects/${name}-wide-s.webp 1600w, /projects/${name}-wide.webp 2880w`} sizes="100vw" width={2880} height={1800} loading="lazy" decoding="async" alt={alt} />
		</picture>
	);
}

// How each room opens over the one before it. The first is simply there (lib/roomMoves.js).
const moves = [undefined, 'window', 'cloth', 'thumb'];

// `spots`: where "All projects" on a project's own page comes back to, one for each project in the scene.
function Scene({ move, spots, children }) {
	return (
		<div className={s.scene} data-move={move}>
			<div className={s.stage}>
				{move && <div className={s.edge} data-part="edge" />}
				<div className={s.open} data-part="open">
					{children}
					{(move === 'cloth' || move === 'planks') && <div className={s.folds} data-part="folds" />}
				</div>
			</div>
			{spots}
		</div>
	);
}

const at = ([x, y, w, h]) => ({ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` });
const Cut = ({ name, ...rest }) => <img src={`/projects/shelf/${name}.webp`} alt="" loading="lazy" decoding="async" {...rest} />;

// One shelf object again, cut out and lying exactly over the photo with its shadow, so it can tip and fall (lib/shelfGravity.js).
function Prop({ i }) {
	const { all, line, long, thing } = PROPS[i];
	return (
		<div className={s.prop} data-prop="" aria-hidden="true">
			<div className={s.around} style={at(all)}>
				<Cut name={`${i}-under`} />
				<div className={s.shade} style={{ maskImage: `url(/projects/shelf/${i}-mask.webp)`, '--line': `${line}%`, '--long': `${100 + long}%` }}>
					<div><Cut name={`${i}-shade`} data-part="shade" /></div>
					<div><Cut name={`${i}-floor`} data-part="floor" /></div>
				</div>
			</div>
			<div data-part="thing" style={at(thing)}><Cut name={i} /></div>
			{i === 1 && <div style={at(all)}><Cut name="1-front" /></div>}
		</div>
	);
}

// Four projects with a room each, then ten on two shelves, each with an object of its own.
// Pressing anywhere in a room, or on an object, opens its project.
export default function ProjectsGrid() {
	const root = useRef(null);
	// The mouse pushes an object from the side it comes in on.
	const falls = useRef([]);
	useEffect(() => {
		const stop = playRooms(root.current);
		const all = [...root.current.querySelectorAll('[data-prop]')].map((prop, i) => gravity(i, { root: prop, thing: prop.querySelector('[data-part="thing"]'), shade: prop.querySelector('[data-part="shade"]'), ground: prop.querySelector('[data-part="floor"]') }));
		falls.current = all;
		return () => { stop?.(); all.forEach((one) => one.stop()); };
	}, []);
	// Coming back to a project: stay on it while the page above finishes loading, until the visitor moves.
	useEffect(() => {
		const spot = window.location.hash.startsWith('#project-') && document.getElementById(window.location.hash.slice(1));
		if (!spot) return undefined;
		const land = new ResizeObserver(() => spot.scrollIntoView({ behavior: 'instant' }));
		const moves = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
		const stop = () => { land.disconnect(); clearTimeout(timer); moves.forEach((name) => window.removeEventListener(name, stop)); };
		const timer = setTimeout(stop, 2500);
		land.observe(document.body);
		moves.forEach((name) => window.addEventListener(name, stop, { passive: true }));
		return stop;
	}, []);
	const push = (i, way) => { if (window.matchMedia('(hover: hover) and (min-width: 761px) and (prefers-reduced-motion: no-preference)').matches) falls.current[i]?.push(way); };
	const enter = (e, i) => { const { left, width } = e.currentTarget.closest('li').getBoundingClientRect(); push(i, e.clientX < left + width / 2 ? 1 : -1); };

	const skip = (e) => { e.preventDefault(); document.getElementById(`project-${shelf[0][0]}`).scrollIntoView({ behavior: 'instant' }); };

	return (
		<div ref={root} className={s.projects} data-rooms="">
			{rooms.map(({ url, photo, ink, alt, title, line, action, live }, i) => (
				<Scene key={url} move={moves[i]} spots={<i id={`project-${url}`} className={s.spot} />}>
					<article className={`${s.room} ${s[photo]}`} style={{ '--ink': ink }} data-part="room">
						<Photo name={photo} alt={alt} tall={1899} />
						<div className={s.words} data-part="words">
							{i === 0 && (
								<div className={s.head}>
									<h2>Projects</h2>
									{/* for a reader in a hurry: straight to the shelves */}
									<a href={`#project-${shelf[0][0]}`} onClick={skip}>Skip to the other ten</a>
								</div>
							)}
							<h3>{title}</h3>
							<p>{line}</p>
							<p className={s.links}>
								<Link href={`/projects/${url}`} className={s.go} aria-label={`${action}: ${title}`}>{action}</Link>
								{live && <a href={live[1]} target="_blank" rel="noopener noreferrer" aria-label={`${live[0]} (opens in a new tab)`}>{live[0]}</a>}
							</p>
						</div>
					</article>
				</Scene>
			))}
			<Scene move="planks" spots={shelf.map(([url], i) => <i key={url} id={`project-${url}`} className={s.spot} style={{ '--r': Math.floor(i / 5), '--pr': Math.floor(i / 2) }} />)}>
				<div className={s.shelf} data-part="room">
					<Photo name="shelf" alt="" tall={3375} />
					{shelf.map(([url], i) => <Prop key={url} i={i} />)}
					<h3>And ten more</h3>
					<ul>
						{shelf.map(([url, name, line], i) => (
							<li key={url} style={{ '--c': i % 5, '--r': Math.floor(i / 5), '--pc': i % 2, '--pr': Math.floor(i / 2) }}>
								<Link href={`/projects/${url}`} className={s.go} onMouseEnter={(e) => enter(e, i)} onMouseLeave={() => falls.current[i]?.release()} onFocus={(e) => e.currentTarget.matches(':focus-visible') && push(i, 1)} onBlur={() => falls.current[i]?.release()}>{name}</Link>
								<span>{line}</span>
							</li>
						))}
					</ul>
				</div>
			</Scene>
		</div>
	);
}
