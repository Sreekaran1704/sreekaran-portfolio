import { FiArrowRight, FiX } from 'react-icons/fi';
import { depth } from '../../data/experienceStories';
import { RoomPicture } from './Buildings';
import WorkExhibit from './WorkExhibits';
import s from './WorkStory.module.css';

// The full story behind one room: its picture and the job on the left, the
// story in short titled parts on the right.
export default function WorkStory({ ref, id, place, at, onClose, onNext }) {
	const { about, stories } = depth[place.id];
	const { head, tools, exhibit, parts } = stories[at];
	return (
		<section ref={ref} id={id} className={s.story} tabIndex={-1} aria-labelledby={`${id}-head`}>
			<header>
				<p className={s.kicker}>{place.company} · {place.rooms[at].sign}</p>
				<h4 id={`${id}-head`}>{head}</h4>
			</header>
			<div className={s.side}>
				<RoomPicture id={place.id} at={at} />
				<dl>
					<div><dt>The job</dt><dd>{about}</dd></div>
					<div><dt>What I used</dt><dd>{tools}</dd></div>
				</dl>
			</div>
			<div className={s.main}>
				{exhibit && <WorkExhibit name={exhibit} />}
				<div className={s.parts}>
					{parts.map(([title, text]) => <div key={title}><h5>{title}</h5><p>{text}</p></div>)}
				</div>
				<p className={s.foot}>
					<button type="button" className="np-btn is-get" onClick={onNext}>Next story here <FiArrowRight aria-hidden="true" /></button>
					<button type="button" className="np-btn is-reach" onClick={onClose}>Close <FiX aria-hidden="true" /></button>
				</p>
			</div>
		</section>
	);
}
