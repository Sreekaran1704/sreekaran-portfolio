import { useId, useState } from 'react';
import { FiArrowLeft, FiArrowRight, FiMinus, FiPlus } from 'react-icons/fi';
import { brief, jobs } from '../../data/experienceData';
import useCardMove from '../projects/useCardMove';
import Reveal from '../shared/Reveal';
import SectionHead from '../shared/SectionHead';
import { LEADS, STEPS } from './ExperiencePictures';
import s from './Experience.module.css';

// One real case, a press at a time. Every step shares one cell, so the buttons
// stay under the reader's finger from step to step.
function CaseSteps({ id, story }) {
	const [at, setAt] = useState(0);
	const last = story.steps.length - 1;
	return (
		<div
			className={s.case}
			role="group"
			aria-label={story.title}
			onKeyDown={(e) => {
				if (e.key === 'ArrowRight') setAt(Math.min(last, at + 1));
				if (e.key === 'ArrowLeft') setAt(Math.max(0, at - 1));
			}}
		>
			<h4>{story.title}</h4>
			<div className={s.shots}>
				{STEPS[id].map((Picture, i) => <div key={i} className={i === at ? s.up : undefined}><Picture /></div>)}
			</div>
			<div className={s.telling}>
				<div className={s.steps} aria-live="polite">
					{story.steps.map(([title, words], i) => (
						<div key={title} className={i === at ? s.up : undefined}>
							<h5>{title}</h5>
							<p>{words}</p>
						</div>
					))}
				</div>
				<div className={s.turn}>
					<button type="button" className="np-btn is-reach" onClick={() => setAt(at - 1)} disabled={at === 0} aria-label="Previous step"><FiArrowLeft aria-hidden="true" /></button>
					<span>{at + 1} of {last + 1}</span>
					<button type="button" className="np-btn is-get" onClick={() => setAt(at === last ? 0 : at + 1)}>{at === last ? 'Start again' : 'Next'} <FiArrowRight aria-hidden="true" /></button>
				</div>
				<p className={s.note}>{story.note}</p>
			</div>
		</div>
	);
}

function Job({ job }) {
	// One thing open at a time: the case, or the rest of the work.
	const [open, setOpen] = useState(null);
	const panel = useId();
	const moment = useCardMove(job.id);
	const Picture = LEADS[job.id];
	const Toggle = ({ name, kind, children }) => (
		<button type="button" className={`np-btn ${kind}`} aria-expanded={open === name} aria-controls={panel} onClick={() => setOpen(open === name ? null : name)}>
			{children} {open === name ? <FiMinus aria-hidden="true" /> : <FiPlus aria-hidden="true" />}
		</button>
	);

	return (
		<li className={s.job}>
			<Reveal as="article">
				<div className={s.top}>
					<div>
						<h3>{job.role}, <span>{job.company}</span></h3>
						<p className={s.when}><strong>{job.when}</strong> {job.where}</p>
						<p className={s.finding} dangerouslySetInnerHTML={{ __html: job.finding }} />
						<p className={s.line}>{job.line}</p>
					</div>
					<figure {...moment}>
						<figcaption>{job.chart}</figcaption>
						<Picture />
					</figure>
				</div>
				<dl className={s.proof}>
					{job.proof.map(([figure, what]) => <div key={figure}><dt>{what}</dt><dd>{figure}</dd></div>)}
				</dl>
				<div className={s.actions}>
					{Toggle({ name: 'case', kind: '', children: job.action })}
					{Toggle({ name: 'more', kind: 'is-get', children: 'What else I did there' })}
				</div>
				<div id={panel}>
					{open === 'case' && <CaseSteps id={job.id} story={job.story} />}
					{open === 'more' && (
						<dl className={s.more}>
							{job.more.map(([subject, words]) => <div key={subject}><dt>{subject}</dt><dd>{words}</dd></div>)}
						</dl>
					)}
				</div>
			</Reveal>
		</li>
	);
}

function Experience() {
	return (
		<div className="np-wrap np-section">
			<SectionHead
				section="Section C · The Record"
				page="Page C1"
				title="Experience"
				dek="You’ll want to know where I’ve done this for real. Here’s what I did, and what changed."
			/>
			<ul className={s.jobs}>
				{jobs.map((job) => <Job key={job.id} job={job} />)}
				<li className={s.brief}>
					<h3>{brief.role}, <span>{brief.company}</span></h3>
					<div>
						<p className={s.when}><strong>{brief.when}</strong></p>
						<p className={s.line}>{brief.line}</p>
					</div>
				</li>
			</ul>
		</div>
	);
}

export default Experience;
