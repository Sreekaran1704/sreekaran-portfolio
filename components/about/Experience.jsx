import { useEffect, useId, useRef, useState } from 'react';
import { FiArrowRight, FiMinus, FiPlus } from 'react-icons/fi';
import { places } from '../../data/experienceData';
import Reveal from '../shared/Reveal';
import SectionHead from '../shared/SectionHead';
import Building, { BUILDINGS, SLAB } from './Buildings';
import WorkStory from './WorkStory';
import s from './Experience.module.css';

// One place I worked: its name, the building cut open, and what I did in the
// room with the light on. Each building keeps its own light.
// The full story opens under the street, one at a time, and follows the light.
function Place({ place, column, open, setOpen }) {
	const [at, setAt] = useState(0);
	const words = useId();
	const story = useId();
	const opener = useRef(null);
	const panel = useRef(null);
	const { plan, box: [left, top, width, height] } = BUILDINGS[place.id];
	const rooms = place.rooms;
	const next = (at + 1) % rooms.length;

	const show = () => panel.current?.focus({ preventScroll: true });
	const bring = () => {
		const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		panel.current?.scrollIntoView({ block: 'start', behavior: still ? 'instant' : 'smooth' });
	};
	useEffect(() => { if (open) { show(); bring(); } }, [open]);
	const close = () => { setOpen(null); opener.current?.focus(); };
	const nextStory = () => { setAt(next); show(); bring(); };

	return (
		<li className={s.place} style={{ '--col': column }}>
			<header>
				<p className={s.when}>{place.when}</p>
				<h3>{place.company}</h3>
				<p className={s.role}>{place.role}</p>
				<p className={s.where}>{place.where}</p>
			</header>

			<div className={s.plot}>
				<div className={s.house} role="group" aria-label={`Rooms at ${place.company}`}>
					<Building id={place.id} signs={rooms.map((room) => room.sign)} at={at} />
					{plan.map(([x, y, w, h], i) => (
						<button
							key={rooms[i].sign}
							type="button"
							className={s.door}
							style={{ left: `${((x - left) / width) * 100}%`, top: `${((y - top) / height) * 100}%`, width: `${(w / width) * 100}%`, height: `${((h + SLAB) / height) * 100}%` }}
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
					<button type="button" className="np-btn is-get" aria-label={`Next room at ${place.company}`} onClick={() => setAt(next)}>Next room <FiArrowRight aria-hidden="true" /></button>
					<span>{at + 1} of {rooms.length}</span>
				</p>
			</div>

			{open && <WorkStory ref={panel} id={story} place={place} at={at} onClose={close} onNext={nextStory} />}
		</li>
	);
}

function Experience() {
	const [open, setOpen] = useState(null);
	return (
		<div className="np-wrap np-section">
			<SectionHead
				section="Section C · The Record"
				page="Page C1"
				title="Experience"
				dek="Three places I’ve worked, with the front wall off. Press a room to see what I did there, then read the full story."
			/>
			<Reveal as="ol" className={s.street}>
				{places.map((place, i) => <Place key={place.id} place={place} column={i + 1} open={open === place.id} setOpen={setOpen} />)}
			</Reveal>
		</div>
	);
}

export default Experience;
