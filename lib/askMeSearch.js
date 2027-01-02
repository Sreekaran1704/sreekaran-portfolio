// Finds the few facts a question needs, so the AI gets those and nothing else.
//
// data/askMeContext.js is the library: each block is a job, a project or a side
// of me, and each line in it is one fact. Three signals rank the facts:
//   1. the subject: a block whose `match` fits the question;
//   2. the words: how many of the question's words a fact has, rare words
//      counting for more (BM25, the usual measure in search engines);
//   3. the last exchange, when a question points back ("how long were you there?").
// Visitors use other words than I do, so a line may end in [asked as: ...]. Those
// hints are searched and never sent. A fact brings its block's title and warnings along ("this data is synthetic").
// When the search isn't `sure`, lib/askMeHelper.js picks the subject instead.
// `npm run check-ask-me` proves that known questions still find their facts.
import { CORE_CONTEXT, DETAIL_BLOCKS, GENERAL_BLOCKS, RULES } from '../data/askMeContext.js';

// Characters, about 4.3 to a token.
const ROOM = 2400; // for a pointed question
const WIDE_ROOM = 3300; // for "tell me about..." or several subjects

const COMMON = new Set('a an the and or but of to in on at for with from by as is are was were be been being am do does did done have has had having can could would should will shall may might must it its this that these those there here he she him his her they them their i me my mine you your yours we us our what which who whom whose when where why how if then than so not no yes any some all more most much many very just about into over out up down off also too s t re ve ll d m one ones thing things get got go going went make made let tell say said give show know please sreekaran ramasahayam reddy person guy candidate'.split(' '));
// Words that ask for the whole picture rather than for one fact.
const WIDE = new Set('project work describe explain overview summary summarise summarize detail story walk through build create develop role case study app experience job happen idea purpose reason want need look like good stack technical skill tool article writing background'.split(' '));

// What visitors say, and what my notes say.
const ALSO = {
	accuracy: 'precision recall auc mae result', accurate: 'precision recall auc mae', achieve: 'result improve', boss: 'principal ceo founder correspondent', bug: 'bug fixed leak mistake', budget: 'cost saving variance',
	challenge: 'bug mistake problem limit', coach: 'coaching taught teaching', coworker: 'team engineer', customer: 'user visitor customer', dashboard: 'tableau dashboard', difficult: 'bug mistake problem', fail: 'mistake bug drop flawed', failure: 'mistake bug drop flawed',
	find: 'result verdict', found: 'result verdict', feedback: 'tester user review talked', hardest: 'bug mistake problem', headset: 'headphone', impact: 'result improving saving cut', improve: 'improved improving gain', interview: 'interview hire', kid: 'student', lead: 'owner ownership hire team', leadership: 'owner ownership hire team', manage: 'owner ownership team hire', mentor: 'coaching taught', mistake: 'mistake bug leak flawed',
	money: 'cost saving', outcome: 'result', performance: 'hz frame result', pipeline: 'pipeline etl ingestion', privacy: 'private encrypt server phone', problem: 'bug limit mistake', rating: 'review star', recruit: 'hire interview resume', review: 'review star', revenue: 'cost saving', safe: 'privacy encrypt', salary: 'pay', secure: 'privacy encrypt security', security: 'encrypt bearer signed key',
	stakeholder: 'stakeholder ceo principal correspondent founder board', startup: 'startup early stage', student: 'student', success: 'result', teach: 'taught teaching coaching', test: 'test tester tested', tester: 'alpha tester user', users: 'user alpha tester opening', user: 'user alpha tester', weakness: 'limit weak', wrong: 'mistake flawed bug', limitation: 'limit', caveat: 'limit',
};

