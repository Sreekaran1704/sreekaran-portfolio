// Short board summaries; full methodology stays in each project's case study.
export const projectNotes = {
  'nothing-x-one-handed-redesign': {
    displayTitle: 'Nothing X, redesigned for one hand',
    summary: 'I redesigned the Nothing X app, the one I open most for my CMF Buds Pro 2, so everything I tap every day sits within reach of my thumb.',
    metric: '12 screens', finding: 'Everything from the top of the screen moved into a bottom navbar; Device Settings and About became one Settings tab; Reset stayed at the top on purpose, out of reach of accidental taps.',
    annotation: 'One thumb. Every screen.', stages: ['Spot the reach', 'Move it down', 'Make it fun'],
    detailsLabel: 'Read the redesign',
  },
  'southwest-assigned-seating': {
    displayTitle: 'Did assigned seating slow Southwest down?',
    featured: true,
    summary: 'I compared Southwest with American, Delta and United on 324 shared routes, using 33 months of federal flight records.',
    metric: '1.5 → 7.0 min', finding: 'Southwest’s departure gap to its rivals grew from 1.5 to 7.0 minutes. About 3.6 minutes of the increase came after assigned seating began; bag fees showed no effect separable from noise.',
    annotation: 'Same routes. Same months. One airline changed.', visual: 'estimates', detailsLabel: 'Read case study',
    estimatesLabel: 'Minutes later than its rivals',
    estimates: [
      { label: 'Before', sub: 'Jan 2024 to Apr 2025', value: '1.5' },
      { label: 'After seating', sub: 'Feb to Jul 2026', value: '7.0', tone: 'down' },
    ],
    estimatesNote: 'Average departure gap · Same routes, same months'
  },
  'loan-default-forecasting': {
    displayTitle: 'Loan delinquency forecasting',
    label: 'Question the forecast',
    summary: 'Can modern machine learning beat a classical forecast on five U.S. loan-delinquency series?',
    metric: '5 of 5', finding: 'ARIMA beat both ML models after data leakage was fixed.',
    annotation: 'A simpler model. A more honest answer.', visual: 'forecast',
  },
  'fanhouse-membership-analysis': {
    displayTitle: 'FanHouse: more product value, more payments?',
    label: 'Look beyond the obvious',
    summary: 'I followed 40,000 synthetic customers to separate who joins a membership from what the program changes.',
    metric: '+$0.1367/day', finding: 'Net-payment 95% interval: −$0.0232 to +$0.0027 per customer/day. Higher payments were not established.',
    annotation: 'More product value. What did the business keep?', visual: 'estimates', detailsLabel: 'Read case study', liveLabel: 'Explore dashboard',
    estimates: [
      { label: 'Product value', sub: 'before discounts', value: '+$0.1367', tone: 'up' },
      { label: 'Net payments', sub: 'after discounts & coins', value: '−$0.0103', tone: 'down' },
    ],
    estimatesNote: 'per customer / day · Matched DiD · Profit not estimated',
  },
  'lookback-daily-memory-journal': {
    displayTitle: 'LookBack',
    featured: true, label: '01 / One small thing a day',
    summary: 'A leather-bound Android diary: one small thing a day (words, a photo or your voice), and on the same date a year later it comes back as a letter from your past self, so you can write back.',
    metric: '120 Hz', finding: 'Frame timing showed the GPU, not JavaScript, was the bottleneck. Caching still objects as GPU textures cut janky frames when scrolling a year of 73 memories from 19% to 1.8%.',
    annotation: 'One small thing a day.', stages: ['Write today', 'Wait a year', 'Write back'], visual: 'letter',
    // The letter repeats the app's own reminder and reply wording.
    letter: { from: 'A little letter from 2025', line: 'One year ago today: …', reply: 'Write back to your past self' },
    facts: [
      { value: '1', label: 'memory a day' },
      { value: '1 yr', label: 'until it returns' },
      { value: '0', label: 'ads or trackers' },
    ],
    liveLabel: 'Get it on Google Play',
  },
  'connect-head-sony-ult-wear': {
    displayTitle: 'Connect Head',
    summary: 'An unofficial Mac and Android app for Sony ULT WEAR headphones, built because Sony’s own app was slow to connect and clunky to use.',
    metric: '2 apps, 1 seat', finding: 'The headphones accept only one controlling connection, so the phone sends its commands through the Mac over the local network instead of fighting it for the link.',
    annotation: 'Frustration, given a job.', stages: ['Redesign', 'Speak the protocol', 'Share one link'],
    liveLabel: 'Download for Mac & Android',
  },
  'dialhack-cmf-buds-dial': {
    displayTitle: 'DialHack',
    summary: 'Turn the Smart Dial on the CMF Buds Pro 2 case into a Mac input device, and learn how I fidget along the way.',
    metric: '1/16 per click', finding: 'Measured before building: each click is one volume step, capped at about 3 steps per second; long and triple presses never reach the Mac.',
    annotation: 'A volume knob, repurposed.', stages: ['Sniff the dial', 'Remap input', 'Analyze fidgets'],
    liveLabel: 'Download for Mac',
  },
  photocull: {
    displayTitle: 'PhotoCull',
    summary: 'Privacy-first computer vision for duplicate detection, event grouping, and explainable photo curation.',
    metric: '82.76% F1', finding: 'Near-duplicate F1 on a synthetic held-out benchmark (98.36% precision, 71.43% recall). Embedding hybrids added hard-negative false positives, so hashing stayed the default.',
    annotation: 'Fewer duplicates. Better shortlists. Photos stay local.', stages: ['Scan + hash', 'Group + rank', 'Shortlist'],
    detailsLabel: 'View project', liveLabel: 'Live demo',
  },
  'market-pulse-job-market-intelligence': {
    displayTitle: 'Market Pulse',
    summary: 'Turn scattered daily job postings into searchable, explainable market intelligence.',
    metric: 'Daily', finding: 'An automated pipeline turns job postings into computed statistics and AI summaries; generated text needs verification.',
    annotation: 'From job listings to a clearer picture.', stages: ['Job feeds', 'Clean + store', 'Ask + explore'],
  },
  'genre-controlled-story-generation-qlora': {
    displayTitle: 'Genre-controlled story generation',
    summary: 'Adapt a small language model to write fantasy, romance, and science-fiction stories.',
    metric: '39.8%', finding: 'Validation perplexity fell 39.8%, but the adapted model scored lower than the base model on a small LLM-judged writing sample.',
    annotation: 'A small model, finding its voice.', visual: 'language',
  },
  'medpredicts-hospital-readmission-forecasting': {
    displayTitle: 'MedPredicts',
    summary: 'An academic prototype combining hospital records and environmental context to predict 30-day readmission.',
    metric: 'XGBoost + RAG', finding: 'Risk predictions paired with generated explanations and example follow-up rules. Clinical validation and real-world use are not documented here.',
    annotation: 'Prediction, with a little more context.', stages: ['Patient + context', 'Predict risk', 'Explain'],
  },
  'vehicle-insurance-eligibility-mlops-pipeline': {
    displayTitle: 'Vehicle insurance MLOps',
    summary: 'Take an insurance eligibility model from an experiment to a reproducible prediction service.',
    metric: 'MLOps', finding: 'Versioned data, validation, and CI/CD support the deployed API.',
    annotation: 'Beyond the notebook.', stages: ['Validate', 'Train + version', 'Deploy API'],
  },
  'recommenderx-cloud-movie-recommendation-saas': {
    displayTitle: 'RecommenderX',
    summary: 'Help movie lovers discover their next watch through personalized recommendations.',
    metric: 'Cloud SaaS', finding: 'Recommendations, watchlists, ratings, and AI review summaries in one app.',
    annotation: 'Your next good movie starts here.', stages: ['Your ratings', 'Find patterns', 'Next watch'],
  },
  'student-success-prediction': {
    displayTitle: 'Student success prediction',
    summary: 'Use academic and enrollment data to classify dropout, enrolled, and graduate outcomes.',
    metric: 'Logistic regression', finding: 'The strongest tested model on accuracy and F1-score.',
    annotation: 'Find the signal. Support the student.', stages: ['Student data', 'Compare models', 'Classify outcome'],
  },
};
