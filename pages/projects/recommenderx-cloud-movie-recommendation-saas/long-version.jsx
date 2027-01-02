import { Fold, Ideas, Lines, LongStory, Part, Points, Table } from '../../../components/projects/LightStory';
import { storyProps } from '../../../lib/lightStory';

// The standard order for a product case study. Facts are from data/projectsData.js and the recommenderx repo.
export default function RecommenderLong({ story, board }) {
	return (
		<LongStory
			story={story}
			title="RecommenderX: The Full Case Study"
			description="A movie site that suggests films from ratings instead of genre: how the suggestions work, what visitors can do, how it’s built, and what I never measured."
			intro="The full case study: a movie site that learns from ratings, built for a university project. About two minutes to read."
		>
			<Part title="Overview">
				<Points list={[
					['The problem', 'Browsing by title or genre ignores the best clue about what you’ll like: what you’ve already rated.'],
					['The solution', 'A movie site where your ratings shape the suggestions.'],
					['The result', 'It works from end to end. I never measured whether people liked its picks.'],
				]} />
			</Part>

			<Part title="The problem">
				<p>Two people can love the same kind of movie and never agree on one. Genre tells you what a film is. It doesn’t tell you if you’d like it.</p>
			</Part>

			<Part title="How it suggests a movie">
				<ol>
					<li><b>You rate a few films,</b> from one star to five.</li>
					<li><b>It finds people who rated at least one of the same films.</b></li>
					<li><b>It takes the films they gave 4 or 5 stars,</b> and leaves out the ones you’ve already rated.</li>
					<li><b>If that isn’t enough,</b> it fills the list with other films from the catalog of 500.</li>
				</ol>
				<p>This is a simple kind of collaborative filtering. It doesn’t check whether you two agreed on the film you share, so someone who hated what you loved still counts. That’s the first rule I’d change.</p>
			</Part>

			<Part title="What you can do on it">
				<Table head={['Without signing in', 'With an account']} rows={[['Browse the whole catalog', 'Rate and review a film'], ['See posters and genres', 'Keep a watchlist'], ['See who’s in the cast', 'Get your own suggestions']]} />
				<p>Anyone can look around first. You sign in only when there’s something to save.</p>
				<Fold title="The AI review">
					<p>Press a button on a film’s page, and a language model reads its description and writes a review. I asked for an unhinged one on purpose: it praises a film like a die-hard fan, or trashes it. It’s there for fun. I didn’t check how fair it is.</p>
				</Fold>
			</Part>

			<Part title="How it’s built">
				<p>Each part does one job. Records go in a database, and posters go in file storage.</p>
				<Fold title="The parts">
					<Lines list={[
						['The site:', 'Django and Django REST Framework.'], ['The records:', 'PostgreSQL on Google Cloud SQL.'], ['The posters:', 'Google Cloud Storage.'], ['Signing in:', 'Clerk.'], ['The AI review:', 'LLaMA 3, through Groq.'], ['The hosting:', 'Railway.'],
					]} />
				</Fold>
				<Ideas board={board} />
			</Part>

			<Part title="Limits and what’s next">
				<Lines list={[
					['I never tested the picks.', 'I don’t know if people like them better than a plain list of popular films.'],
					['It treats everyone who shares a film with you the same.', 'Agreeing with you should count for more.'],
					['New visitors get the plain list.', 'With no ratings, it has nothing to go on.'],
				]} />
				<p>The first thing I’d do is hide some of each person’s ratings and see if it can guess them. Then I’d ask real people to choose between its picks and a list of popular films.</p>
			</Part>
		</LongStory>
	);
}

export const getStaticProps = storyProps('recommenderx-cloud-movie-recommendation-saas');
