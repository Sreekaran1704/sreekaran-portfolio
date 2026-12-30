import Link from 'next/link';
import Image from 'next/image';
import { FiArrowLeft, FiArrowUpRight } from 'react-icons/fi';
import PagesMetaHead from '../../../components/PagesMetaHead';
import { WorkingBoard } from '../../../components/projects/CaseBrief';
import { caseProps } from '../../../lib/caseStudy';
import ReadingTime from '../../../components/reading/ReadingTime';
import SouthwestChart from '../../../components/projects/SouthwestChart';
import { Fold, Part, Tries } from '../../../components/projects/CaseStory';
import { BagTag, BoardingPass, checks, GapChart, GateStops, OnePlane, Tests } from '../../../components/projects/SouthwestStory';
import s from '../../../components/projects/CaseStory.module.css';
import w from '../../../components/projects/SouthwestStory.module.css';

const repo = 'https://github.com/Sreekaran1704/Southwest-Casestudy';

// Every figure here comes from the saved outputs of notebooks/phas2_explore.ipynb
// and results.md in the repo. "After seating began" is the seating-period estimate
// minus the bag-fee-period estimate from the same model.
const results = [
	['Main model', '+5.7', '+3.6'],
	['Leave out four disrupted months', '+5.0', '+3.0'],
	['Start the data in August 2024', '+5.4', '+3.7'],
	['Compare with American only', '+3.9', '+3.3'],
	['Compare with Delta only', '+6.9', '+4.7'],
	['Compare with United only', '+6.2', '+3.3'],
	['Pretend American was the one that changed', '+3.0', '+0.2'],
	['Pretend Delta was the one that changed', '−1.5', '−0.2'],
	['Pretend United was the one that changed', '−1.1', '0.0'],
];

const facts = [
	['19.4 million', 'flights in the public records I used'],
	['900,000+', 'Southwest flights compared'],
	['324', 'routes it shares with at least one rival'],
	['33', 'months, January 2024 to September 2026'],
];

