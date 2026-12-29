import AppBanner from '../components/shared/AppBanner';
import Byline from '../components/home/Byline';
import ProjectsGrid from '../components/projects/ProjectsGrid';
import ArticlesGrid from '../components/articles/ArticlesGrid';
import Skills from '../components/about/Skills';
import Experience from '../components/about/Experience';
import PagesMetaHead from '../components/PagesMetaHead';
import AboutMe from '../components/about/AboutMeBio';
import ContactDetails from '../components/contact/ContactDetails';
import { getProjectCards } from '../lib/projectCards';

// The paper reads as a story: the strongest work, how it was made, then the
// person. The proof is not a section: each number sits beside its own work.
export default function Home({ projects }) {
	return (
		<div>
			<PagesMetaHead title="Sreekaran Reddy" />

			<section id="home">
				<AppBanner />
			</section>

			<section id="byline">
				<Byline />
			</section>

			<section id="projects">
				<ProjectsGrid projects={projects} />
			</section>

			<section id="experience">
				<Experience />
			</section>

			<section id="about">
				<AboutMe />
			</section>

			<section id="articles">
				<ArticlesGrid />
			</section>

			<section id="skills">
				<Skills />
			</section>

			<section id="contact">
				<ContactDetails />
			</section>
		</div>
	);
}

export function getStaticProps() {
	return { props: { projects: getProjectCards() } };
}
