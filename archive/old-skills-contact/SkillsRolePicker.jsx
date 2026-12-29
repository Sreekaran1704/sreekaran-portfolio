import { useState } from 'react';
import Link from 'next/link';
import SectionHead from '../shared/SectionHead';
import { roles, skillGroups } from '../../data/skillsData';
import s from './Skills.module.css';

// A page of words and a highlighter: pick the role, and it marks what fits.
function Skills() {
	const [picked, setPicked] = useState(0);
	const [all, setAll] = useState(false);
	const role = roles[picked];

	return (
		<div className="np-wrap np-section">
			<SectionHead
				section="Section F · Classifieds"
				page="Page F1"
				title="Skills"
				dek="You probably have a checklist. Tell me the role, and I’ll mark what fits."
			/>

			<div className={s.pick} role="group" aria-labelledby="skills-pick">
				<p id="skills-pick">I’m hiring for</p>
				<div>
					{roles.map(({ name }, i) => (
						<button key={name} type="button" aria-pressed={i === picked} onClick={() => setPicked(i)}>{name}</button>
					))}
				</div>
			</div>

			<div className={s.page}>
				<dl className={`${s.words} ${all ? '' : s.short}`}>
					{skillGroups.map(({ title, skills }) => (
						<div key={title} className={skills.some((skill) => role.marks.includes(skill)) ? '' : s.none}>
							<dt>{title}</dt>
							<dd>
								<ul>
									{skills.map((skill) => (
										<li key={skill}>{role.marks.includes(skill) ? <mark>{skill}<span className="sr-only">, marked</span></mark> : <span>{skill}</span>}</li>
									))}
								</ul>
							</dd>
						</div>
					))}
				</dl>
				<button type="button" className={`np-show-all ${s.more}`} aria-expanded={all} onClick={() => setAll(!all)}>
					{all ? 'Show only what fits' : 'Show every skill'} <span aria-hidden="true">{all ? '↑' : '↓'}</span>
				</button>

				<aside className={s.proof} aria-live="polite" aria-atomic="true">
					<svg viewBox="0 0 250 64" className={s.pen} aria-hidden="true">
						<path d="M4 50H92" className={s.stroke} />
						<g transform="rotate(-9 90 46)">
							<path d="M92 38l20-8v28l-20-6z" className={s.tip} />
							<path d="M112 26h22v36h-22z" className={s.neck} />
							<rect x="134" y="22" width="104" height="44" rx="6" className={s.body} />
							<path d="M150 34H222M150 42H196" className={s.shine} />
						</g>
					</svg>
					<h3>{role.name}: where I’ve done it</h3>
					{role.proof.map(({ title, line, href }) => (
						<p key={title}><strong>{title}</strong>{line} <Link href={href} aria-label={`See the work: ${title}`}>See the work <span aria-hidden="true">→</span></Link></p>
					))}
					<p className={s.end}>Your team uses something that isn’t here? I’d like to learn it.</p>
				</aside>
			</div>
		</div>
	);
}

export default Skills;
