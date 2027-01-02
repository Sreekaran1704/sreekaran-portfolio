import Link from 'next/link';
import { FiArrowLeft, FiArrowUpRight } from 'react-icons/fi';
import PagesMetaHead from '../../../components/PagesMetaHead';
import { WorkingBoard } from '../../../components/projects/CaseBrief';
import { caseProps } from '../../../lib/caseStudy';
import ReadingTime from '../../../components/reading/ReadingTime';
import { Fold, Part } from '../../../components/projects/CaseStory';
import { BlindTest, LabelledPile, SixStories, TwoScores } from '../../../components/projects/StoryJudge';
import s from '../../../components/projects/CaseStory.module.css';
import w from '../../../components/projects/SouthwestStory.module.css';
import g from '../../../components/projects/StoryJudge.module.css';

const REPO = 'https://github.com/Sreekaran1704/Genre-Controlled-Story-Generation-using-LoRA-Gemma-Fine-Tuning-';

const judged = [
	['Fits the genre', '4.17', '3.17'], ['Uses the idea', '4.00', '3.50'], ['Makes sense', '4.50', '3.50'], ['Ends well', '3.50', '2.50'],
	['Doesn’t repeat', '4.50', '3.50'], ['Style', '4.50', '3.67'], ['Follows the format', '5.00', '4.17'], ['Overall', '3.77', '3.00'],
];

