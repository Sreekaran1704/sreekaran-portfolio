import { Bars, Line, Ranges } from '../../../components/projects/LightCharts';
import { Fold, Ideas, Lines, LongStory, Part, Pictures, Points, Table } from '../../../components/projects/LightStory';
import { storyProps } from '../../../lib/lightStory';

// FRED series DRALACBS, every quarter from January 1991 to April 2026.
const LATE = [6.05, 6.11, 5.93, 5.78, 5.51, 5.37, 5.16, 4.8, 4.47, 4.16, 3.83, 3.36, 3.14, 2.86, 2.65, 2.51, 2.52, 2.49, 2.49, 2.46, 2.42, 2.46, 2.42, 2.39, 2.36, 2.3, 2.24, 2.23, 2.21, 2.16, 2.15, 2.17, 2.16, 2.13, 2.16, 2.02, 2.05, 2.12, 2.17, 2.31, 2.39, 2.53, 2.69, 2.68, 2.68, 2.68, 2.61, 2.52, 2.48, 2.37, 2.17, 2.1, 1.91, 1.81, 1.72, 1.62, 1.58, 1.56, 1.55, 1.53, 1.5, 1.51, 1.58, 1.69, 1.73, 1.86, 2.13, 2.47, 2.86, 3.3, 3.7, 4.7, 5.59, 6.33, 6.88, 7.25, 7.35, 7.16, 6.85, 6.34, 6.16, 5.93, 5.66, 5.42, 5.24, 5.09, 5.0, 4.62, 4.37, 4.11, 3.74, 3.49, 3.28, 3.06, 2.88, 2.68, 2.47, 2.37, 2.26, 2.17, 2.16, 2.13, 2.05, 2.01, 1.92, 1.83, 1.81, 1.77, 1.7, 1.64, 1.58, 1.51, 1.52, 1.49, 1.45, 1.41, 1.49, 1.53, 1.58, 1.57, 1.46, 1.35, 1.28, 1.25, 1.23, 1.22, 1.19, 1.19, 1.2, 1.25, 1.33, 1.37, 1.42, 1.48, 1.5, 1.5, 1.51, 1.49, 1.46, 1.46, 1.45, 1.42];
const names = LATE.map((_, i) => `${['January', 'April', 'July', 'October'][i % 4]} ${1991 + Math.floor(i / 4)}`);

