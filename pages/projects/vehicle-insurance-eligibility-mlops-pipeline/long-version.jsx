import { Fold, Ideas, Lines, LongStory, Part, Points, Table } from '../../../components/projects/LightStory';
import { storyProps } from '../../../lib/lightStory';

// The standard order for a deployment case study. Facts are from data/projectsData.js. No scores were kept, so none are given.
export default function InsuranceLong({ story, board }) {
	return (
		<LongStory
			story={story}
			title="Vehicle Insurance: The Full Case Study"
			description="Turning a notebook model into a working prediction service: input checks, versioned data and models, a FastAPI service, AWS hosting and automated updates."
			intro="The full case study: what it takes to move a model out of a notebook and into something people can use. About two minutes to read."
		>
			<Part title="Overview">
				<Points list={[
					['The problem', 'A model in a notebook can’t answer a request. And nobody can be sure which data produced it.'],
					['The solution', 'A service. Send it 11 facts about a customer, their vehicle and their policy, and it sends back a yes or a no.'],
					['The result', 'It ran as a working service on Amazon’s cloud. It was for learning, and no insurer used it.'],
				]} />
			</Part>

			<Part title="The problem">
				<p>An insurer has to decide who gets an offer. The clues are spread across the customer, the vehicle and past claims. When people sort through them by hand, the answers come slowly and not always the same way.</p>
				<p>Training a model on that is the part everyone teaches. I wanted to learn what comes after.</p>
			</Part>

			<Part title="How it works">
				<p>Think of a front desk. It checks that the form is filled in properly, asks the model, and gives the answer.</p>
				<Table head={['Step', 'What happens', 'Why']} rows={[
					['Check', 'Missing values, wrong types and impossible answers are caught first', 'A model will happily answer a broken form'],
					['Prepare', 'The same steps clean the data for training and for live requests', 'If the two differ, the answers drift'],
					['Ask', 'The trained model says yes or no', 'It’s one small step in the middle'],
					['Answer', 'The service sends the reply back', 'Any other program can use it'],
				]} />
			</Part>

			<Part title="Knowing where an answer came from">
				<p>Code has a history. You can see who changed what, and go back. Data and models usually don’t. So I saved each model together with the exact data that trained it.</p>
				<p>If an answer looks wrong six months later, you can find the model, the data and the steps behind it.</p>
				<Fold title="How that’s done">
					<p>With DVC, which works beside Git. It tracks the data files, the cleaned versions and the trained models, and the links between them. Ordinary Git isn’t made for files that large.</p>
				</Fold>
			</Part>

			<Part title="Putting it online">
				<p>The service runs on a small rented computer in Amazon’s cloud. When the code changes, an automated job helps test it and send out the new version, so updating it isn’t a list of steps to remember.</p>
				<Fold title="What it’s built with">
					<Lines list={[['The service:', 'FastAPI, in Python.'], ['The data:', 'MongoDB, Pandas and NumPy.'], ['The versions:', 'DVC, with files on AWS S3.'], ['The hosting:', 'AWS EC2.'], ['The updates:', 'GitHub Actions.']]} />
				</Fold>
				<Ideas board={board} />
			</Part>

			<Part title="Limits and what’s next">
				<Lines list={[
					['No business used it.', 'So there’s no result to claim, and I don’t claim one.'],
					['I can’t show you its scores.', 'This project was about the service around the model, and I have no score to report here.'],
					['A yes or no isn’t enough for a real customer.', 'Someone who is turned down should hear why.'],
				]} />
				<p>If I did it again, I’d keep the test results beside each model, give a reason with every answer, and check whether it treats groups of customers differently before anyone relied on it.</p>
			</Part>
		</LongStory>
	);
}

export const getStaticProps = storyProps('vehicle-insurance-eligibility-mlops-pipeline');
