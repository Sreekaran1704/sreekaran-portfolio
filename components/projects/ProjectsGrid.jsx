import { useRef, useState } from 'react';
import ProjectSingle, { BriefRow } from './ProjectSingle';
import SectionHead from '../shared/SectionHead';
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

// How many picture stories a phone shows under the two leads before it asks.
const PHONE_STORIES = 2;

const ORDER = Object.keys(projectCards);
const ofSize = (projects, size) =>
	projects
		.filter((project) => projectCards[project.url]?.size === size)
		.sort((a, b) => ORDER.indexOf(a.url) - ORDER.indexOf(b.url));

function ProjectsGrid({ projects }) {
	const [activeFilter, setActiveFilter] = useState('All');
	const [expanded, setExpanded] = useState(false);
	const storiesRef = useRef(null);

	const countFor = (value) => projects.filter((p) => matches(p, value)).length;
	const visible = projects.filter((project) => matches(project, activeFilter));
	// Three sizes, so the page has a front, a middle and an index.
	const leads = ofSize(visible, 'lead');
	const stories = ofSize(visible, 'story');
	const briefs = ofSize(visible, 'brief');
	const hidden = Math.max(0, stories.length - PHONE_STORIES) + briefs.length;

	// On a phone, hand focus to the first story the button reveals.
	const showAll = () => {
		setExpanded(true);
		requestAnimationFrame(() => {
			storiesRef.current?.children[PHONE_STORIES]?.querySelector('h3 a')?.focus({ preventScroll: true });
		});
	};

	return (
		<div className="np-wrap np-section">
			<SectionHead
				section="Section B · Investigations"
				page="Page B1"
				title="Projects & Case Studies"
				dek="Here for the projects? These are fourteen things I got curious about. Short on time? The first two are a good place to start."
			/>

			<div className="np-projects-bar">
				<p className="np-projects-count" role="status" aria-live="polite" aria-atomic="true">
					Showing {visible.length} of {projects.length}
				</p>

				<div className="np-filter" role="group" aria-label="Filter projects">
					{FILTERS.map(({ value, label }) => (
						<button
							key={value}
							type="button"
							onClick={() => setActiveFilter(value)}
							className={activeFilter === value ? 'is-active' : ''}
							aria-pressed={activeFilter === value}
						>
							{label}
							<span className="np-filter-count">{countFor(value)}</span>
						</button>
					))}
				</div>
			</div>

			<div className={expanded ? undefined : s.collapsed}>
				{leads.length > 0 && (
					<div className={s.leads} data-count={leads.length}>
						{leads.map((project) => <ProjectSingle key={project.id} card={projectCards[project.url]} {...project} />)}
					</div>
				)}
				{stories.length > 0 && (
					<div ref={storiesRef} className={s.stories} data-count={stories.length}>
						{stories.map((project) => <ProjectSingle key={project.id} card={projectCards[project.url]} {...project} />)}
					</div>
				)}
				{briefs.length > 0 && (
					<section className={s.briefs} aria-labelledby="in-brief">
						<h3 id="in-brief">In brief</h3>
						<ul>
							{briefs.map((project) => <BriefRow key={project.id} card={projectCards[project.url]} url={project.url} />)}
						</ul>
					</section>
				)}
			</div>

			{!expanded && hidden > 0 && (
				<button type="button" className={`np-show-all ${s.more}`} onClick={showAll}>
					Show {hidden} more <span aria-hidden="true">↓</span>
				</button>
			)}
		</div>
	);
}

export default ProjectsGrid;
