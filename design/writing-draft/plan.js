// Reads the AT lines that writing.py prints and writes where each spine is, in % of the page's frame.
//   node plan.js render.log
const fs = require('fs'); const at = {};
for (const l of fs.readFileSync(process.argv[2], 'utf8').split('\n')) { const m = /^AT (wide|tall) (shut|open)(\d)(\d) ([\d.-]+) ([\d.-]+)/.exec(l); if (m) ((at[m[1] + m[2] + m[3]] ||= [])[+m[4]] = [m[1] === 'wide' ? (m[5] - 50) * 1.3125 + 50 : +m[5], +m[6]]); }
const r = (n) => +n.toFixed(2);
const put = (list) => list.map((p) => `${r(p[0])}% ${r(p[1])}%`).join(', ');
const plan = Array.from({ length: 6 }, (_, i) => ['wide', 'tall'].map((k) => {
	const shut = at[`${k}shut${i}`]; const open = at[`${k}open${i}`]; const xs = shut.map((p) => p[0]); const ys = shut.map((p) => p[1]); const x = Math.min(...xs); const y = Math.min(...ys);
	return { box: [r(x), r(y), r(Math.max(...xs) - x), r(Math.max(...ys) - y)], cut: put(open), from: r(shut[0][0] - open[0][0]) };
}));
fs.writeFileSync(`${__dirname}/../../components/articles/pilePlan.js`, `// Each book's spine in percent of the photo's frame, first on a laptop, then on a phone: \`box\` is where it is pressed\n// (left, top, width, height), \`cut\` its outline once pulled out, \`from\` how far it slides. Made by design/writing-draft/plan.js.\nexport const SPINES = ${JSON.stringify(plan, null, '\t').replace(/\[\s+([-\d.]+),\s+([-\d.]+),\s+([-\d.]+),\s+([-\d.]+)\s+\]/g, '[$1, $2, $3, $4]')};\n`);
