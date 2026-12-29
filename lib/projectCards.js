import { projectsData } from '../data/projectsData';
import { caseStudies } from '../data/caseStudies';

// Runs at build time (getStaticProps) so the browser gets a short card for each
// project, not every full write-up. Import it from pages only.
const real = (href) => (href && href !== '#' ? href : null);

export function getProjectCards() {
	return projectsData.map(({ id, url, title, type, ui, category, githubUrl, liveUrl }) => ({
		id,
		url,
		title,
		type,
		ui: Boolean(ui),
		category,
		githubUrl: real(githubUrl),
		liveUrl: real(liveUrl),
		result: caseStudies[url].result,
	}));
}
