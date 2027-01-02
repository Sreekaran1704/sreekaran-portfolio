import { useRef, useState } from 'react';
import Link from 'next/link';
import { skillGroups } from '../../data/skillsData';
import p from '../shared/Paper.module.css';
import s from './Skills.module.css';

const PHONE = '(max-width: 1000px)';
const NUDGE = [0.06, -0.04, 0, -0.08, 0.05, 0.05, -0.07, -0.08]; // nobody lines pencils up perfectly
const DARK = [1, 4];

function WorkLink({ href, children }) {
	if (!href.startsWith('#')) return <Link href={href}>{children}</Link>;
	// Revisit the same room even if the reader closed it without changing the URL.
	const revisit = () => {
		if (window.location.hash === href) window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);
	};
	return <a href={href} onClick={revisit}>{children}</a>;
}

const Pencil = ({ name, className }) => (
	<picture>
		<source media={PHONE} srcSet={`/skills/tall-${name}.webp`} />
		<img src={`/skills/wide-${name}.webp`} alt="" loading="lazy" decoding="async" className={className} />
	</picture>
);

// Eight pencils: the longer the pencil, the longer the list. The pressed one turns blue and slides out.
export default function Skills() {
	const [at, setAt] = useState(0);
	const now = useRef(null);
	const { title, skills, work } = skillGroups[at];
	const show = (i) => {
		setAt(i);
		// On a short phone the words under the pencils may be off the screen: bring them in.
		requestAnimationFrame(() => now.current.scrollIntoView({ block: 'nearest', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }));
	};
	return (
		<div className={`${p.paper} ${s.skills}`}>
			<div className={`${p.screen} ${s.screen}`}>
				<div className={`${p.words} ${s.words}`}>
					<h2 className={p.slug}>Skills</h2>
					<h3 className={p.big}>Sharpened by use</h3>
					<p className={p.text}><span className={s.why}>The longer the pencil, the longer the list. </span>Press one<span className={s.why}>.</span><span className={s.short}> to see what’s in it.</span></p>
				</div>
				<div className={`${p.frame} ${s.desk}`} role="group" aria-label="Kinds of skills">
					{skillGroups.map((group, i) => (
						<button key={group.title} type="button" className={s.pencil} aria-pressed={i === at} data-dark={DARK.includes(i) || undefined} style={{ '--i': i, '--n': group.skills.length, '--nudge': NUDGE[i] }} onClick={() => show(i)}>
							<Pencil name={i} />
							<Pencil name={`${i}-blue`} className={s.blue} />
							<span>{group.title}</span>
						</button>
					))}
				</div>
				<div ref={now} className={s.now} aria-live="polite">
					<h4>{title}</h4>
					<p className={p.text}>{skills.join(', ')}</p>
					<p className={p.links}><WorkLink href={work.href}>See it in use {work.where}</WorkLink></p>
				</div>
			</div>
			<details className={s.all}>
				<summary>See every skill as one list</summary>
				<dl>{skillGroups.map((group) => <div key={group.title}><dt>{group.title}</dt><dd>{group.skills.join(', ')}</dd></div>)}</dl>
			</details>
		</div>
	);
}
