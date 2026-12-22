import { useRef, useState } from 'react';
import ProjectSingle from './ProjectSingle';
import PhoneShowAll from '../shared/PhoneShowAll';
import SectionHead from '../shared/SectionHead';
import { projectsData } from '../../data/projectsData';
import { projectNotes } from '../../data/projectNotes';

const FILTERS = [
	{ value: 'All', label: 'All' },
	{ value: 'Project', label: 'Projects' },
	{ value: 'Case Study', label: 'Case Studies' },
	{ value: 'UI', label: 'UI / UX' },
];

// "UI" cuts across types: any project whose interface I designed carries ui: true.
const matches = (project, value) =>
	value === 'All' || (value === 'UI' ? project.ui === true : project.type === value);

// How many cards a phone shows first; mobile.css hides the rest until expanded.
const PHONE_PREVIEW = 4;

const isFeatured = (project) => Boolean(projectNotes[project.url]?.featured);

// Write-ups lead the section; the rest follow in data order. Numbers are fixed
// to this order, so a story keeps its number whichever filter is on.
const ordered = [
	...projectsData.filter(isFeatured),
	...projectsData.filter((project) => !isFeatured(project)),
].map((project, index) => ({ ...project, number: String(index + 1).padStart(2, '0') }));

const countFor = (value) => ordered.filter((p) => matches(p, value)).length;

// Where each card sits in the wide layout: write-ups run two to a row, the
// rest four to a row, all in one grid. A row of briefs is told it starts a
// row, so it never tucks in beside a lone write-up. When four to a row would
// strand one brief on the last row, they run three to a row instead. A lone
// write-up takes the full row, with its evidence beside the text.
function layoutFor(projects) {
	let featured = 0;
	let brief = 0;
	const briefs = projects.filter((project) => !isFeatured(project)).length;
	const lone = projects.length - briefs === 1;
	const perRow = briefs % 4 === 1 && briefs % 3 !== 1 ? 3 : 4;

	return projects.map((project) => {
		if (isFeatured(project)) {
			const col = featured % 2;
			featured += 1;
			return { project, col, rowStart: col === 0, lone };
		}
		const col = brief % perRow;
		brief += 1;
		return { project, col, rowStart: col === 0, third: perRow === 3 };
	});
}

function ProjectsGrid() {
	const [activeFilter, setActiveFilter] = useState('All');
	const [expanded, setExpanded] = useState(false);
	const gridRef = useRef(null);

	const visible = ordered.filter((project) => matches(project, activeFilter));

	return (
		<div className="np-wrap np-section">
			<SectionHead
				section="Section B · Investigations"
				page="Page B1"
				title="Projects & Case Studies"
				dek="Questions I explored, things I built, and what the evidence taught me."
			/>

			<div className="np-projects-bar">
				<p className="np-projects-count" role="status" aria-live="polite" aria-atomic="true">
					Showing {visible.length} of {ordered.length}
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

			<div ref={gridRef} className={`np-story-grid ${expanded ? '' : 'is-phone-collapsed'}`}>
				{layoutFor(visible).map(({ project, col, rowStart, third, lone }) => (
					<ProjectSingle
						key={project.id}
						index={col}
						rowStart={rowStart}
						third={third}
						lone={lone}
						{...project}
					/>
				))}
			</div>

			{!expanded && (
				<PhoneShowAll
					total={visible.length}
					preview={PHONE_PREVIEW}
					label={`Show all ${visible.length} projects`}
					listRef={gridRef}
					onExpand={() => setExpanded(true)}
				/>
			)}
		</div>
	);
}

export default ProjectsGrid;