// The standard order for a forecasting study. Scores are from docs/phase2_modeling.md, docs/phase3_ml.md and docs/refactor_writeup.md in the Loan-Default repo.
export default function LoanLong({ story, board }) {
	return (
		<LongStory
			story={story}
			title="How Many Bank Loans Will Run Late? The Full Forecasting Study"
			description="One classic forecast against two newer models on five kinds of U.S. bank loan: the data, the test, the leak I found, the results and what they can’t show."
			intro="The full forecasting case study: one classic method, two newer ones, and the mistake that almost fooled me. About three minutes to read."
			opening={<Bars title="One score was too good to be true" note="How far XGBoost missed on all loans, next to the simple guess" most={100} rows={[['Before tuning', 18, '18%'], ['After five rounds of tuning', 2.5, '2.5%'], ['After I fixed the mistake', 62.2, '62%', true]]} />}
		>
			<Part title="Summary">
				<Points list={[
					['The question', 'Can newer machine learning models beat a classic method at guessing how many bank loans will run late?'],
					['The answer', 'Not here. The classic missed by less on all five kinds of loan.'],
					['The catch', 'One early score said the opposite. It was too good, and it was my mistake. I fixed it and ran everything again.'],
				]} />
			</Part>

			<Part title="The question">
				<p>Every three months, U.S. banks report what share of their loans are late. A bank that can see the next few reports coming can set money aside before it needs to.</p>
				<Line title="How many loans were late" note="Share of all U.S. bank loans, every quarter" label="Share of all U.S. bank loans that were late, by quarter" values={LATE} names={names} say={(value) => `${value.toFixed(2)}%`} from={0} to={8} years={[['1991', 0], ['2000', 36], ['2010', 76], ['2020', 116]]} />
				<p>It peaked at 7.35% in early 2010, and was 1.42% in spring 2026.</p>
			</Part>

			<Part title="The data">
				<Table head={['What', 'How much']} rows={[
					['Kinds of loan', 'Five: all loans, credit cards, business, mortgages and commercial property'],
					['History', '142 quarters for each, January 1991 to April 2026'],
					['Source', 'FRED, the Federal Reserve’s public data'],
				]} />
				<p>142 numbers is very little to learn from. That turns out to matter.</p>
				<Fold title="What the history looks like">
					<p>In every series, the long trend matters far more than the season. The swings get much bigger around 2008 to 2010 and in 2020, so a fixed margin of error would be wrong in the years that count most.</p>
					<Pictures list={[['/images/loan-forecast-1.jpg', 'Share of late loans for all five kinds of loan, 1991 to 2026, with recessions shaded', 'All five kinds of loan, 1991 to 2026. The shaded bands are recessions.', 2200, 1240]]} across={1} />
				</Fold>
			</Part>

			<Part title="The models">
				<Points across={2} list={[
					['The classic', 'ARIMA. It looks at the last few quarters and carries the pattern forward.'],
					['The newer two', 'XGBoost and LightGBM. They ask hundreds of small yes-or-no questions, then add up the answers.'],
				]} />
				<Fold title="How each one was set up">
					<Lines list={[
						['ARIMA:', 'five candidate settings for each loan, picked by AIC.'],
						['XGBoost and LightGBM:', 'one model for each step ahead, fed the values from 1, 2, 3, 4 and 8 quarters ago, plus a four-quarter average and spread.'],
					]} />
				</Fold>
			</Part>

			<Part title="The test">
				<p>I covered the end of the chart with my hand. The model sees the past and guesses the next four quarters. Then I lift my hand, measure the miss, move one quarter on and do it again. 59 times, always guessing forward.</p>
				<p>Every miss is compared with a simple guess: “same as this time last year”. That guess counts as 100%. Lower is better.</p>
			</Part>

			<Part title="The mistake">
				<p>After five rounds of tuning, one model missed by only 2.5% of what the simple guess did. Nobody guesses late loans that well, so I went looking. With the mistake fixed, it missed by 62%.</p>
				<p>The answers had slipped into the practice questions. I fixed it, ran everything again, and added a test that fails if it ever comes back.</p>
				<Fold title="The leak, exactly">
					<p>A model that guesses a year ahead practices on answers a year ahead. Near the edge of each round, those answers were inside the test. My code only blanked missing answers at the end of the whole series, not at the edge of each round.</p>
					<p>The fix drops any practice row whose answer falls past the cutoff. The first score, 18%, had the leak too. The 62% is from the 18 rounds held back during tuning, so it differs a little from the 60% below.</p>
				</Fold>
			</Part>

			<Part title="Results">
				<p><b>The classic won on all five.</b> On mortgages, the newer models did worse than the simple guess.</p>
				<Table head={['How far each missed', 'Classic', 'XGBoost', 'LightGBM']} rows={[
					['All loans', '27%', '60%', '51%'], ['Credit cards', '33%', '77%', '83%'], ['Business', '24%', '66%', '64%'], ['Mortgages', '35%', '166%', '149%'], ['Commercial property', '14%', '54%', '52%'],
				]} />
				<Fold title="Could it be luck?">
					<p>I compared them head to head 40 times. All 40 leaned toward the classic, and in 27 the gap was bigger than luck would usually explain (Diebold-Mariano, p under 0.05). It was clearest one quarter ahead, and faded further out. I didn’t correct for running 40 tests.</p>
				</Fold>
			</Part>

			<Part title="Was it a fair fight?">
				<p>I gave the newer models every chance I could think of.</p>
				<Table head={['What I tried', 'What happened']} rows={[
					['Let them learn from all five loans together', 'It helped in nine of ten cases. They still lost on every loan.'],
					['Tuned their settings, 20 rounds each', 'It helped four times and hurt six.'],
					['Looked at what they had learned', 'Mostly one thing: last quarter’s number carried 47 to 59% of the weight.'],
				]} />
				<p>Then I was hard on the winner too. Against an even lazier guess, “same as last quarter”, the classic was about equal or worse on three of the five.</p>
				<Ranges title="The classic against “same as last quarter”" note="Left of the line, it beats the lazy guess" from={-76} to={30} marks={[['Half the miss', -50], ['Equal', 0]]} rows={[['Commercial property', -47.6, '52%', undefined, undefined, true], ['Business', -13.4, '87%', undefined, undefined, true], ['Credit cards', 0.1, '100%'], ['All loans', 2.2, '102%'], ['Mortgages', 14.8, '115%']]} />
				<Fold title="Every score">
					<p>These are MASE scores: the model’s average miss divided by the simple guess’s. “Pooled” learned from all five loans. The last column of the second table is ARIMA against last quarter’s number.</p>
					<Table head={['Loan', 'ARIMA', 'XGBoost', 'LightGBM']} rows={[['All loans', '0.269', '0.601', '0.510'], ['Credit cards', '0.325', '0.770', '0.833'], ['Business', '0.236', '0.660', '0.643'], ['Mortgages', '0.348', '1.663', '1.490'], ['Commercial property', '0.135', '0.537', '0.515']]} />
					<Table head={['Loan', 'XGBoost, pooled', 'LightGBM, pooled', 'ARIMA vs. last quarter']} rows={[['All loans', '0.405', '0.410', '1.022'], ['Credit cards', '0.677', '0.705', '1.001'], ['Business', '0.646', '0.651', '0.866'], ['Mortgages', '0.935', '1.081', '1.148'], ['Commercial property', '0.377', '0.394', '0.524']]} />
				</Fold>
				<Fold title="How sure was each model?">
					<p>A bank plans around the range, not only the guess. Each model promised a range that holds the real number 95% of the time. The classic’s held 98 to 100%. The newer two’s held 75 to 83%.</p>
					<Pictures list={[['/images/loan-forecast-3.jpg', 'All loans, one quarter ahead: the classic’s range beside XGBoost’s', 'All loans, guessed one quarter ahead. The classic is on the left, XGBoost on the right.', 2600, 1120]]} across={1} />
				</Fold>
			</Part>

			<Part title="Limits and what’s next">
				<Lines list={[
					['This isn’t “newer models are bad”.', 'They had 142 quarters to learn from. With more data, they might win.'],
					['I can’t say exactly why they lost.', 'I can see what they leaned on. That doesn’t prove the reason.'],
					['They only saw past loan numbers.', 'No jobs, no interest rates, no house prices.'],
				]} />
				<p>I’d use the classic here. It missed by less, and its ranges could be trusted. Next, I’d give the models something new to learn from, like unemployment, instead of more settings to tune.</p>
				<Ideas board={board} />
			</Part>
		</LongStory>
	);
}

export const getStaticProps = storyProps('loan-default-forecasting');
