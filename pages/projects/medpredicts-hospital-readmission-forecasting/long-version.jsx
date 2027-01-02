import { Bars } from '../../../components/projects/LightCharts';
import { Fold, Ideas, Lines, LongStory, Part, Points, Table } from '../../../components/projects/LightStory';
import { storyProps } from '../../../lib/lightStory';

// The standard order for a healthcare prediction study. Facts are from the rebuilt PDS_Final_Project repo.
export default function MedLong({ story, board }) {
	return (
		<LongStory
			story={story}
			title="MedPredicts: The Full Study"
			description="Predicting which patients with diabetes return to hospital within 30 days: the data, five mistakes, the rebuilt model, who it misses, and what it can’t be used for."
			intro="The full study: who might come back to hospital, the five mistakes in my first answer, and the version I built instead. It’s a prototype, not medical advice. About four minutes to read."
			opening={<Bars title="Of every 100 who come back, how many get a call" note="If the team calls the patients it ranks highest" most={100} rows={[['Call 10 in 100', 22, '22'], ['Call 30 in 100', 49, '49', true], ['Call half of them', 71, '71']]} />}
		>
			<Part title="Summary">
				<Points list={[
					['The question', 'Which patients with diabetes will be back in hospital within 30 days of going home?'],
					['The first answer', 'Right 87% of the time, and nearly useless. It caught 7 of every 100 who came back.'],
					['The rebuilt one', 'Call the 30% it ranks highest, and you reach about half of everyone who comes back.'],
				]} />
			</Part>

			<Part title="The problem">
				<p>About 9 in 100 of these patients come back within a month. If a hospital knew who, a nurse could call them first. But a team can only make so many calls.</p>
				<p>So the useful question isn’t “yes or no”. It’s “who do we call first?”</p>
			</Part>

			<Part title="What went wrong the first time">
				<p>Most people don’t come back. So a model that says “nobody will” is right 89% of the time. Mine was right 87% of the time. I took it apart and found five mistakes.</p>
				<Table head={['The mistake', 'Why it matters', 'What I did']} rows={[
					['The same patient was in the lesson and the test', 'That’s like seeing the exam early', 'Each patient is on one side only, with only their first stay'],
					['People who died counted as “didn’t come back”', 'It was learning that some of the sickest were safe', 'I left out 2,423 stays that ended in death or hospice care'],
					['The weather was made up', 'The records have no dates, so I’d made some up, and the air quality was random numbers', 'None of it is in the guess now'],
					['It had already seen the test', 'I’d used the test to decide when to stop training', 'It stayed shut until the very end, and I opened it once'],
					['I led with the wrong number', '“87% right” hides who it missed', 'I show how many it finds, and how many calls that takes'],
				]} />
			</Part>

			<Part title="The data">
				<Table head={['What', 'How much']} rows={[
					['Source', 'Diabetes 130-US Hospitals, a public dataset from 1999 to 2008'],
					['Hospital stays', '101,766'],
					['Patients I kept', '69,990, with only the first stay of each'],
					['Came back within 30 days', '9%'],
					['Split', '60% to learn from, 20% to tune, 20% to test'],
				]} />
			</Part>

			<Part title="The model">
				<p>It looks at things known when a patient goes home, and puts everyone in order of risk. These count the most:</p>
				<ul><li>Where they went after hospital</li><li>What they were treated for</li><li>Earlier hospital stays</li><li>Their age</li><li>How long they stayed</li></ul>
				<Fold title="Every model I compared">
					<Table head={['Model', 'ROC-AUC', 'PR-AUC', 'Found', 'Right when it flags']} rows={[['The one I kept (LightGBM)', '0.652', '0.168', '71%', '12%'], ['Logistic regression', '0.643', '0.152', '74%', '12%'], ['A simple hospital-style score', '0.563', '0.106', '–', '–'], ['Guessing', '0.500', '0.090', '–', '–']]} />
					<p>All tested on the same 13,998 patients, kept aside until the end. ROC-AUC runs from 0.5, which is guessing, to 1. The first version scored 0.611 on its own, flawed test. 0.652 is about what published studies on this kind of problem get.</p>
				</Fold>
			</Part>

			<Part title="Results">
				<p>If the team calls the 30 in 100 it ranks highest, it reaches 49 of every 100 who come back. That’s the chart at the top.</p>
				<p>Calling 30 in 100 at random would reach about 30. The model reaches 49.</p>
				<Table head={['Risk', 'How many came back', 'Example follow-up']} rows={[['High, the top 10%', 'About 1 in 5', 'A doctor’s call or a home visit, in 2 to 5 days'], ['Medium, the next 20%', 'About 1 in 8', 'A nurse’s call, in 7 to 14 days'], ['Low, the rest', 'About 1 in 15', 'A text or an email, in 14 to 30 days']]} />
				<p className="note">I wrote these follow-ups for the project. They aren’t medical advice.</p>
			</Part>

			<Part title="A number isn’t a reason">
				<p>A nurse can’t act on a score alone. So each score comes with the things that pushed it, 50 similar patients and how often they came back, and a short note.</p>
				<p>The note is written by AI, and AI can sound sure and be wrong. So it has to name the page it used, and a source that doesn’t exist gets flagged.</p>
				<Fold title="How the reasons get written">
					<Lines list={[
						['What pushed the score:', 'SHAP values for that one patient.'],
						['Similar patients:', 'the 50 closest, found with FAISS.'],
						['Sources:', 'sample hospital rules and short study summaries, searched for each patient.'],
						['The words:', 'a language model on Groq, or a fixed template when it isn’t available.'],
						['The check:', 'in 100 template notes, no source was invalid. I haven’t run that check on 100 AI-written ones.'],
					]} />
				</Fold>
				<Ideas board={board} />
			</Part>

			<Part title="Who it misses">
				<Bars title="It finds older patients far more often" note="Of every 100 in each age group who came back, how many it finds" most={100} rows={[['Under 40', 53, '53', true], ['40 to 59', 55, '55'], ['60 to 79', 74, '74'], ['80 and over', 85, '85']]} />
				<p>Age is one of the things it leans on, so it looks harder at older people. It misses almost half of the under-40s who come back.</p>
				<p>It never sees race or gender, because I didn’t want them deciding who gets a call. I checked the results by both, and they came out similar.</p>
			</Part>

			<Part title="Limits">
				<Lines list={[
					['It isn’t for real patients.', 'No hospital has used it, and no doctor has tested it.'],
					['Most calls go to people who’d be fine.', 'To find 71 of every 100, it flags half of all patients. Only about 1 in 8 of those come back.'],
					['The records are old.', 'They’re from U.S. hospitals between 1999 and 2008.'],
				]} />
				<p>The honest score is lower than my first one. I’d rather show you that one.</p>
			</Part>
		</LongStory>
	);
}

export const getStaticProps = storyProps('medpredicts-hospital-readmission-forecasting');
