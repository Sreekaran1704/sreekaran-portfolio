import { Bars } from '../../../components/projects/LightCharts';
import { Fold, Ideas, Lines, LongStory, Part, Points, Table } from '../../../components/projects/LightStory';
import { storyProps } from '../../../lib/lightStory';

// The standard order for a data product case study. Counts were read from the live site on December 28, 2026.
// Excel, Scala and AWS are left out of the charts, because the matcher overcounts them.
export default function MarketLong({ story, board }) {
	return (
		<LongStory
			story={story}
			title="Market Pulse: The Full Case Study"
			description="How Market Pulse collects job listings every day, counts what they ask for, and keeps AI away from the math. With the six weeks it stopped."
			intro="The full case study: what the listings ask for, how the counting works, and the six weeks it stopped. About three minutes to read."
			opening={<Bars title="What data analyst listings ask for" note="New listings that mention each skill, in the 30 days to December 28, 2026" rows={[['Power BI', 308, '308', true], ['Tableau', 296, '296', true], ['SQL', 87, '87'], ['Python', 19, '19']]} />}
		>
			<Part title="Summary">
				<Points list={[
					['The question', 'Which skills do data and AI jobs ask for right now?'],
					['The answer', 'For data analysts, Power BI and Tableau came up more than 15 times as often as Python.'],
					['What I built', 'A live site that collects listings every day, sorts them and counts. An AI assistant can ask it questions too.'],
				]} />
			</Part>

			<Part title="The problem">
				<p>I was looking for a job and wanted to know which skills to learn. Everyone has a theory. The listings are right there, but they’re scattered and change every day, so no one person can read them all.</p>
			</Part>

			<Part title="What the jobs ask for">
				<Table head={['Job', 'Asked for most']} rows={[
					['Data analyst', 'Power BI 308, Tableau 296, SQL 87, Python 19'],
					['BI developer', 'Power BI 29, SQL 10, Google Cloud 8, Tableau 7'],
					['Analytics engineer', 'SQL 20, dbt 15, Power BI 15, Python 13'],
					['Applied AI', 'Machine learning 371, LLMs 51, Python 13, Azure 12'],
				]} />
				<Fold title="Open listings and pay, for all seven jobs">
					<Table head={['Job', 'Open listings', 'Typical pay']} rows={[
						['Applied AI', '700', '$174,000 to $179,000'], ['Data scientist', '485', '$130,000 to $145,000'], ['Data analyst', '480', '$80,000 to $87,000'], ['Business analyst', '445', '$93,000 to $96,000'],
						['Analytics engineer', '303', '$122,000 to $134,000'], ['BI developer', '160', '$99,000 to $108,000'], ['Data engineer', '7', 'Too few to say'],
					]} />
					<p>From the live site on December 28, 2026. Pay is the middle of the low ends to the middle of the high ends, rounded. It includes Adzuna’s estimates, for when the employer doesn’t say.</p>
				</Fold>
			</Part>

			<Part title="How it works">
				<ol>
					<li><b>Collect.</b> Once a day, it picks up new listings from Adzuna and RemoteOK.</li>
					<li><b>Sort.</b> Simple rules read the title for the job and level, and the text for skills.</li>
					<li><b>Count.</b> It keeps one row per job per day, so the charts stay quick.</li>
					<li><b>Show.</b> A site with charts, and a short note every Monday.</li>
				</ol>
				<Fold title="How it’s built">
					<Lines list={[
						['Collect:', 'a scheduled GitHub Actions job.'],
						['Store:', 'PostgreSQL on Neon, through SQLAlchemy. A listing not seen for 14 days is marked closed.'],
						['Show:', 'a FastAPI site with Chart.js, in Docker on Render.'],
						['Write:', 'a language model on Groq turns the counts into the Monday note.'],
					]} />
				</Fold>
				<Fold title="Where the sorting slips">
					<p>It looks for letters, not meaning. “Excellent” counts as Excel, and “scalable” counts as Scala. So I left Excel, Scala and AWS out of the charts on this page.</p>
				</Fold>
			</Part>

			<Part title="Count first. Let AI talk second.">
				<p>AI can make up a number and sound sure. So plain code does the counting, and the AI only puts the counts into words. If it doesn’t answer, simple code writes the note instead.</p>
				<p>Even then, a right number can mislead. One weekly note said data engineer jobs were up 75%. That sounds like a boom. Four listings had become seven. Next, I’d show the count beside every percent.</p>
				<Fold title="You can also just ask it">
					<p>It plugs into Claude as an MCP server, so an AI assistant can look up the real counts instead of guessing. The site and the assistant use the same code, so they can’t disagree.</p>
					<Table head={['You can ask', 'The tool it uses']} rows={[['What does this job pay?', 'get_salary_trends'], ['Which skills come up most?', 'get_skill_demand'], ['Are listings going up or down?', 'get_hiring_velocity'], ['Who’s posting the most?', 'get_top_companies'], ['What happened this week?', 'get_weekly_summary']]} />
					<p>It runs on free services, so it needs a key and allows 30 questions a minute.</p>
				</Fold>
				<Ideas board={board} />
			</Part>

			<Part title="The six weeks it stopped">
				<p>It ran by itself, until it didn’t. The daily job stopped starting on October 22, and the site kept showing old numbers. It began again on December 3. Nobody told me, because I hadn’t built anything that would.</p>
				<Bars title="Days it collected listings" note="July 22 to December 28, 2026" most={160} rows={[['Collected', 117, '117 days', true], ['Missed', 43, '43 days']]} />
				<p>Automatic doesn’t mean looked after. Building it was the easy half. The hard half is noticing when a number is wrong, or missing.</p>
			</Part>

			<Part title="Limits and what’s next">
				<Lines list={[
					['It isn’t the whole job market.', 'It counts what two job sites share.'],
					['A listing isn’t a job.', 'Some are repeats, and some may never be filled.'],
					['Some pay is a guess.', 'Adzuna estimates it when the employer doesn’t say.'],
				]} />
				<p>Next, it gets an alarm for the day it misses, and sorting rules that read whole words.</p>
			</Part>
		</LongStory>
	);
}

export const getStaticProps = storyProps('market-pulse-job-market-intelligence');
