import { useCallback, useEffect, useRef, useState } from 'react';
import { places } from '../../data/experienceData';
import { depth } from '../../data/experienceStories';
import { goIn, goOut, openFronts } from '../../lib/models';
import Photo, { preload } from './Photo';
import Story from './Story';
import s from './Experience.module.css';

// Where things are in the photos, in percent: 1 is the laptop's photo, 2 the phone's.
//   label: the name's corner, tip: where its arrow points, hit: the building itself [left, top, width, height]
const WORLD = {
	avanthi: { when: 'Data Science Intern, 2022', label: [[9.17, 30.5], [5, 17.6]], tip: [[17.9, 45.6], [31, 29.8]], hit: [[11, 41, 21, 35], [22, 27, 42, 20.5]] },
	'sree-nirman': { when: 'Data Scientist, 2023', label: [[34.2, 27.5], [57, 35.4]], tip: [[41.6, 43.6], [70, 48.2]], hit: [[38.5, 31, 21, 38.5], [32, 47, 52, 19]] },
	umkc: { when: 'Lab Assistant, 2025', label: [[73, 44.5], [5, 65.6]], tip: [[84.5, 67], [27, 77]], hit: [[70.5, 66, 22.5, 15], [15, 75, 59, 11]] },
};
// The camera in front of each model [units across, model's x, height of the middle], from models.py.
const CAMERA = { school: [[8.3, 1.62, 2.45], [4.75, 0, 2.6]], site: [[9.6, 1.62, 2.9], [5.3, 0, 2.85]], lab: [[7.15, 1.22, 1.42], [4.75, 0, 2.6]] };
const WIDTH = 3.9;
const FLOOR = 1.1;
// [middle, floor, width] of each room
const PLANS = { five: [[0, 2, WIDTH], [-WIDTH / 4, 1, WIDTH / 2], [WIDTH / 4, 1, WIDTH / 2], [-WIDTH / 4, 0, WIDTH / 2], [WIDTH / 4, 0, WIDTH / 2]], two: [[-WIDTH / 4, 0, WIDTH / 2], [WIDTH / 4, 0, WIDTH / 2]] };

const pc = (n) => `${n.toFixed(2)}%`;
const both = (name, [a, b]) => ({ [`--${name}`]: pc(a), [`--${name}2`]: pc(b) });
const box = ([a, b]) => ({ ...both('x', [a[0], b[0]]), ...both('y', [a[1], b[1]]), ...both('w', [a[2], b[2]]), ...both('h', [a[3], b[3]]) });
function roomBox(model, [x, floor, width]) {
	return CAMERA[model].map(([across, cx, cz], i) => {
		const tall = i ? 844 / 390 : 0.625;
		return [50 + ((cx + x - width / 2) * 100) / across, 50 - ((0.06 + (floor + 1) * FLOOR - cz) * 100) / across / tall, (width * 100) / across, (FLOOR * 100) / across / tall];
	});
}

// A ballpoint arrow: it leaves the name downwards, then bends to the building.
const n2 = (n) => n.toFixed(2);
function arrow([x0, y0], [x1, y1], k) {
	const bx = x0 - (x1 - x0) * 0.1;
	const by = y0 + (y1 - y0) * 0.78;
	const turn = Math.atan2(y1 - by, x1 - bx);
	const barb = (d) => `${n2(x1 - Math.cos(turn + d) * k)} ${n2(y1 - Math.sin(turn + d) * k)}`;
	return [`M${n2(x0)} ${n2(y0)}Q${n2(bx)} ${n2(by)} ${n2(x1)} ${n2(y1)}`, `M${barb(0.55)}L${n2(x1)} ${n2(y1)}L${barb(-0.62)}`];
}
const ARROWS = [
	{ size: [160, 100], from: [1.4, 6.6], k: 1.75 },
	{ size: [100, 216.4], from: [3, 6.1], k: 2.4 },
].map(({ size: [w, h], from, k }, i) => ({
	w, h,
	paths: places.map(({ id }) => {
		const { label, tip } = WORLD[id];
		return arrow([((label[i][0] + from[0]) * w) / 100, ((label[i][1] + from[1]) * h) / 100], [(tip[i][0] * w) / 100, (tip[i][1] * h) / 100], k);
	}),
}));

