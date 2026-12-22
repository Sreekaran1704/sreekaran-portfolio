// The two special reports in the Experience section: one real case from each
// role, told in five beats beside an exhibit that changes as you read. Every
// sentence here comes from the role's own record (see data/askMeContext.js);
// the figures drawn in the exhibits are illustrative, and each report says so.
export const reports = [
	{
		id: 'sree-nirman',
		tab: 'Sree Nirman',
		role: 'Sree Nirman, Hyderabad · 2023–2024',
		kicker: 'Special report · Construction pricing',
		headline: 'The price that history got wrong',
		dek: 'A construction startup with fewer than 200 past bids, a pricing tool it could trust, and the obvious approach we threw out first.',
		tone: 'experience',
		note: 'Bids, zones, prices and driver weights in the exhibit are illustrative. Client details stay private.',
		beats: [
			{
				label: 'Fewer than 200 bids to learn from',
				text: 'I joined Sree Nirman as the second employee and its first technical person. Pricing decisions were made on gut feel, because nobody trusted the numbers enough to use them. The company had 150 to 200 real bids on record: enough to see a pattern, far too few to train a model on their own.',
			},
			{
				label: 'Last year’s price pointed the wrong way',
				text: 'The obvious plan was to price new bids from old ones. In meetings with the co-founders we found the flaw: in the expanding parts of the city, terrain costs had reversed. History would have priced today’s bids against yesterday’s ground, so we ruled it out and built on current data instead.',
			},
			{
				label: 'Today’s costs, checked against the market',
				text: 'I expanded the real bids with synthetic samples drawn from their own feature distributions, and engineered 20+ features from material costs, labor, location and project duration. Every price was checked against market rates, supplier pricing and material procurement costs.',
			},
			{
				label: 'A plain line, then Ridge and Lasso',
				text: 'I benchmarked Ridge and Lasso regression against a plain linear baseline on R², MSE and MAE, and tracked every experiment and model version in MLflow, so the choice could be traced and the selected model reused.',
			},
			{
				label: 'A range, not a guess',
				text: 'The model went live as an internal web tool built with FastAPI, Docker and AWS. For each bid it returns a price range of 10 to 20%, with the cost drivers ranked, so the team can see what moves the price. Bid analysis now takes half the time.',
			},
		],
	},
	{
		id: 'avanthi',
		tab: 'Avanthi High School',
		role: 'Avanthi High School, Warangal · 2022–2023',
		kicker: 'Special report · School admissions',
		headline: 'One line in an ad, thirty PIN codes',
		dek: 'A school wanted more families to enquire. We changed one thing about its ads and let chance decide who saw it.',
		tone: 'projects',
		note: 'The PIN-code grid and the ads in the exhibit are illustrative. The 15 and 15 split and the result of about 10% are real; enquiries are drawn with the control areas set to 100.',
		beats: [
			{
				label: 'Start with the record',
				text: 'Before testing anything, I put together a five-year review of admissions and retention for the school’s management. It showed how families arrived: through a school representative, by walking in, or by phone and online.',
			},
			{
				label: 'Two kinds of neighborhood',
				text: 'In established areas, families already came to the school. In newer areas, the school had to go to them. One campaign could not answer both questions, so I designed two tests.',
			},
			{
				label: 'Change one thing',
				text: 'In the established areas, we took 30 PIN codes and randomly assigned 15 to each group. Both groups saw ads with the school’s past results. Only the treatment group also saw the admission test and its registration deadline. Local cable, area newspaper editions and banners kept each message in its own area.',
			},
			{
				label: 'What happened',
				text: 'Treatment areas sent about 10% more enquiries than control areas. Management read it as urgency: a deadline gives people a reason to call today. That is a sensible explanation, but the test did not isolate it.',
			},
			{
				label: 'What it cannot say',
				text: 'Thirty PIN codes is a small test. I did not run a formal significance test, and families may have seen ads outside their own area. Next time I would test the deadline separately from the admission test.',
			},
			{
				label: 'The test I handed over',
				text: 'In the newer areas, I designed a three-year comparison of old and new school-bus branding, randomized within area categories. I wrote the documentation, helped hire the people who would run it, and trained them before I left.',
			},
		],
	},
];
