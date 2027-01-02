// What each project says on the front page, and how loudly.
//   lead   two stories with a big picture
//   story  one picture, one sentence on what it is, one on how it turned out
//   brief  a line each; the rest is in the case study
// The order here is the order on the page.
// Titles say plainly what the thing is, for someone who has never heard of it.
export const projectCards = {
	'lookback-daily-memory-journal': {
		size: 'lead',
		title: 'Lettersplus: a letter to yourself, opened a year later',
		line: 'My Android diary app, formerly LookBack. Write a short letter today. In a year it comes back, and you get to answer the person who wrote it: you.',
		result: 'Scrolling through a year used to stutter. Redrawing less helped cut slow frames <em>from 19% to 1.8%</em>.',
		action: 'See how I made it',
		live: 'Get the app',
	},
	'southwest-assigned-seating': {
		size: 'lead',
		title: 'Did assigned seating slow Southwest down?',
		line: 'Southwest started assigning seats, and its flights slipped further behind its rivals. I followed 33 months of flights on 324 shared routes to see if it was the seats.',
		result: 'It went <em>from 1.5 to 7.0 minutes</em> behind. About 3.6 of those extra minutes came after assigned seats began.',
		action: 'See what I found',
	},
	'nothing-x-one-handed-redesign': {
		size: 'story',
		title: 'Nothing X, redesigned for one hand',
		line: 'The buttons I tap most sat in the top corners, where my thumb can’t comfortably reach. So I brought them down to meet it.',
		result: '12 screens reworked. It’s a concept, and nobody else has tried it yet.',
		action: 'See the redesign',
	},
	'loan-default-forecasting': {
		size: 'story',
		title: 'The loan forecast that was too good to be true',
		line: 'I put two newer models up against a classic one, and a score came back almost too good. I found a leak, and ran it all again.',
		result: 'With the leak fixed, the classic forecast won on all five loan series.',
		action: 'See how I did it',
	},
	'fanhouse-membership-analysis': {
		size: 'story',
		title: 'FanHouse: members spent more. Was it the membership?',
		line: 'Members spent 22.3% more, and it looked like a win. Then I checked what they spent before they joined. All 40,000 customers are synthetic.',
		result: 'The value of what they bought went up. Whether they paid more for it, I couldn’t show.',
		action: 'See what I found',
	},
	'dialhack-cmf-buds-dial': {
		size: 'story',
		title: 'DialHack: an earbuds case that controls my Mac',
		line: 'I fidget, and the dial on my CMF case is perfect for it. So I gave all that turning a job: scrolling, scrubbing video, running shortcuts.',
		result: 'Out as a Mac app with five dial modes. It also logs how I fidget.',
		action: 'See how I did it',
	},
	photocull: {
		size: 'story',
		title: 'PhotoCull: one good photo out of nine',
		line: 'It takes nine to get one, and then we keep all nine. This finds the near-twins and suggests which to keep, on your own computer.',
		result: 'When it called two photos twins, it was right 98.36% of the time on a synthetic test. It does miss some.',
		action: 'See how it picks',
	},
	'connect-head-sony-ult-wear': {
		size: 'story',
		title: 'Connect Head: my own app for my Sony headphones',
		line: 'I wanted more bass, and sat waiting for the headphone app to connect. So I made one, for Mac and Android.',
		result: 'Unofficial, free, and out for both. The Android one is 2 MB.',
		action: 'See how I did it',
	},
	'market-pulse-job-market-intelligence': {
		size: 'brief',
		title: 'Market Pulse',
		line: 'What employers ask for in seven data and AI roles, counted fresh every day. It’s live.',
	},
	'genre-controlled-story-generation-qlora': {
		size: 'brief',
		title: 'Genre-controlled story generation',
		line: 'I labelled 709 stories to keep a small model in genre. In a small test, an AI judge still preferred the original.',
	},
	'medpredicts-hospital-readmission-forecasting': {
		size: 'brief',
		title: 'MedPredicts',
		line: 'My first hospital model was 87% right and still missed almost everyone who came back. Here’s what I rebuilt. Not clinically tested.',
	},
	'vehicle-insurance-eligibility-mlops-pipeline': {
		size: 'brief',
		title: 'Vehicle insurance MLOps',
		line: 'Send it a customer and their vehicle, and it says whether to offer insurance. It ran as a working service on AWS.',
	},
	'recommenderx-cloud-movie-recommendation-saas': {
		size: 'brief',
		title: 'RecommenderX',
		line: 'Picks movies by how you rate them, not the shelf they sit on. I haven’t tested the picks with real viewers.',
	},
	'student-success-prediction': {
		size: 'brief',
		title: 'Student success prediction',
		line: 'Could records flag a dropout sooner? Logistic regression did best of five models. Coursework, never used at a school.',
	},
};
