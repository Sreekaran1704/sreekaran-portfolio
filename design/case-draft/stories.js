// The words of every project's short story, one sentence to a screen. rooms.js draws them over the running page.
// `sheet`: a white page with one or two big numbers, [before, number, after, blue?].
window.STORIES = {
	lettersplus: {
		ink: '#f6ecd8', dir: 'lp',
		screens: [
			{ photo: 'letter', webp: 1, lift: -12, high: 1, title: 'A letter to yourself, opened a year later', line: 'Lettersplus is my Android diary app. You seal a letter today, and it opens on the same day next year.' },
			{ photo: 'apply', title: 'I had sent 6,500 job applications.', line: 'And I couldn’t tell you what I did yesterday. A friend told me to start a diary.' },
			{ photo: 'seal', title: 'So I made one that asks for a minute.', line: 'A few lines are enough. Then you seal it, and get on with your life.' },
			{ photo: 'back', title: 'A year later, it comes back.', line: 'And you can answer the person who wrote it: you.' },
			{ photo: 'looks', title: 'The first version had bunnies.', line: 'Then I imagined opening a hard memory in it. So I rebuilt it, until it felt like paper.' },
			{ sheet: [['I talked with all', '23', 'early testers, and rebuilt the parts that annoyed them.'], ['A week after installing,', '18', 'people were still opening it.', 1]], title: 'Then strangers could download it.', line: 'It’s on Google Play. What you write stays on your phone, unless you back it up or share it.' },
		],
		end: { ask: 'Do people need it every day?', answer: 'Not yet.', line: 'The first public review liked the design, but saw no reason to open it often. They’re right. That’s what I’m working on next.', links: ['Get the app', 'Read the full study', 'Watch the 45-second film'], next: 'Did assigned seats slow Southwest down?' },
	},
	loan: {
		ink: '#f6ecd8', dir: 'loan',
		screens: [
			{ photo: 'bank', lift: -20, title: 'How many bank loans will run late?', line: 'Every three months, U.S. banks report it. I tried to guess the next year of those reports.' },
			{ photo: 'hidden', title: 'I covered the end, and asked for a guess.', line: 'I asked one classic method and two newer machine learning models, 59 times each.' },
			{ photo: 'score', title: 'One score was almost perfect.', line: 'Nobody guesses late loans that well. So I went looking for a mistake.' },
			{ photo: 'slipped', title: 'The answers had been showing.', line: 'It was my mistake. A few practice questions had their answers inside the test.' },
			{ sheet: [['With the answers showing, it missed by', '2.5%', 'of what a simple guess misses by.'], ['Once I covered them, it missed by', '62%', 'of what a simple guess misses by.', 1]], title: 'I fixed it, and ran everything again.', line: 'The worse score is the true one.' },
			{ photo: 'five', title: 'The classic won all five.', line: 'The bars show the misses, so shorter is better. Gold is the classic, cream the better newer one.' },
		],
		end: { ask: 'So are newer models bad?', answer: 'I can’t say that.', line: 'They had only 142 quarters to learn from, and only past loan numbers. Next, I’d show them something new, like unemployment.', links: ['Read the full study', 'See the code'], next: 'An earbuds case that controls my Mac' },
	},
};
