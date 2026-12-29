// The Experience section's words. Facts come from the record in
// data/askMeContext.js; <em> is the one thing to remember from a job.
//   proof    three results: [figure, what it is]
//   story    one real case, a step at a time: [title, words]; the pictures
//            are in components/about/ExperiencePictures.jsx
//   more     everything else done there: [subject, words]
export const jobs = [
	{
		id: 'sree-nirman',
		role: 'Data Scientist',
		company: 'Sree Nirman',
		when: 'May 2023 to June 2024',
		where: 'A construction startup in Hyderabad, India',
		finding: 'I built a tool that cut the time to check a bid <em>in half</em>.',
		line: 'I joined as an intern, their second employee, and went full-time in April 2024. Prices were set on gut feel, so I gave the team a range they could question.',
		chart: 'Time to check one bid',
		proof: [
			['30%', 'more reliable reports, once I’d cleaned 50,000+ records'],
			['15%', 'gain in efficiency, supported by the dashboards I showed the CEO every two weeks'],
			['60K+', 'YouTube subscribers, up from about 100. I filmed and edited too.'],
		],
		action: 'See how I priced a bid',
		story: {
			title: 'The price that history got wrong',
			steps: [
				['History had a price. It was wrong.', 'The company had fewer than 200 past bids. The obvious plan was to price new work from those.'],
				['Why not copy last year’s price?', 'In the growing parts of the city, terrain costs had turned around. The co-founders and I dropped the plan and used today’s costs.'],
				['Too few bids to learn from', 'So I added made-up bids that followed the pattern of the real ones. Then we checked prices against the market and our suppliers.'],
				['Start with the simplest model', 'I tried a plain straight-line model first, then two careful versions of it, Ridge and Lasso. I logged every run, so anyone could trace the choice.'],
				['Give a range, not a guess', 'The tool shows a price range of 10 to 20%, and what’s pushing it. The team can argue with that. They can’t argue with gut feel.'],
			],
			note: 'The bids and prices in these pictures are examples. The real ones stay private.',
		},
		more: [
			['Product', 'Asked the team what they needed, wrote the specs and user stories, and tested the tool with them before launch.'],
			['Data', 'Wrote the SQL that made cost, labor and sales mean the same thing in every project zone.'],
			['Team', 'Screened, interviewed and onboarded 8 engineers and 2 interns.'],
			['Growth', 'The YouTube channel brought in 12 construction deals and 80+ client consultations.'],
		],
	},
	{
		id: 'avanthi',
		role: 'Data Science Intern',
		company: 'Avanthi High School',
		when: 'April 2022 to January 2023',
		where: 'A school in Warangal, India',
		finding: 'One more line in an ad brought in about <em>10% more</em> enquiries.',
		line: 'We split 30 PIN codes by chance. Everyone saw the school’s results. Half also saw the admission test and its last date.',
		chart: 'For every 10 enquiries, about 11',
		proof: [
			['4 to 1', 'reviewers. A scholarship decision used to need four people, now one, plus a second look at close calls'],
			['0.8', 'of a point: how far off my model was when it predicted final marks out of 10'],
			['10–15%', 'of spending I found could be saved, across 50,000+ expense records'],
		],
		action: 'See how I ran the test',
		story: {
			title: 'One line in an ad, thirty PIN codes',
			steps: [
				['Same school, same results, one more line', 'The school wanted more families to call. We added one line to its ads and let chance decide who saw it.'],
				['Two kinds of neighborhood', 'In older areas, families came to the school. In newer ones, the school had to go to them. So I designed two tests.'],
				['Let chance pick', 'I took 30 PIN codes in the older areas and put 15 in each group at random. Local cable, newspapers and banners let each ad run in its own area.'],
				['The deadline group called more', 'They sent about 10% more enquiries. Management put it down to urgency. That makes sense, but the test can’t prove it.'],
				['What I can’t claim', 'Thirty PIN codes is a small test, and I didn’t check whether luck could explain the gap. Some families may have seen both ads. Next time, I’d test the deadline on its own.'],
				['The test I handed over', 'For the newer areas, I planned a three-year test of new school-bus branding, then trained the people who’d run it. I left before there was a result.'],
			],
			note: 'The map of PIN codes is an example. The 15 and 15 split and the result are real.',
		},
		more: [
			['Marks', 'Predicted final marks with XGBoost, always testing on a class it had never seen. It beat the simple baselines.'],
			['Ranges', 'Showed a range around each student’s predicted marks, at a nominal 95%, instead of one overconfident number.'],
			['Records', 'Fixed 12,000+ fee records: duplicates, gaps and fees written in different formats.'],
			['Dashboards', 'Built the Tableau views leaders used for fees, overdue balances and budgets.'],
			['People', 'Took the principal through the new scholarship process, one user story at a time, until they approved it.'],
			['AI test', 'Tried a fine-tuned GPT-2 on written admission answers, beside the teachers’ own grading. It stayed a test.'],
			['Teaching', 'Taught Python twice a week to about 247 students.'],
		],
	},
];

export const brief = {
	role: 'Information Services Lab Assistant',
	company: 'University of Missouri–Kansas City',
	when: 'August 2025 to May 2026',
	line: 'My job during my master’s. I closed 75+ tickets a semester, from printers to Python, and sat with students on 20+ projects to check their data and their assumptions.',
};
