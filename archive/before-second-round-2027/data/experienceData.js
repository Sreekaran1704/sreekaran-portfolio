// The Experience section (components/experience/): one miniature world with the three places I
// worked, then each place as a white card model with its front wall off. Facts come from data/askMeContext.js.
//   model  the name of its photos in public/experience/, made by design/experience-draft/models.py
//   rooms  { sign: what the room is called, title: what changed, line: what I did, brief: the same in one line for phones, alt: what the photo shows }
// The full story behind each room, in the same order, is in data/experienceStories.js.
export const places = [
	{
		id: 'avanthi',
		model: 'school',
		company: 'Avanthi High School',
		role: 'Data Science Intern',
		when: 'April 2022 to January 2023',
		where: 'Warangal, India',
		rooms: [
			{ sign: 'Tested the school’s ads', title: 'About 10% more inquiries from families', line: 'I split 30 postal codes by chance. Half saw one extra line in the ad: the admission test and its last date. It was a small test, so I call it a good sign, not proof.', brief: 'I split 30 postal codes by chance. Half saw one extra line in the ad. A good sign, not proof.', alt: 'Two old televisions show the same ad. Only the second has one more line: Last date.' },
			{ sign: 'Predicted marks', title: 'Four reviewers became one', line: 'My model predicted each student’s final marks, and was off by 0.8 out of 10. That let one person decide most scholarships, with a second look at close calls.', brief: 'My model predicted final marks, and was off by 0.8 out of 10.', alt: 'I sit at a desk with one report. Three chairs beside me are empty.' },
			{ sign: 'Found savings', title: '10 to 15% of spending could be saved', line: 'I went through 50,000+ food, hostel and school expenses to find where. Acting on it was up to the school.', brief: 'I went through 50,000+ food, hostel and school expenses.', alt: 'A long paper bill runs off my desk and across the floor, with one piece marked.' },
			{ sign: 'Taught Python', title: 'About 247 students, twice a week', line: 'I taught with the memes of the time and turned lessons into stories. My classes did the best in the subjects I taught.', brief: 'I taught with memes and turned lessons into stories.', alt: 'I teach two students, with print("hello") on the blackboard.' },
			{ anchor: 'avanthi-fees', sign: 'Fixed fee records', title: '12,000+ records that finally matched', line: 'I cleaned up duplicates, gaps and mixed-up formats, then built the dashboards leaders used to check fees and budgets.', brief: 'I cleaned them up, then built dashboards to check fees.', alt: 'I sit on the floor among loose fee sheets, holding two that match, beside a filing cabinet.' },
		],
	},
	{
		id: 'sree-nirman',
		model: 'site',
		company: 'Sree Nirman',
		role: 'Data Scientist, after starting as an intern',
		when: 'May 2023 to June 2024',
		where: 'Hyderabad, India',
		rooms: [
			{ sign: 'Built the bid-pricing tool', title: 'Checking a bid took half the time', line: 'This construction startup set prices on gut feel. I built a tool that gives a price range and shows what’s pushing it: materials, labor, location or time.', brief: 'My tool gives a price range and shows what’s pushing it.', alt: 'Three of us at a table with a model of a hill. Behind us, a price line rises and then turns down.' },
			{ anchor: 'sree-nirman-data', sign: 'Cleaned the data', title: 'Reports got 30% more reliable', line: 'I cleaned 50,000+ construction records, so a cost meant the same thing on every project.', brief: 'I cleaned 50,000+ construction records.', alt: 'I pin up a sheet headed Cost, beside shelves of matching folders.' },
			{ sign: 'Briefed the CEO', title: 'It supported a 15% gain in efficiency', line: 'Every two weeks, I showed the CEO and the client board how each project was doing, on a dashboard I’d built.', brief: 'Every two weeks, I showed the CEO how each project was doing.', alt: 'I show the CEO a chart where one bar is much shorter than the rest.' },
			{ sign: 'Helped hire', title: 'Ten people joined the team', line: 'I was the second employee. I helped screen, interview and settle in 8 engineers and 2 interns.', brief: 'I helped screen, interview and settle in 8 engineers and 2 interns.', alt: 'I hand a hard hat to a new teammate at the door. Nine more hang on the wall.' },
			{ sign: 'Ran YouTube', title: 'From 100 to 60,000+ subscribers', line: 'I planned, filmed and edited the videos. The channel brought in 12 construction deals.', brief: 'I planned, filmed and edited the videos.', alt: 'I edit a video with headphones on, next to a film camera.' },
		],
	},
	{
		id: 'umkc',
		model: 'lab',
		company: 'University of Missouri–Kansas City',
		role: 'Information Services Lab Assistant',
		when: 'August 2025 to May 2026',
		where: 'during my master’s',
		rooms: [
			{ sign: 'Fixed the labs', title: '75+ problems solved each semester', line: 'Printers, logins, and Python that wouldn’t run. If a student was stuck, I was the one they asked.', alt: 'I look for a jam behind a printer while a student waits.' },
			{ sign: 'Coached students', title: 'I helped with 20+ projects', line: 'I sat with students, looked at their data with them, and checked what their numbers could really say.', alt: 'A student and I look at a chart where one dot sits far from the line.' },
		],
	},
];
