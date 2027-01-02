// Turns the parts drawn by last.py ("parts wide", "parts tall") into public/skills and public/contact, graded like the approved pictures.
//   node design/last-draft/install.js <folder with wide-*.png and tall-*.png>
const fs = require('fs'); const path = require('path'); const sharp = require('sharp');
const from = process.argv[2]; const root = path.join(__dirname, '../../public');
const SHADOW = 0.3; const TINT = [44, 40, 34]; // the shadow is this much as strong as drawn, and this warm
const grade = (v) => Math.max(0, Math.min(255, (v - 14) * 1.2));
async function part(f) {
	const name = f.replace('.png', ''); const blue = name.endsWith('-blue'); const thing = name.match(/^wide-(sheet|plane|pen)$/);
	const { data: d, info } = await sharp(path.join(from, f)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
	const { width: w, height: h } = info; const out = Buffer.alloc(w * h * 4);
	for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
		const i = (y * w + x) * 4; const a = d[i + 3] / 255; let own = a > 0.995 ? 1 : 0; let c = [d[i], d[i + 1], d[i + 2]];
		if (!own && a > 0) { // at an edge: how much is the thing, and how much its shadow?
			const sum = [0, 0, 0]; let n = 0;
			for (let v = Math.max(0, y - 2); v <= Math.min(h - 1, y + 2); v++) for (let u = Math.max(0, x - 2); u <= Math.min(w - 1, x + 2); u++) { const j = (v * w + u) * 4; if (d[j + 3] === 255) { n++; for (let k = 0; k < 3; k++) sum[k] += d[j + k]; } }
			if (n) { const near = sum.map((v) => v / n); const dot = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2]; own = Math.min(1, (dot(c, near) / dot(near, near)) * a); c = near; }
		}
		// A blue pencil lies exactly on the same pencil and its shadow, so it leaves its own shadow out.
		// The softest shadow never quite ends, so it fades to nothing before the picture does: no faint box around it.
		const edge = Math.min(1, Math.min(x, y, w - 1 - x, h - 1 - y) / 50);
		const shade = blue || own === 1 ? 0 : Math.max(0, (a - own) / (1 - own) - 0.035) * edge * edge * (3 - 2 * edge) * SHADOW * (1 - own); const all = own + shade;
		for (let k = 0; k < 3; k++) out[i + k] = all ? Math.round((grade(c[k]) * own + TINT[k] * shade) / all) : TINT[k];
		out[i + 3] = Math.round(Math.max(0, all) * 255);
	}
	await sharp(out, { raw: { width: w, height: h, channels: 4 } }).webp({ quality: 86, alphaQuality: 92, effort: 5 }).toFile(path.join(root, thing ? `contact/${thing[1]}.webp` : `skills/${name}.webp`));
}
for (const dir of ['skills', 'contact']) fs.mkdirSync(path.join(root, dir), { recursive: true });
Promise.all(fs.readdirSync(from).filter((f) => /^(wide|tall)-.*\.png$/.test(f)).map(part));
