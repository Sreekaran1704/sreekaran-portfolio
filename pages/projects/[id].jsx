import { ShortStory } from '../../components/projects/LightStory';
import { stories } from '../../data/lightStories';
import { projectsData } from '../../data/projectsData';

// The short version of every project. The long ones are in each project's own folder, as long-version.jsx.
export default function Project({ story }) {
	return <ShortStory key={story.url} story={story} />;
}

export function getStaticPaths() {
	return {
		paths: stories.map(({ url }) => url),
		// Older links used the project's number; those are sent on the first time they are asked for.
		fallback: 'blocking',
	};
}

export function getStaticProps({ params: { id } }) {
	const story = stories.find(({ url }) => url === `/projects/${id}`);
	if (story) return { props: { story } };
	const project = projectsData.find((item) => String(item.id) === id);
	return project ? { redirect: { destination: `/projects/${project.url}`, permanent: true } } : { notFound: true };
}
