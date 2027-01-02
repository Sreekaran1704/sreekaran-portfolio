// Cuts the eight chocolates out of two renders, graded like the box photo, so each can lift under the mouse.
//   about.py -- box wide plain.png 80 9 objects ; about.py -- box wide blue.png 80 8 objects ; node pieces.js plain.png blue.png
// Writes public/about/piece-<i>.webp, piece-<i>-blue.webp and components/about/piecePlan.js.
const fs = require('fs'); const s = require('../../node_modules/sharp'); const [, , plain, blue] = process.argv; const to = `${__dirname}/../../public/about`;
(async () => {
	const ref = `${__dirname}/renders/box-1-wide.png`; const { width: W, height: H } = await s(ref).metadata();
	const d = await s(ref).extract({ left: Math.round(W * 0.02), top: Math.round(H * 0.05), width: Math.round(W * 0.06), height: Math.round(H * 0.05) }).resize(1, 1).removeAlpha().raw().toBuffer(); const k = [250, 249, 245].map((v, i) => v / (d[i] - 14)); // as grade.js does
	const { data } = await s(plain).ensureAlpha().extractChannel(3).raw().toBuffer({ resolveWithObject: true }); const X = (x) => ((x / 100 - 0.5) / 1.3125 + 0.5) * W;
	const src = fs.readFileSync(`${__dirname}/../../components/about/boxPlan.js`, 'utf8'); const BOX = JSON.parse(src.split('export const BOX = ')[1].split(';')[0].replace(/,\s*\]/g, ']')); const plan = [];
	for (let i = 0; i < 8; i += 1) {
		const [x, y, w, h] = BOX[i][0]; const c0 = Math.round(X(x) + 4); const c1 = Math.round(X(x + w) - 2); const r0 = Math.round((y - 2) / 100 * H); const r1 = Math.round((y + h - 2.6) / 100 * H); let [x0, y0, x1, y1] = [W, H, 0, 0];
		for (let b = r0; b < r1; b += 1) for (let a = c0; a < c1; a += 1) if (data[b * W + a] > 8) { x0 = Math.min(x0, a); x1 = Math.max(x1, a); y0 = Math.min(y0, b); y1 = Math.max(y1, b); }
		const box = { left: x0 - 3, top: y0 - 3, width: x1 - x0 + 7, height: y1 - y0 + 7 };
		for (const [from, end] of [[plain, ''], [blue, '-blue']]) await s(from).extract(box).linear([...k, 1], [...k.map((v) => -14 * v), 0]).webp({ quality: 86, alphaQuality: 95 }).toFile(`${to}/piece-${i}${end}.webp`);
		plan.push([((box.left / W - 0.5) * 1.3125 + 0.5) * 100, box.top / H * 100, box.width / W * 131.25, box.height / H * 100].map((n) => +n.toFixed(3)));
	}
	fs.writeFileSync(`${__dirname}/../../components/about/piecePlan.js`, `// Where each chocolate is in the laptop photo, in percent of the frame: left, top, width, height. Made by design/about-draft/pieces.js.\nexport const PIECES = [\n${plan.map((p) => `\t${JSON.stringify(p)},`).join('\n')}\n];\n`);
})();
