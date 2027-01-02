import { Bars } from '../../../components/projects/LightCharts';
import { Fold, Ideas, Lines, LongStory, Part, Points, Quote, Row, Table } from '../../../components/projects/LightStory';
import { storyProps } from '../../../lib/lightStory';

// Opening and last lines, word for word from the project's outputs file.
const Pair = ({ idea, original, trained, verdict }) => (
	<>
		<h3>{idea}</h3>
		<Row across={2}>
			{[['The original', original], ['The one I trained', trained]].map(([name, [start, end]]) => <div key={name}><p><b>{name}</b></p><p>“{start}”</p><p className="note">It ends:</p><p>“{end}</p></div>)}
		</Row>
		<p>{verdict}</p>
	</>
);

// The standard order for a model training study. Facts are from the repo and its outputs file.
export default function GenreLong({ story, board }) {
	return (
		<LongStory
			story={story}
			title="Better Score, Worse Stories: The Full Study"
			description="Fine-tuning Gemma 3 1B with QLoRA on 709 hand-marked stories: the data, the training, two ways of judging it, and why they disagreed."
			intro="The full study: how I taught a small AI model to stay in its genre, and why two tests gave opposite answers. About three minutes to read."
			opening={<Row across={2}>
					<div><Bars title="The test score" note="How much real stories surprise it. Lower is better." rows={[['Before', 45.9, '45.9'], ['After', 27.6, '27.6', true]]} /></div>
					<div><Bars title="The stories" note="A judge’s score out of 5. Higher is better." most={5} rows={[['Before', 3.767, '3.8'], ['After', 3, '3.0', true]]} /></div>
				</Row>}
		>
			<Part title="Summary">
				<Points list={[
					['The question', 'Can a small AI model learn to stay in a romance, a fantasy or a sci-fi story?'],
					['The usual test', 'Said yes. The score got 40% better after training.'],
					['The stories', 'Said no. A judge gave them 3.0 out of 5, down from 3.8.'],
				]} />
			</Part>

			<Part title="The problem">
				<p>Ask a small AI model for a romance, and it may wander out of the genre, repeat itself or lose the ending. Big models do better, but they’re expensive to run. I wanted to see how far a small one could be taught.</p>
			</Part>

			<Part title="The stories it learned from">
				<p>They came from WritingPrompts, about 272,000 ideas and stories that people posted on Reddit. None of them say what genre they are. So I read 709 and marked each one fantasy, romance or sci-fi by hand.</p>
				<Table head={['Used for', 'Stories']} rows={[['Learning', '567'], ['Checking along the way', '70'], ['The final test', '72']]} />
				<Fold title="What I left out">
					<p>I kept stories of 180 to 450 words. I left out deleted posts, notes to the reader, repeated sentences and stories with no clean ending.</p>
				</Fold>
			</Part>

			<Part title="The training">
				<p>Training the whole model was too much for the computer I had. So I trained a small add-on instead, about 0.15% of its size. Think of notes in the margin, not a new book.</p>
				<p>Every example names its genre, because I wanted it to listen to the request and not just carry on writing.</p>
				<Fold title="The settings">
					<Lines list={[
						['Model:', 'Gemma 3 1B Instruct, in 4-bit, with its own weights frozen.'],
						['Method:', 'QLoRA on the query and value layers, rank 16, alpha 16, dropout 0.10.'],
						['Learning:', 'rate 0.00005, one story at a time, updated every four.'],
						['Writing:', 'up to 300 new tokens, temperature 0.7, one try for each idea.'],
					]} />
				</Fold>
			</Part>

			<Part title="Two ways to judge it">
				<Points across={2} list={[
					['The usual test', 'Perplexity. It asks how well the model guesses the next word of a real story.'],
					['A reader', 'I gave both models the same six ideas, and had another AI score each story on eight things.'],
				]} />
				<p>The first is quick and standard. But it never asks if the story goes anywhere, so I didn’t stop there.</p>
			</Part>

			<Part title="Results">
				<p><b>The original won four of the six ideas, and tied two.</b> The one I trained won none.</p>
				<Table head={['The idea', 'The original', 'The one I trained']} rows={[['Romance, the diner', '4.8', '4'], ['Sci-fi, the aliens', '4.8', '4'], ['Romance, “I love you”', '4', '2'], ['Romance, a letter', '3', '2'], ['Fantasy, the tooth fairy', '3', '3'], ['Romance, a stranger', '3', '3']]} />
				<Fold title="Every mark the judge gave">
					<Table head={['What it judged', 'The original', 'The one I trained']} rows={[['Fits the genre', '4.17', '3.17'], ['Uses the idea', '4.00', '3.50'], ['Makes sense', '4.50', '3.50'], ['Ends well', '3.50', '2.50'], ['Doesn’t repeat', '4.50', '3.50'], ['Style', '4.50', '3.67'], ['Follows the format', '5.00', '4.17'], ['Overall', '3.77', '3.00']]} />
					<p>Averages out of 5, over the same six ideas. The judge was Llama 3.1 8B Instant, through Groq. On the usual test, validation loss fell from 3.8268 to 3.3188, and perplexity from 45.91 to 27.63.</p>
				</Fold>
				<Fold title="Read two of them side by side">
					<Pair
						idea="Two people meet at a diner for 40 years and never speak. Today, she touches his hand."
						original={['The bell above the door of “Rosie’s Diner” chimed as Amelia arrived each morning, her worn denim jacket pulled tight against the chill of the early autumn air.', 'It was a moment suspended in time, a collision of decades, of shared']}
						trained={['The bell above the door of “Rosie’s Diner” chimed as rain started falling again. The smell of burnt coffee and sizzling bacon filled the air.', 'This was a moment etched forever within them. Each touch became deeper with each passing minute. All of their']}
						verdict="The judge preferred the original, 4.8 to 4."
					/>
					<Pair
						idea="Aliens ask one human to leave with them. The human says no."
						original={['The shimmer started subtly – a heat haze above Mars’s northern plains, quickly escalating into an iridescent distortion of light. Then came the ships.', 'I understood then that they weren’t invaders. They']}
						trained={['The rain tasted like ash. It clung to my tongue, gritty and unwelcome.', 'There is only the rain, the clouds, and the inevitable end. The ones who refuse to go...will simply disappear. Forever. **How should I proceed']}
						verdict="The judge preferred the original, 4.8 to 4."
					/>
				</Fold>
			</Part>

			<Part title="Why the two disagreed">
				<Lines list={[
					['The usual test looks at one word at a time.', 'It got better at guessing the next word. That isn’t the same as telling a story.'],
					['I cut them all short.', 'I stopped each one at about 300 word pieces, and every one ran out mid-thought. “Ends well” got the lowest marks.'],
					['I taught it longer stories.', 'They ran up to 450 words, and then I stopped it well before that. That wasn’t a fair test of an ending.'],
				]} />
				<Quote>A better score isn’t a better story.</Quote>
				<Ideas board={board} />
			</Part>

			<Part title="Limits and what’s next">
				<Lines list={[
					['Six stories is very few.', 'It hints that the original writes better. It doesn’t prove it.'],
					['The judge is an AI.', 'It’s quick and uses the same rules each time. It’s still one opinion.'],
					['There’s luck in every story.', 'One try at each idea can’t tell luck from skill.'],
				]} />
				<p>Next, I’d let it finish its stories, try each idea several times, and ask people to read them without knowing which is which.</p>
			</Part>
		</LongStory>
	);
}

export const getStaticProps = storyProps('genre-controlled-story-generation-qlora');
