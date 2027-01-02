// `topic` and `line` are what the front page shows; the rest is each article's own record.
export const articlesData = [
	{
		id: 6,
		topic: 'Cause and effect',
		line: 'A bank’s data said higher credit limits “cause” fewer missed payments. It isn’t that simple, and an old, plain method shows why.',
		title: 'The Unreasonable Effectiveness of Linear Regression',
		subtitle: 'What Chapter 4 of Causal Inference in Python taught me about an old friend.',
		description:
			'I thought I knew linear regression until a bank dataset showed higher credit limits "causing" fewer defaults. The article walks through confounding, why comparing similar customers breaks down with too many variables, the Frisch-Waugh-Lovell theorem as debias-and-denoise, extrapolation, how regression weights effects by treatment variance, and why not every variable deserves a seat in the model.',
		category: 'Causal Inference',
		year: '2026',
		readTime: '4 min read',
		image:
			'https://media.licdn.com/dms/image/v2/D5612AQFj70sHeFABaw/article-cover_image-shrink_720_1280/B56aFGpWDbHEAQ-/0/1792186606091?e=2147483647&v=beta&t=sHjgVsE17rZ7QwdE5LQgLPcaZEqM63vntV65YxKU8iE',
		tags: ['Causal Inference', 'Linear Regression', 'Confounding'],
		url: 'https://www.linkedin.com/pulse/unreasonable-effectiveness-linear-regression-ramasahayam-i3odc',
	},
	{
		id: 7,
		topic: 'Cause and effect',
		line: 'Some managers skipped the training. Others sneaked in. So how do you tell if it worked?',
		title: 'Propensity Score',
		subtitle: 'Finding the hidden coin flip inside messy, non-random data.',
		description:
			'I used a corporate manager-training program, where people skip sessions and others sneak in, to explain why naive comparisons lie when attendance is not random. The article introduces the propensity score as the probability of getting treated, matching as a dating app for data and why it can be biased, and how adjusting for who showed up changes the story.',
		category: 'Causal Inference',
		year: '2026',
		readTime: '7 min read',
		image:
			'https://media.licdn.com/dms/image/v2/D5612AQE0skjxKRtp2g/article-cover_image-shrink_720_1280/B56aFV4uNWHYAQ-/0/1792442295428?e=2147483647&v=beta&t=K1cN5VRAyfC5nVCFZxt-3EK3LRBaNBro_kRksqGpebI',
		tags: ['Causal Inference', 'Propensity Score', 'Matching'],
		url: 'https://www.linkedin.com/pulse/propensity-score-sreekaran-reddy-ramasahayam-huozc',
	},
	{
		id: 1,
		topic: 'How AI works',
		line: 'One question bothered me: how does a model even see your text? I followed it, step by step, until ChatGPT made sense.',
		title: 'How I Slowly Understood What’s Really Happening Inside LLMs like ChatGPT',
		subtitle: 'A personal journey into tokenization, probability, and next-token prediction.',
		description:
			'I wrote this as a learning trail through LLMs, starting from the first question that bothered me: how does a model even see text? The article walks through tokenization, Byte Pair Encoding, next-token probabilities, inference, and how a base model behaves like a compressed memory of internet text.',
		category: 'LLMs',
		year: '2026',
		readTime: '6 min read',
		image:
			'https://media.licdn.com/dms/image/v2/D5612AQGYsNTCkokjlw/article-cover_image-shrink_720_1280/B56ZyNiUK0HQAI-/0/1771901110337?e=2147483647&t=CIXogbKmWYdzF3MP57winUZ8IXh5kpzA4gLWTsYInjU&v=beta',
		tags: ['LLMs', 'Tokenization', 'Inference'],
		url: 'https://www.linkedin.com/pulse/how-i-slowly-understood-whats-really-happening-inside-ramasahayam-fkluc',
	},
	{
		id: 2,
		topic: 'How AI works',
		line: 'A machine can’t read words, only numbers. I explain how it gets from one to the other, as a bedtime story.',
		title: 'Bedtime Story: How Text Became Magic',
		subtitle: 'A story-style introduction to how neural networks read text.',
		description:
			'I used a bedtime-story format to explain why neural networks cannot directly read words and why text must become numbers first. The article introduces tokens, vocabularies, encoding, and the strange little bridge between human language and machine-readable input.',
		category: 'AI Fundamentals',
		year: '2026',
		readTime: '6 min read',
		image:
			'https://media.licdn.com/dms/image/v2/D5612AQGca4PQv6RXrg/article-cover_image-shrink_720_1280/B56ZycpdU4KMAI-/0/1772154640131?e=2147483647&t=7YC1oYTMMq1jc1R6eGN1CVaUwnmk1Zp0Ayn-cDYpj9o&v=beta',
		tags: ['Tokenization', 'Neural Networks', 'Storytelling'],
		url: 'https://www.linkedin.com/pulse/bedtime-story-how-text-became-magic-sreekaranreddy-ramasahayam-usync',
	},
	{
		id: 3,
		topic: 'How AI works',
		line: 'What does a model do with a word it has never seen? It cuts it into pieces it has.',
		title: 'Chapter 6: When Words Became Pieces',
		subtitle: 'The story of Byte Pair Encoding.',
		description:
			'This article explains Byte Pair Encoding through a story where characters, fragments, and frequent pairs slowly become a vocabulary. I wanted to show how BPE helps models handle unfamiliar words by breaking language into reusable pieces instead of memorizing every possible word.',
		category: 'NLP',
		year: '2026',
		readTime: '7 min read',
		image:
			'https://media.licdn.com/dms/image/v2/D5612AQEKBAFhR_42ig/article-cover_image-shrink_720_1280/B56Zy5y8XIIoAI-/0/1772643665877?e=2147483647&t=JYm1DAt8vGcyhQ54khU0jab8hv4nsqpdHfXQ3gjyLfE&v=beta',
		tags: ['BPE', 'Tokenization', 'NLP'],
		url: 'https://www.linkedin.com/pulse/chapter-6-when-words-became-pieces-story-byte-pair-ramasahayam-fongc',
	},
	{
		id: 4,
		topic: 'How AI works',
		line: 'It starts with a misunderstanding between Arjun and Meera. One word, two meanings. So how would a machine know which one you meant?',
		title: 'The Space Between Words',
		subtitle: 'How embeddings and position help models understand context.',
		description:
			'I built this article around a simple misunderstanding between Arjun and Meera: “I need space.” From there, I explain input-target pairs, token embeddings, positional embeddings, and why the same word can mean different things depending on where it stands and what surrounds it.',
		category: 'LLM Internals',
		year: '2026',
		readTime: '8 min read',
		image:
			'https://media.licdn.com/dms/image/v2/D5612AQFNnWyXjnHJ_g/article-cover_image-shrink_720_1280/B56ZzPaVYAI0AI-/0/1773006313777?e=2147483647&t=G55wu-LQEiWbHpuYVU_Zp8poI1Qu6a-TMA6uSuj7Gv4&v=beta',
		tags: ['Embeddings', 'Context', 'Transformers'],
		url: 'https://www.linkedin.com/pulse/space-between-words-sreekaranreddy-ramasahayam-fbsgc',
	},
	{
		id: 5,
		topic: 'How AI works',
		line: 'A father tells his little girl how machines learned to remember, and which word to look back at.',
		title: 'The Night Before Attention Was Born',
		subtitle: 'A bedtime story about how machines learned to remember.',
		description:
			'I used a story between a father and a little girl to explain why attention became such an important idea in AI. The article starts with old encoder-decoder models, memory, vectors, and the problem that eventually made attention feel less like a feature and more like a rescue mission.',
		category: 'Attention',
		year: '2026',
		readTime: '10 min read',
		image:
			'https://media.licdn.com/dms/image/v2/D5612AQFMIzugdRzYvw/article-cover_image-shrink_720_1280/B56Zzo26WSH8AM-/0/1773433235807?e=2147483647&t=PTBjhg3R-6u0X_3N1oe8S1KxIwQ7-F8lcCkjixRT0BA&v=beta',
		tags: ['Attention', 'Transformers', 'Storytelling'],
		url: 'https://www.linkedin.com/pulse/night-before-attention-born-sreekaranreddy-ramasahayam-dsmxc',
	},
];