export default function SouthwestStudy({ study }) {
	const buttons = (
		<p className={s.buttons}>
			<a className="np-btn" href={repo} target="_blank" rel="noopener noreferrer">See the code and notebook <FiArrowUpRight aria-hidden="true" /></a>
		</p>
	);

	return (
		<article className={s.story}>
			<PagesMetaHead
				title="Did Assigned Seating Slow Southwest Down? A Causal Case Study"
				description="Southwest went from leaving 1.5 minutes later than its rivals to 7 minutes later, on the same routes. A difference-in-differences study of 33 months of federal flight records."
				keywords="causal inference, difference-in-differences, event study, DuckDB, SQL, Southwest Airlines, BTS on-time data"
				image="/og/southwest.png"
				imageAlt="Did assigned seating slow Southwest down? Minutes later than its rivals: 1.5 before, 3.4 with bag fees, 7.0 with assigned seats."
			/>

			<div className={s.wrap}>
				<header className={s.hero} style={{ paddingInline: 0 }}>
					<Link href="/#projects" className={s.back}><FiArrowLeft aria-hidden="true" /> All projects</Link>
					<h1>Did assigned seats make Southwest <em>late?</em></h1>
					<div>
						<p className={s.lede}>Southwest was the airline with free bags and no assigned seats. Then it gave up both. I followed 33 months of flights to see what happened next.</p>
						<p className={w.answer}>It slipped 3 to 5 minutes further behind its rivals. I can’t prove it was the seats.</p>
						<p className={s.role}>My own data project, December 2026. Not affiliated with Southwest<ReadingTime url="southwest-assigned-seating" /></p>
						{buttons}
					</div>
				</header>

				<GapChart>
					<Image preload src="/images/southwest/plane.webp" alt="" width={900} height={380} sizes="(max-width: 719px) 45vw, 360px" className={w.plane} />
				</GapChart>

				<Part no="1" id="what-changed" title="Two traditions, gone in eight months">
					<div className={w.changes}>
						<div className={w.change}>
							<BagTag />
							<div>
								<time dateTime="2025-05-28">May 28, 2025</time>
								<h3>Bags stopped being free</h3>
								<p>When a checked bag costs money, more people may carry theirs on.</p>
							</div>
						</div>
						<div className={w.change}>
							<BoardingPass />
							<div>
								<time dateTime="2026-01-27">January 27, 2026</time>
								<h3>Your seat was picked for you</h3>
								<p>That changes how everyone gets on the plane.</p>
							</div>
						</div>
					</div>
					<div className={w.stops}>
						<div className={s.text}>
							<h3>Why I thought it could matter</h3>
							<p>Both changes land at the gate, and Southwest has the least time there. This is how long each airline plans between two flights, on the routes I studied.</p>
						</div>
						<GateStops />
					</div>
				</Part>

				<Part no="2" id="fair" title="Before and after isn’t enough">
					<ul className={w.choices}>
						<li>
							<h3>I compared it with airlines that didn’t change</h3>
							<p><strong>Why</strong> American, Delta and United charged for bags and assigned seats the whole time. If all four slow down together, it isn’t the seats.</p>
						</li>
						<li>
							<h3>Same route, same month</h3>
							<p><strong>Why</strong> A storm in Denver hits everyone leaving Denver. Compare like with like, and what’s left is the gap between airlines.</p>
						</li>
						<li>
							<h3>I wrote the plan before I saw the data</h3>
							<p><strong>Why</strong> So I couldn’t pick the question to suit the answer. The airlines, the routes and the measures were on GitHub before the first download.</p>
						</li>
					</ul>
					<dl className={s.facts}>
						{facts.map(([n, what]) => <div key={n}><dt>{what}</dt><dd>{n}</dd></div>)}
					</dl>
				</Part>

				<Part no="3" id="one-plane" title="Then one plane made me stop">
					<OnePlane />
					<div className={w.plane2}>
						<div className={s.text}>
							<h3>Nobody at the gate was slow</h3>
							<p>The plane was early, and it waited. My plan was to measure how long planes overstay at the gate, and the formula was counting early arrivals as lateness.</p>
							<p>So I counted early planes as on time. The average overstay fell from 10.7 minutes to 1.9.</p>
						</div>
						<div className={s.text}>
							<h3>Why I report both versions</h3>
							<p>I had promised the first one before I saw any data, and it shows almost no change. I fixed it before running any model, but here are both, so you can decide for yourself.</p>
							<p>Even the fixed one moved by only about a minute after the seats changed. That’s no bigger than noise, so <strong>I can’t say the delay comes from the gate.</strong></p>
						</div>
					</div>
				</Part>

				<Part no="4" id="break-it" title="I tried to break my own answer">
					<Tries title="Is 3.6 minutes real?" label="Six checks on the answer" noun="Check" steps={checks} picture={(at) => <Tests at={at} />} />
				</Part>

				<Part no="5" id="cant-say" title="What I can say, and what I can’t">
					<div className={w.verdict}>
						<div className={s.text}>
							<p className={w.big}>After the seats changed, Southwest fell 3 to 5 minutes further behind. The timing fits. <em>It isn’t proof.</em></p>
							<p>It held in every check I ran. Next, I want to look closely at the days right around January 27. It’s in my plan, and it’s still to do.</p>
							{buttons}
						</div>
						<ul className={w.cant}>
							<li><strong>Only one airline changed.</strong> With four airlines, I can’t fully rule out chance.</li>
							<li><strong>The gap was already growing.</strong> It sat between 4 and 6 minutes from September to December 2025, before the seats changed.</li>
							<li><strong>These are shared routes.</strong> They’re about a quarter of Southwest’s flights, mostly between big airports.</li>
							<li><strong>Other things changed too.</strong> My number covers everything that shifted at Southwest at the time.</li>
							<li><strong>I can see when planes left, not why.</strong> Nothing here separates full bins from slow boarding.</li>
						</ul>
					</div>
				</Part>

				<section className={s.notebook} aria-labelledby="notebook">
					<h2 id="notebook">The notebook</h2>
					<p>That was the story. Here’s all the work behind it, if you’d like a second look.</p>
					<Fold label="Every month, on a chart you can explore"><SouthwestChart /></Fold>
					<Fold label="All nine results">
						<p>“Total change” is measured from before both policies. “After seating began” is the part that came on top of the bag-fee months. The last three rows are fakes: I dropped Southwest and pretended a rival had changed.</p>
						<div className="fh-table-wrap sw-checks">
							<table className="fh-table">
								<thead><tr><th scope="col">Departure delay, minutes</th><th scope="col">Total change</th><th scope="col">After seating began</th></tr></thead>
								<tbody>{results.map(([name, total, step]) => <tr key={name}><td>{name}</td><td>{total}</td><td><strong>{step}</strong></td></tr>)}</tbody>
							</table>
						</div>
						<p>I also tested two made-up dates before the changes. They moved the gap by 0.1 and 1.4 minutes, which is my rough yardstick for noise. In the bag-fee months, pretending American had changed gave +2.8, more than Southwest’s real +2.1.</p>
					</Fold>
					<Fold label="The data and the method">
						<ul className="fh-plain-list">
							<li><strong>Data:</strong> 19.4 million flights from the U.S. Bureau of Transportation Statistics, January 2024 to September 2026. About 11.6 million belong to these four airlines.</li>
							<li><strong>Gate visits:</strong> I matched each flight with the same plane’s next flight that day, which gave 7.7 million turnarounds.</li>
							<li><strong>Fair routes:</strong> I kept 324 routes that Southwest and at least one rival both flew in 30 or more of the 33 months.</li>
							<li><strong>Model:</strong> difference-in-differences and an event study, with airline-by-route and route-by-month fixed effects, weighted by flights or turnarounds.</li>
							<li><strong>Periods:</strong> January 2024 to April 2025, June 2025 to January 2026, and February to July 2026. May 2025 is a part month. August and September 2026 are kept apart, because Southwest changed when its crews report.</li>
							<li><strong>Built with:</strong> Python, DuckDB, SQL and pyfixest.</li>
						</ul>
					</Fold>
					<Fold label="Where I left my own plan, and why">
						<p>My planned main measure was the next departure’s delay minus the arrival’s delay. It shows almost no change after seating: +0.2 minutes since before both policies. With early arrivals counted as on time, it shows +2.1, and only about 1 minute of that came after seating began.</p>
						<p>Southwest’s early arrivals also fell over the same period, which hides gate delays in the first measure. I made the second one while building the tables, before estimating any effect.</p>
					</Fold>
					<Fold label="Ideas I kept, changed and cut"><WorkingBoard study={study} /></Fold>
				</section>

				<p style={{ margin: '2.5rem 0 0' }}><Link href="/#projects" className={s.back}><FiArrowLeft aria-hidden="true" /> All projects</Link></p>
			</div>
		</article>
	);
}

export const getStaticProps = caseProps('southwest-assigned-seating');