function World({ ref, enter }) {
	// The arrows draw themselves once, when the world comes into view.
	const [ink, setInk] = useState('dry');
	useEffect(() => {
		const el = ref.current;
		if (el.getBoundingClientRect().top < window.innerHeight * 0.6) return undefined;
		setInk('wait');
		const see = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setInk('draw'); see.disconnect(); } }, { rootMargin: '0px 0px -45% 0px' });
		see.observe(el);
		return () => see.disconnect();
	}, [ref]);

	return (
		<div ref={ref} className={`${s.screen} ${s.world}`} data-ink={ink}>
			<div className={s.frame}>
				<Photo name="experience/world" early alt="One miniature world. Two islands in blue water hold a school, a half-built office and a university lab, with trees, roads and a plane crossing between them." />
				{ARROWS.map(({ w, h, paths }, i) => (
					<svg key={w} className={i ? s.onPhone : s.onLaptop} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
						{paths.map(([line, head], j) => <g key={line} style={{ '--i': j }}><path d={line} pathLength="1" /><path d={head} pathLength="1" /></g>)}
					</svg>
				))}
				<ul>
					{places.map(({ id, company }) => (
						<li key={id}>
							<a href={`#${id}`} tabIndex={-1} aria-hidden="true" className={s.hit} style={box(WORLD[id].hit)} onClick={(event) => enter(event, id)} />
							<a href={`#${id}`} className={s.name} style={{ ...both('x', WORLD[id].label.map((p) => p[0])), ...both('y', WORLD[id].label.map((p) => p[1])) }} onClick={(event) => enter(event, id)}>
								<b>{company}</b><span>{WORLD[id].when}</span>
							</a>
						</li>
					))}
				</ul>
			</div>
			<div className={s.title}>
				<h2>Experience</h2>
				<p className={s.big}>Three places I’ve worked</p>
				<p className={s.hint}>Press one to go inside.</p>
			</div>
		</div>
	);
}

