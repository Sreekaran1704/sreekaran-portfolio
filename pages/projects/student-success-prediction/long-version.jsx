import { Fold, Ideas, Lines, LongStory, Part, Points, Table } from '../../../components/projects/LightStory';
import { storyProps } from '../../../lib/lightStory';

// The standard order for a prediction study. Facts are from data/projectsData.js, and the scores from the saved outputs of Project_Task_2.ipynb in the Student_Success_prediction repo.
export default function StudentLong({ story, board }) {
	return (
		<LongStory
			story={story}
			title="Could Records Flag a Dropout Sooner? The Full Study"
			description="Five models compared at predicting whether a student drops out, stays enrolled or graduates: the data, the cleaning, the choice and the limits."
			intro="The full study: a class project on whether a student’s records could raise a hand before the student does. About two minutes to read."
		>
			<Part title="Summary">
				<Points list={[
					['The question', 'Can records say who will drop out, stay enrolled or graduate?'],
					['The answer', 'About 3 in 4 times. Of five models, logistic regression did best on students it had never seen: 75%. It’s one of the plainest.'],
					['The catch', 'It’s coursework. No school has used it, and it only speaks for the records I kept.'],
				]} />
			</Part>

			<Part title="The problem">
				<p>By the time a student drops out, it’s too late to help. But a school already knows a lot before that: the course, the grades, whether the fees are paid. If those could raise a flag early, someone could check in.</p>
			</Part>

			<Part title="The data">
				<Table head={['What', 'Before', 'After cleaning']} rows={[['Student records', '4,424', '3,501'], ['Facts about each one', '37', '26']]} />
				<p>I dropped records with missing answers and the most unusual values. That made it easier to learn from. It also removed about one student in five, and some of them may be the very ones a school would worry about.</p>
				<Fold title="How I cleaned it">
					<Lines list={[['Missing values:', 'few compared with the whole, so I dropped those rows.'], ['Unusual values:', 'found with box plots and removed with the IQR rule.'], ['Words into numbers:', 'course, nationality and how they applied were grouped and one-hot encoded.']]} />
				</Fold>
			</Part>

			<Part title="What the records show">
				<Lines list={[
					['Money matters.', 'Students without debt, and with their fees up to date, were more likely to graduate.'],
					['Courses differ.', 'Students in basic education courses dropped out more often.'],
					['Early progress counts.', 'Units credited and units passed move together closely in both semesters.'],
				]} />
				<p>These go together. That doesn’t mean one causes the other. Paying a student’s fees may or may not keep them in school.</p>
				<Fold title="The numbers behind it">
					<p>Credited and approved units had a correlation of about 0.76 in the first semester and 0.85 in the second. Parents’ education levels had one of about 0.57, and their occupations about 0.49.</p>
				</Fold>
			</Part>

			<Part title="Choosing a model">
				<p>I compared five. One did best on the students it had practiced on. Another did best on students it had never seen. I chose the second, because new students are the ones who need it.</p>
				<p>The decision tree got every practice student right, and then only 61% of the new ones. It had learned them by heart.</p>
				<h3>What 75% hides</h3>
				<Table head={['Students who', 'How many in the test', 'Found by the model']} rows={[['Graduated', '413', '94 of every 100'], ['Dropped out', '126', '58 of every 100'], ['Were still enrolled', '162', '42 of every 100']]} />
				<p>It’s very good at spotting who will graduate. But a school would need it for the ones who leave, and it misses 42 of every 100 of them. I’d work on that number first.</p>
				<Fold title="Every score">
					<Table head={['Model', 'Practice students', 'New students', 'F1, weighted']} rows={[['Logistic regression', '75.0%', '75.3%', '0.738'], ['LDA', '74.6%', '74.3%', '0.730'], ['Pruned decision tree', '78.4%', '70.0%', '0.685'], ['K-nearest neighbors', '69.5%', '66.0%', '0.609'], ['Decision tree', '100%', '61.2%', '0.618']]} />
					<p>All five were tested on the same 701 students. F1 balances how many it finds against how often it’s right when it says so. Guessing that everyone graduates would be right 59% of the time.</p>
				</Fold>
				<Fold title="All five, and how I set them up">
					<Lines list={[['Logistic regression:', 'up to 1,000 rounds to settle.'], ['Linear discriminant analysis (LDA):', 'with the LSQR solver.'], ['K-nearest neighbors:', 'with the K that scored best in testing.'], ['Decision tree:', 'split by the Gini rule.'], ['A pruned decision tree:', 'the same, cut back to 51 endings so it can’t memorize.']]} />
					<p>I picked K, and how far to cut the tree, by looking at the test. That gives both a small unfair advantage, and they still didn’t win.</p>
				</Fold>
				<Ideas board={board} />
			</Part>

			<Part title="Limits and what’s next">
				<Lines list={[
					['It misses too many.', 'It finds 58 of every 100 students who drop out.'],
					['No school has used it.', 'I can’t say it would help a single student.'],
					['It only speaks for the records I kept.', 'I removed about one in five.'],
					['Some of what it knows comes late.', 'Second-semester results aren’t an early warning.'],
				]} />
				<p>Next, I’d use only what a school knows in the first weeks, and put those removed students back. Then I’d check whether it’s fair to different groups, and ask advisors what they’d do with a flag.</p>
			</Part>
		</LongStory>
	);
}

export const getStaticProps = storyProps('student-success-prediction');
