import { Bars } from '../../../components/projects/LightCharts';
import { Fold, Formula, Lines, LongStory, Part, Pictures, Points, Table } from '../../../components/projects/LightStory';
import { storyProps } from '../../../lib/lightStory';

const LONG = '/projects/loan-default-forecasting/long-version';

// The loan study for people who forecast for a living, in the same frame as the long version.
// Scores are from docs/phase1_eda.md, docs/phase2_modeling.md, docs/phase3_ml.md and docs/refactor_writeup.md in the Loan-Default repo.
export default function LoanTechnical({ story }) {
	const page = {
		...story,
		credits: [['What it is', 'The technical write-up'], ['Data', 'Five FRED series, 142 quarters each, 1991 to 2026'], ['Test', 'Walk-forward, 59 folds per series, four quarters ahead'], ['Code', '23 passing tests, all public']],
		app: ['See the code', 'https://github.com/Sreekaran1704/Loan-Default'],
		more: [['The same study in plain words', LONG]],
		meta: {
			...story.meta,
			keywords: 'time series forecasting, ARIMA, XGBoost, LightGBM, walk-forward backtesting, Diebold-Mariano, SHAP, portfolio project',
			imageAlt: 'The loan forecast that was too good to be true. A chart shows the classic model with the smallest error on all five loan series.',
		},
	};
	return (
		<LongStory
			story={page}
			heading="ARIMA vs. XGBoost vs. LightGBM"
			back={[LONG, 'Back to the plain version']}
			other={[LONG, 'The plain version']}
			title="ARIMA vs. XGBoost vs. LightGBM: Technical Write-Up"
			description="Full methodology: ARIMA order search, walk-forward backtesting, a caught-and-fixed data leak, Diebold-Mariano tests, conformal prediction intervals, and SHAP."
			intro="The full method behind the loan study: the same walk-forward backtest for every model, a data leak caught before any result was trusted, and a significance test on what was left."
			opening={<Bars title="How far each model missed on all loans" note="Error next to the seasonal naive guess, which counts as 100%. Lower is better." most={100} rows={[['ARIMA', 27, '27%', true], ['LightGBM', 51, '51%'], ['XGBoost', 60, '60%']]} />}
		>
			<Part title="Summary">
				<Points list={[
					['5 of 5', 'ARIMA had the lowest error on every series, scored on the same folds as both tree models.'],
					['27 of 40', 'Comparisons where its lead was significant at p < 0.05 (Diebold-Mariano). Every one-quarter-ahead test was. It faded further out.'],
					['One leak', 'An early score was implausibly good. Training rows could see their own test answers. I fixed it, tested for it and ran everything again.'],
				]} />
			</Part>

			<Part title="Data and evaluation">
				<Table head={['What', 'How']} rows={[
					['Series', 'DRALACBS (all loans), DRCCLACBS (credit card), DRBLACBS (business), DRSFRMACBS (mortgage), DRCRELEXFACBS (commercial real estate, CRE)'],
					['Range', 'Quarterly, 1991-01-01 to 2026-04-01, cut to that range when pulled'],
					['Backtest', 'min_train_size = 80, h = 4 quarters ahead, expanding window, refit every fold: 59 graded folds per series'],
					['Benchmarks', 'Seasonal-naive (lag 4) and simple-naive (lag 1)'],
				]} />
				<Formula name="MASE, per fold, against one naive benchmark">MASE = mean(|actual − predicted|) / mean(|naive benchmark error|)</Formula>
				<p>Scores are averaged over the folds. Below 1.0, the model beats the benchmark. All three models are scored on the same 59 folds per series, so every number here can be compared.</p>
				<Pictures list={[['/images/loan-forecast-1.jpg', 'Loan delinquency rate by category, 1991 to 2026, with NBER recession bands', 'All five series, with NBER recessions shaded. Trend matters more than season in each, and the variance grows in 2008 to 2010 and in 2020.', 2200, 1240]]} across={1} />
			</Part>

			<Part title="Exploring the series">
				<p>I ran ADF (null: unit root) and KPSS (null: stationary) on each raw series, at α = 0.05.</p>
				<Table head={['Series', 'ADF p', 'KPSS p', 'Verdict']} rows={[
					['All loans', '0.256', '0.100', 'Conflicting'], ['Credit card', '0.690', '0.010', 'Both: non-stationary'], ['Business', '0.007', '0.010', 'Conflicting'], ['Mortgage', '0.390', '0.100', 'Conflicting'], ['CRE', '0.003', '0.004', 'Conflicting'],
				]} />
				<p>A conflict like this usually points to trend-stationary behavior, not a failed test: short-run mean reversion on top of longer trends driven by crises.</p>
				<Fold title="Autocorrelation and decomposition">
					<Lines list={[
						['ACF and PACF:', 'the classic AR signature in every series, with a sharp PACF cutoff after lag 1 or 2 and a slowly decaying ACF. That made AR(2) the first guess for four series, and AR(1) for CRE.'],
						['STL (period = 4):', 'trend outweighs season by an order of magnitude in every series.'],
						['Uneven variance:', 'seasonal swings and residuals both grow in the crisis years. That is why the tree models got intervals built from their own past errors, not a fixed variance.'],
					]} />
					<p>All five sets of plots are in docs/phase1_eda.md in the repository.</p>
				</Fold>
			</Part>

			<Part title="The ARIMA baseline">
				<p>Each series got five candidate orders around its AR guess: (p,0,0), (p,1,0), (p,0,1), (p,1,1) and (p+1,1,0). I fit them by maximum likelihood, kept the lowest AIC and backtested it walk-forward.</p>
				<Table head={['Series', 'Best order', 'vs. seasonal-naive', 'vs. simple-naive']} rows={[
					['All loans', '(2,0,0)', '0.269', '1.022'], ['Credit card', '(2,1,0)', '0.325', '1.001'], ['Business', '(2,1,0)', '0.236', '0.866'], ['Mortgage', '(2,1,0)', '0.348', '1.148'], ['CRE', '(1,1,0)', '0.135', '0.524'],
				]} />
				<p>The scores are MASE. Against the simple-naive guess, ARIMA was about equal or worse on three of the five.</p>
				<Fold title="Residual checks">
					<Table head={['Series', 'Ljung-Box p, lag 4', 'Lag 8', 'Lag 12']} rows={[
						['All loans', '0.978', '0.996', '0.999'], ['Credit card', '0.975', '0.999', '0.999'], ['Business', '0.989', '0.999', '1.000'], ['Mortgage', '0.986', '0.977', '0.991'], ['CRE', '0.994', '1.000', '1.000'],
					]} />
					<p>All five pass at every lag, so no significant autocorrelation is left in the residuals.</p>
				</Fold>
				<Fold title="How clear was the choice of order?">
					<p>Not very. By the usual Burnham and Anderson rule of thumb, a ΔAIC under 2 doesn’t separate two models, and four of the five winning orders are that close to their runner-up.</p>
					<p>CRE is the exception, but on the differencing, not on its top two orders: d = 1 beats d = 0 by a ΔAIC of over 220. That is a clear signal, even though its ADF and KPSS tests disagree.</p>
				</Fold>
			</Part>

			<Part title="The tree models">
				<p>XGBoost and LightGBM saw only each series’ own past, with no outside variables, so the comparison with ARIMA is like for like.</p>
				<Table head={['What', 'How']} rows={[
					['Lags', '1, 2, 3, 4 and 8 quarters. 1 to 4 cover the AR order already chosen; 8 looks back two years'],
					['Rolling features', 'Four-quarter trailing mean and standard deviation'],
					['Strategy', 'Direct: one model per step (h = 1 to 4), not recursive, so errors don’t compound'],
					['Scope', 'One model per series, and one global model on all five with a one-hot series_id'],
					['Settings', 'max_depth = 3, learning_rate = 0.05, subsampling and L2. Shallow on purpose, with about 80 to 140 rows per fold'],
				]} />
			</Part>

			<Part title="The leak">
				<p>An early Optuna run took one series’ outer-fold MASE from a plausible 0.18 to 0.025 after only five trials. That was too good, so I checked it.</p>
				<p>The target, value.shift(-h), is only empty at the end of the whole series, never at the edge of a fold. I had trained on every row in the window, including the last h rows, and their targets fell inside that fold’s own test window.</p>
				<Formula name="The fix">usable_train_idx = train_idx[train_idx + step_ahead ≤ train_idx[-1]]</Formula>
				<p>I confirmed it on a fold whose last training target fell past the cutoff, added the guard above, and wrote a regression test so it can’t come back. <b>Every result on this page is from after the fix.</b></p>
			</Part>

			<Part title="Results">
				<p><b>ARIMA has the lowest error on all five.</b> These are MASE scores against seasonal-naive, so lower is better.</p>
				<Table head={['Series', 'ARIMA', 'XGBoost', 'LightGBM']} rows={[
					['All loans', <b key="a">0.269</b>, '0.601', '0.510'], ['Credit card', <b key="a">0.325</b>, '0.770', '0.833'], ['Business', <b key="a">0.236</b>, '0.660', '0.643'], ['Mortgage', <b key="a">0.348</b>, '1.663', '1.490'], ['CRE', <b key="a">0.135</b>, '0.537', '0.515'],
				]} />
				<Bars title="The widest gap: mortgages" note="MASE against seasonal-naive. The line is 1.0, where a model only equals the benchmark" most={1.663} mark={1} rows={[['ARIMA', 0.348, '0.348', true], ['LightGBM', 1.49, '1.490'], ['XGBoost', 1.663, '1.663']]} />
				<Fold title="One global model for all five series">
					<p>Pooling gave the tree models more rows to learn from. It helped XGBoost on all five series and LightGBM on four, but neither caught ARIMA on any of them.</p>
					<Table head={['Series', 'XGBoost, own', 'XGBoost, global', 'LightGBM, own', 'LightGBM, global']} rows={[
						['All loans', '0.601', '0.405', '0.510', '0.410'], ['Credit card', '0.770', '0.677', '0.833', '0.705'], ['Business', '0.660', '0.646', '0.643', '0.651'], ['Mortgage', '1.663', '0.935', '1.490', '1.081'], ['CRE', '0.537', '0.377', '0.515', '0.394'],
					]} />
				</Fold>
			</Part>

			<Part title="Is the lead real?">
				<p>The Diebold-Mariano test asks whether the gap between two models’ errors is more than sampling noise. I ran it for every series, tree model and horizon: 40 comparisons, 59 folds each.</p>
				<p>ARIMA was favored in all 40, and <b>significantly in 27</b>. The other 13 are not proven at 5%. None is reversed.</p>
				<Bars title="The lead fades further out" note="Significant comparisons out of ten, by quarters ahead" most={10} rows={[['One quarter', 10, '10 of 10', true], ['Two quarters', 8, '8 of 10', true], ['Three quarters', 5, '5 of 10', true], ['Four quarters', 4, '4 of 10', true]]} />
				<p>I didn’t adjust for running 40 tests. Read the count as 40 separate tests at 5% each, not as one guarantee over all of them.</p>
				<Fold title="How the test was set up">
					<Formula name="DM statistic, with the Harvey-Leybourne-Newbold correction">DM = mean(d) / √(long-run-var(d) / T), where d<sub>t</sub> = loss(e<sub>1,t</sub>) − loss(e<sub>2,t</sub>)</Formula>
					<p>59 folds is a small sample, so I used the Harvey-Leybourne-Newbold correction. The long-run variance is Newey-West style with h − 1 lags, because errors several steps ahead are correlated with each other.</p>
				</Fold>
				<Fold title="Series by series">
					<Lines list={[
						['Significant at all four horizons:', 'business against LightGBM, and mortgage against XGBoost.'],
						['Credit card:', 'loses significance at h = 3 and h = 4 against both models.'],
						['All loans:', 'the weakest of the five. Against LightGBM it is no longer significant from h = 2.'],
					]} />
				</Fold>
			</Part>

			<Part title="Prediction intervals">
				<p>ARIMA’s 95% intervals come with the model. The tree models have none, so I built them with a split-conformal method: the half-width is the (1 − α) quantile of that horizon’s past absolute errors, from earlier folds only.</p>
				<Table head={['Model', 'How often its 95% interval held']} rows={[['ARIMA, native', '97.9 to 100%'], ['XGBoost, conformal', '75.0 to 82.6%'], ['LightGBM, conformal', '77.5 to 82.6%']]} />
				<p>The tree models’ intervals fall well short. About one quarter in four or five lands outside, instead of one in twenty. For setting aside loan-loss reserves, that gap is a real problem, whatever the point forecasts say.</p>
				<Pictures list={[['/images/loan-forecast-3.jpg', 'All loans, one-quarter-ahead backtest with 95 percent prediction intervals, ARIMA beside XGBoost conformal', 'All loans, one quarter ahead. ARIMA’s native interval is on the left, XGBoost’s conformal one on the right.', 2600, 1120]]} across={1} />
			</Part>

			<Part title="What the trees looked at">
				<p>For this, I fit one final model per horizon on all the history and explained it with shap.TreeExplainer. The most recent quarter, value_lag1, carried 47 to 59% of total SHAP importance.</p>
				<Table head={['Share held by the last quarter', 'XGBoost', 'LightGBM']} rows={[['All loans', '49%', '47%'], ['Credit card', '55%', '57%'], ['Business', '53%', '55%'], ['Mortgage', '58%', '59%'], ['CRE', '54%', '57%']]} />
				<p>This is a share of total attribution, not of each prediction, and not a causal effect. The lags are correlated, which makes the shares harder to read. And it can’t explain why ARIMA did better.</p>
			</Part>

			<Part title="Did tuning help?">
				<p>Mostly not. It helped in four of ten cases and made six worse.</p>
				<Fold title="Every tuning result">
					<p>I split the folds by time. Optuna searched the earliest 41, with 20 trials on mean backtest MAE. The latest 18 were never touched by the search, and both columns are scored on those.</p>
					<Table head={['Series and model', 'Fixed settings', 'Tuned', 'Better']} rows={[
						['All loans, XGBoost', '0.623', '0.622', 'Marginal'], ['All loans, LightGBM', '0.558', '0.542', 'Yes'], ['Credit card, XGBoost', '0.719', '0.757', 'No'], ['Credit card, LightGBM', '0.843', '0.764', 'Yes'], ['Business, XGBoost', '0.311', '0.382', 'No'], ['Business, LightGBM', '0.307', '0.358', 'No'], ['Mortgage, XGBoost', '0.270', '0.309', 'No'], ['Mortgage, LightGBM', '0.290', '0.277', 'Yes'], ['CRE, XGBoost', '0.390', '0.412', 'No'], ['CRE, LightGBM', '0.398', '0.450', 'No'],
					]} />
				</Fold>
			</Part>

			<Part title="Conclusion and limits">
				<p>For single quarterly series of about 140 points, ARIMA is the stronger model here, and significantly so in most comparisons. Pooling and tuning helped the tree models somewhat, but didn’t close the gap.</p>
				<Lines list={[
					['Why it won is not proven.', 'Too little data for complex models is a plausible reason. SHAP doesn’t test that, or rule out limits in my training and tuning.'],
					['It could change.', 'New inputs, features or models might give a different result. Telling the reasons apart needs more controlled comparisons.'],
				]} />
			</Part>
		</LongStory>
	);
}

export const getStaticProps = storyProps('loan-default-forecasting');
