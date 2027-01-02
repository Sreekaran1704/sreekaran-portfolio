// Counts the words a reader meets on each case study and writes the minutes to
// data/readingTimes.json. Run it after changing a write-up:
//   npm run build && npm run reading-times
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const WORDS_PER_MINUTE = 230;
const folder = '.next/server/pages/projects/';
const times = {};

for (const file of readdirSync(folder).filter((name) => name.endsWith('.html')).sort()) {
	const html = readFileSync(folder + file, 'utf8');
	const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
	const text = main
		.replace(/<(script|style|svg|nav|table|details|button|select)\b[\s\S]*?<\/\1>/g, ' ')
		.replace(/<[^>]+>/g, ' ');
	const words = text.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
	times[file.replace('.html', '')] = Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

writeFileSync('data/readingTimes.json', `${JSON.stringify(times, null, 2)}\n`);
console.log(times);
