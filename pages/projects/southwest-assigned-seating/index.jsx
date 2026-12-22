import Link from 'next/link';
import PagesMetaHead from '../../../components/PagesMetaHead';
import SouthwestChart from '../../../components/projects/SouthwestChart';
import { ReadingSection, StoryContents } from '../../../components/reading/ReadingKit';

const repo = 'https://github.com/Sreekaran1704/Southwest-Casestudy';

// Every figure here comes from the saved outputs of notebooks/phas2_explore.ipynb
// in the repo. "After seating began" is the seating-period estimate minus the
// bag-fee-period estimate from the same model.
const checks = [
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

export default function SouthwestStudy() {
	return (
		<div className="reader fh-page project-detail-page px-6 py-8 sm:px-10 lg:px-16">
			<PagesMetaHead
				title="Did Assigned Seating Slow Southwest Down? A Causal Case Study"
				description="Southwest went from leaving 1.5 minutes later than its rivals to 7 minutes later, on the same routes. A difference-in-differences study of 33 months of federal flight records."
				keywords="causal inference, difference-in-differences, event study, DuckDB, SQL, Southwest Airlines, BTS on-time data"
				image="/og/southwest.png"
				imageAlt="Southwest case study: the departure gap to rivals grew from 1.5 to 7.0 minutes on 324 shared routes."
			/>

			<div className="mx-auto max-w-4xl">
				<Link href="/#projects" className="project-detail-back-btn mt-8">← Back to projects</Link>

				<header className="fh-hero mt-6">
					<span className="fh-eyebrow">Causal inference case study · Public flight data</span>
					<h1 className="fh-hero-title">Did Assigned Seating Slow Southwest Down?</h1>
					<p className="fh-hero-lede">
						Southwest gave up free bags in 2025 and open seating in 2026. I used 33 months of federal flight
						records to find out what happened to its departures.
					</p>
					<p className="fh-hero-byline">By Sreekaran · December 2026 · Independent project, not affiliated with Southwest</p>
					<div className="fh-study-links">
						<a className="notice-link-btn" href={repo} target="_blank" rel="noopener noreferrer">Code and notebook →</a>
					</div>
				</header>

				<aside className="fh-study-snapshot" aria-label="Results at a glance">
					<div className="fh-hero-stat">
						<strong className="fh-hero-stat-value">1.5<span className="fh-hero-stat-unit"> min</span></strong>
						<span className="fh-hero-stat-label">Later than rivals, before</span>
						<small>January 2024 to April 2025</small>
					</div>
					<div className="fh-hero-stat">
						<strong className="fh-hero-stat-value">7.0<span className="fh-hero-stat-unit"> min</span></strong>
						<span className="fh-hero-stat-label">Later than rivals, after seating</span>
						<small>February to July 2026</small>
					</div>
					<p>Average departure gap to American, Delta and United on 324 shared routes. Over 900,000 Southwest flights compared.</p>
				</aside>

				<StoryContents label="In this story" />

				<ReadingSection eyebrow="Part 1" title="Two traditions, gone in eight months">
					<p>
						Southwest was the airline with free bags and no assigned seats. On May 28, 2025 it started charging for
						checked bags. On January 27, 2026 it started assigning seats.
					</p>
					<p>
						Both changes land at the gate. Paid bags can push more luggage into the cabin, and assigned seats change
						how everyone boards. Southwest has less room for that than most airlines: on the routes I studied it plans
						about 48 minutes between flights, while American, Delta and United plan 68 to 75.
					</p>
					<p>So my question was simple. Did its planes start leaving later?</p>
				</ReadingSection>

				<ReadingSection eyebrow="Part 2" title="Why a before-and-after chart isn’t enough">
					<p>
						Delays move for many reasons: storms, holidays, outages, flight cuts. If I only compared Southwest with
						its own past, I would blame the seats for the weather.
					</p>
					<p>
						So I compared Southwest with American, Delta and United <strong>on the same route in the same month</strong>.
						Those three already charged for bags and assigned seats the whole time. A storm in Denver hits everyone flying
						out of Denver. What I looked for was a change in the <em>gap</em> between them. This is called
						difference-in-differences.
					</p>
					<ul className="fh-plain-list">
						<li><strong>Data:</strong> 19.4 million flights from the U.S. Bureau of Transportation Statistics, January 2024 to September 2026. About 11.6 million belong to these four airlines.</li>
						<li><strong>Gate visits:</strong> I matched each flight with the same plane’s next flight that day, which gave 7.7 million turnarounds.</li>
						<li><strong>Fair routes:</strong> I kept 324 routes that Southwest and at least one rival both flew in 30 or more of the 33 months.</li>
						<li><strong>Plan first:</strong> I committed the question, the airlines, the route rule and the measures to GitHub before downloading any data.</li>
					</ul>
				</ReadingSection>

				<ReadingSection eyebrow="Part 3" title="The gap grew in two steps">
					<p>
						Before either change, Southwest left about 1.5 minutes later than its rivals. During the bag-fee months the
						gap was 3.4 minutes. After assigned seating it was 7.0.
					</p>
					<SouthwestChart />
					<p>
						A model that compares route by route and month by month puts the total increase at <strong>5.7 minutes</strong>.
						About 2.1 of those were already there in the bag-fee months. The other <strong>3.6 minutes</strong> appeared
						after seating began.
					</p>
					<div className="fh-insight">
						<span className="fh-insight-tag">Read it carefully</span>
						<p>
							5.7 minutes is the change since before both policies, so it is not the effect of seating alone. The part that
							lines up with seating is closer to 3.6.
						</p>
					</div>
				</ReadingSection>

				<ReadingSection eyebrow="Part 4" title="My first measure was hiding something">
					<p>
						My planned main measure was how long a plane overstays at the gate: the next departure’s delay minus the
						arrival’s delay. While building the tables, one plane made me stop. It landed 19 minutes early, left
						2 minutes late, and my formula said the gate ran 21 minutes over.
					</p>
					<p>
						Nobody at the gate was slow. The plane was early and waited. Across all turnarounds the average overrun was
						10.7 minutes, and it fell to 1.9 once I counted early arrivals as on time.
					</p>
					<p>
						I added that second version before running any model, and I report both. The planned measure shows almost no
						change after seating (+0.2 minutes). The corrected one shows +2.1 minutes since before both changes, but only
						about 1 minute of that came after seating began. That is no bigger than ordinary noise, so I can’t say the
						extra delay comes from the gate.
					</p>
				</ReadingSection>

				<ReadingSection eyebrow="Part 5" title="Trying to break it">
					<p>
						I reran the departure-delay model in different ways. “Total change” is measured from before both policies;
						“after seating began” is the part of it that came on top of the bag-fee months. The last three rows are fakes: I dropped Southwest and
						pretended a rival was the one that changed. A good result should stay put in the first six rows and vanish in
						the fakes.
					</p>
					<div className="fh-table-wrap sw-checks">
						<table className="fh-table">
							<thead>
								<tr>
									<th scope="col">Departure delay, minutes</th>
									<th scope="col">Total change</th>
									<th scope="col">After seating began</th>
								</tr>
							</thead>
							<tbody>
								{checks.map(([name, total, step]) => (
									<tr key={name}><td>{name}</td><td>{total}</td><td><strong>{step}</strong></td></tr>
								))}
							</tbody>
						</table>
					</div>
					<p>
						The step after seating stays between 3.0 and 4.7 minutes in every real comparison, and is close to zero for
						every fake one. I also tested two made-up dates before the changes. Those moved the gap by 0.1 and 1.4 minutes,
						which is my rough yardstick for noise.
					</p>
					<p>
						Bag fees did not pass. When I pretended American was the one that changed in those months, its fake effect
						(+2.8) was larger than Southwest’s real one (+2.1). So I don’t claim that bag fees slowed anything down.
					</p>
				</ReadingSection>

				<ReadingSection eyebrow="Part 6" title="What I can and can’t say">
					<ul className="fh-plain-list">
						<li><strong>Only one airline changed.</strong> With four airlines, even a perfect result can’t be ruled out as chance at the usual 5% level by the fake-airline test.</li>
						<li><strong>The timing isn’t perfectly clean.</strong> The gap was already between 4 and 6 minutes from September to December 2025, before seats were assigned. A test on a narrow window around January 27 was in my plan and is still to do.</li>
						<li><strong>These are shared routes.</strong> They cover about a quarter of Southwest’s flights, mostly between big airports. Midway, Hobby and Love Field are mostly left out.</li>
						<li><strong>Other things changed too.</strong> The estimate covers everything that shifted at Southwest around the same time, not only the seats.</li>
						<li><strong>I can see when planes left, not why.</strong> Nothing here separates overhead bins from boarding order.</li>
					</ul>
					<div className="fh-insight fh-insight-final">
						<span className="fh-insight-tag">Bottom line</span>
						<p>
							Southwest’s departures slipped further behind its rivals after assigned seating, by roughly 3 to 5 minutes on
							the routes they share. The pattern held in every check I ran. Bag fees left no effect I could separate from noise.
						</p>
					</div>
				</ReadingSection>

				<p className="fh-synthetic-note mb-10">
					Built with Python, DuckDB, SQL and pyfixest. Data: U.S. Bureau of Transportation Statistics, Reporting Carrier
					On-Time Performance. The study plan, notebook and charts are on{' '}
					<a href={repo} target="_blank" rel="noopener noreferrer">GitHub</a>.
				</p>
			</div>
		</div>
	);
}
