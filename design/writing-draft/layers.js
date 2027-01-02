// Makes each whole book of the pile, cover, pages and all, so it can slide out under the mouse (laptop only).
//   writing.py -- pile wide pile.png 80 9 layers, then the same with 0..5 in place of 9 ; node layers.js folder-of-those-pictures
// For each open book there is a photo of the pile, and the six books are cut from that same photo, so nothing flashes when one starts to move.
// Only what the photo hides is filled in from the renders. Writes public/writing/books/<open>-<i>.webp, <open>-table.webp, the books' slightly
// larger outlines (edge-<i>.webp, edge-<i>-open.webp) and components/articles/bookPlan.js.
const fs = require('fs'); const s = require('../../node_modules/sharp'); const [, , from] = process.argv; const pub = `${__dirname}/../../public/writing`; const to = `${pub}/books`; fs.mkdirSync(to, { recursive: true });
(async () => {
	const ref = `${__dirname}/renders/pile-4-wide.png`; const m = await s(ref).metadata();
	const d = await s(ref).extract({ left: Math.round(m.width * 0.02), top: Math.round(m.height * 0.05), width: Math.round(m.width * 0.06), height: Math.round(m.height * 0.05) }).resize(1, 1).removeAlpha().raw().toBuffer(); const k = [250, 249, 245].map((v, i) => v / (d[i] - 14)); // as grade.js does
	const W = 2419; const H = 1152; const N = W * H;
	const grade = (buf) => { for (let q = 0; q < buf.length; q += 4) for (let c = 0; c < 3; c += 1) buf[q + c] = Math.max(0, Math.min(255, k[c] * (buf[q + c] - 14))); return buf; };
	const load = async (n) => grade(await s(`${from}/pile-${n}.png`).ensureAlpha().raw().toBuffer());
	const pct = (b) => [((b.left / W - 0.5) * 1.3125 + 0.5) * 100, (b.top / H) * 100, (b.width / W) * 131.25, (b.height / H) * 100].map((n) => +n.toFixed(3));
	const gray = (b) => s(b, { raw: { width: W, height: H, channels: 1 } });
	const grow = async (b, r, cut) => Buffer.from((await gray(b).blur(r).toColourspace('b-w').raw().toBuffer()).map((v) => (v > cut ? 255 : 0))); // sharp would threshold first, then blur
	const shut = []; const open = []; const plan = [];
	for (let i = 0; i < 6; i += 1) {
		const spot = {};
		for (const [name, list, key] of [[i, shut, 'shut'], [`open${i}`, open, 'open']]) {
			const own = await load(name); const lit = await load(`${name}-lit`); let [x0, y0, x1, y1] = [W, H, 0, 0]; const solid = Buffer.alloc(N);
			for (let p = 0; p < N; p += 1) { solid[p] = own[p * 4 + 3]; if (solid[p] > 8) { const x = p % W; const y = (p - x) / W; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } }
			const left = Math.max(0, x0 - 20); const box = { left, top: Math.max(0, y0 - 20), width: Math.min(W, x1 + 21) - left, height: Math.min(H, y1 + 21) - Math.max(0, y0 - 20) };
			// The window reaches past the thin line of light around a book.
			const wide = await grow(solid, 3, 8); const far = await grow(solid, 7, 3); const frame = await gray(await grow(solid, 5, 4)).blur(1.5).toColourspace('b-w').raw().toBuffer();
			const edge = Buffer.alloc(N * 4); for (let p = 0; p < N; p += 1) edge[p * 4 + 3] = frame[p];
			await s(edge, { raw: { width: W, height: H, channels: 4 } }).extract(box).webp({ quality: 60, alphaQuality: 90 }).toFile(`${to}/edge-${i}${key === 'open' ? '-open' : ''}.webp`);
			list.push({ lit, solid, wide, far, box }); spot[key] = pct(box);
		}
		plan.push(spot);
	}
	const paper = Buffer.alloc(N * 4); for (let p = 0; p < N; p += 1) { paper[p * 4] = 250; paper[p * 4 + 1] = 249; paper[p * 4 + 2] = 245; paper[p * 4 + 3] = 255; }
	const left = Math.round(W * 0.45); const table = { left, top: Math.round(H * 0.05), width: W - left, height: H - Math.round(H * 0.05) };

	// Gives back `solid` in the photo's own colors. Where `over` hides it, each row takes the light found at the ends of the hidden stretch:
	// on the left, where the sun comes from, soon full; on the right the shadow there. Rows are evened out, so no streaks.
	const paint = (photo, lit, solid, over) => {
		const out = Buffer.alloc(N * 4); const rows = Array.from({ length: H }, () => null);
		const share = (p) => [0, 1, 2].map((c) => Math.min(1.15, photo[p * 3 + c] / Math.max(6, lit[p * 4 + c])));
		const mean = (y, a, b) => { const sum = [0, 0, 0]; let n = 0; for (let x = Math.max(0, a); x <= Math.min(W - 1, b); x += 1) { const p = y * W + x; if (solid[p] > 250 && !over[p]) { const r = share(p); n += 1; for (let c = 0; c < 3; c += 1) sum[c] += r[c]; } } return n > 2 ? sum.map((v) => v / n) : null; };
		for (let y = 0; y < H; y += 1) { let a = -1; let b = -1; for (let x = 0; x < W; x += 1) { const p = y * W + x; if (solid[p] && over[p]) { if (a < 0) a = x; b = x; } } if (a >= 0) rows[y] = { a, b, l: mean(y, a - 12, a - 3), r: mean(y, b + 3, b + 12) }; }
		for (const side of ['l', 'r']) {
			const was = rows.map((r) => r?.[side]); const any = was.filter(Boolean); const usual = [0, 1, 2].map((c) => { const l = any.map((v) => v[c]).sort((x, y) => x - y); return l.length ? l[l.length >> 1] : 0.95; });
			rows.forEach((row, y) => { if (!row) return; const sum = [0, 0, 0]; let n = 0; for (let t = Math.max(0, y - 14); t <= Math.min(H - 1, y + 14); t += 1) if (was[t]) { n += 1; for (let c = 0; c < 3; c += 1) sum[c] += was[t][c]; } const near = Math.min(1, n / 8); row[`${side}s`] = usual.map((u, c) => (n ? (sum[c] / n) * near : 0) + u * (1 - near)); });
		}
		for (let p = 0; p < N; p += 1) {
			if (!solid[p]) continue; const x = p % W; const y = (p - x) / W; out[p * 4 + 3] = solid[p];
			if (!over[p]) { for (let c = 0; c < 3; c += 1) out[p * 4 + c] = photo[p * 3 + c]; continue; }
			const { a, b, ls, rs } = rows[y]; const g = Math.min(1, Math.max(0, (x - a) / Math.max(1, b - a))); const e = g * g * (3 - 2 * g);
			for (let c = 0; c < 3; c += 1) out[p * 4 + c] = Math.max(0, Math.min(255, lit[p * 4 + c] * (ls[c] + (rs[c] - ls[c]) * e)));
		}
		return out;
	};
	for (let at = 0; at < 6; at += 1) {
		const photo = await s(`${pub}/pile-${at}-wide.webp`).resize(W, H, { fit: 'fill' }).removeAlpha().raw().toBuffer(); const now = shut.map((b, i) => (i === at ? open[i] : b)); const over = Buffer.alloc(N); const gone = Buffer.alloc(N);
		for (let i = 0; i < 6; i += 1) {
			const { lit, solid, wide, far, box } = now[i];
			await s(paint(photo, lit, solid, over), { raw: { width: W, height: H, channels: 4 } }).extract(box).webp({ quality: 90, alphaQuality: 95, smartSubsample: true }).toFile(`${to}/${at}-${i}.webp`);
			for (let p = 0; p < N; p += 1) { if (wide[p]) over[p] = 255; if (far[p]) gone[p] = 255; }
		}
		const all = Buffer.alloc(N, 255); await s(paint(photo, paper, all, gone), { raw: { width: W, height: H, channels: 4 } }).extract(table).removeAlpha().webp({ quality: 88 }).toFile(`${to}/${at}-table.webp`);
	}
	fs.writeFileSync(`${__dirname}/../../components/articles/bookPlan.js`, `// Where each whole book is in the laptop photo, in percent of the frame (left, top, width, height), shut and open. Made by design/writing-draft/layers.js.\nexport const TABLE = ${JSON.stringify(pct(table))};\nexport const BOOKS = [\n${plan.map((p) => `\t${JSON.stringify(p).replace(/"/g, '').replace(/([:,])/g, '$1 ')},`).join('\n')}\n];\n`);
})();
