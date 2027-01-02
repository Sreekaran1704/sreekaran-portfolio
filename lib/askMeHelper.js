// Used only when the search isn't sure what a question is about. A small, quick
// model reads the question and a list of subjects, and names the ones to open.
// It never answers a visitor. It has its own daily allowance on Groq, apart from
// the model that answers. If it is slow or busy it returns null, and
// what the search found by itself is used.
import { SUBJECTS } from './askMeSearch.js';

const MODEL = process.env.GROQ_HELPER_MODEL || 'openai/gpt-oss-20b';
const PATIENCE = 2500;

const LIST = SUBJECTS.map(({ id, title, holds }) => `${id}: ${title}${holds ? ` (${holds})` : ''}`).join('\n');
const ORDER = `A visitor asks a question on the portfolio of a data scientist. Choose which notes would help answer it. Reply with one to three ids from the list, separated by commas, most useful first, and nothing else. Prefer a job or project where something like this happened over skills. Reply none only if the question has nothing to do with this person or their work.

${LIST}`;

export async function chooseSubjects(question, history, { url, apiKey }) {
	try {
		const before = history.filter((m) => m.role === 'user').slice(-1)[0]?.content;
		const res = await fetch(url, {
			method: 'POST',
			signal: AbortSignal.timeout(PATIENCE),
			headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
			body: JSON.stringify({
				model: MODEL,
				temperature: 0,
				reasoning_effort: 'low',
				include_reasoning: false,
				max_completion_tokens: 500,
				messages: [
					{ role: 'system', content: ORDER },
					{ role: 'user', content: `${before ? `Earlier question: ${before}\n` : ''}Question: ${question}` },
				],
			}),
		});
		if (!res.ok) return null;
		const said = (await res.json())?.choices?.[0]?.message?.content || '';
		const ids = said.split(/[^A-Za-z]+/).filter((id) => SUBJECTS.some((subject) => subject.id === id));
		if (ids.length) return [...new Set(ids)].slice(0, 3);
		return /none/i.test(said) ? [] : null;
	} catch {
		return null;
	}
}
