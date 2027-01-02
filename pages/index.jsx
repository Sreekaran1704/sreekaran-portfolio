import AppBanner from '../components/shared/AppBanner';
import Byline from '../components/home/Byline';
import ProjectsGrid from '../components/projects/ProjectsGrid';
import Writing from '../components/articles/Writing';
import Skills from '../components/about/Skills';
import Experience from '../components/experience/Experience';
import PagesMetaHead from '../components/PagesMetaHead';
import AboutMe from '../components/about/About';
import ContactDetails from '../components/contact/ContactDetails';

// The paper reads as a story: who I am, where I have worked, what I made, then
// the person. The proof is not a section: each number sits beside its own work.
export default function Home() {
	return (
		<div>
			<PagesMetaHead title="Sreekaran Reddy" />

			<section id="home">
				<AppBanner />
			</section>

			<section id="byline">
				<Byline />
			</section>

			<section id="experience">
				<Experience />
			</section>

			<section id="projects">
				<ProjectsGrid />
			</section>

			<section id="about">
				<AboutMe />
			</section>

			<section id="articles">
				<Writing />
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
