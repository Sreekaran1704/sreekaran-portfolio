import PagesMetaHead from '../../../components/PagesMetaHead';
import { Bars, Links, Part, Ranges, Report, Table } from '../../../components/projects/Report';
import numbers from '../../../data/fanhouseCharts.json';
import { fanhouseLinks } from '../../../data/fanhouseStudy';

const { before, after } = numbers.selection;
const [stricter, , main, looser] = numbers.calipers;
// Dollars to cents. `shift` is what members' spending is assumed to have done anyway, taken back out.
const range = (run, shift = 0) => [run.estimate, run.ci_low, run.ci_high].map((value) => value * 100 + shift);

// The complete case study, in the standard order for a business causal study. The words began in design/FANHOUSE-CASE-STUDY.md.
export default function FanhouseCaseStudy() {
	return (
		<>
			<PagesMetaHead
				title="Does the FanHouse membership make customers pay more? | A Causal Case Study"
				description="A causal case study on a simulated store: the business question, data, method, assumptions, results, checks, limits and recommendation. Members bought more, but the study does not show that they paid more."
				keywords="causal inference, case study, propensity score matching, difference-in-differences, synthetic data"
				image="/og/fanhouse.png"
				imageAlt="Members spent more. Was it the membership? FanHouse, a study on synthetic data. What they bought went up; what they paid, I can’t tell."
			/>

			<Report
				title="Does the FanHouse membership make customers pay more?"
				intro="A causal case study by Sreekaran Reddy, September 2026. FanHouse is a made-up store, and its customers and sales are simulated. About 7 minutes to read."
				back="/projects/fanhouse-membership-analysis"
			>
				<Part title="Summary">
					<p><b>Question.</b> Did the paid membership cause customers to pay the store more than they would have paid without it?</p>
					<p><b>Answer.</b> The study does not show that it did. Members bought more products, but discounts and reward coins used up the gain. What they paid changed by about one cent less a day, which is too small to tell apart from no change.</p>
					<p><b>Recommendation.</b> Do not expand the membership because members spend more. Run a randomized test first, and judge it on profit.</p>
					<Table head={['What was measured, per customer per day', 'Result', 'Likely range (95%)']} rows={[
						['What members paid', '1.0¢ less', '2.3¢ less to 0.3¢ more'],
						['Value of what they bought, before discounts', '13.7¢ more', '12.3¢ to 15.1¢ more'],
						['Profit', 'Not measured', ''],
					]} />
					<p>The likely range is a 95% confidence interval. When it includes zero, the study can’t say whether the number went up, went down or stayed the same.</p>
				</Part>

				<Part title="1. The business problem">
					<p>FanHouse launched a paid membership on October 1, 2024. It costs $99 a year or $9.99 a month. Members get 10% off, and earn coins worth 10% of what they spend to use on later orders. Joining is a choice.</p>
					<p>After launch, members spent 96.0¢ a day and everyone else spent 78.5¢. That is 22.3% more, and it is easy to read as success.</p>
					<p>It may not be. People who already shop a lot gain the most from a discount, so they are more likely to join. The gap could show who joined, not what the membership did.</p>
				</Part>

				<Part title="2. The question and the decision">
					<p><b>The decision:</b> should the store expand the membership?</p>
					<p><b>The question:</b> among customers who joined, how much did their payments change compared with never joining?</p>
					<p><b>The main measure</b> is what each customer paid per day for products, after discounts and coins. Membership fees are counted separately. Customers who bought nothing count as zero, so nobody is dropped for shopping less.</p>
					<p><b>The second measure</b> is the value of what they bought before discounts. It shows whether shopping changed, even if payments did not.</p>
					<p>No target for a worthwhile gain was set before the study. So it reports the size of the effect, and does not declare a pass or a fail.</p>
				</Part>

				<Part title="3. The data">
					<Table rows={[
						['Customers', '40,000'],
						['Purchases', '573,352'],
						['Period', 'January 1, 2024 to December 31, 2025'],
						['Before launch', '274 days'],
						['After launch', '457 days'],
						['Customers who joined', '12,408 (31%)'],
					]} />
					<p>The data is simulated for a reason. With real customers, nobody can see what members would have done without the membership. In a simulated store, the same customers can be run again without it, and the method can be checked against the true answer.</p>
				</Part>

				<Part title="4. Why a simple comparison is wrong">
					<p>Before the membership existed, the people who later joined were already spending 92.2¢ a day. Everyone else was spending 65.6¢. That is a gap of 40.6%, with no membership to explain it.</p>
					<Bars
						title="The gap was there before the membership"
						note="What each customer paid per day, on average"
						groups={[
							{ name: 'Before launch', rows: [['Later joined', before.members * 100, true], ['Everyone else', before.controls * 100]] },
							{ name: 'After launch', rows: [['Members', after.members * 100, true], ['Everyone else', after.controls * 100]] },
						]}
					/>
					<p>So comparing members with everyone else compares two different kinds of customer. A fair comparison has to start with similar people.</p>
				</Part>

				<Part title="5. The method">
					<p>The study has two steps.</p>
					<p><b>Step 1. Match similar customers.</b> Each member was paired with one customer who never joined but looked the same before launch. They were matched on daily spending, number of purchases, how long they had been a customer, region, and whether they shopped online. Each non-member was used only once. This is called propensity score matching.</p>
					<p>It found a match for 12,153 of the 12,408 members. The other 255 had no one similar enough and were left out.</p>
					<p><b>Step 2. Compare the change.</b> For each pair, the study took how much the member’s spending changed after launch, and subtracted how much the match’s spending changed. Anything that affected everyone, like a busy season, cancels out. This is called difference-in-differences.</p>
					<p>The result describes members as they really behaved, including those who joined late and those who cancelled.</p>
				</Part>

				<Part title="6. What has to be true">
					<p>The answer is only as good as these assumptions.</p>
					<Table head={['Assumption', 'What was checked', 'How it looks']} stack rows={[
						['The matched groups were alike before launch', 'The difference in earlier spending fell from 0.396 to 0.001 on a standard scale, where under 0.1 is usually seen as close', 'Good'],
						['Without the membership, both groups would have changed by the same amount', 'Seven tests on the months before launch', 'One warning. The overall test gave p = 0.0165. After adjusting for running seven tests, it is 0.1154'],
						['Nothing else important made people join', 'It can’t be tested. In this simulation it was built in. In a real store it might not hold', 'Unknown in real life'],
						['Nobody changed their shopping early because they expected the membership, or because others joined', 'Not tested', 'Assumed'],
					]} />
					<p>The warning does not go away because the adjusted number is higher. It is one reason the recommendation is a test and not a launch.</p>
				</Part>

				<Part title="7. Results">
					<p><b>Payments did not clearly change.</b></p>
					<Table head={['What they paid per day', 'Before', 'After', 'Change']} rows={[
						['Members', '87.5¢', '93.1¢', '+5.6¢'],
						['Matched customers', '87.4¢', '94.0¢', '+6.6¢'],
						[<><b>Difference</b></>, '', '', <><b>−1.0¢</b></>],
					]} />
					<Bars
						title="Both groups paid more, with or without a membership"
						note="How much daily payments rose after launch"
						groups={[{ rows: [['Members', 5.6, true], ['Matched customers', 6.6]] }]}
					/>
					<p>Both groups paid more after launch. The customers without a membership went up slightly more. The likely range runs from 2.3¢ less to 0.3¢ more, and includes zero (p = 0.12). Over all 457 days, that is about $4.69 less for each member, with a range from $10.62 less to $1.25 more.</p>
					<p>This does not prove that the effect is zero. It means this study can’t tell.</p>
					<p><b>Shopping did change.</b> Before discounts, members bought 13.7¢ more a day than their matches. Discounts and coins took back 14.7¢. This is why one number called “spending” would mislead: the answer depends on which spending is counted.</p>
					<p><b>By channel.</b> In stores, members paid 1.2¢ less a day (p = 0.013). Online, there was no clear change (p = 0.71). This was an extra look, not the main test, and it does not prove that the two channels differ.</p>
				</Part>

				<Part title="8. Does the answer hold up?">
					<Table head={['Check', 'What they paid, per day', 'What it says']} rows={[
						['Main answer', '−1.0¢', 'Can’t rule out zero'],
						['Stricter matching', '−1.0¢', 'Same answer'],
						['Looser matching', '−1.3¢', 'Just rules out zero (p = 0.047)'],
						['If members would have spent 1¢ less a day anyway', '0.0¢', 'The effect disappears'],
						['If members would have spent 1¢ more a day anyway', '−2.0¢', 'A clear drop'],
					]} />
					<Ranges
						title="No check shows members clearly paying more"
						note="Change in daily payments. Dot: the result. Line: its likely range"
						marks={[['3¢ less', -3], ['0', 0], ['2¢ more', 2]]}
						rows={[
							['Main answer', ...range(main), true],
							['Stricter matching', ...range(stricter)],
							['Looser matching', ...range(looser)],
							['1¢ less anyway', ...range(main, 1)],
							['1¢ more anyway', ...range(main, -1)],
						]}
					/>
					<p>The size of the effect is steady, and never clearly positive. But whether it counts as a real drop depends on the settings, so the study does not claim one.</p>
				</Part>

				<Part title="9. Was the method right?">
					<p>Because the store is simulated, it was run again with the same customers and no membership benefits. The true effect was 1.1¢ less a day. The study said 1.0¢ less.</p>
					<p>The method was also run on 40 smaller simulated stores, 20 with benefits and 20 without. Its range held the true answer in all 40. That is a good sign, but 40 is too few to promise it always will.</p>
					<p>This shows that the method works in this simulation. It does not show that it would be right in a real store.</p>
				</Part>

				<Part title="10. What this means for the business">
					<p>Across everyone who joined, the store collected $1,862,149 in membership fees, and gave back $526,482 in discounts and $339,443 in coins.</p>
					<p>It is tempting to subtract and call the rest profit. That would be wrong. It leaves out what the products cost, what it costs to run the program, and what these customers would have bought anyway.</p>
					<p>So the fees may make the membership worthwhile, or they may not. This study can’t say, because it did not measure cost.</p>
				</Part>

				<Part title="11. Limits">
					<ul>
						<li><b>The customers are simulated.</b> The size of the effect says nothing about a real store.</li>
						<li><b>Profit was not measured.</b> There are no product or running costs in the data.</li>
						<li><b>The early warning is still open.</b> The two groups may not have been on the same path before launch.</li>
						<li><b>255 members were left out,</b> because nobody was similar enough. The people most likely to join are the hardest to match.</li>
						<li><b>Members joined at different times.</b> Only 49.5% joined in the first month, so the results can’t show how the effect changes the longer someone is a member.</li>
						<li><b>The likely range is a little too narrow.</b> It does not include the uncertainty from choosing the matches.</li>
					</ul>
				</Part>

				<Part title="12. Recommendation and next steps">
					<p><b>Do not expand the membership on this evidence. Test it first.</b></p>
					<ol>
						<li><b>Agree on what success means.</b> Set the smallest gain in profit that would be worth it, before looking at any results.</li>
						<li><b>Choose at random who is offered the membership.</b> Then the two groups differ only by the offer, and matching is not needed.</li>
						<li><b>Measure profit, not spending.</b> Include fees, discounts, coins, product costs, running costs and refunds.</li>
						<li><b>Decide the size and the end date first.</b> Then nobody can stop the test early because the numbers look good.</li>
						<li><b>Compare everyone who was offered it with everyone who wasn’t,</b> including people who never joined or who cancelled.</li>
					</ol>
				</Part>

				<Part title="Links" unlisted>
					<Links items={[['Live dashboard', fanhouseLinks.dashboard], ['Code and data', fanhouseLinks.github], ['Technical write-up', fanhouseLinks.caseStudy]]} />
				</Part>
			</Report>
		</>
	);
}
