import Link from 'next/link';
import { FiArrowLeft, FiArrowUpRight } from 'react-icons/fi';
import PagesMetaHead from '../../../components/PagesMetaHead';
import { WorkingBoard } from '../../../components/projects/CaseBrief';
import { caseProps } from '../../../lib/caseStudy';
import ReadingTime from '../../../components/reading/ReadingTime';
import PhotoCullDemo from '../../../components/projects/PhotoCullDemo';
import { Fold, Part, Tries } from '../../../components/projects/CaseStory';
import { Fooled, Kinds, Pick, Rounds, rounds, TwoSheets } from '../../../components/projects/PhotocullStory';
import { photocullLinks, photocullRuntime } from '../../../data/photocullStudy';
import s from '../../../components/projects/CaseStory.module.css';
import w from '../../../components/projects/SouthwestStory.module.css';
import p from '../../../components/projects/PhotocullStory.module.css';

const results = [
	['First test, simple rule', '60 of 84', '1 of 67', '98.36%', '71.43%'],
	['First test, MobileNet', '82 of 84', '1 of 67', '98.80%', '97.62%'],
	['First test, TinyCLIP', '84 of 84', '1 of 67', '98.82%', '100%'],
	['Harder test, simple rule', '108 of 180', '1 of 79', '99.08%', '60%'],
	['Harder test, MobileNet', '164 of 180', '7 of 79', '95.91%', '91.11%'],
	['Harder test, TinyCLIP', '170 of 180', '7 of 79', '96.05%', '94.44%'],
];

