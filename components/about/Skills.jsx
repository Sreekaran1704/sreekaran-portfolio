import { useState } from 'react';
import Link from 'next/link';
import SectionHead from '../shared/SectionHead';
import { skillGroups } from '../../data/skillsData';
import s from './Skills.module.css';

// A page of words and a highlighter: the marked ones can be seen at work.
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
				<svg viewBox="0 0 250 64" className={s.pen} aria-hidden="true">
					<path d="M4 50H92" className={s.stroke} />
					<g transform="rotate(-9 90 46)">
						<path d="M92 38l20-8v28l-20-6z" className={s.tip} />
						<path d="M112 26h22v36h-22z" className={s.neck} />
						<rect x="134" y="22" width="104" height="44" rx="6" className={s.body} />
						<path d="M150 34H222M150 42H196" className={s.shine} />
					</g>
				</svg>
				<span>Marked? You can see it at work.</span>
			</p>

			<dl className={`${s.words} ${all ? '' : s.short}`}>
				{skillGroups.map(({ title, skills, marks, proof }) => (
					<div key={title}>
						<dt>{title}</dt>
						<dd>
							<ul>
								{skills.map((skill) => (
									<li key={skill}>{marks.includes(skill) ? <mark>{skill}</mark> : <span>{skill}</span>}</li>
								))}
							</ul>
						</dd>
						<dd className={s.proof}>
							<Link href={proof.href}>{proof.title} <span aria-hidden="true">→</span></Link>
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
