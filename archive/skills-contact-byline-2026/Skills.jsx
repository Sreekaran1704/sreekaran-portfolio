import { useState } from 'react';
import Link from 'next/link';
import SectionHead from '../shared/SectionHead';
import { skillGroups } from '../../data/skillsData';
import s from './Skills.module.css';

function WorkLink({ href, children, ...props }) {
	if (!href.startsWith('#')) return <Link href={href} {...props}>{children}</Link>;
	// Revisit the same room even if the reader closed it without changing the URL.
	const revisit = () => {
		if (window.location.hash === href) window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);
	};
	return <a href={href} onClick={revisit} {...props}>{children}</a>;
}

// A page of words. The ones on marigold cloth can be seen at work.
function Skills() {
	const [all, setAll] = useState(false);

	return (
		<div className="np-wrap np-section">
			<SectionHead
				section="Section F · Classifieds"
				page="Page F1"
				title="Skills"
				dek="Got a checklist? Here’s mine, with the work to go with it."
			/>

			<p className={s.key}>
				{/* eslint-disable-next-line @next/next/no-img-element -- drawn at size by design/ikat.js */}
				<img src="/kalamkari/ikat-key.webp" width={528} height={136} alt="" className={s.cloth} />
				<span>Marked? You can see it at work.</span>
			</p>

			<dl className={`${s.words} ${all ? '' : s.short}`}>
				{skillGroups.map(({ title, skills, marks, proof }) => (
					<div key={title}>
						<dt>{title}</dt>
						<dd>
							<WorkLink href={proof.href} className={s.marked} aria-label={`${marks.join(', ')} at work: ${proof.title}`}>
								{marks.map(skill => <mark key={skill}>{skill}</mark>)}
							</WorkLink>
							<ul>
								{skills.filter(skill => !marks.includes(skill)).map(skill => <li key={skill}>{skill}</li>)}
							</ul>
						</dd>
						<dd className={s.proof}>
							<WorkLink href={proof.href}>{proof.title} <span aria-hidden="true">→</span></WorkLink>
							<span>{proof.line}</span>
						</dd>
					</div>
				))}
			</dl>
			<button type="button" className={`np-show-all ${s.more}`} aria-expanded={all} onClick={() => setAll(!all)}>
				{all ? 'Show only the marked ones' : 'Show every skill'} <span aria-hidden="true">{all ? '↑' : '↓'}</span>
			</button>

			<p className={s.end}>Your team uses something that isn’t here? I’d like to learn it.</p>
		</div>
	);
}

export default Skills;