function Place({ place, onward: way, open, setOpen, leave, visit }) {
	const { id, model, rooms, company, role, when, where } = place;
	const [at, setAt] = useState(0);
	const [last, setLast] = useState(null);
	const screen = useRef(null);
	const story = useRef(null);
	const opener = useRef(null);
	const plan = rooms.length === 2 ? PLANS.two : PLANS.five;
	const atEnd = at === rooms.length - 1; // past the last room comes the next place
	const ahead = atEnd ? way : { label: 'Next room', name: rooms[at + 1].sign };
	const said = ahead.name ? `${ahead.label}: ${ahead.name}` : ahead.label;
	const group = useRef(null);
	const pushed = useRef(false); // the story added a step to the browser's history
	const touch = useRef(null);
	const [across, x] = CAMERA[model][0];
	const [across2, x2] = CAMERA[model][1];

	const show = (i) => { if (i !== at) { setLast(at); setAt(i); } };
	const read = () => {
		const [wide, tall] = roomBox(model, plan[at]);
		goIn(screen.current, [wide, tall], () => { setOpen(id); pushed.current = true; visit(`${id}-room`, 'push'); });
	};
	const shut = useCallback(() => {
		pushed.current = false;
		setOpen(null);
		screen.current.scrollIntoView({ block: 'start', behavior: 'instant' });
		opener.current.focus({ preventScroll: true });
	}, [setOpen]);
	const close = () => {
		const back = pushed.current && window.location.hash === `#${id}-room`;
		shut();
		if (back) window.history.back(); else visit(id, 'replace');
	};
	const forward = () => { if (atEnd) way.go(); else show(at + 1); };
	const onward = () => {
		if (atEnd) { pushed.current = false; setOpen(null); way.go(true); return; }
		show(at + 1);
		story.current.scrollIntoView({ block: 'start', behavior: 'instant' });
		story.current.focus({ preventScroll: true });
	};
	// Left and right, by arrow key or by swipe, go from room to room.
	const step = (by) => {
		const to = at + by;
		if (to < 0 || to >= rooms.length) return;
		show(to);
		if (group.current.contains(document.activeElement)) group.current.children[to].focus({ preventScroll: true });
	};
	const keys = (event) => {
		const by = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
		if (!by || event.metaKey || event.ctrlKey || event.altKey) return;
		event.preventDefault();
		step(by);
	};
	const down = ({ touches }) => { touch.current = touches.length === 1 ? [touches[0].clientX, touches[0].clientY] : null; };
	const up = ({ changedTouches: [end] }) => {
		if (!touch.current) return;
		const [x0, y0] = touch.current;
		const dx = end.clientX - x0;
		touch.current = null;
		// A swipe from the very edge belongs to the browser.
		if (x0 > 24 && x0 < window.innerWidth - 24 && Math.abs(dx) > 45 && Math.abs(dx) > 1.6 * Math.abs(end.clientY - y0)) step(dx < 0 ? 1 : -1);
	};

	// The other rooms are fetched once this place is near, so pressing one lights it at once.
	useEffect(() => {
		const near = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { near.disconnect(); rooms.forEach((_, i) => i && preload(`experience/${model}-${i}`)); } });
		near.observe(screen.current);
		return () => near.disconnect();
	}, [model, rooms]);
	// Links from Skills lead to one room's story, and the browser's Back button closes a story.
	useEffect(() => {
		const follow = () => {
			const i = rooms.findIndex((room) => room.anchor && room.anchor === window.location.hash.slice(1));
			if (i >= 0) { setAt(i); setLast(null); setOpen(id); } else if (window.location.hash === `#${id}-room`) setOpen(id); else if (open) shut();
		};
		if (!open) follow();
		window.addEventListener('hashchange', follow);
		return () => window.removeEventListener('hashchange', follow);
	}, [id, rooms, setOpen, open, shut]);
	useEffect(() => {
		if (!open) return;
		story.current.scrollIntoView({ block: 'start', behavior: 'instant' });
		story.current.focus({ preventScroll: true });
	}, [open]);

	const stack = last === null ? [at] : [last, at];
	return (
		<article id={id} className={s.place} aria-label={company}>
			<div ref={screen} className={`${s.screen} ${s[model]}`} data-model="" onKeyDown={keys} onTouchStart={down} onTouchEnd={up} onTouchCancel={() => { touch.current = null; }}>
				<div className={s.frame}>
					{stack.map((i, n) => <Photo key={i} name={`experience/${model}-${i}`} alt={n === stack.length - 1 ? rooms[i].alt : ''} over={n === 1} />)}
					<div className={s.front} style={{ '--across': across, '--hinge': x + WIDTH / 2 + 0.05, '--across2': across2, '--hinge2': x2 + WIDTH / 2 + 0.05 }} aria-hidden="true">
						<Photo name={`experience/${model}-front`} alt="" />
					</div>
					<div ref={group} role="group" aria-label={`Rooms at ${company}`}>
						{rooms.map((room, i) => (
							<button key={room.sign} id={room.anchor} type="button" className={`${s.room} ${i === at ? s.lit : ''}`} style={box(roomBox(model, plan[i]))} aria-pressed={i === at} onClick={() => (i === at ? read() : show(i))}>
								<span>{room.sign}</span>
							</button>
						))}
					</div>
				</div>
				<div className={s.words}>
					<p className={s.back}><a href="#experience" onClick={(event) => leave(event, id)}>Back to all three</a></p>
					<h3>{company}</h3>
					<p className={s.role}>{role}<br />{when}, {where}</p>
					<p className={s.about}>{depth[id].about}</p>
					<div className={s.now} aria-live="polite">
						<h4>{rooms[at].title}</h4>
						<p>{rooms[at].line}</p>
						{rooms[at].brief && <p className={s.brief}>{rooms[at].brief}</p>}
					</div>
					<p className={s.links}>
						<button ref={opener} type="button" aria-expanded={open} aria-label={`Read the story: ${rooms[at].sign}, ${company}`} onClick={read}>Read the story</button>
						<button type="button" aria-label={said} onClick={forward}>{ahead.label}</button>
					</p>
				</div>
			</div>
			{open && <Story ref={story} place={place} at={at} next={said} onClose={close} onNext={onward} />}
		</article>
	);
}

