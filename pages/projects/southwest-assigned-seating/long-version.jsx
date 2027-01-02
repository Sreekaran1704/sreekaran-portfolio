import { Bars, Line, Ranges } from '../../../components/projects/LightCharts';
import { Fold, Ideas, Lines, LongStory, Part, Points, Table } from '../../../components/projects/LightStory';
import monthly from '../../../data/southwestMonthly.json';
import { storyProps } from '../../../lib/lightStory';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const names = monthly.months.map(({ month }) => `${MONTHS[Number(month.slice(5)) - 1]} ${month.slice(0, 4)}`);
const minutes = (value) => `${Math.abs(value).toFixed(1)} min ${value < 0 ? 'earlier' : 'later'}`;

// The standard order for a causal study. Every figure is from results.md and the saved outputs of notebooks/phas2_explore.ipynb in the Southwest-Casestudy repo.
// "After seats were assigned, on top of bag fees" is the seating estimate minus the bag-fee estimate from the same model.
export default function SouthwestLong({ story, board }) {
	return (
		<LongStory
			story={story}
			title="Did Assigned Seats Slow Southwest Down? The Full Causal Study"
			description="The business question, data, difference-in-differences design, assumptions, results, robustness checks and limits of a 33-month study of Southwest Airlines."
			intro="The full causal case study: the question, the design, what has to be true, the results, and every check I ran on them. About six minutes to read."
			opening={<Line
					title="The gap, month by month"
					note="Minutes later than its rivals that Southwest left. Thin line: each month. Thick lines: the average of each window."
					label="Southwest’s departure gap to its rivals by month"
					values={monthly.months.map(({ dep }) => dep)} names={names} say={minutes} from={-7} to={13}
					years={[['2024', 0], ['2025', 12], ['2026', 24]]}
					events={[['Bag fees', 16.4], ['Assigned seats', 24.4]]}
					averages={[[0, 15, '1.5'], [17, 24, '3.4'], [25, 30, '7.0']]}
				/>}
		>
			<Part title="Summary">
				<Points list={[
					['The question', 'Did charging for bags and assigning seats make Southwest’s flights leave later than they would have?'],
					['The answer', 'After both changes, it left 5.7 minutes later than expected, next to its rivals. About 3.6 of those minutes came after seats were assigned.'],
					['How sure', 'It held in every check. But only one airline changed, and the gap was already growing. The timing fits. It isn’t proof.'],
				]} />
			</Part>

			<Part title="The business question">
				<p>Southwest was the airline with free bags and no assigned seats. On May 28, 2025, it started charging for checked bags. On January 27, 2026, it started assigning seats.</p>
				<p>Both changes land at the gate. When a bag costs money, more people may carry theirs on. When seats are assigned, everyone boards in a different way. And the gate is where Southwest gives itself the least time.</p>
				<Bars title="Time planned between two flights" note="On the routes I studied. Rivals plan 68 to 75 minutes." rows={[['Southwest', 48, '48 min', true], ['Rivals, at most', 75, '75 min']]} />
				<p>The new fees and seats bring in money. Delays cost some of it back. So the question for the business is whether the operation slowed, and by how much.</p>
			</Part>

			<Part title="Why before and after isn’t enough">
				<p>The easy way is to compare Southwest in 2026 with Southwest in 2024. But delays also move with storms, holidays, outages and crowded summers. That comparison would blame the seats for the weather.</p>
				<p>What I need is the Southwest that never changed anything. Nobody can see that one, so I had to build the closest thing to it from airlines that didn’t change.</p>
			</Part>

			<Part title="What I set out to measure">
				<Table head={['Piece', 'In this study']} rows={[
					['The change', 'Paid checked bags, then assigned seats, as Southwest really introduced them'],
					['Who changed', 'Southwest'],
					['Who didn’t', 'American, Delta and United. They charged for bags and assigned seats the whole time.'],
					['The outcome', 'Minutes of departure delay, and minutes at the gate beyond the plan'],
					['The effect', 'How much later Southwest left than it would have without the changes, on the routes it shares with a rival'],
				]} />
				<Fold title="I wrote the plan before I saw the data">
					<p>The airlines, the routes, the time windows, the outcomes and the checks were on GitHub before the first download. That way I couldn’t pick the question to suit the answer.</p>
					<p>I left the plan once. My main outcome was time at the gate beyond the schedule. Then I found a plane that landed 19 minutes early and left 2 minutes late, and my formula said the gate ran 21 minutes over. Nobody was slow. The plane was early, and it waited.</p>
					<p>So I added a second version that counts early planes as on time. The average fell from 10.7 minutes to 1.9. I did this before estimating any effect, and I report both.</p>
				</Fold>
			</Part>

			<Part title="The data">
				<p>Public on-time records from the U.S. Bureau of Transportation Statistics, one row for every flight.</p>
				<Table head={['What', 'How much']} rows={[
					['Period', '33 months, January 2024 to September 2026'],
					['Flights in the files', '19.4 million, of which 11.6 million are these four airlines’'],
					['Shared routes', '324, flown by Southwest and at least one rival in 30 or more of the 33 months'],
					['Stops at a gate', '7.7 million, by matching each plane to its next flight that day'],
				]} />
				<Fold title="What I left out, and the time windows">
					<Lines list={[
						['Canceled and diverted flights.', 'They have no normal departure to measure.'],
						['Regional partners.', 'They report under their own names, and follow different rules.'],
						['May 2025.', 'Bag fees began three days before it ended, so it belongs to neither side.'],
						['August and September 2026.', 'Southwest changed when its crews report for work on August 1, so I kept those months apart.'],
					]} />
					<Table head={['Window', 'Months']} rows={[['Before', 'January 2024 to April 2025'], ['Bag fees', 'June 2025 to January 2026'], ['Assigned seats', 'February to July 2026']]} />
				</Fold>
			</Part>

			<Part title="The method">
				<p>The design is called difference-in-differences. It takes how much Southwest changed, and subtracts how much its rivals changed over the same time. What’s left is Southwest’s own.</p>
				<Points list={[
					['Same route', 'Denver to Las Vegas is compared with Denver to Las Vegas. Some routes are always late, and that cancels out.'],
					['Same month', 'A storm in Denver delays everyone leaving Denver. That cancels out too.'],
					['Month by month', 'I also traced the gap for every month, to see when it moved. That’s called an event study.'],
				]} />
				<Fold title="The model, exactly">
					<Lines list={[
						['Unit:', 'airline by route by month, weighted by the number of flights or gate stops.'],
						['Fixed effects:', 'airline by route, and route by month.'],
						['Estimates:', 'a pooled model with one effect for each window, and an event study with April 2025 as the reference month.'],
						['Standard errors:', 'clustered by route. With one changed airline they are too narrow, so I lean on the fake tests further down.'],
						['Built with:', 'Python, DuckDB, SQL and pyfixest.'],
					]} />
				</Fold>
			</Part>

			<Part title="What has to be true">
				<p>A causal answer is only as good as its assumptions. Two of these hold up well. Two don’t fully.</p>
				<Table head={['Assumption', 'What I checked', 'How it looks']} rows={[
					['Without the changes, Southwest and its rivals would have moved together', 'I pretended the change came in September 2024 and in January 2025. The gap moved by 1.4 and 0.1 minutes.', 'Fair. 1.4 is my yardstick for noise.'],
					['The gap was steady right before the seats', 'The gap sat between 4 and 6 minutes from September to December 2025.', 'A warning. It was already growing.'],
					['The rivals didn’t change these rules', 'All three charged for bags and assigned seats throughout.', 'Good'],
					['Nothing else big happened at the same time', 'American canceled 8.9% of its flights in January 2026, and Southwest may have changed other things.', 'Not fully met'],
					['Southwest’s delays didn’t spill over to its rivals', 'I didn’t test this. If they did, the real effect would be larger.', 'Assumed'],
				]} />
			</Part>

			<Part title="Results">
				<p><b>Southwest left 5.7 minutes later than expected once seats were assigned.</b> The likely range is 5.1 to 6.3 minutes. Bag fees alone came with 2.1 minutes, so about 3.6 minutes arrived after the seats changed.</p>
				<Bars title="How many minutes later than its rivals Southwest left" note="Average gap on the same routes in the same months" rows={[
					['Before the changes', 1.5, '1.5 min'],
					['When bags cost money', 3.4, '3.4 min'],
					['When seats were assigned', 7, '7.0 min', true],
				]} />
				<p className="note">In the chart at the top, the dip in July 2024 is a software outage that hit Delta hardest. When a rival has a bad month, Southwest looks better.</p>
				<Fold title="Was it the gate?">
					<p>This is where I’m least sure. Here is the extra time at the gate after both changes.</p>
					<Table head={['How it’s measured', 'Bag fees', 'Assigned seats', 'Likely range']} rows={[
						['My planned version', '+0.4 min', '+0.2 min', '−0.3 to +0.7'],
						['Early planes counted as on time', '+1.1 min', '+2.1 min', '+1.7 to +2.5'],
					]} />
					<p>The planned version shows almost nothing. The better one shows 2.1 minutes, and only about 1 of them came after the seats changed. That’s no bigger than noise, so I can’t say the delay comes from the gate.</p>
				</Fold>
				<Fold title="And the bag fees?">
					<p>I don’t claim they slowed anything. Southwest’s number was 2.1 minutes. When I pretended American was the one that changed, I got 2.8.</p>
				</Fold>
			</Part>

			<Part title="Does the answer hold up?">
				<p>I tried to break it in two ways. First I changed how I measured it. Then I pretended a rival was the one that changed. They changed nothing, so a fair test should find nothing.</p>
				<Ranges
					title="Extra minutes after the seats changed, on top of the bag-fee months"
					note="Bold: Southwest. Gray: the fakes."
					from={-1} to={5} marks={[['0', 0], ['2 min', 2], ['4 min', 4]]}
					rows={[
						['My main answer', 3.6, '+3.6 min', undefined, undefined, true],
						['Without four messy months', 3, '+3.0 min', undefined, undefined, true],
						['Starting in August 2024', 3.7, '+3.7 min', undefined, undefined, true],
						['Against American only', 3.3, '+3.3 min', undefined, undefined, true],
						['Against Delta only', 4.7, '+4.7 min', undefined, undefined, true],
						['Against United only', 3.3, '+3.3 min', undefined, undefined, true],
						['Pretend it was American', 0.2, '+0.2 min'],
						['Pretend it was Delta', -0.2, '−0.2 min'],
						['Pretend it was United', 0, '0.0 min'],
					]}
				/>
				<p>Every real test lands between 3 and 5 minutes. Every fake lands next to zero.</p>
				<Fold title="The same checks, counted from before both changes">
					<Table head={['Check', 'Total change', 'After seats']} rows={[
						['Main model', '+5.7', '+3.6'], ['Leave out four messy months', '+5.0', '+3.0'], ['Start the data in August 2024', '+5.4', '+3.7'],
						['American only', '+3.9', '+3.3'], ['Delta only', '+6.9', '+4.7'], ['United only', '+6.2', '+3.3'],
						['Pretend American changed', '+3.0', '+0.2'], ['Pretend Delta changed', '−1.5', '−0.2'], ['Pretend United changed', '−1.1', '0.0'],
					]} />
					<p>Counted this way, the fake for American reaches 3.0 minutes. That’s why I look at the step after the seats, and not only the total.</p>
				</Fold>
			</Part>

			<Part title="Limits">
				<Lines list={[
					['Only one airline changed.', 'With four airlines, a fake test can’t get a p-value under 0.25. I can’t fully rule out chance.'],
					['The gap was already growing.', 'Some of the 3.6 minutes may have been on its way before January 27.'],
					['These are shared routes.', 'They’re about a quarter of Southwest’s flights, mostly between big airports.'],
					['It’s the whole package.', 'My number covers everything that shifted at Southwest at the time, not the seats alone.'],
					['I can see when planes left, not why.', 'Nothing here separates full overhead bins from slow boarding.'],
				]} />
			</Part>

			<Part title="What I’d recommend">
				<p>I wouldn’t undo the seats because of this study. I’d treat it as a reason to look closer, in this order.</p>
				<ol>
					<li><b>Zoom in on the days around January 27.</b> If the seats did it, the gap should jump that week, and not drift. It’s in my plan, and it’s still to do.</li>
					<li><b>Time the boarding itself.</b> The public records don’t show it. Southwest’s own would. That would settle whether it’s the gate.</li>
					<li><b>Try a fix on some flights first.</b> A few more minutes at the gate, on routes picked at random, would show what the delay costs and what it takes to remove it.</li>
				</ol>
				<Ideas board={board} />
			</Part>
		</LongStory>
	);
}

export const getStaticProps = storyProps('southwest-assigned-seating');
