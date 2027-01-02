import { Bars } from '../../../components/projects/LightCharts';
import { Fold, Ideas, Lines, LongStory, Part, Points, Table } from '../../../components/projects/LightStory';
import { photocullRuntime } from '../../../data/photocullStudy';
import { storyProps } from '../../../lib/lightStory';

// The standard order for a machine learning case study. Every number is from the repo's docs/duplicate-evaluation.md and docs/phase3-report.md.
export default function PhotocullLong({ story, board }) {
	return (
		<LongStory
			story={story}
			title="PhotoCull: The Full Case Study"
			description="How PhotoCull finds near-twin photos, the tests behind its rule, and why I turned down the model that found more."
			intro="The full case study: how it finds twins, how I tested it, and why I turned down the smarter model. About three minutes to read."
			opening={<Bars title="The smarter model was wrong more often" note="Wrong matches on the harder test, out of 79 pairs that only look alike" rows={[['My simple rule', 1, '1 wrong', true], ['The smarter model', 7, '7 wrong']]} />}
		>
			<Part title="Summary">
				<Points list={[
					['The problem', 'We take nine photos to get one, and keep all nine. Most tools that sort them want your photos on their server first.'],
					['The solution', 'A tool that runs on your computer, groups the near-twins and suggests one to keep. It never deletes.'],
					['The result', 'When it calls two photos twins, it’s right 98% of the time. It finds 71% of them. That’s on computer-made pictures, not real camera rolls.'],
				]} />
			</Part>

			<Part title="The problem">
				<p>A camera roll is private, and it’s full of photos that look the same. But not every lookalike is a copy.</p>
				<Points list={[
					['The same file, twice', 'Every byte matches. One of them is spare.'],
					['Near-twins', 'One photo, saved again smaller, or squashed by a chat app.'],
					['A burst', 'One moment, different photos. The blink and the smile are a second apart. These aren’t spare.'],
				]} />
			</Part>

			<Part title="What matters most">
				<p>It can be wrong in two ways, and they don’t cost the same. Miss a twin, and you lose a little space. Match the wrong two, and you could lose a photo you love.</p>
				<p>So I decided before choosing a model: it would rather miss one.</p>
			</Part>

			<Part title="How it works">
				<ol>
					<li><b>Shrink each photo to a tiny fingerprint.</b> Photos that look alike get fingerprints that are alike.</li>
					<li><b>Compare the fingerprints.</b> Three kinds have to agree before it calls two photos twins.</li>
					<li><b>Group them.</b> Every photo in a group must match every other one.</li>
					<li><b>Suggest one.</b> The sharpest, best-lit one, with the reason.</li>
				</ol>
				<Fold title="The rules, exactly">
					<Lines list={[
						['Exact copies:', 'the files have the same SHA-256 fingerprint.'],
						['Near-twins:', 'three visual fingerprints must agree, and small gray versions must match at 0.999 or more. Shape, color and time taken are checked too.'],
						['Bursts:', 'taken within five seconds, and alike enough.'],
						['Events:', 'a gap of two hours or more starts a new one.'],
					]} />
				</Fold>
				<Fold title="How it picks the one to keep">
					<Bars title="What the score is made of" rows={[['Sharpness', 40, '40%', true], ['Light', 25, '25%'], ['Contrast', 20, '20%'], ['Size', 15, '15%']]} />
					<p>It only scores what it can measure. You can check sharpness and light yourself. A score for “beautiful” would just be a guess.</p>
				</Fold>
			</Part>

			<Part title="Testing it">
				<p>I tried a loose rule, a strict rule and two smarter models that recognize what’s in a picture. Then I made the test harder, because a perfect score can mean the test is too easy.</p>
				<Table head={['Round', 'Twins found', 'Wrong matches']} rows={[
					['A loose rule, on practice photos', '75 of 84', '16'],
					['A strict rule, on practice photos', '60 of 84', '0'],
					['A smarter model, on new photos', '84 of 84', '1'],
					['The smarter model, on a harder test', '170 of 180', '7'],
					['The strict rule, on the harder test', '108 of 180', '1'],
				]} />
				<Fold title="Every result">
					<Table head={['Test', 'Twins found', 'Wrong matches', 'Right when it says twins', 'Share found']} rows={[
						['First test, simple rule', '60 of 84', '1 of 67', '98.36%', '71.43%'], ['First test, MobileNet', '82 of 84', '1 of 67', '98.80%', '97.62%'], ['First test, TinyCLIP', '84 of 84', '1 of 67', '98.82%', '100%'],
						['Harder test, simple rule', '108 of 180', '1 of 79', '99.08%', '60%'], ['Harder test, MobileNet', '164 of 180', '7 of 79', '95.91%', '91.11%'], ['Harder test, TinyCLIP', '170 of 180', '7 of 79', '96.05%', '94.44%'],
					]} />
					<p>These score pairs one at a time. Once pairs were grouped, the simple rule made no wrong matches in the first test and still found 60 of 84.</p>
				</Fold>
			</Part>

			<Part title="Why I chose the simple rule">
				<p>The smarter model won on paper. But it made the one mistake that matters most here. It scored one pair 0.998 alike, where 1 is identical, and something had been added to the second photo.</p>
				<p>The smarter models are still in there, switched off unless you ask.</p>
				<Ideas board={board} />
			</Part>

			<Part title="Your photos stay yours">
				<p>The full version reads a folder on your computer and uploads nothing. It doesn’t delete, move, rename or edit photos, and it doesn’t recognize faces.</p>
				<Fold title="The web demo is different">
					<p>It takes up to 30 photos, and handles them on a server for your visit. They aren’t kept on purpose. The sample photos need no upload. If the demo says “Zzzz”, press the blue button and give it a moment.</p>
				</Fold>
				<Fold title="What it runs on, and how fast">
					<p>A Mac, with JPG, PNG and WEBP files. iPhone HEIC and RAW files don’t work yet.</p>
					<Table head={['Check', 'Result']} rows={photocullRuntime} />
					<p>Timed once, on my Mac, with small generated pictures. “Cold” is the first run and “warm” is the next. Full-size photos will take longer.</p>
				</Fold>
			</Part>

			<Part title="Limits and what’s next">
				<Lines list={[
					['It hasn’t been tested on real camera rolls.', 'My test photos were computer-made, so real life could go differently.'],
					['It misses some twins.', '24 of 84 in the first test, mostly copies that were cropped or tilted.'],
					['It doesn’t know which one you love.', 'The blurry one might be the one that matters.'],
				]} />
				<p>Next, I’d test it on real camera rolls, from people who say yes.</p>
			</Part>
		</LongStory>
	);
}

export const getStaticProps = storyProps('photocull');
