import Link from 'next/link';
import { FiArrowLeft, FiArrowUpRight } from 'react-icons/fi';
import PagesMetaHead from '../../../components/PagesMetaHead';
import { WorkingBoard } from '../../../components/projects/CaseBrief';
import { caseProps } from '../../../lib/caseStudy';
import ReadingTime from '../../../components/reading/ReadingTime';
import { Fold, Part } from '../../../components/projects/CaseStory';
import { AskedFor, EveryDay, Growth, SortOne } from '../../../components/projects/MarketStory';
import s from '../../../components/projects/CaseStory.module.css';
import w from '../../../components/projects/SouthwestStory.module.css';
import m from '../../../components/projects/MarketStory.module.css';

// Read from the live site on 28 December 2026.
const roles = [
	['Applied AI', '700', '$174,000 to $179,000'], ['Data Scientist', '485', '$130,000 to $145,000'], ['Data Analyst', '480', '$80,000 to $87,000'],
	['Business Analyst', '445', '$93,000 to $96,000'], ['Analytics Engineer', '303', '$122,000 to $134,000'], ['BI Developer', '160', '$99,000 to $108,000'], ['Data Engineer', '7', 'Too few to say'],
];

export default function MarketPulseProject({ study }) {
	const buttons = (
		<>
			<p className={s.buttons}>
				<a className="np-btn" href="https://market-pulse-tp0p.onrender.com/" target="_blank" rel="noopener noreferrer">See it live <FiArrowUpRight aria-hidden="true" /></a>
				<a className="np-btn is-get" href="https://github.com/Sreekaran1704/market-pulse" target="_blank" rel="noopener noreferrer">See the code <FiArrowUpRight aria-hidden="true" /></a>
			</p>
			<p className={m.note} style={{ marginTop: '0.75rem' }}>If nobody’s visited for a while, it can take a minute to wake up.</p>
		</>
	);
	return (
		<article className={s.story}>
			<PagesMetaHead
				title="Market Pulse: What the Jobs Ask For"
				description="I was job hunting and wanted to know which skills employers ask for. So I built a live site that counts them. Try its rules on a listing, and see where they slip."
				keywords="data pipeline, job market data, PostgreSQL, FastAPI, MCP server, GitHub Actions, data analytics"
				image="/og/market-pulse.png"
				imageAlt="What data analyst jobs ask for. New listings in 30 days: Power BI 308, Tableau 296, SQL 87, Python 19."
			/>
			<div className={s.wrap}>
				<header className={s.hero}>
					<Link href="/#projects" className={s.back}><FiArrowLeft aria-hidden="true" /> All projects</Link>
					<h1>Market Pulse: what the jobs <em>ask for</em></h1>
					<div>
						<p className={s.lede}>I was looking for a job and wanted to know which skills to learn. Everyone has a theory. I counted the listings.</p>
						<p className={w.answer}>For data analysts, Power BI and Tableau came up more than 15 times as often as Python.</p>
						<p className={s.role}>My own project, 2026. It’s live<ReadingTime url="market-pulse-job-market-intelligence" /></p>
						{buttons}
					</div>
				</header>

				<AskedFor />

				<Part no="1" id="sort" title="Sort one yourself">
					<SortOne />
				</Part>

				<Part no="2" id="count" title="Count first. Let AI talk second.">
					<Growth />
					<ul className={w.choices}>
						<li>
							<h3>The AI never does the math</h3>
							<p><strong>Why</strong> It can make up a number and sound sure. So plain code counts, and the AI only puts the counts into words.</p>
						</li>
						<li>
							<h3>There’s a plain backup</h3>
							<p><strong>Why</strong> If the AI doesn’t answer, simple code writes the note instead. The page never has a hole in it.</p>
						</li>
						<li>
							<h3>Next, I’d show the count</h3>
							<p><strong>Why</strong> The math was right and the note still misled. 75% sounds like a boom. It was three listings.</p>
						</li>
					</ul>
				</Part>

				<Part no="3" id="daily" title="It ran by itself, until it didn’t">
					<EveryDay />
					<ul className={w.choices}>
						<li>
							<h3>It runs once a day</h3>
							<p><strong>Why</strong> Listings change daily. It collects them, sorts them and updates the site, and I don’t have to press anything.</p>
						</li>
						<li>
							<h3>It forgets old listings</h3>
							<p><strong>Why</strong> Free storage fills up. Listings over 30 days old go, but each day’s totals stay, so the history isn’t lost.</p>
						</li>
						<li>
							<h3>It needs an alarm</h3>
							<p><strong>Why</strong> The daily job stopped starting, and the site kept showing old numbers. I’d add a message for when a day is missed.</p>
						</li>
					</ul>
				</Part>

				<Part no="4" id="ask" title="You can also just ask it">
					<ul className={m.asks} aria-label="Questions an AI assistant can ask it">
						<li>What does this job pay?</li>
						<li>Which skills come up most?</li>
						<li>Are listings going up or down?</li>
						<li>Who’s posting the most?</li>
					</ul>
					<ul className={w.choices}>
						<li>
							<h3>It plugs into Claude</h3>
							<p><strong>Why</strong> A question is quicker than a dashboard. An AI assistant can look up the real counts instead of guessing.</p>
						</li>
						<li>
							<h3>One set of answers</h3>
							<p><strong>Why</strong> The site and the assistant use the same code, so they can’t disagree.</p>
						</li>
						<li>
							<h3>It needs a key</h3>
							<p><strong>Why</strong> It runs on free services. A key and a limit of 30 questions a minute stop one person using it all up.</p>
						</li>
					</ul>
				</Part>

				<Part no="5" id="lesson" title="What I’d take from this">
					<div className={w.verdict}>
						<div className={s.text}>
							<p className={w.big}>Automatic doesn’t mean <em>looked after.</em></p>
							<p>Building it was the easy half. The hard half is noticing when a number is wrong, or missing.</p>
							{buttons}
						</div>
						<ul className={w.cant}>
							<li><strong>It isn’t the whole job market.</strong> It counts what two job sites share, Adzuna and RemoteOK.</li>
							<li><strong>Words can fool it.</strong> “Excellent” counts as Excel and “scalable” as Scala, so I left those out of the chart up top.</li>
							<li><strong>A listing isn’t a job.</strong> Some are repeats, and some may never be filled.</li>
							<li><strong>Some pay is a guess.</strong> Adzuna estimates it when the employer doesn’t say.</li>
						</ul>
					</div>
				</Part>

				<section className={s.notebook} aria-labelledby="notebook">
					<h2 id="notebook">The notebook</h2>
					<p>That was the story. Here’s all the work behind it, if you’d like a second look.</p>
					<Fold label="All seven jobs it tracks">
						<p>From the live site on December 28, 2026. Pay is the middle of the low ends to the middle of the high ends, rounded, and includes Adzuna’s estimates.</p>
						<div className="fh-table-wrap">
							<table className="fh-table">
								<thead><tr>{['Job', 'Open listings', 'Typical pay'].map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
								<tbody>{roles.map(([name, ...rest]) => <tr key={name}><td>{name}</td>{rest.map((v) => <td key={v}>{v}</td>)}</tr>)}</tbody>
							</table>
						</div>
					</Fold>
					<Fold label="How it’s built">
						<ul className={m.list}>
							<li><strong>Collect:</strong> a scheduled GitHub Actions job calls the Adzuna and RemoteOK APIs once a day.</li>
							<li><strong>Sort:</strong> Python rules read the title for the role and level, and the title and text for skills.</li>
							<li><strong>Store:</strong> PostgreSQL, through SQLAlchemy. A listing not seen for 14 days is marked closed.</li>
							<li><strong>Count:</strong> one row per role per day, so the charts stay fast.</li>
							<li><strong>Show:</strong> a FastAPI site with Chart.js, in Docker on Render. The database is on Neon.</li>
							<li><strong>Write:</strong> on Mondays, a language model on Groq turns the counts into a short note.</li>
						</ul>
					</Fold>
					<Fold label="The five tools an AI assistant can use">
						<ul className={m.list}>
							<li><strong>get_salary_trends:</strong> middle pay for a role, and the change in a week.</li>
							<li><strong>get_skill_demand:</strong> the skills mentioned most in recent listings.</li>
							<li><strong>get_hiring_velocity:</strong> open and new listings by day.</li>
							<li><strong>get_top_companies:</strong> who has the most open listings.</li>
							<li><strong>get_weekly_summary:</strong> the latest Monday note.</li>
						</ul>
						<p>It’s an MCP server. It runs on your own computer or over the web, where it asks for a bearer token.</p>
					</Fold>
					<Fold label="Ideas I kept, changed and cut"><WorkingBoard study={study} /></Fold>
				</section>
				<p style={{ margin: '2.5rem 0 0' }}><Link href="/#projects" className={s.back}><FiArrowLeft aria-hidden="true" /> All projects</Link></p>
			</div>
		</article>
	);
}

export const getStaticProps = caseProps('market-pulse-job-market-intelligence');
