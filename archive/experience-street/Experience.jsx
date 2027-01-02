import { useEffect, useId, useRef, useState } from 'react';
import { FiArrowRight, FiMinus, FiPlus } from 'react-icons/fi';
import { places } from '../../data/experienceData';
import EditorialHead from '../shared/EditorialHead';
import Building, { BUILDINGS, SLAB, placed } from './Buildings';
import WorkStory from './WorkStory';
import s from './Experience.module.css';

// Keep each building mounted so its room selection and Skills anchors survive a switch.
function Place({ place, active, open, setOpen, select }) {
	const [at, setAt] = useState(0);
	const words = useId();
	const story = useId();
	const opener = useRef(null);
	const panel = useRef(null);
	const { plan, box } = BUILDINGS[place.id];
	const rooms = place.rooms;
	const next = (at + 1) % rooms.length;

	const show = () => panel.current?.focus({ preventScroll: true });
	const bring = () => {
		const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		panel.current?.scrollIntoView({ block: 'start', behavior: still ? 'instant' : 'smooth' });
	};
	useEffect(() => { if (open) { show(); bring(); } }, [open]);
	// Skills links open the specific room that demonstrates the work.
	useEffect(() => {
		const follow = () => {
			const index = rooms.findIndex(room => room.anchor && room.anchor === window.location.hash.slice(1));
			if (index < 0) return;
			select(place.id);
			setAt(index);
			setOpen(place.id);
			if (panel.current) { show(); bring(); }
		};
		follow();
		window.addEventListener('hashchange', follow);
		return () => window.removeEventListener('hashchange', follow);
	}, [place.id, rooms, setOpen, select]);

	const close = () => { setOpen(null); opener.current?.focus(); };
	const nextStory = () => { setAt(next); show(); bring(); };

	return (
		<article id={place.id + '-workplace'} hidden={!active} className={s.place} aria-label={place.company}>
			<header>
				<p className={s.when}>{place.when}</p>
				<h3>{place.company}</h3>
				<p className={s.role}>{place.role}</p>
				<p className={s.where}>{place.where}</p>
			</header>

			<div className={s.plot}>
				{place.id === 'umkc' && (
					<svg className={s.flight} viewBox="0 0 360 250" aria-hidden="true">
						<path d="M4 180C47 198 118 184 123 137C129 82 57 99 83 145C104 183 181 163 230 89" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="5 7" strokeLinecap="round" />
						<g stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round">
							<path d="M191 63L309 24L259 116L239 82Z" fill="var(--np-paper)" />
							<path d="M239 82L232 107L225 76L309 24Z" fill="var(--press)" />
							<path d="M232 107L239 82L246 94Z" fill="var(--np-paper)" />
							<path d="M242 83L298 35L259 112Z" fill="var(--lead)" stroke="none" />
						</g>
					</svg>
				)}
				<div className={s.house} role="group" aria-label={`Rooms at ${place.company}`}>
					<Building id={place.id} signs={rooms.map((room) => room.sign)} at={at} />
					{plan.map(([x, y, w, h], i) => (
						<button
							key={rooms[i].sign}
							id={rooms[i].anchor}
							type="button"
							className={s.door}
							style={placed(box, [x, y, w, h + SLAB])}
							aria-pressed={i === at}
							aria-controls={words}
							onClick={() => setAt(i)}
						>
							<span className="sr-only">{rooms[i].sign}</span>
						</button>
					))}
				</div>
			</div>

			<div className={s.below}>
				<div className={s.rooms}>
					<span>{at + 1} of {rooms.length}</span>
					<span className={s.track} aria-hidden="true">
						{rooms.map((room, i) => <i key={room.sign} className={at === i ? s.selected : undefined} />)}
					</span>
					<button type="button" aria-label={`Next room at ${place.company}`} aria-controls={words} onClick={() => setAt(next)}>
						Next room <FiArrowRight aria-hidden="true" />
					</button>
				</div>
				{/* All the words share one cell, so nothing jumps when the light moves. */}
				<div id={words} className={s.words} aria-live="polite">
					{rooms.map((room, i) => (
						<div key={room.sign} className={i === at ? s.up : undefined}>
							<h4 dangerouslySetInnerHTML={{ __html: room.title }} />
							<p>{room.line}</p>
						</div>
					))}
				</div>
				<p className={s.walk}>
					<button ref={opener} type="button" className="np-btn" aria-expanded={open} aria-controls={open ? story : undefined} aria-label={`${open ? 'Close story' : 'Full story'}: ${rooms[at].sign}, ${place.company}`} onClick={() => (open ? close() : setOpen(place.id))}>
						{open ? 'Close story' : 'Full story'} {open ? <FiMinus aria-hidden="true" /> : <FiPlus aria-hidden="true" />}
					</button>
				</p>
			</div>

			{open && <WorkStory ref={panel} id={story} place={place} at={at} onClose={close} onNext={nextStory} />}
		</article>
	);
}

const stops = {
	avanthi: ['2022', 'Warangal'],
	'sree-nirman': ['2023', 'Hyderabad'],
	umkc: ['2025', 'Kansas City'],
};

function Experience() {
	const [active, select] = useState(places[0].id);
	const [open, setOpen] = useState(null);
	return (
		<div className={`np-wrap np-section ${s.experience}`}>
			<EditorialHead
				section="Section C · The Record"
				page="Page C1"
				title="Experience"
				dek="Three places I’ve worked, with the front wall off. Press a room to see what I did there, then read the full story."
			/>
			<div className={s.timeline} role="group" aria-label="Workplaces">
				{places.map((place) => {
					const [year, city] = stops[place.id];
					return (
						<button
							key={place.id}
							type="button"
							aria-controls={place.id + '-workplace'}
							aria-pressed={active === place.id}
							aria-label={`${year}, ${city}, ${place.company}`}
							onClick={() => { if (active !== place.id) { setOpen(null); select(place.id); } }}
						>
							<span>{year}</span>{city}
						</button>
					);
				})}
			</div>
			{places.map((place) => (
				<Place key={place.id} place={place} active={active === place.id} select={select}
					open={open === place.id} setOpen={setOpen} />
			))}
		</div>
	);
}

export default Experience;
