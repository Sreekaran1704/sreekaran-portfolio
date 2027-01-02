import { useRef, useState } from 'react';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import EditorialHead from '../shared/EditorialHead';
import ProjectSingle from './ProjectSingle';
import { projectCards } from '../../data/projectCards';
import s from './ProjectCards.module.css';

const FILTERS = [
	{ value: 'All', label: 'All' },
	{ value: 'Project', label: 'Projects' },
	{ value: 'Case Study', label: 'Case Studies' },
	{ value: 'UI', label: 'UI / UX' },
];

// "UI" cuts across types: any project whose interface I designed carries ui: true.
const matches = (project, value) =>
	value === 'All' || (value === 'UI' ? project.ui === true : project.type === value);

const titles = {
	'lookback-daily-memory-journal': 'Lettersplus',
	'southwest-assigned-seating': 'Southwest',
	'nothing-x-one-handed-redesign': 'Nothing X',
	'loan-default-forecasting': 'Loan forecast',
	'fanhouse-membership-analysis': 'FanHouse',
	'dialhack-cmf-buds-dial': 'DialHack',
	photocull: 'PhotoCull',
	'connect-head-sony-ult-wear': 'Connect Head',
};

const order = Object.keys(projectCards);

function ProjectsGrid({ projects }) {
	const [activeFilter, setActiveFilter] = useState('All');
	const [index, setIndex] = useState(0);
	const strip = useRef(null);
	const countFor = (value) => projects.filter((p) => matches(p, value)).length;
	const visible = projects.filter((p) => matches(p, activeFilter))
		.sort((a, b) => order.indexOf(a.url) - order.indexOf(b.url));
	const current = visible[index];

	const choose = (position) => {
		const target = (position + visible.length) % visible.length;
		setIndex(target);
		const row = strip.current;
		const button = row.children[target];
		const left = button.offsetLeft - (row.clientWidth - button.offsetWidth) / 2;
		row.scrollTo({ left, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
	};

	return (
		<div className={`np-wrap np-section ${s.projects}`}>
			<EditorialHead
				section="Section B · Investigations"
				page="Page B1"
				title="Projects &amp; Case Studies"
				dek="Here for the projects? These are fourteen things I got curious about. Short on time? The first two are a good place to start."
			/>

			<div className={s.bar}>
				<p role="status" aria-live="polite" aria-atomic="true">
					Showing {visible.length} of {projects.length}
				</p>

				<div className={s.filters} role="group" aria-label="Filter projects">
					{FILTERS.map(({ value, label }) => (
						<button
							key={value}
							type="button"
							onClick={() => { setActiveFilter(value); setIndex(0); strip.current.scrollLeft = 0; }}
							aria-pressed={activeFilter === value}
						>
							{label}
							<sup aria-hidden="true">{countFor(value)}</sup>
						</button>
					))}
				</div>
			</div>

			<div className={s.browser}>
				<button className={s.arrow} type="button" aria-label="Previous project" onClick={() => choose(index - 1)}>
					<FiArrowLeft aria-hidden="true" />
				</button>
				<div className={s.strip} ref={strip} role="group" aria-label="Project index">
					{visible.map((project, i) => (
						<button key={project.url} type="button" aria-pressed={i === index}
							aria-controls="project-feature" onClick={() => choose(i)}>
							<sup>{String(i + 1).padStart(2, '0')}</sup>
							{titles[project.url] || projectCards[project.url].title}
						</button>
					))}
				</div>
				<button className={s.arrow} type="button" aria-label="Next project in index" onClick={() => choose(index + 1)}>
					<FiArrowRight aria-hidden="true" />
				</button>
			</div>
			<div id="project-feature" aria-live="polite" aria-atomic="true">
				{current && <ProjectSingle key={current.url} card={projectCards[current.url]} {...current} />}
			</div>
		</div>
	);
}

export default ProjectsGrid;
