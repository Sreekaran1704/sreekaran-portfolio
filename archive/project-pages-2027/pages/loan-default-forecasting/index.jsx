import Link from 'next/link';
import Image from 'next/image';
import { FiArrowLeft, FiArrowUpRight } from 'react-icons/fi';
import PagesMetaHead from '../../../components/PagesMetaHead';
import { WorkingBoard } from '../../../components/projects/CaseBrief';
import { caseProps } from '../../../lib/caseStudy';
import ReadingTime from '../../../components/reading/ReadingTime';
import { Fold, Part, Tries } from '../../../components/projects/CaseStory';
import { Board, Chances, chances, Classic, LateLoans, Leak, TooGood, Trees } from '../../../components/projects/LoanStory';
import s from '../../../components/projects/CaseStory.module.css';
import w from '../../../components/projects/SouthwestStory.module.css';
import l from '../../../components/projects/LoanStory.module.css';

const repo = 'https://github.com/Sreekaran1704/Loan-Default';

const facts = [
	['5', 'kinds of loan'],
	['142', 'quarters of history for each one'],
	['59', 'test rounds, always guessing forward'],
	['4', 'quarters guessed in every round'],
];

// Against the same time last year, then the classic against last quarter.
const scores = [
	['All loans', '0.269', '0.601', '0.510', '0.405', '0.410', '1.022'],
	['Credit cards', '0.325', '0.770', '0.833', '0.677', '0.705', '1.001'],
	['Business', '0.236', '0.660', '0.643', '0.646', '0.651', '0.866'],
	['Mortgages', '0.348', '1.663', '1.490', '0.935', '1.081', '1.148'],
	['Commercial property', '0.135', '0.537', '0.515', '0.377', '0.394', '0.524'],
];

