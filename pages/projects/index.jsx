import PagesMetaHead from '../../components/PagesMetaHead';
import ProjectsGrid from '../../components/projects/ProjectsGrid';
import { getProjectCards } from '../../lib/projectCards';

export default function Projects({ projects }) {
	return (
		<div className="projects-page">
			<PagesMetaHead title="Projects" />

			<ProjectsGrid projects={projects} />
		</div>
	);
}

export function getStaticProps() {
	return { props: { projects: getProjectCards() } };
}
