import Link from 'next/link';
import { FiArrowLeft, FiArrowUpRight } from 'react-icons/fi';
import PagesMetaHead from '../../../components/PagesMetaHead';
import { WorkingBoard } from '../../../components/projects/CaseBrief';
import { caseProps } from '../../../lib/caseStudy';
import { fanhouseLinks } from '../../../data/fanhouseStudy';
import ReadingTime from '../../../components/reading/ReadingTime';
import { OutcomeChart, SelectionChart, SensitivityChart } from '../../../components/projects/FanhouseCharts';
import { Fold, Part, Tries } from '../../../components/projects/CaseStory';
import { BeforeAfter, checks, Coins, Receipt, TenOff, Tests, Ticket, Twins } from '../../../components/projects/FanhouseStory';
import s from '../../../components/projects/CaseStory.module.css';
import w from '../../../components/projects/SouthwestStory.module.css';
import f from '../../../components/projects/FanhouseStory.module.css';

const facts = [
	['40,000', 'made-up customers'],
	['573,352', 'purchases over two years'],
	['12,408', 'customers who joined'],
	['12,153', 'of them matched with a twin'],
];

export default function FanhouseStudy({ study }) {
	const buttons = (
		<p className={s.buttons}>
			<a className="np-btn" href={fanhouseLinks.dashboard} target="_blank" rel="noopener noreferrer">Explore the live dashboard <FiArrowUpRight aria-hidden="true" /></a>
			<a className="np-btn is-get" href={fanhouseLinks.github} target="_blank" rel="noopener noreferrer">See the code <FiArrowUpRight aria-hidden="true" /></a>
		</p>
	);

	return (
		<article className={s.story}>
			<PagesMetaHead
				title="Members Spent More. Was It the Membership? | FanHouse"
				description="Members spent 22.3% more, and it looked like a win. But they already spent 40.6% more before the membership existed. A matched difference-in-differences study on synthetic data."
				keywords="synthetic data, causal inference, matching, difference-in-differences"
				image="/og/fanhouse.png"
				imageAlt="Members spent more. Was it the membership? FanHouse, a study on synthetic data. What they bought went up; what they paid, I can’t tell."
			/>

			<div className={s.wrap}>
				<header className={s.hero}>
					<Link href="/#projects" className={s.back}><FiArrowLeft aria-hidden="true" /> All projects</Link>
					<h1>Members spent more. Was it the <em>membership?</em></h1>
					<div>
						<p className={s.lede}>A store sells a membership. Its members spend 22.3% more than everyone else. It looks like a win. It isn’t that simple.</p>
						<p className={w.answer}>They took home more. I couldn’t show that they paid more.</p>
						<p className={s.role}>My own data project, September 2026. The store and its customers are made up, so I could check my answer<ReadingTime url="fanhouse-membership-analysis" /></p>
						{buttons}
					</div>
				</header>

				<BeforeAfter />

				<Part no="1" id="the-deal" title="A deal that big spenders love">
					<ul className={f.perks}>
						<li><Ticket /><div><h3>You pay to join</h3><p>$99 a year, or $9.99 a month.</p></div></li>
						<li><TenOff /><div><h3>You pay less</h3><p>10% off everything you buy.</p></div></li>
						<li><Coins /><div><h3>You get some back</h3><p>Coins worth 10%, to spend next time.</p></div></li>
					</ul>
					<div className={f.two}>
						<div className={s.text}>
							<h3>Why the first number misleads</h3>
							<p>Nobody was picked to join. People chose to, and the more you shop, the more a discount is worth. So members were always going to look like better customers.</p>
						</div>
						<div className={s.text}>
							<h3>Why I made the customers up</h3>
							<p>With real shoppers, nobody knows what they would have done without the membership. I built the store myself, so I could run it both ways and mark my own work.</p>
						</div>
					</div>
					<dl className={s.facts}>
						{facts.map(([n, what]) => <div key={n}><dt>{what}</dt><dd>{n}</dd></div>)}
					</dl>
				</Part>

				<Part no="2" id="twins" title="So I found each member a twin">
					<div className={f.pair}>
						<Twins />
						<div className={s.text}>
							<h3>They started in the same place</h3>
							<p>A twin is someone who shopped just like the member, but never joined. Before the membership, both paid about 87¢ a day.</p>
							<p>Then both went up. <strong>The twins went up slightly more,</strong> and they had no membership at all.</p>
						</div>
					</div>
					<ul className={w.choices}>
						<li>
							<h3>Same habits, before anyone joined</h3>
							<p><strong>Why</strong> I matched on what they spent, how often, how long they’d been customers, their region, and whether they shopped online. That way I compare like with like.</p>
						</li>
						<li>
							<h3>One twin each, used once</h3>
							<p><strong>Why</strong> If one twin stood in for ten members, one odd shopper could swing the answer. 255 members had no good twin left, so I left them out.</p>
						</li>
						<li>
							<h3>I compared the change, not the total</h3>
							<p><strong>Why</strong> Everyone’s spending went up over time. What matters is whether members went up more than their twins did.</p>
						</li>
					</ul>
				</Part>

				<Part no="3" id="receipt" title="More in the bag. More in the till?">
					<div className={f.till}>
						<Receipt />
						<div className={s.text}>
							<h3>“Spending” was two different things</h3>
							<p>At full price, members took home 13.7¢ more each day than their twins. That part is clear.</p>
							<p>But the discounts and coins took about that much off the bill. What they paid moved by a cent, and it could easily be zero.</p>
							<h3 style={{ marginTop: '2rem' }}>Why I split it</h3>
							<p>If I had kept one number called “spending”, I could have reported a win or a loss, just by choosing which one to count. So I show both.</p>
							<p className={s.small}>Membership fees are counted separately. None of this is profit.</p>
						</div>
					</div>
				</Part>

				<Part no="4" id="break-it" title="I tried to break my own answer">
					<Tries title="Did they pay less?" label="Five checks on the answer" noun="Check" steps={checks} picture={(at) => <Tests at={at} />} />
				</Part>

				<Part no="5" id="next" title="What I’d tell the store">
					<div className={w.verdict}>
						<div className={s.text}>
							<p className={w.big}>Members spending more isn’t reason enough to grow it. <em style={{ whiteSpace: 'nowrap' }}>I’d test it first.</em></p>
							<p>Offer the membership to customers at random, then measure profit. That’s the test I’d run before anyone decides.</p>
							<p>I now ask this about every good number: how much of it does the business get to keep?</p>
							{buttons}
						</div>
						<ul className={w.cant}>
							<li><strong>These customers aren’t real.</strong> I set members to buy a little more, so finding that only shows my method works. A real store would be messier.</li>
							<li><strong>A twin isn’t a copy.</strong> I could only match on what I could measure.</li>
							<li><strong>“Can’t tell” isn’t “no change”.</strong> The true number could be a small loss or a small gain.</li>
							<li><strong>It isn’t profit.</strong> What the products cost, and what it costs to run the store, aren’t in here.</li>
						</ul>
					</div>
				</Part>

				<section className={s.notebook} aria-labelledby="notebook">
					<h2 id="notebook">The notebook</h2>
					<p>That was the story. Here’s all the work behind it, if you’d like a second look.</p>
					<Fold label="Three charts you can explore"><SelectionChart /><OutcomeChart /><SensitivityChart /></Fold>
					<Fold label="The data and the method">
						<ul className="fh-plain-list">
							<li><strong>Data:</strong> 40,000 synthetic customers and 573,352 transactions, January 1, 2024 to December 31, 2025. The membership opens on October 1, 2024, which gives 274 days before and 457 after.</li>
							<li><strong>What I built in:</strong> while a membership is active, purchases are 8% more frequent, and baskets are 6% bigger in store and 12% bigger online. These are my settings, not findings.</li>
							<li><strong>Matching:</strong> a logistic propensity model on spending, purchase count, tenure, region and channel before launch. One to one, without replacement, caliper 0.03. It kept 12,153 of 12,408 adopters.</li>
							<li><strong>Balance:</strong> the standardized difference in earlier spending fell from 0.396 to 0.001.</li>
							<li><strong>Estimate:</strong> difference-in-differences within the matched pairs. Matching and comparing are two steps of one design, not two separate proofs.</li>
							<li><strong>Net payments:</strong> −$0.0103 a day, 95% interval −$0.0232 to +$0.0027, p = 0.1216. Over all 457 days, that’s about −$4.69 a member, between −$10.62 and +$1.25.</li>
							<li><strong>Value before discounts:</strong> +$0.1367 a day, 95% interval +$0.1226 to +$0.1509.</li>
							<li><strong>Discounts and coins on the receipt:</strong> the difference between those two, about $0.147 a day.</li>
						</ul>
					</Fold>
					<Fold label="The warnings I kept">
						<ul className="fh-plain-list">
							<li><strong>Before launch:</strong> one joint test of the earlier months gave p = 0.0165, or 0.1154 after a Holm adjustment for seven tests. The adjustment doesn’t make the worry go away.</li>
							<li><strong>Looser matching:</strong> at a caliper of 0.10, the payment result gives p = 0.0467. At my default it gives 0.1216.</li>
							<li><strong>Joining dates:</strong> only 49.5% of adopters joined in the launch month, so the month-by-month path mixes new and older members.</li>
							<li><strong>The 40 smaller stores:</strong> 20 with the benefits and 20 without, 4,000 customers each. The interval held the truth in all 40. That’s a good sign, but too few to promise it always will.</li>
						</ul>
					</Fold>
					<Fold label="Ideas I kept, changed and cut"><WorkingBoard study={study} /></Fold>
					<Fold label="Longer versions">
						<ul className="fh-plain-list">
							<li><Link href="/projects/fanhouse-membership-analysis/data-story">The data story</Link></li>
							<li><Link href="/projects/fanhouse-membership-analysis/technical">The technical write-up</Link></li>
							<li><a href={fanhouseLinks.caseStudy} target="_blank" rel="noopener noreferrer">The complete case study on GitHub</a></li>
						</ul>
					</Fold>
				</section>

				<p style={{ margin: '2.5rem 0 0' }}><Link href="/#projects" className={s.back}><FiArrowLeft aria-hidden="true" /> All projects</Link></p>
			</div>
		</article>
	);
}

export const getStaticProps = caseProps('fanhouse-membership-analysis');