// Three places I worked, as one miniature world. Press a building to go inside, or keep scrolling
// and pass through all three. The open room is painted blue and has me in it.
export default function Experience() {
	const root = useRef(null);
	const world = useRef(null);
	const [open, setOpen] = useState(null);
	const inside = useRef(false); // came in from the world, so Back leads to it
	useEffect(() => openFronts(root.current), []);

	// Going inside adds a step to the browser's history, so Back (or a swipe back on a phone) leads out again instead of off the site.
	// Straight to the browser, not through Next's router, which would scroll a second time.
	const visit = useCallback((hash, how) => {
		const as = `${window.location.pathname}${window.location.search}#${hash}`;
		window.history[`${how}State`]({ ...window.history.state, url: as, as }, '', as);
	}, []);
	// The browser remembers where the page was when a step was added; put the right screen in view instead.
	useEffect(() => {
		const settle = () => {
			const id = window.location.hash.slice(1);
			if (id === 'experience' || places.some((place) => place.id === id)) requestAnimationFrame(() => document.getElementById(id).scrollIntoView({ block: 'start', behavior: 'instant' }));
		};
		window.addEventListener('hashchange', settle);
		return () => window.removeEventListener('hashchange', settle);
	}, []);

	const enter = useCallback((event, id) => {
		if (event.metaKey || event.ctrlKey || event.shiftKey) return;
		event.preventDefault();
		setOpen(null);
		goIn(world.current, WORLD[id].hit, () => {
			// Before moving, so the browser remembers the world as the place to come back to.
			visit('experience', 'replace');
			visit(id, 'push');
			const place = document.getElementById(id);
			place.scrollIntoView({ block: 'start', behavior: 'instant' });
			place.querySelector('button').focus({ preventScroll: true });
			inside.current = true;
		});
	}, [visit]);
	const leave = useCallback((event, id) => {
		event.preventDefault();
		goOut(world.current, WORLD[id].hit, () => {
			world.current.scrollIntoView({ block: 'start', behavior: 'instant' });
			world.current.querySelector(`a[href="#${id}"]:not([tabindex])`).focus({ preventScroll: true });
			if (inside.current && places.some((place) => window.location.hash === `#${place.id}`)) window.history.back(); else visit('experience', 'replace');
			inside.current = false;
		});
	}, [visit]);
	// After the last room of one place comes the next place, and after the last place, the projects.
	const onwards = places.map((_, i) => {
		const to = places[i + 1];
		return {
			label: to ? 'Next place' : 'See my projects',
			name: to ? to.company : '',
			go: (jump) => {
				const el = document.getElementById(to ? to.id : 'projects');
				el.scrollIntoView({ block: 'start', behavior: jump || window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
				el.querySelector('button, a').focus({ preventScroll: true });
				visit(to ? to.id : 'projects', 'replace');
			},
		};
	});

	return (
		<div ref={root} className={s.experience} data-miniature="">
			<World ref={world} enter={enter} />
			{places.map((place, i) => <Place key={place.id} place={place} onward={onwards[i]} visit={visit} open={open === place.id} setOpen={setOpen} leave={leave} />)}
		</div>
	);
}
