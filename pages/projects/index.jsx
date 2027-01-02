import PagesMetaHead from '../../components/PagesMetaHead';
import ProjectsGrid from '../../components/projects/ProjectsGrid';

export default function Projects() {
	return (
		<div className="projects-page">
			<PagesMetaHead title="Projects" />

			<ProjectsGrid />
		</div>
	);
}
