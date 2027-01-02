// Reads the AT lines that about.py prints for the box and writes where each compartment is, in % of the page's frame.
//   node plan.js render.log
const fs = require('fs'); const at = {};
for (const l of fs.readFileSync(process.argv[2], 'utf8').split('\n')) { const m = /^AT (wide|tall) (\w+?)(\d) ([\d.-]+) ([\d.-]+)/.exec(l); if (m) at[m[1] + m[2] + m[3]] = [m[1] === 'wide' ? (m[4] - 50) * 1.3125 + 50 : +m[4], +m[5]]; }
const r = (n) => +n.toFixed(2);
const plan = Array.from({ length: 8 }, (_, i) => ['wide', 'tall'].map((k) => { const [x, y] = at[`${k}tl${i}`]; const [x1, y1] = at[`${k}br${i}`]; const n = at[`${k}name${i}`]; return [r(x), r(y), r(x1 - x), r(y1 - y), r(((n[1] - (k === 'wide' ? 1.1 : 0.7) - y) / (y1 - y)) * 100)]; }));
fs.writeFileSync(`${__dirname}/../../components/about/boxPlan.js`, `// Where each compartment of the box is, in percent of the photo's frame: [left, top, width, height, its name's height],\n// first on a laptop, then on a phone. Made by design/about-draft/plan.js.\nexport const BOX = ${JSON.stringify(plan).replace(/\]\],/g, ']],\n\t').replace('[[[', '[\n\t[[').replace(/\]\]\]$/, ']],\n]')};\n`);
