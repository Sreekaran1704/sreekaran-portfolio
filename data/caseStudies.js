// The same three questions answered for every project, and the ideas tried on
// the way. `problem`, `approach` and `after` head each case study and fill its
// card; `result` is the one-line version for the small cards; `board` is the
// working board on the project's page: every idea, whether it stayed, and why.
//
// Each line restates something already on that project's own page or in its
// data (projectsData, fanhouseStudy, photocullStudy). When nothing shipped, or
// nothing was measured after, `after` says so.
export const caseStudies = {
	'southwest-assigned-seating': {
		problem: 'Southwest started assigning seats in January 2026. If its delays grew, storms, holidays or its new bag fees could be the reason just as easily.',
		approach: 'Compared Southwest with American, Delta and United on the same route in the same month, wrote the plan down before downloading any data, then reran the model eight ways to try to break it.',
		after: 'About 3.6 more minutes of departure delay appeared after seating began. It held in every rerun. Only one airline changed, so chance can’t be fully ruled out.',
		result: 'About 3.6 more minutes of delay after seating began, stable in every rerun.',
		board: [
			{ idea: 'Compare Southwest with its own past', verdict: 'cut', why: 'It would blame the seats for the weather. Delays also move with holidays, outages and flight cuts.' },
			{ idea: 'Compare with rivals on the same route, same month', verdict: 'kept', why: 'A storm in Denver hits everyone leaving Denver. What’s left is the gap between airlines.' },
			{ idea: 'Measure how long the plane overstays at the gate', verdict: 'changed', why: 'A plane that landed 19 minutes early and left 2 minutes late scored as 21 minutes over. Nobody was slow; it was early and waited.' },
			{ idea: 'Count early arrivals as on time', verdict: 'kept', why: 'Average overrun fell from 10.7 to 1.9 minutes. I added it before running any model, and I report both versions.' },
			{ idea: 'Claim bag fees slowed departures too', verdict: 'cut', why: 'Pretending American had changed gave a bigger effect (+2.8) than Southwest’s real one (+2.1).' },
			{ idea: 'Pretend each rival was the one that changed', verdict: 'kept', why: 'A real effect should vanish when the airline is fake. After seating, all three came out between −0.2 and +0.2.' },
		],
	},
	'lookback-daily-memory-journal': {
		problem: 'After 6,500 job applications, every day felt the same. Diary apps ask for a lot and give little back. I wanted one that asks for a sentence a day, and pays you back by letting you hear from the person you were.',
		approach: 'Talked with all 23 alpha testers and changed the app after each round. When it grew decorated, I wrote design rules first and rebuilt every screen against them.',
		after: 'On Google Play since 10 December 2026, and as Lettersplus since 26 December. 18 people were still opening it a week after installing. The first public review liked the design but saw no reason to use it regularly. That’s the problem I’m on now.',
		result: 'Live on Google Play. Slow frames cut from 19% to 1.8%.',
		board: [
			{ idea: 'A cheerful scrapbook with bunnies and washi tape', verdict: 'cut', why: 'I imagined opening a hard memory from my job search inside it. The cheerfulness felt wrong.', img: '/images/lookback/study/early.webp', alt: 'The early scrapbook version, when the app was called LookBack' },
			{ idea: 'A leather diary on a dark wooden shelf', verdict: 'changed', why: 'Better, but it still felt flat, and testers said it looked like AI. The shelf became a window with the real sky outside.', img: '/images/lookback/study/home.webp', alt: 'The leather diary version, LookBack 2.0' },
			{ idea: 'AI that runs only on the phone', verdict: 'kept', why: 'It costs a large optional download, but nobody has to trust me with their diary.' },
			{ idea: 'Stickers chosen from the colours in your photo', verdict: 'cut', why: 'The models worked. Then I checked the real screens: after the redesign, a page has no stickers, so it would have changed nothing you could see.' },
			{ idea: 'A streak to bring people back', verdict: 'changed', why: 'Streaks punish the weeks you can’t write. Each month now also builds a charm, one part for every day you did.' },
			{ idea: 'Rating how heavy a day was', verdict: 'cut', why: 'The app shouldn’t grade feelings. You can write back instead.' },
		],
	},
	'fanhouse-membership-analysis': {
		problem: 'Members spent 22.3% more after a membership launched. It looks like a win, until you ask whether they would have spent more anyway.',
		approach: 'Matched 12,153 pairs of joiners and non-joiners on their history, then compared how each pair changed. The data is synthetic, so the method could be checked against a known answer.',
		after: 'Product value rose $0.1367 per customer per day, but higher payments were not established. I’d run a prospective experiment on contribution profit before any rollout.',
		result: 'The value of what members bought went up. Whether they paid more for it, I couldn’t show.',
		board: [
			{ idea: 'Report that members spend 22.3% more', verdict: 'cut', why: 'Eventual members already spent 40.6% more before the membership existed. The gap measures who joins, not what it does.' },
			{ idea: 'Match on history, then compare the change', verdict: 'kept', why: 'Similar starting points make the comparison fairer. They still can’t prove both groups would have moved in parallel.' },
			{ idea: 'Use one outcome called “spending”', verdict: 'changed', why: 'Value before discounts and money actually paid gave different answers, so they are reported separately.' },
			{ idea: 'Leave out the pretrend warning', verdict: 'cut', why: 'Raw p = 0.0165, or 0.1154 after adjustment. Both are on the page, because the concern doesn’t disappear.' },
			{ idea: 'Call the payment result settled', verdict: 'cut', why: 'A wider matching rule made it nominally significant. A result that depends on one setting isn’t settled.' },
		],
	},
	'loan-default-forecasting': {
		problem: 'Can XGBoost and LightGBM beat a classical forecast on five U.S. loan-delinquency series, with only about 140 quarters each to learn from?',
		approach: 'Gave all three models the same test: 59 rounds of forecasting forward, never seeing the future. When one tuning run looked too good, I went looking for a leak and found one.',
		after: 'With the leak fixed, ARIMA beat both ML models on all five series. In 27 of 40 comparisons the gap had p < 0.05, not adjusted for running 40 tests.',
		result: 'With the leak fixed, the classic forecast won on all five loan series.',
		board: [
			{ idea: 'Trust the first ML scores', verdict: 'cut', why: 'One tuning run was so accurate it looked like a typo. A few training rows had their answers inside the test window.' },
			{ idea: 'Fix the boundary and rerun everything', verdict: 'kept', why: 'The stunning numbers disappeared. What was left was the result.' },
			{ idea: 'Pool all five series for more training data', verdict: 'changed', why: 'It helped on four of five accounts and still never beat ARIMA.' },
			{ idea: 'Tune harder: 20 rounds each', verdict: 'cut', why: 'Tuning helped in four of ten cases and hurt in six. There isn’t enough data for it to pay off reliably.' },
			{ idea: 'Check the uncertainty, not only the error', verdict: 'kept', why: 'ARIMA’s 95% ranges held 98 to 100% of the time. The ML models’ held 75 to 83%.' },
		],
	},
	photocull: {
		problem: 'Camera rolls fill up with near-identical shots. Most tools that sort them want your photos on their server first.',
		approach: 'Built a local pipeline of hashes, burst timing and explainable ranking, and chose the defaults on held-out and deliberately hard examples.',
		after: '98.36% precision and 71.43% recall on a synthetic benchmark. The web demo is live. It hasn’t been validated on real camera rolls yet.',
		result: 'When it called two photos twins, it was right 98.36% of the time on a synthetic test. It does miss some. There’s a live demo.',
		board: [
			{ idea: 'Use image embeddings by default', verdict: 'cut', why: 'They found more duplicates on ordinary pairs, and wrongly matched more photos that only look alike.' },
			{ idea: 'A conservative hash rule', verdict: 'kept', why: 'Missing a duplicate costs a little space. Flagging the wrong photo costs trust.' },
			{ idea: 'Treat a burst as redundant photos', verdict: 'changed', why: 'A burst marks a moment, not waste. Each group offers one pick, and nothing is removed.' },
			{ idea: 'Delete duplicates automatically', verdict: 'cut', why: 'It never deletes, moves or renames a photo. You decide what stays.' },
		],
	},
	'nothing-x-one-handed-redesign': {
		problem: 'I use the Nothing X app with one hand almost every time, and the things I tap most sit in the top corners, where a thumb can’t comfortably reach.',
		approach: 'Set one rule: if I use it every day, my thumb reaches it without moving my grip. Then reworked 12 screens around it.',
		after: 'It’s a concept made from screenshots, not a shipped app, and nobody else has tested it. The first test I’d run: count how often people shift their grip to finish a task.',
		result: '12 screens reworked for one hand. It’s a concept, and nobody else has tried it yet.',
		board: [
			{ idea: 'Device switcher, add and account in the top corners', verdict: 'cut', why: 'Every reach means shuffling the phone. They moved into a navbar where the thumb rests.', img: '/images/nothing-x/before-home.webp', alt: 'The original Nothing X home screen' },
			{ idea: 'The top is for looking, the bottom is for tapping', verdict: 'kept', why: 'Eyes don’t get tired from reaching. Thumbs do.', img: '/images/nothing-x/after-home.webp', alt: 'The redesigned home screen with a bottom navbar' },
			{ idea: 'Move every button within reach', verdict: 'changed', why: 'Reset stayed at the top on purpose. It wipes every custom gesture, so it should be slightly hard to hit.' },
			{ idea: 'A round dial for the equaliser', verdict: 'cut', why: 'It hides what is happening to the sound. A better equaliser was the request that kept coming back in Play Store reviews.' },
			{ idea: 'Faders with a live curve', verdict: 'kept', why: 'A fader looks draggable, so nobody needs a tutorial, and the curve shows the change as you make it.' },
		],
	},
	'connect-head-sony-ult-wear': {
		problem: 'Sony’s app for my headphones was slow to connect and clunky to use, and Sony doesn’t publish how the app talks to them.',
		approach: 'Built Mac and Android apps on Gadgetbridge’s open-source reverse engineering, and let the two share a headset that accepts one controlling connection.',
		after: 'Free and open source, with downloads for Mac and Android. The Android release went from 18.6 MB to 2 MB.',
		result: 'Unofficial, free, and out for both. The Android one is 2 MB.',
		board: [
			{ idea: 'Let each app connect to the headphones directly', verdict: 'cut', why: 'The headphones accept one controlling connection, so the two apps kept knocking each other off.' },
			{ idea: 'The phone sends its commands through the Mac', verdict: 'kept', why: 'The Mac is the friend already holding the headphones. The phone just tells it what to do.' },
			{ idea: 'Connect the moment the phone app opens', verdict: 'changed', why: 'It sometimes grabbed the link before it found the Mac. Now it waits briefly first.' },
			{ idea: 'Accept any request on the local network', verdict: 'cut', why: 'Each request must carry the headphones’ Bluetooth address, so only devices paired with them can use it.' },
			{ idea: 'Three tiles at the top of the first screen', verdict: 'cut', why: 'Battery is what I check most, so it got the space to itself.' },
			{ idea: 'Drag the sound curve straight away', verdict: 'changed', why: 'Scrolling past it changed my sound twice. Now it needs a short hold first.' },
			{ idea: 'A 3D model of the headphones', verdict: 'cut', why: 'Two tries looked bad. A drawing stays sharp and suits a printed page.' },
			{ idea: 'Put it on Google Play right away', verdict: 'cut', why: 'It needs a paid account and a two-week test with 12 people. GitHub was enough for a first version.' },
		],
	},
	'dialhack-cmf-buds-dial': {
		problem: 'The Smart Dial on my earbuds case only changes the volume. Could it scroll, scrub video and run macros on a Mac?',
		approach: 'Measured what the dial really sends over Bluetooth before writing the app, then designed around those limits.',
		after: 'Released as a Mac menu-bar app with five dial modes. It isn’t notarized, doesn’t support Intel Macs, and tops out at about three steps a second.',
		result: 'Out as a Mac app with five dial modes. It also keeps a log of how I fidget.',
		board: [
			{ idea: 'Long press to switch modes', verdict: 'cut', why: 'It arrived in 0 of 10 tries. Long presses never reach the Mac.' },
			{ idea: 'Double press, then turn', verdict: 'kept', why: 'Only two press gestures exist. This makes a third out of them.' },
			{ idea: 'A 500 ms window to start turning', verdict: 'changed', why: 'In real use the first turn came 0.8 to 1.2 seconds later, so the default became 1200 ms.' },
			{ idea: 'Always restore the volume after each click', verdict: 'changed', why: 'Fast spins lost most of their clicks. It became a setting, with the trade-off explained.' },
			{ idea: 'Always show the fidget classifier’s result', verdict: 'cut', why: 'It only appears when it beats guessing the most common label.' },
		],
	},
	'market-pulse-job-market-intelligence': {
		problem: 'Job postings are scattered and change daily, so it’s hard to say which skills or roles are being asked for right now.',
		approach: 'Built a scheduled pipeline that sorts postings by role, seniority and skill into PostgreSQL, then opened it to AI assistants through five MCP tools.',
		after: 'It runs by itself each day, apart from a six-week gap in the fall. It describes the postings it collects, not the whole job market.',
		result: 'It’s live and refreshes itself daily. It once stopped for six weeks, and I now know it needs an alarm.',
		board: [
			{ idea: 'Let the language model work out the numbers', verdict: 'cut', why: 'The statistics are computed first. The model only puts them into plain English, and can still get that wrong.' },
			{ idea: 'Serve the tools locally and over the web', verdict: 'kept', why: 'The same five tools run over local stdio and remote HTTP.' },
			{ idea: 'Leave the remote server open', verdict: 'cut', why: 'It sits behind a bearer token, with a rate limit for each address.' },
			{ idea: 'Call a listing a job', verdict: 'changed', why: 'Counts are listings, not confirmed hires or distinct vacancies, and the page says so.' },
		],
	},
	'genre-controlled-story-generation-qlora': {
		problem: 'Ask a small language model for a romance and it may drift out of the genre, repeat itself or lose the ending.',
		approach: 'Cleaned and annotated 709 prompt and story pairs, fine-tuned Gemma-3-1B with QLoRA, and compared it with the untouched model on the same test set.',
		after: 'Perplexity fell 39.8%, yet an LLM judge scored the tuned stories lower on a small sample (3.000 against 3.767). A better loss was not a better story.',
		result: 'Perplexity fell 39.8%, but in a small test an AI judge still preferred the original model’s stories.',
		board: [
			{ idea: 'Train the whole model', verdict: 'cut', why: 'Too heavy for the compute I had. QLoRA trains small adapters and leaves the base weights frozen.' },
			{ idea: 'Say the genre in every training example', verdict: 'kept', why: 'The model should respond to the genre and the prompt, not simply carry on the text.' },
			{ idea: 'Stop at lower perplexity', verdict: 'cut', why: 'The judged stories pointed the other way, so both results are reported.' },
			{ idea: 'Let an LLM judge settle the quality question', verdict: 'changed', why: 'Creative quality is subjective and the sample was small. It supports the evaluation; it doesn’t decide it.' },
		],
	},
	'medpredicts-hospital-readmission-forecasting': {
		problem: 'Some patients with diabetes are back in hospital within 30 days, and a risk score alone doesn’t say who to call first or why.',
		approach: 'Found five mistakes in my first version, rebuilt it on one clean stay per patient, and gave every score its reasons, their sources and an example follow-up.',
		after: 'The 30% it ranks riskiest hold about half of all returns. It has had no clinical validation and no real-world use.',
		result: 'The first version looked better because it was wrong. The rebuilt one is honest, and still a prototype.',
		board: [
			{ idea: 'Lead with accuracy', verdict: 'cut', why: 'It was 87% right and caught 7 of every 100 who came back. Saying “nobody will” would have been 89% right.' },
			{ idea: 'Use weather and air quality to guess risk', verdict: 'cut', why: 'The records have no dates, so the matches were made up. In a labelled simulation, weather and holidays added nothing.' },
			{ idea: 'Use weather and holidays to plan the follow-up', verdict: 'kept', why: 'A real forecast or a holiday can still move a call earlier.' },
			{ idea: 'Fixed cut-offs for high and medium risk', verdict: 'changed', why: 'Teams can only call so many people. The groups are now the top 10%, the next 20% and the rest.' },
			{ idea: 'Let the AI explain the risk freely', verdict: 'changed', why: 'It now has to name its sources, and each one is checked against the list it was given.' },
		],
	},
	'vehicle-insurance-eligibility-mlops-pipeline': {
		problem: 'A model in a notebook can’t answer a request, and nobody can be sure which data produced it.',
		approach: 'Validated the inputs, versioned data and models with DVC, and served predictions through a FastAPI service with CI/CD.',
		after: 'Deployed on AWS EC2 as a working prediction service. It was a learning project, so there is no business outcome to report.',
		result: 'It ran as a working service on AWS. This one was for learning, so there’s no business result to claim.',
		board: [
			{ idea: 'Finish at a trained notebook model', verdict: 'cut', why: 'The point was a service that takes a request and returns a prediction.' },
			{ idea: 'Keep data and models in ordinary Git', verdict: 'cut', why: 'DVC tracks them separately and links each model to the data that made it.' },
			{ idea: 'Check the inputs before training and predicting', verdict: 'kept', why: 'The pipeline shouldn’t depend on somebody cleaning a file by hand.' },
		],
	},
	'recommenderx-cloud-movie-recommendation-saas': {
		problem: 'Browsing a big catalog by title or genre ignores the best clue about what you’ll like: what you’ve already rated.',
		approach: 'Built a Django app where ratings feed collaborative filtering, with watchlists, reviews and short AI summaries of them.',
		after: 'Deployed on Railway with Google Cloud SQL and Storage behind it. I didn’t measure recommendation quality with users.',
		result: 'Built and deployed end to end. I haven’t tested the picks with real viewers.',
		board: [
			{ idea: 'Recommend by genre', verdict: 'cut', why: 'Genre says what a film is, not whether you’d like it. Ratings carry the preference.' },
			{ idea: 'Ask everyone to log in first', verdict: 'cut', why: 'Anyone can browse. You sign in only to rate, review or save.' },
			{ idea: 'Keep posters in the database', verdict: 'cut', why: 'Images went to Cloud Storage and records to Cloud SQL, so each does its own job.' },
		],
	},
	'student-success-prediction': {
		problem: 'By the time a student drops out, it’s too late to help. Can enrollment records flag the risk earlier?',
		approach: 'Cleaned 4,424 student records down to 3,501, then compared five models at predicting dropout, still enrolled or graduated.',
		after: 'Logistic regression had the best test accuracy and F1. It was coursework, never used at a school.',
		result: 'Of the five models I tried, logistic regression did best on students it hadn’t seen. It was coursework, never used at a school.',
		board: [
			{ idea: 'Pick the model that fits training data best', verdict: 'cut', why: 'The decision tree led on training data. Logistic regression led on data it hadn’t seen.' },
			{ idea: 'Use all 37 original features', verdict: 'changed', why: 'Cleaning, grouping and encoding brought them to 26.' },
			{ idea: 'Remove outliers with the IQR rule', verdict: 'kept', why: 'It reduced noise. It also took out records, so results describe the cleaned sample.' },
		],
	},
};