export default function LoanStudy({ study }) {
	const buttons = (
		<p className={s.buttons}>
			<a className="np-btn" href={repo} target="_blank" rel="noopener noreferrer">See the code <FiArrowUpRight aria-hidden="true" /></a>
		</p>
	);

	return (
		<article className={s.story}>
			<PagesMetaHead
				title="The Forecast That Was Too Good To Be True: Loan Delinquency Case Study"
				description="Two newer models against a classic loan forecast. One score came back almost perfect, because the answers had leaked into the practice. Here is what was left after the fix."
				keywords="time series forecasting, ARIMA, XGBoost, LightGBM, walk-forward backtesting, data leakage"
				image="/og/loan.png"
				imageAlt="The loan forecast that was too good to be true. A chart shows the classic model with the smallest error on all five loan series."
			/>

			<div className={s.wrap}>
				<header className={s.hero}>
					<Link href="/#projects" className={s.back}><FiArrowLeft aria-hidden="true" /> All projects</Link>
					<h1>The forecast that was too good to be <em>true</em></h1>
					<div>
						<p className={s.lede}>Can newer machine learning models beat a classic forecast at guessing how many loans will be late? One score came back almost perfect. That’s what gave it away.</p>
						<p className={w.answer}>The model had seen the answers. Once I fixed that, the classic won on all five kinds of loan.</p>
						<p className={s.role}>My own data project, August 2026. Real U.S. bank data<ReadingTime url="loan-default-forecasting" /></p>
						{buttons}
					</div>
				</header>

				<TooGood />

				<Part no="1" id="the-question" title="How many loans will be late next?">
					<LateLoans />
					<div className={l.models}>
						<div>
							<Classic />
							<div><h3>The classic</h3><p>ARIMA. It looks at the last few quarters and carries the pattern forward.</p></div>
						</div>
						<div>
							<Trees />
							<div><h3>The newer two</h3><p>XGBoost and LightGBM. They ask hundreds of small yes-or-no questions, then add up the answers.</p></div>
						</div>
					</div>
					<dl className={s.facts}>
						{facts.map(([n, what]) => <div key={n}><dt>{what}</dt><dd>{n}</dd></div>)}
					</dl>
				</Part>

				<Part no="2" id="the-leak" title="The answers were in the homework">
					<Leak />
					<ul className={w.choices}>
						<li>
							<h3>I didn’t trust the good news</h3>
							<p><strong>Why</strong> Nobody guesses late loans that well from a handful of past numbers. So I went looking for a mistake, and it was mine.</p>
						</li>
						<li>
							<h3>I cut the last few questions</h3>
							<p><strong>Why</strong> A model that guesses a year ahead practices on answers a year ahead. Near the edge, those answers were inside the test.</p>
						</li>
						<li>
							<h3>I ran everything again, and left a guard</h3>
							<p><strong>Why</strong> One fixed number isn’t enough if the rest came from the same mistake. Now a test runs on every change, so the leak can’t come back quietly.</p>
						</li>
					</ul>
				</Part>

				<Part no="3" id="scoreboard" title="The classic won all five">
					<div className={l.score5}>
						<Board />
						<div className={s.text}>
							<h3>It wasn’t close</h3>
							<p>The classic missed by about a quarter as much as the simple guess. On mortgages, the newer models did <strong>worse</strong> than the simple guess.</p>
							<h3 style={{ marginTop: '2rem' }}>Could it be luck?</h3>
							<p>I compared them head to head 40 times. All 40 leaned toward the classic, and in 27 the gap was bigger than luck would usually explain.</p>
						</div>
					</div>
				</Part>

				<Part no="4" id="every-chance" title="Then I gave the losers every chance">
					<Tries title="Was it a fair fight?" label="Five checks on the result" noun="Check" steps={chances} picture={(at) => <Chances at={at} />} />
				</Part>

				<Part no="5" id="lesson" title="What I’d take from this">
					<div className={w.verdict}>
						<div className={s.text}>
							<p className={w.big}>When a score looks too good, <em>go looking.</em></p>
							<p>I’d use the classic here. It missed by less, and its ranges could be trusted.</p>
							<p>Next, I’d give the models something new to learn from, like unemployment, instead of more settings to tune.</p>
							{buttons}
						</div>
						<ul className={w.cant}>
							<li><strong>This isn’t “newer models are bad”.</strong> They had 142 quarters to learn from. With more data, they might win.</li>
							<li><strong>I can’t say exactly why they lost.</strong> I can see what they leaned on. That doesn’t prove the reason.</li>
							<li><strong>They only saw past loan numbers.</strong> No jobs, no interest rates, no house prices.</li>
							<li><strong>40 comparisons is a lot.</strong> Run that many and a few will look real by luck. I didn’t correct for that.</li>
						</ul>
					</div>
				</Part>

				<section className={s.notebook} aria-labelledby="notebook">
					<h2 id="notebook">The notebook</h2>
					<p>That was the story. Here’s all the work behind it, if you’d like a second look.</p>
					<Fold label="Every score">
						<p>These are MASE scores: the model’s average miss divided by a simple guess’s. Below 1 beats the guess. The last column tests ARIMA against “same as last quarter”.</p>
						<div className="fh-table-wrap">
							<table className="fh-table">
								<thead><tr>{['Loan', 'ARIMA', 'XGBoost', 'LightGBM', 'XGBoost, pooled', 'LightGBM, pooled', 'ARIMA vs. last quarter'].map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
								<tbody>{scores.map(([name, classic, ...rest]) => <tr key={name}><td>{name}</td><td><strong>{classic}</strong></td>{rest.map((v, i) => <td key={i}>{v}</td>)}</tr>)}</tbody>
							</table>
						</div>
					</Fold>
					<Fold label="The data and the method">
						<ul className={l.list}>
							<li><strong>Data:</strong> five quarterly delinquency series from FRED, January 1991 to April 2026, 142 quarters each.</li>
							<li><strong>Testing:</strong> a walk-forward backtest. Start with 80 quarters, guess the next four, add one quarter, and repeat for 59 rounds.</li>
							<li><strong>ARIMA:</strong> five candidate orders for each loan, picked by AIC.</li>
							<li><strong>Newer models:</strong> one model for each step ahead, fed the values from 1, 2, 3, 4 and 8 quarters ago, plus a four-quarter average and spread.</li>
							<li><strong>Head to head:</strong> Diebold-Mariano tests with a small-sample correction. 27 of 40 had p &lt; 0.05: ten of ten at one quarter ahead, four of ten at four.</li>
							<li><strong>Ranges:</strong> ARIMA’s own 95% intervals held 98 to 100% of the time. The newer models’ conformal ones held 75 to 83%.</li>
							<li><strong>What they leaned on:</strong> last quarter’s value carried 47 to 59% of total SHAP importance.</li>
						</ul>
					</Fold>
					<Fold label="The leak, exactly">
						<p>For a model that guesses <code>h</code> quarters ahead, the last <code>h</code> practice rows had targets inside that round’s test window. The code only blanked missing targets at the end of the whole series, not at the edge of each round.</p>
						<p>I noticed when tuning took XGBoost on all loans from 0.18 to 0.025 after five tries. The fix drops any practice row whose target falls past the cutoff. With the leak closed and all 20 tries, the score on the held-back rounds was 0.622. That’s the last 18 of the 59 rounds, so it differs a little from the 0.601 in the table.</p>
					</Fold>
					<Fold label="Two charts from the project">
						<figure className="fh-image-figure">
							<Image src="/images/loan-forecast-1.jpg" alt="Loan delinquency rate by category, 1991 to 2026, with recession bands" width={2200} height={1240} sizes="(min-width: 1280px) 1176px, 100vw" />
							<figcaption>All five kinds of loan, 1991 to 2026. The shaded bands are recessions.</figcaption>
						</figure>
						<figure className="fh-image-figure">
							<Image src="/images/loan-forecast-3.jpg" alt="All loans, one quarter ahead: ARIMA’s range beside XGBoost’s" width={2600} height={1120} sizes="(min-width: 1280px) 1176px, 100vw" />
							<figcaption>All loans, guessed one quarter ahead. ARIMA is on the left, XGBoost on the right.</figcaption>
						</figure>
					</Fold>
					<Fold label="Ideas I kept, changed and cut"><WorkingBoard study={study} /></Fold>
					<Fold label="Longer versions">
						<ul className={l.list}>
							<li><Link href="/projects/loan-default-forecasting/desk-story">The bank desk, told as a short story</Link></li>
							<li><Link href="/projects/loan-default-forecasting/technical">The technical write-up</Link></li>
						</ul>
					</Fold>
				</section>

				<p style={{ margin: '2.5rem 0 0' }}><Link href="/#projects" className={s.back}><FiArrowLeft aria-hidden="true" /> All projects</Link></p>
			</div>
		</article>
	);
}

export const getStaticProps = caseProps('loan-default-forecasting');
