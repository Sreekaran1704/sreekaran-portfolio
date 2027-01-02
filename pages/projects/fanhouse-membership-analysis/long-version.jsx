import { Bars, Ranges } from '../../../components/projects/LightCharts';
import { Fold, Ideas, Lines, LongStory, Part, Points, Table } from '../../../components/projects/LightStory';
import numbers from '../../../data/fanhouseCharts.json';
import { storyProps } from '../../../lib/lightStory';

const { before, after } = numbers.selection;
const [stricter, , main, looser] = numbers.calipers;
const cents = (value) => `${(value * 100).toFixed(1)}¢`;
const signed = (value) => `${Math.abs(value).toFixed(1)}¢ ${value < 0 ? 'less' : 'more'}`;
// Dollars to cents. `shift` is what members' spending is assumed to have done anyway, taken back out.
const range = (name, run, shift = 0, first) => { const [mid, low, high] = [run.estimate, run.ci_low, run.ci_high].map((value) => value * 100 + shift); return [name, mid, Math.abs(mid) < 0.05 ? 'No change' : signed(mid), low, high, first]; };

// The standard order for a business causal study. The words began in design/FANHOUSE-CASE-STUDY.md.
export default function FanhouseLong({ story, board }) {
	return (
		<LongStory
			story={story}
			title="Does the FanHouse Membership Make Customers Pay More? The Full Causal Study"
			description="A causal case study on a simulated store: the business question, data, method, assumptions, results, checks, limits and recommendation."
			intro="The full causal case study: did the membership make customers pay more? FanHouse is a made-up store, and its customers and sales are simulated. About five minutes to read."
			opening={<Bars title="The gap was there before the membership" note="What each customer paid per day, on average" rows={[
					['Before: later joined', before.members * 100, cents(before.members), true], ['Before: everyone else', before.controls * 100, cents(before.controls)],
					['After: members', after.members * 100, cents(after.members), true], ['After: everyone else', after.controls * 100, cents(after.controls)],
				]} />}
		>
			<Part title="Summary">
				<Points list={[
					['The question', 'Did the paid membership cause customers to pay the store more than they would have without it?'],
					['The answer', 'The study doesn’t show that it did. Members bought more, but discounts and coins used up the gain.'],
					['What to do', 'Don’t expand it because members spend more. Test it on people picked at random first, and judge it on profit.'],
				]} />
				<Table head={['Per customer, per day', 'Result', 'Likely range (95%)']} rows={[
					['What members paid', '1.0¢ less', '2.3¢ less to 0.3¢ more'],
					['What they bought, before discounts', '13.7¢ more', '12.3¢ to 15.1¢ more'],
					['Profit', 'Not measured', '–'],
				]} />
				<p className="note">When the likely range includes zero, the study can’t say whether the number went up, went down or stayed the same.</p>
			</Part>

			<Part title="The business question">
				<p>FanHouse launched a paid membership on October 1, 2024. It costs $99 a year or $9.99 a month. Members get 10% off, and coins worth 10% of what they spend to use later. Joining is a choice.</p>
				<p>After launch, members spent 96¢ a day and everyone else spent 78.5¢. That’s 22.3% more, and it’s easy to read as success. So should the store expand it?</p>
			</Part>

			<Part title="Why the easy comparison is wrong">
				<p>People who already shop a lot gain the most from a discount, so they’re the ones who join. Before there was anything to join, future members already spent 40.6% more.</p>
				<p>That comparison tells you who joins. It doesn’t tell you what the membership does.</p>
			</Part>

			<Part title="What I set out to measure">
				<Table head={['Piece', 'In this study']} rows={[
					['The change', 'Joining the paid membership'],
					['Who it’s about', 'The customers who joined, as they really behaved, including late joiners and people who canceled'],
					['The main outcome', 'What each customer paid per day for products, after discounts and coins'],
					['The second outcome', 'The value of what they bought before discounts. It shows whether shopping changed, even if payments didn’t.'],
					['The effect', 'How much members’ payments changed, compared with never joining'],
				]} />
				<p>People who bought nothing count as zero, so nobody is dropped for shopping less. Membership fees are counted separately.</p>
			</Part>

			<Part title="The data">
				<Table head={['What', 'How much']} rows={[
					['Customers', '40,000'], ['Purchases', '573,352'], ['Period', 'January 2024 to December 2025: 274 days before launch, 457 after'], ['Customers who joined', '12,408, or 31%'],
				]} />
				<p>I made the store up for a reason. With real customers, nobody can see what members would have done without the membership. Here I can run the same customers again without it, and check my answer against the truth.</p>
			</Part>

			<Part title="The method">
				<Points across={2} list={[
					['First, give each member a twin', 'Someone who shopped the same way before launch, and never joined. 12,153 of the 12,408 members got one.'],
					['Then compare the change', 'How much did the member’s spending change, and how much did the twin’s? A busy season lifts both, so it cancels out.'],
				]} />
				<Fold title="The method, exactly">
					<Lines list={[
						['Matching:', 'propensity scores from daily spending, number of purchases, time as a customer, region and whether they shopped online. One to one, and each non-member is used once.'],
						['Left out:', '255 members who had nobody similar enough.'],
						['Estimate:', 'difference-in-differences on the matched pairs. It’s the effect on the people who joined (ATT).'],
					]} />
				</Fold>
			</Part>

			<Part title="What has to be true">
				<Table head={['Assumption', 'What I checked', 'How it looks']} rows={[
					['The twins were alike before launch', 'The difference in earlier spending fell from 0.396 to 0.001 on a standard scale. Under 0.1 is usually seen as close.', 'Good'],
					['Without the membership, both would have changed by the same amount', 'Seven tests on the months before launch. Together they gave p = 0.0165, or 0.1154 after adjusting for running seven.', 'One warning'],
					['Nothing else important made people join', 'It can’t be tested. In this store I built it in. In a real one it might not hold.', 'Unknown in real life'],
					['Nobody shopped differently early, or because others joined', 'Not tested', 'Assumed'],
				]} />
				<p>The warning doesn’t go away because the adjusted number is higher. It’s one reason I recommend a test and not a launch.</p>
			</Part>

			<Part title="Results">
				<p><b>Payments didn’t clearly change.</b> Both groups paid more after launch, and the twins without a membership went up slightly more.</p>
				<Table head={['Paid per day', 'Before', 'After', 'Change']} rows={[['Members', '87.5¢', '93.1¢', '+5.6¢'], ['Their twins', '87.4¢', '94.0¢', '+6.6¢'], ['Difference', '', '', '−1.0¢']]} />
				<p>The likely range runs from 2.3¢ less to 0.3¢ more (p = 0.12). That doesn’t prove the effect is zero. It means this study can’t tell.</p>
				<Fold title="Shopping did change">
					<p>Before discounts, members bought 13.7¢ more a day than their twins. Discounts and coins took back 14.7¢. So one number called “spending” would mislead: the answer depends on which spending you count.</p>
				</Fold>
				<Fold title="Stores and online, looked at separately">
					<p>In stores, members paid 1.2¢ less a day (p = 0.013). Online, there was no clear change (p = 0.71). This was an extra look, not the main test, and it doesn’t prove the two differ.</p>
				</Fold>
				<Fold title="What it adds up to">
					<p>Over all 457 days, it’s about $4.69 less for each member, with a range from $10.62 less to $1.25 more.</p>
					<p>Across everyone who joined, the store collected $1,862,149 in fees, and gave back $526,482 in discounts and $339,443 in coins. It’s tempting to call the rest profit. It isn’t: that leaves out what the products cost, what the program costs to run, and what these customers would have bought anyway.</p>
				</Fold>
			</Part>

			<Part title="Does the answer hold up?">
				<Ranges title="No check shows members clearly paying more" note="Change in daily payments. Dot: the result. Line: its likely range." from={-4} to={2} marks={[['3¢ less', -3], ['0', 0], ['2¢ more', 2]]} rows={[
					range('Main answer', main, 0, true), range('Stricter matching', stricter), range('Looser matching', looser), range('If they’d have spent 1¢ less anyway', main, 1), range('If they’d have spent 1¢ more anyway', main, -1),
				]} />
				<p>The size is steady, and never clearly positive. Whether it counts as a real drop depends on the settings: with looser matching it just does (p = 0.047). So I don’t claim one.</p>
				<Fold title="Was the method right? I could check">
					<p>I ran the same store again with no membership benefits. The true effect was 1.1¢ less a day. My study said 1.0¢ less.</p>
					<p>I also ran it on 40 smaller made-up stores, 20 with benefits and 20 without. Its range held the true answer in all 40. That’s a good sign, but it only shows that the method works in this simulation.</p>
				</Fold>
			</Part>

			<Part title="Limits">
				<Lines list={[
					['The customers are simulated.', 'The size of the effect says nothing about a real store.'],
					['Profit wasn’t measured.', 'There are no product or running costs in the data.'],
					['The early warning is still open.', 'The two groups may not have been on the same path before launch.'],
					['255 members were left out.', 'The people most likely to join are the hardest to match.'],
				]} />
				<Fold title="Two smaller ones">
					<Lines list={[
						['People joined at different times.', 'Only 49.5% joined in the first month, so I can’t show how the effect changes the longer someone is a member.'],
						['The likely range is a little too narrow.', 'It doesn’t include the uncertainty from choosing the matches.'],
					]} />
				</Fold>
			</Part>

			<Part title="What I’d recommend">
				<p><b>Don’t expand the membership on this evidence. Test it first.</b></p>
				<ol>
					<li><b>Agree on what success means.</b> Set the smallest gain in profit that’s worth it, before looking at results.</li>
					<li><b>Choose at random who is offered it.</b> Then the two groups differ only by the offer, and nobody needs a twin.</li>
					<li><b>Measure profit, not spending.</b> Count fees, discounts, coins, product costs, running costs and refunds.</li>
					<li><b>Fix the size and the end date first.</b> Then nobody can stop early because the numbers look good.</li>
					<li><b>Compare everyone who was offered it with everyone who wasn’t,</b> including people who never joined.</li>
				</ol>
				<Ideas board={board} />
			</Part>
		</LongStory>
	);
}

export const getStaticProps = storyProps('fanhouse-membership-analysis');