const plain = (text) => text.toLowerCase().replace(/[\u2010\u2011\u2013\u2014]/g, '-').replace(/[\u00a0\u202f]/g, ' ').replace(/[\u2018\u2019]/g, "'");
// "pricing", "priced" and "prices" are one word here
function stem(word) {
	if (word.length < 4 || /\d/.test(word)) return word;
	let w = word.replace(/'s?$/, '');
	w = w.replace(/ies$/, 'y').replace(/(sses|shes|ches|xes)$/, (m) => m.slice(0, -2)).replace(/([^su])s$/, '$1');
	if (w.length > 5) w = w.replace(/(ing|ed|ment|ly)$/, '');
	return w.replace(/(.)\1$/, '$1').replace(/e$/, '');
}
const words = (text) => (plain(text).match(/[a-z0-9][a-z0-9+#']*/g) || []).filter((w) => !COMMON.has(w)).map(stem).filter(Boolean);

const TITLE = /^(---|===)/;
// Lines that guard against a false claim. They always travel with their block.
const WARNING = /^(IMPORTANT|Do not|Scope:|Limits:|Limitation:|Note:|If asked why I design|Independent (synthetic|project on real)|Solo UI\/UX|Privacy, exactly|The only usage)|never claim|my only title/i;

const BLOCKS = [...DETAIL_BLOCKS, ...GENERAL_BLOCKS].map((block) => {
	const lines = block.text.split('\n').filter(Boolean);
	const title = TITLE.test(lines[0]) ? lines.shift() : '';
	return { ...block, title, lines, general: GENERAL_BLOCKS.includes(block) };
});

const FACTS = BLOCKS.flatMap((block) => {
	const named = words(block.title);
	return block.lines.map((line, place) => {
		const [text, hint = ''] = line.split(/\s*\[asked as: (.*)\]$/);
		const has = new Map();
		for (const w of [...words(text), ...words(hint), ...words(hint)]) has.set(w, (has.get(w) || 0) + 1);
		const head = words(text.match(/^[•\s]*([^:]{3,45}):/)?.[1] || '');
		return { block, text, place, has, named, head, length: [...has.values()].reduce((a, b) => a + b, 0), warning: WARNING.test(text) };
	});
});
// What the helper chooses from: each subject's title and what its lines are about.
export const SUBJECTS = BLOCKS.map((block) => ({
	id: block.id,
	title: block.title.replace(/^[-=\s]+|[-=\s]+$/g, ''),
	holds: FACTS.filter((f) => f.block === block).map((f) => f.text.match(/^[•\s]*([^:.]{3,32}):/)?.[1]).filter((label) => label && !/^(Links|Tools|Role|Note|IMPORTANT)/.test(label)).slice(0, 9).join(', '),
}));
const USUAL = FACTS.reduce((sum, fact) => sum + fact.length, 0) / FACTS.length;
const SEEN_IN = new Map();
for (const fact of FACTS) for (const w of new Set([...fact.has.keys(), ...fact.named])) SEEN_IN.set(w, (SEEN_IN.get(w) || 0) + 1);
const rarity = (w) => Math.log(1 + (FACTS.length - (SEEN_IN.get(w) || 0) + 0.5) / ((SEEN_IN.get(w) || 0) + 0.5));

function fit(fact, asked) {
	let sum = 0;
	for (const [w, weight] of asked) {
		const n = fact.has.get(w) || 0;
		if (n) sum += weight * rarity(w) * ((n * 2.2) / (n + 1.2 * (0.5 + (0.5 * fact.length) / USUAL)));
		if (fact.head.includes(w)) sum += weight * rarity(w) * 0.8; // the label at the start of a line
		if (fact.named.includes(w)) sum += weight * rarity(w) * 0.35;
	}
	return sum;
}

const POINTS_BACK = /\b(that|those|these|this|there|else|other|it|the (redesign|study|project|test|app|tool|model|first version))\b/i;
const IN_THE_CORE = /\bgpa\b|reach you|contact|e-?mail|phone number|open to work|(finish|get|earn|complete).*degree|graduat|visa|sponsor|relocat|\bremote|salary|notice period/i;
const fits = (blocks, text) => blocks.filter((block) => block.match.test(plain(text)));

// The subjects a question names, or points back to.
function subjectsOf(question, history) {
	const [jobs, sides] = [BLOCKS.filter((b) => !b.general), BLOCKS.filter((b) => b.general)];
	const named = fits(jobs, question);
	let before = [];
	if (!named.length || POINTS_BACK.test(question)) {
		const last = history.slice(-2);
		for (const turn of [...last.filter((m) => m.role === 'user'), ...last.filter((m) => m.role !== 'user')]) if (!before.length) before = fits(jobs, turn.content);
	}
	const general = fits(sides, question);
	// "skills" and "writing" are loose matches: a named subject comes before them
	return { named, before, general };
}

// `subjects` are block ids picked by the helper; without them the search decides.
export function search(question = '', history = [], subjects = null) {
	const { named, before, general } = subjectsOf(question, history);
	const picked = subjects ? BLOCKS.filter((b) => subjects.includes(b.id)) : [];
	// With no job or project named, what came before is the subject; failing that, a side of me.
	const first = [...named, ...picked].length ? [...named, ...picked] : before.length ? before : general;
	const strong = new Set(first); const weak = new Set([...before, ...general].filter((b) => !strong.has(b)));
	// Lettersplus is kept in several blocks
	if (first.some((b) => b.id.startsWith('lettersplus'))) BLOCKS.filter((b) => b.id.startsWith('lettersplus') && !strong.has(b)).forEach((b) => weak.add(b));
	const asked = new Map();
	for (const w of plain(question).match(/[a-z0-9][a-z0-9+#']*/g) || []) {
		if (COMMON.has(w)) continue;
		asked.set(stem(w), 1);
		for (const also of (ALSO[w] || ALSO[stem(w)] || ALSO[w.replace(/s$/, '')] || '').split(' ').filter(Boolean)) if (!asked.has(stem(also))) asked.set(stem(also), 0.45);
	}

	const ranked = FACTS.map((fact) => ({ fact, words: fit(fact, asked) })).map((r) => ({ ...r, score: r.words + (strong.has(r.fact.block) ? 6 : weak.has(r.fact.block) ? 4 : 0) })).sort((a, b) => b.score - a.score || a.fact.place - b.fact.place);

	// How much of the question did we recognise?
	const own = [...asked].filter(([, weight]) => weight === 1).map(([w]) => w);
	const pointed = own.filter((w) => !WIDE.has(w) && ![...WIDE].some((x) => stem(x) === w));
	const best = ranked.slice(0, 4).map((r) => r.fact);
	const found = pointed.filter((w) => best.some((fact) => fact.has.has(w) || fact.named.includes(w)));
	const part = pointed.length ? found.reduce((a, w) => a + rarity(w), 0) / pointed.reduce((a, w) => a + rarity(w), 0) : 0;
	const core = IN_THE_CORE.test(question);
	// Sure when a job or project is named or pointed back to, or a side of me is the
	// best match by words alone. Loose word matches are not enough.
	const byWords = ranked.reduce((a, b) => (b.words > a.words ? b : a));
	const aside = general.length > 0 && (!pointed.length || (part >= 0.5 && general.includes(byWords.fact.block)));
	const sure = Boolean(subjects) || core || named.length > 0 || before.length > 0 || aside;

	// Words that only name the subject ("Market Pulse") don't say what about it is wanted.
	const about = pointed.filter((w) => ![...strong].some((b) => words(b.title).includes(w) || words(b.id.replace(/([A-Z])/g, ' $1')).includes(w)));
	const wide = strong.size > 0 && !about.length;
	const room = wide || strong.size > 1 ? WIDE_ROOM : ROOM;

	const chosen = new Set(); const opened = new Set(); let used = 0;
	const add = (fact) => {
		if (chosen.has(fact)) return true;
		const bring = [fact, ...(opened.has(fact.block) ? [] : FACTS.filter((f) => f.block === fact.block && f.warning && f !== fact))];
		const size = bring.reduce((a, f) => a + (chosen.has(f) ? 0 : f.text.length), opened.has(fact.block) ? 0 : fact.block.title.length);
		if (used + size > room && chosen.size) return false;
		bring.forEach((f) => chosen.add(f)); opened.add(fact.block); used += size;
		return true;
	};
	if ((subjects && !subjects.length && !named.length) || (core && !strong.size && !before.length)) { /* the core already says it, or it isn't about me */ } else {
		const top = ranked[0]?.score || 0;
		// "What is X, and how does it ...?" wants the opening line too
		if (!wide && /\bwhat('s| is| was)\b|tell me about/.test(plain(question))) [...strong].filter((b) => !b.general && words(b.title).some((w) => asked.get(w) === 1)).slice(-1).forEach((b) => add(FACTS.find((f) => f.block === b)));
		if (wide) {
			// each subject's best match first, then its lines from the top, turn by turn
			const order = [...strong].map((block) => { const mine = FACTS.filter((f) => f.block === block && !/^(Links|Tools)/.test(f.text)); const lead = ranked.find((r) => r.fact.block === block && r.words > 0)?.fact; return [...new Set([mine[0], lead, ...mine].filter(Boolean))]; });
			for (let i = 0; i < 12; i += 1) for (const mine of order) if (mine[i]) add(mine[i]);
		} else {
			// Another project joins in only if it answers the words about as well as the subject does.
			const bestWords = Math.max(...ranked.map((row) => row.words));
			for (const { fact, score, words: match } of ranked) {
				if (score <= 0 || score < top * 0.42) break;
				if (match === 0 && chosen.size >= 3) continue; // right subject, but nothing that was asked about
				if (strong.size && !strong.has(fact.block) && match < bestWords * (weak.has(fact.block) ? 0.6 : 0.8)) continue;
				add(fact);
			}
		}
	}

	const text = BLOCKS.filter((b) => opened.has(b)).map((b) => [b.title, ...FACTS.filter((f) => f.block === b && chosen.has(f)).map((f) => f.text)].filter(Boolean).join('\n')).join('\n\n');
	return { text, sure, subjects: [...opened].map((b) => b.id), facts: chosen.size };
}

// The rules and the core never change and come first: Groq reuses a repeated
// beginning, and what it reuses doesn't count towards the limits.
export const systemPrompt = (facts) => `${RULES}\n\nCONTEXT\n${CORE_CONTEXT}${facts ? `\n\n=== RELEVANT DETAIL ===\n${facts}` : ''}`;
