// One airliner for the whole story: paper white like the letter it was folded from, with a tail in the
// site's pen blue. The frames were rendered under a sunrise, a noon and a sunset, which made the plane
// peach, white and salmon on a page that stays white.
//   node design/plane-color.js <folder with the original l/ and s/> <folder to write to>
// The originals are the files in public/film as they were before 2027-01-01 (see git).
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const [, , from, to, only] = process.argv;
const PEN = [35, 63, 186];
const BODY = [243, 242, 238];
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (x) => { const t = cl(x); return t * t * (3 - 2 * t); };
const lum = (r, g, b) => 0.299 * r + 0.587 * g + 0.114 * b;
// How much of the new light and paint each frame takes. The letter itself is left alone, so the paper
// plane (A108) and the opened sheet (S040 on) keep their own color.
const share = (k, n) => {
	if (k === 'd') return [1, 1];
	if (k === 'A') return [ease((n - 110) / 20), n > 110 ? 1 : 0];
	return [1 - ease((n - 6) / 26), 1 - ease((n - 34) / 10)];
};

async function paint(file, out) {
	const name = path.basename(file, '.webp');
	const [light, tail] = share(name[0], Number(name.slice(1)));
	if (!light && !tail) return fs.copyFileSync(file, out);
	const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
	// What the light did to the white body: the average of its brightest part.
	const list = [];
	for (let i = 0; i < data.length; i += 4) {
		const [r, g, b, a] = [data[i], data[i + 1], data[i + 2], data[i + 3]];
		if (a > 240 && (r - Math.min(g, b)) / (r + 1) < 0.5) list.push([lum(r, g, b), r, g, b]);
	}
	list.sort((p, q) => q[0] - p[0]);
	const top = list.slice(Math.floor(list.length * 0.04), Math.floor(list.length * 0.4));
	const mean = [1, 2, 3].map((c) => top.reduce((s, p) => s + p[c], 0) / Math.max(1, top.length));
	const gain = mean.map((m, c) => 1 + (BODY[c] / Math.max(40, m) - 1) * light);
	for (let i = 0; i < data.length; i += 4) {
		if (!data[i + 3]) continue;
		const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
		// Red paint, judged against the light it stands in.
		const [nr, ng, nb] = [r / mean[0], g / mean[1], b / mean[2]];
		const red = ease(((nr - Math.max(ng, nb * 0.92)) / (nr + 0.02) - 0.16) / 0.26) * tail;
		const gold = ease(((Math.min(nr, ng) - nb) / (Math.max(nr, ng) + 0.02) - 0.1) / 0.14) * tail * (1 - red);
		let p = [r * gain[0], g * gain[1], b * gain[2]];
		const y = lum(...p);
		if (gold) p = p.map((v) => v + (y * 1.02 - v) * gold);
		if (red) {
			const k = cl(y / 62, 0.45, 1.5); // the folds and shine of the red, kept in the blue
			p = p.map((v, c) => { const q = k <= 1 ? PEN[c] * k : PEN[c] + (255 - PEN[c]) * (k - 1) * 0.35; return v + (q - v) * red; });
		}
		for (let c = 0; c < 3; c += 1) data[i + c] = cl(Math.round(p[c]), 0, 255);
	}
	await sharp(data, { raw: info }).webp({ quality: 84, alphaQuality: 92, effort: 4 }).toFile(out);
}

(async () => {
	for (const size of ['l', 's']) {
		fs.mkdirSync(path.join(to, size), { recursive: true });
		const files = fs.readdirSync(path.join(from, size)).filter((f) => /^(A1[0-8]\d|S\d{3}|d\d{3})\.webp$/.test(f) && (f[0] !== 'A' || Number(f.slice(1, 4)) >= 108) && (!only || new RegExp(only).test(f)));
		for (let i = 0; i < files.length; i += 6) await Promise.all(files.slice(i, i + 6).map((f) => paint(path.join(from, size, f), path.join(to, size, f))));
		console.log(size, files.length);
	}
})();
