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
					<li><b>It puts everyone’s ratings in one big table,</b> with people down the side and films across the top.</li>
					<li><b>It looks for patterns.</b> If people rate two films in a similar way, liking one is a clue about the other.</li>
					<li><b>It suggests what’s missing:</b> films that fit your pattern and that you haven’t rated.</li>
				</ol>
				<p>This is called collaborative filtering. It gets better the more you rate, and it has little to say when you’re new.</p>
			</Part>

			<Part title="What you can do on it">
				<Table head={['Without signing in', 'With an account']} rows={[['Browse the whole catalog', 'Rate and review a film'], ['See posters and genres', 'Keep a watchlist'], ['See who’s in the cast', 'Get your own suggestions']]} />
				<p>Anyone can look around first. You sign in only when there’s something to save.</p>
				<Fold title="The AI summaries">
					<p>A language model reads a film’s details and its reviews, and writes a few lines. You get the general feeling without reading them all. I didn’t check how faithful the summaries are.</p>
				</Fold>
			</Part>

			<Part title="How it’s built">
				<p>Each part does one job. Records go in a database, and posters go in file storage.</p>
				<Fold title="The parts">
					<Lines list={[
						['The site:', 'Django and Django REST Framework.'], ['The records:', 'PostgreSQL on Google Cloud SQL.'], ['The posters:', 'Google Cloud Storage.'], ['Signing in:', 'Clerk.'], ['The summaries:', 'LLaMA 3, through Groq.'], ['The hosting:', 'Railway.'],
					]} />
				</Fold>
				<Ideas board={board} />
			</Part>

			<Part title="Limits and what’s next">
				<Lines list={[
					['I never tested the picks.', 'I don’t know if people like them better than a plain list of popular films.'],
					['New visitors get little.', 'With no ratings, it has nothing to go on.'],
				]} />
				<p>The first thing I’d do is hide some of each person’s ratings and see if it can guess them. Then I’d ask real people to choose between its picks and a list of popular films.</p>
			</Part>
		</LongStory>
	);
}

export const getStaticProps = storyProps('recommenderx-cloud-movie-recommendation-saas');