export default function StoryGenerationProject({ study }) {
	return (
		<article className={s.story}>
			<PagesMetaHead
				title="Better Score, Worse Stories: Fine-Tuning a Small AI Writer"
				description="I trained a small AI model to write fantasy, romance and sci-fi. Its test score got 40% better and its stories got worse. Read them side by side and pick for yourself."
				keywords="QLoRA, LLM fine-tuning, Gemma, story generation, LLM evaluation, perplexity, applied AI"
				image="/og/stories.png"
				imageAlt="Better score, worse stories. After training, the test score improved from 45.9 to 27.6 and the judge’s score fell from 3.8 to 3.0."
			/>
			<div className={s.wrap}>
				<header className={s.hero}>
					<Link href="/#projects" className={s.back}><FiArrowLeft aria-hidden="true" /> All projects</Link>
					<h1>Better score, <em>worse stories</em></h1>
					<div>
						<p className={s.lede}>I trained a small AI model to write fantasy, romance and sci-fi without wandering off.</p>
						<p className={w.answer}>By the usual test, it worked. Then I had the stories judged.</p>
						<p className={s.role}>Class project, University of Missouri–Kansas City, February to May 2026<ReadingTime url="genre-controlled-story-generation-qlora" /></p>
						<p className={s.buttons}>
							<a className="np-btn" href="#blind">Judge them yourself</a>
							<a className="np-btn is-get" href={REPO} target="_blank" rel="noopener noreferrer">See the code <FiArrowUpRight aria-hidden="true" /></a>
						</p>
					</div>
				</header>

				<TwoScores />

				<Part no="1" id="blind" title="Which one is better?">
					<BlindTest />
				</Part>

				<Part no="2" id="teach" title="How I taught it">
					<LabelledPile />
					<ul className={w.choices}>
						<li>
							<h3>I marked every story by hand</h3>
							<p><strong>Why</strong> The stories came from a big public pile with no genre on them. It can’t learn romance if nobody says which ones are romance.</p>
						</li>
						<li>
							<h3>I trained a small add-on</h3>
							<p><strong>Why</strong> Training the whole model was too much for the computer I had. The add-on is about 0.15% of its size.</p>
						</li>
						<li>
							<h3>Every example names its genre</h3>
							<p><strong>Why</strong> I wanted it to listen to the request, not just carry on writing.</p>
						</li>
					</ul>
				</Part>

				<Part no="3" id="why" title="Why the score misled me">
					<SixStories />
					<ul className={w.choices}>
						<li>
							<h3>It’s scored one word at a time</h3>
							<p><strong>Why</strong> The test asks how well it guesses the next word. It never asks if the story goes anywhere.</p>
						</li>
						<li>
							<h3>I cut them all short</h3>
							<p><strong>Why</strong> I stopped each one at about 300 word pieces, and every one ran out mid-thought. “Ends well” got the lowest marks from the judge.</p>
						</li>
						<li>
							<h3>The judge is an AI too</h3>
							<p><strong>Why</strong> It’s quick, and it uses the same rules each time. But it’s one opinion on six stories.</p>
						</li>
					</ul>
				</Part>

				<Part no="4" id="next" title="What I’d do next">
					<ul className={w.choices}>
						<li>
							<h3>Let it finish</h3>
							<p><strong>Why</strong> I taught it stories up to 450 words long, then stopped it well before that. That wasn’t a fair test of an ending.</p>
						</li>
						<li>
							<h3>Ask people, not only AI</h3>
							<p><strong>Why</strong> Stories are for people. Readers who don’t know which is which would settle it better, like you just did.</p>
						</li>
						<li>
							<h3>Try each idea more than once</h3>
							<p><strong>Why</strong> There’s some luck in every story it writes. One try each can’t tell luck from skill.</p>
						</li>
					</ul>
				</Part>

				<Part no="5" id="lesson" title="What I’d take from this">
					<div className={w.verdict}>
						<div className={s.text}>
							<p className={w.big}>A better score isn’t <em>a better story.</em></p>
							<p>If I’d stopped at the number, I’d have called this a success. Reading the work is part of the work.</p>
						</div>
						<ul className={w.cant}>
							<li><strong>Six stories is very few.</strong> It hints that the original writes better. It doesn’t prove it.</li>
							<li><strong>It’s three genres only.</strong> Nothing here says how it would do with a mystery or a comedy.</li>
							<li><strong>It’s a small model.</strong> A bigger one might take to the same lessons differently.</li>
						</ul>
					</div>
				</Part>

				<section className={s.notebook} aria-labelledby="notebook">
					<h2 id="notebook">The notebook</h2>
					<p>That was the story. Here’s all the work behind it, if you’d like a second look.</p>
					<Fold label="Every mark the judge gave">
						<p>Averages out of 5, over the same six ideas.</p>
						<div className="fh-table-wrap">
							<table className="fh-table">
								<thead><tr>{['What it judged', 'The original', 'The one I trained'].map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
								<tbody>{judged.map(([name, ...rest]) => <tr key={name}><td>{name}</td>{rest.map((v, i) => <td key={i}>{v}</td>)}</tr>)}</tbody>
							</table>
						</div>
						<p>The judge was Llama 3.1 8B Instant, through Groq.</p>
					</Fold>
					<Fold label="How it was trained">
						<ul className={g.list}>
							<li><strong>Model:</strong> Gemma 3 1B Instruct, in 4-bit, with its own weights frozen.</li>
							<li><strong>Method:</strong> QLoRA on the query and value layers, rank 16, alpha 16, dropout 0.10.</li>
							<li><strong>Settings:</strong> learning rate 0.00005, one story at a time, updated every four.</li>
							<li><strong>Test score:</strong> validation loss fell from 3.8268 to 3.3188. Perplexity fell from 45.91 to 27.63, or 39.8%.</li>
							<li><strong>Writing:</strong> up to 300 new tokens, temperature 0.7, one try for each idea.</li>
						</ul>
					</Fold>
					<Fold label="How the stories were picked and cleaned">
						<ul className={g.list}>
							<li><strong>Where from:</strong> WritingPrompts, about 272,000 ideas and stories that people posted on Reddit.</li>
							<li><strong>Length:</strong> I kept stories of 180 to 450 words.</li>
							<li><strong>Left out:</strong> deleted posts, notes to the reader, repeated sentences and stories with no clean ending.</li>
						</ul>
					</Fold>
					<Fold label="Ideas I kept, changed and cut"><WorkingBoard study={study} /></Fold>
				</section>
				<p style={{ margin: '2.5rem 0 0' }}><Link href="/#projects" className={s.back}><FiArrowLeft aria-hidden="true" /> All projects</Link></p>
			</div>
		</article>
	);
}

export const getStaticProps = caseProps('genre-controlled-story-generation-qlora');
