// Question suggestions for the "Ask Me" widget.
//
// Four categories, one shown per category. Which specific question appears is
// picked on the client after mount, so repeat visitors don't always see the
// same four, and so server and client markup never disagree on first paint.

export const suggestionCategories = [
	{
		id: 'about',
		label: 'About',
		questions: [
			'Who are you and what do you do?',
			'What kind of role are you looking for?',
			'What got you into data analysis?',
			'What do you like about designing?',
			'What did you study, and what stuck?',
		],
	},
	{
		id: 'experience',
		label: 'Experience',
		questions: [
			'Walk me through your work experience.',
			'What did you do at Sree Nirman?',
			'What was your impact at Avanthi High School?',
			'Have you worked with stakeholders directly?',
		],
	},
	{
		id: 'projects',
		label: 'Projects',
		questions: [
			'Did assigned seating slow Southwest down?',
			'Tell me about the FanHouse case study.',
			'What is Lettersplus, and how do its letters travel phone to phone?',
			'Why did you redesign the Nothing X app?',
			'What is Connect Head and why did you build it?',
			'What is DialHack and how did you build it?',
			'What is Market Pulse?',
			'How did the QLoRA fine-tuning project go?',
			'What did you build for hospital readmission prediction?',
		],
	},
	{
		id: 'skills',
		label: 'Skills',
		questions: [
			'What does your technical stack look like?',
			'How strong is your SQL?',
			'What experience do you have with LLMs?',
			'Have you deployed models to production?',
		],
	},
];

// Follow-ups offered after an answer. The first matching topic wins; `general`
// is the fallback when nothing matches.
const followUpTopics = [
	// The jobs come ahead of the project topics on purpose: an answer about a job
	// routinely mentions a tool or metric a project also uses, and the employer's
	// name is the stronger signal of what the visitor is actually asking about.
	// Every question here must have its answer in askMeContext.js.
	{
		id: 'sreeNirman',
		match: /sree nirman|construction|\bbid/i,
		questions: [
			'How did you price bids from so few records?',
			'How did you help the Sree Nirman team grow?',
			'Why did you rule out comparing with past prices?',
		],
	},
	{
		id: 'avanthi',
		match: /avanthi|high school|scholarship|admission/i,
		questions: [
			'How did you test the admission message?',
			'How did the scholarship model work?',
			'What were the limits of the admission test?',
		],
	},
	{
		id: 'experience',
		match: /internship|intern\b|lab assistant|assistantship|stakeholder|work history|employer/i,
		questions: [
			'What did you do at Sree Nirman?',
			'What was your impact at Avanthi High School?',
			'What did you do as a lab assistant?',
		],
	},
	{
		id: 'southwest',
		match: /southwest|assigned seat|bag fee|airline|turnaround/i,
		questions: [
			'How did you rule out weather and outages?',
			'Why don’t you claim a bag-fee effect?',
			'What are the limits of that study?',
		],
	},
	{
		id: 'nothingx',
		match: /nothing[- ]?x\b|one[- ]handed|thumb reach|ultra bass/i,
		questions: [
			'Which screens did you change the most?',
			'Why did you keep Reset out of reach?',
			'How would you test the Nothing X redesign?',
		],
	},
	{
		id: 'fanhouse',
		match: /fanhouse|causal|propensity|difference-in-differences|diff-in-diff|a\/b|experiment|membership/i,
		questions: [
			'What did the pre-launch spending gap reveal?',
			'Why did product value and net payments differ?',
			'Was that real company data?',
		],
	},
	{
		id: 'health',
		// No bare "xgboost": it appears in the Avanthi work and in any stack
		// answer, neither of which is a question about the healthcare project.
		match: /medpredict|readmission|hospital|clinical|patient|smote|qwen|risk tier/i,
		questions: [
			'How did you decide on the risk tiers?',
			'What was wrong with the first version?',
			'How does the RAG explanation layer work?',
		],
	},
	{
		id: 'llm',
		match: /qlora|lora|gemma|fine-tun|llm|perplexity|story generation|rag|faiss|prompt/i,
		questions: [
			'Did QLoRA actually improve the output quality?',
			'What hyperparameters did you train with?',
			'Where else have you used RAG?',
		],
	},
	{
		id: 'marketpulse',
		// Deliberately narrow: bare "pipeline" shows up in answers about almost
		// every role, and would drag Market Pulse follow-ups onto unrelated turns.
		match: /market pulse|fastmcp|\bmcp\b|adzuna|remoteok|render/i,
		questions: [
			'How is Market Pulse deployed?',
			'What does the MCP server expose?',
			'What other data pipelines have you built?',
		],
	},
	{
		id: 'skills',
		match: /skill|stack|tool|python|sql|aws|docker|deploy|mlops|cloud|kubernetes|dbt|bigquery/i,
		questions: [
			'Which of those have you shipped to production?',
			'How comfortable are you with cloud infrastructure?',
			'Where have you used dbt and BigQuery?',
		],
	},
	{
		id: 'hiring',
		match: /hire|hiring|role|job|available|open to|contact|reach|email|relocat|visa|graduate/i,
		questions: [
			'Where are you open to working?',
			'What is the best way to reach you?',
			'When did you finish your degree?',
		],
	},
	{
		id: 'general',
		match: /.*/,
		questions: [
			'Which project changed how you think?',
			'Walk me through your work experience.',
			'What does your technical stack look like?',
		],
	},
];

export function getFollowUps(question = '', answer = '') {
	// The model writes some hyphens and spaces as special characters.
	const haystack = `${question} ${answer}`.replace(/[\u2010\u2011]/g, '-').replace(/[\u00a0\u202f]/g, ' ');
	const topic =
		followUpTopics.find((t) => t.id !== 'general' && t.match.test(haystack)) ||
		followUpTopics[followUpTopics.length - 1];
	return topic.questions.filter((next) => next !== question);
}

export function pickSuggestions() {
	return suggestionCategories.map((category) => ({
		category: category.label,
		question:
			category.questions[Math.floor(Math.random() * category.questions.length)],
	}));
}

// Deterministic first render; the client swaps in a random set after mount.
export const defaultSuggestions = suggestionCategories.map((category) => ({
	category: category.label,
	question: category.questions[0],
}));
