import { depth } from '../../data/experienceStories';
import WorkExhibit from './WorkExhibits';
import s from './Story.module.css';

// The full story behind one room: the room itself, close up, then the story in short titled parts.
export default function Story({ ref, place, at, next, onClose, onNext }) {
	const { about, stories } = depth[place.id];
	const { head, tools, exhibit, parts } = stories[at];
	const name = { avanthi: 'the school', 'sree-nirman': 'the office', umkc: 'the lab' }[place.id];
	const links = (
		<p className={s.links}>
			<button type="button" onClick={onClose}>Back to {name}</button>
			<button type="button" onClick={onNext}>{next}</button>
		</p>
	);
	return (
		<section ref={ref} className={s.story} tabIndex={-1} onKeyDown={(event) => { if (event.key === 'Escape') onClose(); }} aria-labelledby={`${place.id}-story`}>
			<div className={s.close} data-wide={place.rooms.length === 5 && at === 0 ? '' : undefined}>
				<picture><img src={`/experience/${place.model}-${at}-close.webp`} width={2400} height={636} alt={place.rooms[at].alt} /></picture>
			</div>
			<div className={s.body}>
				<header>
					<p>{place.company}</p>
					<h4 id={`${place.id}-story`}>{head}</h4>
					{links}
					<dl>
						<div><dt>My role</dt><dd>{about}</dd></div>
						<div><dt>What I used</dt><dd>{tools}</dd></div>
					</dl>
				</header>
				<div>
					{exhibit && <WorkExhibit name={exhibit} />}
					<div className={s.parts}>
						{parts.map(([title, text]) => <div key={title}><h5>{title}</h5><p>{text}</p></div>)}
					</div>
					{links}
				</div>
			</div>
		</section>
	);
}
