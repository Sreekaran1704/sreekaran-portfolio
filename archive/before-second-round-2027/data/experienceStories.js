// The full story behind each room in the Experience section, in the same order
// as data/experienceData.js. Facts come from data/askMeContext.js only.
//   about: what the place was and who I was there
//   stories: { head, tools, exhibit (a drawing in WorkExhibits.jsx), parts: [title, text] }
export const depth = {
	avanthi: {
		about: 'I worked directly with the school’s management and its principal.',
		stories: [
			{
				head: 'One extra line in an ad, thirty postal codes',
				tools: 'Python, SQL, Tableau',
				exhibit: 'ads',
				parts: [
					['The question', 'The school wanted more families to ask about admission. I started with five years of admissions, to see how families had been finding it: through a school representative, by walking in, or by phone and online.'],
					['What I did', 'We took 30 postal codes where families already knew the school, and let chance put 15 in each group. Everyone saw ads with the school’s past results. Only half also saw the admission test and its last date.'],
					['Why that way', 'If only one thing is different, you know what you’re comparing. Both groups got the same kinds of ads too: local cable TV, area newspapers and banners.'],
					['What changed', 'The areas with the extra line sent about 10% more inquiries. Management read it as urgency: a last date gives people a reason to call today. That makes sense, but my test didn’t prove it.'],
					['What I can’t claim', 'Thirty postal codes is small. I didn’t run a formal significance test, and families may have seen ads from other areas. Next time I’d test the last date and the admission test separately.'],
					['What I left behind', 'In newer areas, the school had to go to the families. I designed a three-year test of new school-bus branding, wrote it up, and helped hire and train the people running it. I left before it had a result.'],
				],
			},
			{
				head: 'One reviewer, and a second look when it’s close',
				tools: 'Python, Pandas, XGBoost',
				exhibit: 'marks',
				parts: [
					['The question', 'Each scholarship decision needed four reviewers. Could a good prediction of a student’s final 10th-grade marks make that lighter?'],
					['What I did', 'I trained a model on roughly 500 to 1,000 students. For each grade, it only saw what the school knew at that point. Then I tested it on whole graduating classes it had never seen.'],
					['Did it earn its place?', 'I compared it with three simple guesses: the overall average, the student’s own running average, and a straight-line model. It beat all three, and was off by 0.8 points out of 10.'],
					['Why it gives a range', 'One number can look too sure of itself. So each prediction came with a range, and if that range crossed the line between two scholarship levels, a person looked again.'],
					['The hard part', 'The school’s management and the principal disagreed with me at first. So I ran meetings built around user stories. They agreed, and four reviewers became one.'],
					['What didn’t make it', 'I also tried having GPT-2 score written admission answers alongside the teachers. The teachers’ review was judged better, so we never used it.'],
				],
			},
			{
				head: 'Where the money was going',
				tools: 'Python, SQL, Tableau',
				parts: [
					['The question', 'Food, hostel, academics and activities were all tracked in monthly spreadsheets. Where could the school spend less?'],
					['What I did', 'I turned those spreadsheets into tables that could be reused every month, 50,000+ expense records in all, and built dashboards that showed where spending drifted from the budget.'],
					['What I found', 'Between 10 and 15% of spending could be saved.'],
					['What I can’t claim', 'I found the savings. I can’t confirm the school made them, so I never say it saved that money.'],
				],
			},
			{
				head: 'Lessons told with memes and stories',
				tools: 'Python, memes, storytelling',
				parts: [
					['What I did', 'From May 2022, I taught Python to about 247 students, twice a week, next to my data work. I designed the exercises and the graded checks.'],
					['How I taught it', 'I used the memes kids were sharing at the time, and turned each lesson into a story.'],
					['Why that way', 'A story made the concepts easier to understand, and it kept the whole class paying attention.'],
					['What changed', 'My classes did the best in the subjects I taught, compared with the other classes.'],
				],
			},
			{
				head: 'Fee records people could rely on',
				tools: 'Python, Pandas, SQL, Tableau',
				parts: [
					['The problem', 'The school had 12,000+ student fee records with duplicates, missing fields, and fees written in different formats.'],
					['What I did', 'I fixed all three, then built dashboards that were refreshed regularly, showing what had been collected and what was overdue.'],
					['A choice I made', 'I kept fee records and expense records as two separate sets. They answer different questions, so I never mixed them.'],
				],
			},
		],
	},
	'sree-nirman': {
		about: 'An early-stage startup. I was the second employee and its first technical person, so I set up its data work from the start. I joined as a Data and ML Intern and became a full-time Data Scientist in April 2024.',
		stories: [
			{
				head: 'The price that history got wrong',
				tools: 'Python, Ridge and Lasso regression, MLflow, FastAPI, Docker, AWS',
				exhibit: 'bids',
				parts: [
					['The problem', 'Prices were decided on gut feel, because nobody trusted the numbers enough to use them. And there were only 150 to 200 real bids to learn from.'],
					['The wrong turn', 'The obvious plan was to price new bids from old ones. Then, in meetings with the co-founders, we saw the flaw: in the growing parts of the city, terrain costs had reversed. Old prices would have misled us, so we dropped the idea.'],
					['What I did instead', 'I built on current costs, with 20+ details per bid: materials, labor, location, time. I added made-up bids that followed the pattern of the real ones, and checked prices against market rates and suppliers.'],
					['Why a simple model', 'I tested two careful models, Ridge and Lasso, against a plain straight line, and logged every run. That way, we could trace why we picked the one we did.'],
					['I owned the product too', 'I interviewed the admin team and co-founders, decided every feature, wrote the specs and ran the user testing. We shipped a small version first and kept improving it.'],
					['What changed', 'For each bid, the team gets a price range of 10 to 20% and a ranked list of what’s driving it. Checking a bid now takes half the time.'],
				],
			},
			{
				head: 'Making a cost mean the same thing everywhere',
				tools: 'SQL, Pandas, Excel',
				parts: [
					['The problem', 'Cost, labor, budget and sales numbers came from different systems, and each project zone worked them out differently.'],
					['What I did', 'I cleaned 50,000+ records and wrote the SQL that calculates cost, labor and sales one way for every zone.'],
					['How it stayed fixed', 'I kept one shared sheet that says what each number means, so every report used the same definitions.'],
					['What changed', 'Reporting became 30% more reliable.'],
				],
			},
			{
				head: 'Every two weeks, in front of the CEO',
				tools: 'Tableau, SQL, PowerPoint, Excel',
				parts: [
					['What they saw', 'The CEO and the client board could see how each project was doing: the budget, the progress in each zone, how labor was being used, and how it all compared with the targets.'],
					['What I did', 'I built Tableau dashboards and presented them every two weeks. The data refreshed itself weekly, and people saw only what their role allowed.'],
					['A risk I caught', 'While going through the costs of one tender, I saw a risk that its margin would be too thin, and flagged it.'],
					['What I can’t claim', 'The dashboards supported a 15% gain in efficiency. I say “supported” because a dashboard doesn’t run a building site. People do.'],
				],
			},
			{
				head: 'From two of us to a team',
				tools: 'Interviews, onboarding, written guides',
				parts: [
					['What I did', 'I screened resumes and ran technical and culture-fit interviews. We hired 8 engineers and 2 interns.'],
					['How I settled them in', 'I designed their first weeks around what the company does, what we were testing, and why the pricing tool works the way it does.'],
					['What stayed', 'I wrote step-by-step guides for how we work, and the team adopted them.'],
				],
			},
			{
				head: 'A construction channel people subscribed to',
				tools: 'Adobe Premiere Pro, YouTube Studio, Facebook Ads',
				parts: [
					['Where it started', 'The company had a YouTube channel with about 100 subscribers.'],
					['What I did', 'I planned, co-wrote, filmed and edited the videos. Then I used the channel’s own numbers to improve titles and keywords, and to see which videos made people book a consultation.'],
					['What changed', 'It reached 4,000 watch hours in two months, and grew to 60,000+ subscribers. It brought in 80+ consultations and 12 construction deals.'],
					['Beyond YouTube', 'I also marketed the company’s villas with Facebook ads and in person, and reported how the ads did.'],
				],
			},
		],
	},
	umkc: {
		about: 'A graduate assistantship in the student computer labs, while I finished my master’s in computer science.',
		stories: [
			{
				head: 'The person students asked',
				tools: 'Python, SQL, R, notebooks',
				parts: [
					['The job', 'I owned support for the student computer labs. That meant printers, logins and workstations, and also Python, SQL and R that wouldn’t run.'],
					['What I did', 'I solved 75+ of these each semester.'],
					['How I made it easier', 'I wrote down the problems that kept coming back, so the labs could handle them the same way each time.'],
				],
			},
			{
				head: 'Helping students question their own numbers',
				tools: 'Python, R, statistics',
				parts: [
					['The job', 'I coached 20+ student projects, for classes and for research.'],
					['What we worked on', 'Looking at the data properly before modelling it, choosing the right statistical check, and asking whether its assumptions really hold.'],
					['What I looked for', 'Could someone else run this again and get the same answer? I checked their files, their data and how they read their results.'],
				],
			},
		],
	},
};
