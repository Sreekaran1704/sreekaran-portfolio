// Lifts a render so its bare table is exactly the site's paper. Run: node grade.js in.png out.png
const s = require('../../node_modules/sharp'); const [, , from, to] = process.argv;
(async () => {
	const { width, height } = await s(from).metadata(); const d = await s(from).extract({ left: Math.round(width * 0.02), top: Math.round(height * 0.05), width: Math.round(width * 0.06), height: Math.round(height * 0.05) }).resize(1, 1).removeAlpha().raw().toBuffer();
	const low = 14; const k = [250, 249, 245].map((v, i) => v / (d[i] - low)); await s(from).removeAlpha().linear(k, k.map((v) => -low * v)).png().toFile(to);
})();
