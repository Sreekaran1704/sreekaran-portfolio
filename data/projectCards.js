// What each project says on the front page (components/projects/ProjectsGrid.jsx).
// Titles say plainly what the thing is, for someone who has never heard of it.
// The photos in public/projects are made by design/projects-draft/rooms.py.

// Four rooms of one color, each with one strange object in it. `ink` is the color of the words on the wall.
export const rooms = [
	{
		url: 'lookback-daily-memory-journal',
		photo: 'letter',
		ink: '#f6ecd8',
		alt: 'A wine-red room with window light on the wall. A sealed letter, taller than the wooden chair beside it, is addressed “To me, in a year”.',
		title: 'A letter to yourself, opened a year later',
		line: 'Lettersplus is my Android diary app. Seal a letter today, and it opens on the same day next year.',
		action: 'See how I made it',
		live: ['Get the app', 'https://play.google.com/store/apps/details?id=com.yearbook.app'],
	},
	{
		url: 'southwest-assigned-seating',
		photo: 'seats',
		ink: '#fff',
		alt: 'Three blue airplane seats in a blue room, lit through cabin windows. Only one is marked: 12A.',
		title: 'Did assigned seats slow Southwest down?',
		line: 'I followed 33 months of flights on 324 shared routes. It fell further behind its rivals, but the timing alone isn’t proof.',
		action: 'See what I found',
	},
	{
		// Dollars a customer spent per day before the membership existed: 0.922 and 0.656 (data/caseStudies.js). The receipts are that long.
		url: 'fanhouse-membership-analysis',
		photo: 'receipts',
		ink: '#17150f',
		alt: 'Two giant till receipts from a shop called FanHouse, pinned to a marigold wall above a blue shopping bag. The long one says future members, 92¢ a day. The short one says everyone else, 66¢ a day. Both are from before the membership.',
		title: 'The members were already bigger spenders',
		line: 'After launch, members spent 22.3% more a day than everyone else. Before there was anything to join, they already spent 40.6% more. The store and its data are made up.',
		action: 'See the study',
	},
	{
		url: 'nothing-x-one-handed-redesign',
		photo: 'phone',
		ink: '#17150f',
		alt: 'A phone as tall as the wall shows the Nothing X app. A red ladder leans on it, up to the two buttons in the top corner.',
		title: 'I shouldn’t need a ladder to reach a button',
		line: 'The Nothing X app keeps the ones I tap most in its top corners. I redesigned 12 screens around my thumb. It’s a concept, not their app.',
		action: 'See the redesign',
	},
];

// The other ten, in the order their objects stand on the shelves in the photo.
export const shelf = [
	['loan-default-forecasting', 'Loan forecast', 'How many bank loans will run late?'],
	['dialhack-cmf-buds-dial', 'DialHack', 'An earbuds case that controls my Mac'],
	['photocull', 'PhotoCull', 'Finds twin photos and suggests a keeper'],
	['connect-head-sony-ult-wear', 'Connect Head', 'My own app for my Sony headphones'],
	['market-pulse-job-market-intelligence', 'Market Pulse', 'What data and AI jobs ask for, counted daily'],
	['genre-controlled-story-generation-qlora', 'Genre stories', 'A small model, taught to stay in genre'],
	['medpredicts-hospital-readmission-forecasting', 'MedPredicts', 'Who might return to the hospital?'],
	['vehicle-insurance-eligibility-mlops-pipeline', 'Vehicle insurance', 'Should this customer get an offer?'],
	['recommenderx-cloud-movie-recommendation-saas', 'RecommenderX', 'Picks movies by how you rate them'],
	['student-success-prediction', 'Student success', 'Could records flag a dropout sooner?'],
];