export default function PhotoCullProject({ study }) {
	const buttons = (
		<>
		<p className={s.buttons}>
			<a className="np-btn" href={photocullLinks.live} target="_blank" rel="noopener noreferrer">Try the demo <FiArrowUpRight aria-hidden="true" /></a>
			<a className="np-btn is-get" href={photocullLinks.github} target="_blank" rel="noopener noreferrer">See the code <FiArrowUpRight aria-hidden="true" /></a>
		</p>
		<p className={p.nap}>The demo naps when nobody’s around. If it says “Zzzz”, press the blue button and give it a moment.</p>
		</>
	);

	return (
		<article className={s.story}>
			<PagesMetaHead
				title="PhotoCull: One Good Photo Out of Nine"
				description="PhotoCull finds the near-twins in your camera roll and suggests which to keep. A smarter model found more of them, and I still chose the simple rule. Here is why."
				keywords="computer vision, perceptual hashing, near-duplicate detection, ranking, local ML, privacy, Streamlit"
				image="/og/photocull.png"
				imageAlt="One good photo out of nine. A contact sheet with one photo ringed to keep and eight crossed out."
			/>

			<div className={s.wrap}>
				<header className={s.hero}>
					<Link href="/#projects" className={s.back}><FiArrowLeft aria-hidden="true" /> All projects</Link>
					<h1>PhotoCull: one good photo out of <em>nine</em></h1>
					<div>
						<p className={s.lede}>It takes nine to get one, and then we keep all nine. PhotoCull finds the near-twins and suggests which to keep. It never deletes anything.</p>
						<p className={w.answer}>A smarter model found more twins. I chose the simple rule, because it was wrong less often.</p>
						<p className={s.role}>My own project, 2026. The full version runs on your computer<ReadingTime url="photocull" /></p>
						{buttons}
					</div>
				</header>

				<TwoSheets />

				<Part no="1" id="look-alikes" title="Not every lookalike is a copy">
					<Kinds />
				</Part>

				<Part no="2" id="wrong-match" title="A wrong match costs more than a miss">
					<Fooled />
					<ul className={w.choices}>
						<li>
							<h3>It would rather miss one</h3>
							<p><strong>Why</strong> Miss a twin and you lose a little space. Match the wrong two, and you could lose a photo you love.</p>
						</li>
						<li>
							<h3>It never deletes</h3>
							<p><strong>Why</strong> It can be wrong, and they’re your photos. It doesn’t move or rename them either. You decide.</p>
						</li>
						<li>
							<h3>A burst isn’t clutter</h3>
							<p><strong>Why</strong> The blink and the smile are a second apart. It suggests one, and leaves the rest alone.</p>
						</li>
					</ul>
				</Part>

				<Part no="3" id="the-rule" title="Five rounds to find a rule I’d trust">
					<Tries title="How sure is sure enough?" label="Five rounds of testing" noun="Round" steps={rounds} picture={(at) => <Rounds at={at} />} />
				</Part>

				<Part no="4" id="the-pick" title="Then it picks one, and says why">
					<Pick />
					<ul className={w.choices}>
						<li>
							<h3>It only scores what it can measure</h3>
							<p><strong>Why</strong> You can check sharpness and light yourself. A score for “beautiful” would just be a guess.</p>
						</li>
						<li>
							<h3>One pick from each group</h3>
							<p><strong>Why</strong> A shortlist with the same sunset four times isn’t a shortlist.</p>
						</li>
						<li>
							<h3>Your photos can stay with you</h3>
							<p><strong>Why</strong> A camera roll is private. The full version works on your computer and uploads nothing.</p>
						</li>
					</ul>
				</Part>

				<Part no="5" id="lesson" title="What I’d take from this">
					<div className={w.verdict}>
						<div className={s.text}>
							<p className={w.big}>The highest score isn’t always <em>the right choice.</em></p>
							<p>The smarter model won on paper. But it made the one mistake that matters most here.</p>
							<p>Next, I’d test it on real camera rolls, from people who say yes.</p>
							{buttons}
						</div>
						<ul className={w.cant}>
							<li><strong>It hasn’t been tested on real camera rolls.</strong> My test photos were computer-made, so real life could go differently.</li>
							<li><strong>It misses some twins.</strong> 24 of 84 in the first test, mostly copies that were cropped or tilted.</li>
							<li><strong>It doesn’t know which one you love.</strong> The blurry one might be the one that matters.</li>
							<li><strong>The web demo isn’t the private version.</strong> Photos you add there go to a server for that visit. The sample photos need no upload.</li>
						</ul>
					</div>
				</Part>

				<section className={s.notebook} aria-labelledby="notebook">
					<h2 id="notebook">The notebook</h2>
					<p>That was the story. Here’s all the work behind it, if you’d like a second look.</p>
					<Fold label="Try the demo here, with a guide"><PhotoCullDemo /></Fold>
					<Fold label="Every result">
						<p>Precision is how often a match was right. Recall is how many of the real twins it found. All of it is on generated pictures the rules were not tuned on.</p>
						<div className="fh-table-wrap">
							<table className="fh-table">
								<thead><tr>{['Test', 'Twins found', 'Wrong matches', 'Precision', 'Recall'].map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
								<tbody>{results.map(([name, ...rest]) => <tr key={name}><td>{name}</td>{rest.map((v, i) => <td key={i}>{v}</td>)}</tr>)}</tbody>
							</table>
						</div>
						<p>These score pairs one at a time. Once pairs were grouped, the simple rule made no wrong matches in the first test and still found 60 of 84.</p>
					</Fold>
					<Fold label="How it decides">
						<ul className={p.list}>
							<li><strong>Exact copies:</strong> the files have the same SHA-256 fingerprint.</li>
							<li><strong>Near-twins:</strong> three visual fingerprints must agree, and small gray versions must match at 0.999 or more. Shape, color and time taken are checked too.</li>
							<li><strong>Bursts:</strong> taken within five seconds, and alike enough.</li>
							<li><strong>Groups:</strong> every photo must match every other one, not just the next in line.</li>
							<li><strong>Events:</strong> a gap of two hours or more starts a new one.</li>
							<li><strong>The smarter models:</strong> MobileNet and TinyCLIP, both run on the computer. They’re still there, switched off unless you ask.</li>
							<li><strong>Learning your taste:</strong> built, but not proven. It stays off until you’ve made enough choices and it beats the plain score.</li>
						</ul>
					</Fold>
					<Fold label="Speed and checks">
						<ul className={p.list}>{photocullRuntime.map(([check, result]) => <li key={check}><strong>{check}:</strong> {result}</li>)}</ul>
						<p>Timed once, on my Mac, with small generated pictures. “Cold” is the first run and “warm” is the next one. Full-size photos will take longer.</p>
					</Fold>
					<Fold label="The two versions">
						<ul className={p.list}>
							<li><strong>On your computer:</strong> reads a folder, remembers your choices and never sends photos anywhere. It works on a Mac, with JPG, PNG and WEBP. iPhone HEIC and RAW files don’t work yet.</li>
							<li><strong>Web demo:</strong> up to 30 photos, handled on a server for your visit and not kept on purpose.</li>
							<li><strong>Neither one</strong> edits photos, recognizes faces or uses a paid AI service.</li>
						</ul>
					</Fold>
					<Fold label="Ideas I kept, changed and cut"><WorkingBoard study={study} /></Fold>
				</section>

				<p style={{ margin: '2.5rem 0 0' }}><Link href="/#projects" className={s.back}><FiArrowLeft aria-hidden="true" /> All projects</Link></p>
			</div>
		</article>
	);
}

export const getStaticProps = caseProps('photocull');
