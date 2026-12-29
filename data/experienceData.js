// The Experience section: three places I worked, drawn as buildings cut open.
// Every room is one thing I did there. Facts come from data/askMeContext.js.
//   rooms: { sign: what the floor below the room says, title: what changed
//            (<em> is the part to remember), line: what I did }
// The drawings, in the same order, are in components/about/Buildings.jsx.
export const places = [
	{
		id: 'avanthi',
		company: 'Avanthi High School',
		role: 'Data Science Intern',
		when: 'April 2022 to January 2023',
		where: 'Warangal, India',
		rooms: [
			{ sign: 'Tested the school’s ads', title: 'About <em>10% more</em> enquiries from families', line: 'I split 30 PIN codes by chance. Half saw one extra line in the ad: the admission test and its last date. It was a small test, so I call it a good sign, not proof.' },
			{ sign: 'Predicted marks', title: 'Four reviewers became <em>one</em>', line: 'My model predicted each student’s final marks, and was off by 0.8 out of 10. That let one person decide most scholarships, with a second look at close calls.' },
			{ sign: 'Found savings', title: '<em>10 to 15%</em> of spending could be saved', line: 'I went through 50,000+ food, hostel and school expenses to find where. Acting on it was up to the school.' },
			{ sign: 'Taught Python', title: 'About <em>247 students</em>, twice a week', line: 'I taught with the memes of the time and turned lessons into stories. My classes did the best in the subjects I taught.' },
			{ sign: 'Fixed fee records', title: '<em>12,000+ records</em> that finally matched', line: 'I cleaned up duplicates, gaps and mixed-up formats, then built the dashboards leaders used to check fees and budgets.' },
		],
	},
	{
		id: 'sree-nirman',
		company: 'Sree Nirman',
		role: 'Data Scientist, after starting as an intern',
		when: 'May 2023 to June 2024',
		where: 'A construction startup in Hyderabad, India',
		rooms: [
			{ sign: 'Built the bid-pricing tool', title: 'Checking a bid took <em>half the time</em>', line: 'Prices were set on gut feel. I built a tool that gives a price range and shows what’s pushing it: materials, labor, location or time.' },
			{ sign: 'Cleaned the data', title: 'Reports got <em>30% more reliable</em>', line: 'I cleaned 50,000+ construction records, so a cost meant the same thing on every project.' },
			{ sign: 'Briefed the CEO', title: 'It supported a <em>15% gain</em> in efficiency', line: 'Every two weeks, I showed the CEO and the client board how each project was doing, on a dashboard I’d built.' },
			{ sign: 'Helped hire', title: '<em>Ten people</em> joined the team', line: 'I was the second employee. I helped screen, interview and settle in 8 engineers and 2 interns.' },
			{ sign: 'Ran YouTube', title: 'From 100 to <em>60,000+ subscribers</em>', line: 'I planned, filmed and edited the videos. The channel brought in 12 construction deals.' },
		],
	},
	{
		id: 'umkc',
		company: 'University of Missouri–Kansas City',
		role: 'Information Services Lab Assistant',
		when: 'August 2025 to May 2026',
		where: 'During my master’s',
		rooms: [
			{ sign: 'Fixed the labs', title: '<em>75+ problems</em> solved each semester', line: 'Printers, logins, and Python that wouldn’t run. If a student was stuck, I was the one they asked.' },
			{ sign: 'Coached students', title: 'I helped with <em>20+ projects</em>', line: 'I sat with students, looked at their data with them, and checked what their numbers could really say.' },
		],
	},
];
