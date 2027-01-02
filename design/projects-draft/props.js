// Cuts the ten shelf objects and their shadows apart, so each object can tip and fall under the mouse (lib/shelfGravity.js).
//   rooms.py -- shelf wide shelf.png hover 100 ; node props.js folder-of-the-seven-pictures
// At rest the layers give back the photo exactly, so nothing flashes when an object starts to move: what is under it (<i>-under.webp) times its
// shadow (<i>-shade.webp on the wall, <i>-floor.webp on the shelf) is the photo. Both shadows travel with the object (<i>.webp).
// <i>-mask.webp keeps them off the neighbors; 1-front.webp is the loose earbuds, which stand in front of their case.
// Writes those to public/projects/shelf/ and the plan to components/projects/shelfPlan.js.
const fs = require('fs'); const s = require('../../node_modules/sharp');
const [, , from] = process.argv; const to = `${__dirname}/../../public/projects/shelf`; fs.rmSync(to, { recursive: true, force: true }); fs.mkdirSync(to, { recursive: true });
const W = 2880; const H = 1800; const LINE = [777, 1435]; // where the wall meets each shelf
const CAST = [92, 29]; // how far the light throws an object's shadow
const LONG = 110; // the shadow goes on below the wall, for when its object is in the air
const gray = (b, w, h) => s(b, { raw: { width: w, height: h, channels: 1 } });
(async () => {
	const read = async (n, a) => { const p = s(n); return (a ? p.ensureAlpha() : p.removeAlpha()).raw().toBuffer(); };
	const real = await read(`${__dirname}/../../public/projects/shelf-wide.webp`);
	const [bare, shade, cut] = await Promise.all([['bare0', 'bare1'], ['shade0', 'shade1'], ['cut0', 'cut1']].map((l, k) => Promise.all(l.map((n) => read(`${from}/shelf-${n}.png`, k === 2))))); const loose = await read(`${from}/shelf-loose.png`, true); const plan = [];
	for (let i = 0; i < 10; i += 1) {
		const odd = i % 2; const art = cut[odd]; const row = i < 5 ? 0 : 1; const line = LINE[row]; const c0 = Math.round(W * (0.0917 + (i % 5) * 0.16333)) - 20; const c1 = c0 + Math.round(W * 0.16333) + 60; const r1 = row ? H : 900;
		// Parts sunk into the shelf came out black, so they take the color just above them.
		const off = Buffer.alloc(W * H); for (let y = line - 30; y < r1; y += 1) for (let x = c0; x < c1; x += 1) { const p = y * W + x; if (art[p * 4 + 3] > 250 && art[p * 4] + art[p * 4 + 1] + art[p * 4 + 2] < 90 && [0, 1, 2].reduce((n, c) => n + Math.abs(art[p * 4 + c] - real[p * 3 + c]), 0) > 150) off[p] = 255; }
		const bad = await gray(off, W, H).median(3).blur(2).toColourspace('b-w').raw().toBuffer();
		for (let p = (line - 40) * W; p < r1 * W; p += 1) if (bad[p] > 10 && art[p * 4 + 3] > 0 && art[(p - W) * 4 + 3] > 0) for (let c = 0; c < 3; c += 1) art[p * 4 + c] = art[(p - W) * 4 + c];
	}
	for (let p = (LINE[0] - 30) * W; p < 900 * W; p += 1) if (p % W > W * 0.418 && p % W < W * 0.58 && cut[0][p * 4 + 3] > 0) { const sum = (q) => cut[0][q * 4] + cut[0][q * 4 + 1] + cut[0][q * 4 + 2]; if (sum(p) < 430 && sum(p - W) >= 430 && cut[0][(p - W) * 4 + 3] > 0) for (let c = 0; c < 3; c += 1) cut[0][p * 4 + c] = cut[0][(p - W) * 4 + c]; } // the white feet of the photos
	for (let i = 0; i < 10; i += 1) {
		const odd = i % 2; const art = cut[odd]; const other = cut[1 - odd]; const row = i < 5 ? 0 : 1; const line = LINE[row]; const c0 = Math.round(W * (0.0917 + (i % 5) * 0.16333)) - 20; const c1 = c0 + Math.round(W * 0.16333) + 60; const r0 = row ? 990 : 0; const r1 = row ? H : 900;
		let [x0, y0, x1, y1] = [W, H, 0, 0];
		for (let y = r0; y < r1; y += 1) for (let x = c0; x < c1; x += 1) if (art[(y * W + x) * 4 + 3] > 40) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
		let [f0, f1] = [W, 0]; for (let y = y1 - (i === 3 ? 60 : 16); y <= y1; y += 1) for (let x = x0; x <= x1; x += 1) if (art[(y * W + x) * 4 + 3] > 128) { f0 = Math.min(f0, x); f1 = Math.max(f1, x); }
		const low = i === 9 ? y1 - 40 : y1; if (i === 9) { f0 = x0 + 110; f1 = x1 - 140; } // the cap stands on its crown, not on its tassel
		const thing = { left: x0 - 4, top: y0 - 4, width: x1 - x0 + 9, height: y1 - y0 + 9 };
		const left = Math.max(0, x0 - 150); const all = { left, top: y0 - 110, width: Math.min(W, x1 + 330) - left, height: y1 - y0 + 200 }; const { width: w, height: h } = all; const edge = line - all.top; const n = w * h;
		const at = (p) => (all.top + Math.floor(p / w)) * W + all.left + (p % w);
		const dull = (src, p) => [0, 1, 2].map((c) => src[at(p) * 3 + c]);
		// What covers each spot: the object itself, or a neighbor standing in front.
		const body = Buffer.alloc(n); const near = Buffer.alloc(n); for (let p = 0; p < n; p += 1) { body[p] = art[at(p) * 4 + 3]; near[p] = Math.max(loose[at(p) * 4 + 3], other[at(p) * 4 + 3]); }
		const deep = await gray(body, w, h).blur(5).toColourspace('b-w').raw().toBuffer(); // a little wider than the object, so none of its outline stays behind
		const hidden = (p) => deep[p] > 24; const taken = (p) => near[p] > 4;
		// The shadow: how much of the light is left, per color. It fades out at the edge of the cut, where the rest stays with the wall.
		const m = new Float32Array(n * 3); const known = new Float32Array(n);
		for (let p = 0; p < n; p += 1) { const a = dull(shade[odd], p); const b = dull(bare[odd], p); known[p] = hidden(p) || taken(p) ? 0 : 1; for (let c = 0; c < 3; c += 1) m[p * 3 + c] = Math.min(1, a[c] / Math.max(1, b[c])); }
		// The renders hold the whole shadow, behind the object too. What a neighbor covers is evened out from around it.
		const wall = (p) => Math.floor(p / w) < edge; const fill = new Float32Array(n * 3); const good = Buffer.alloc(n); const soft = (b, r) => gray(b, w, h).blur(r).toColourspace('b-w').raw().toBuffer(); const tone = { true: [0.72, 0.72, 0.715] };
		for (let p = 0; p < n; p += 1) good[p] = near[p] < 1 ? 255 : 0;
		const veil = await soft(Buffer.from(good.map((v) => 255 - v)), 2); for (let p = 0; p < n; p += 1) if (veil[p] > 8) good[p] = 0;
		const inside = await soft(Buffer.from(body.map((v) => (v > 250 ? 255 : 0))), 4); const gf = await soft(good, 20);
		for (let c = 0; c < 3; c += 1) {
			const v = Buffer.alloc(n); const u = Buffer.alloc(n); for (let p = 0; p < n; p += 1) { u[p] = Math.round(m[p * 3 + c] * 255); v[p] = good[p] ? u[p] : 0; }
			const vf = await soft(v, 20); const calm = await soft(await gray(u, w, h).median(13).toColourspace('b-w').raw().toBuffer(), 3);
			for (let p = 0; p < n; p += 1) {
				let t = m[p * 3 + c];
				// Behind the object, without the black specks, and the darkest part held back to a shadow's tone.
				if (inside[p] > 0) { const k = Math.min(1, inside[p] / 128); let q = calm[p] / 255; if (q < 0.7) q = 0.7 - (0.7 - q) * 0.15; t += (q - t) * k; }
				if (!wall(p) && t < 0.72) t = 0.72 - (0.72 - t) * 0.12; // where it stands, no light got in: no black hole when it lifts
				if (!good[p] && !hidden(p)) t = gf[p] > 2 ? Math.min(1, vf[p] / gf[p]) : 1;
				fill[p * 3 + c] = t;
			}
		}
		// Where the loose earbuds had already darkened the wall, the case's shadow has a hole: close it.
		if (i === 1) {
			const far = []; for (let y = 0; y < edge; y += 1) { let b = -1; for (let x = x0 - all.left + 30; x < w - 120; x += 1) if (m[(y * w + x) * 3 + 1] < 0.8 && !taken(y * w + x)) b = x; far.push(b); }
			let most = -1; for (let y = 0; y < edge; y += 1) { const near_ = far.slice(Math.max(0, y - 9), y + 10).sort((a, b) => a - b); const b = near_[near_.length >> 1]; most = b < 0 ? most : Math.max(most, Math.min(b, x1 - all.left + 110)); if (b < 0) continue; for (let x = x0 - all.left + 110; x <= most; x += 1) for (let c = 0; c < 3; c += 1) fill[(y * w + x) * 3 + c] = Math.min(fill[(y * w + x) * 3 + c], tone.true[c]); }
		}

		// Only its own shadow moves with it: the dark that touches it, and a soft rim. What neighbors add to the picture stays still.
		const own = Buffer.alloc(n); const todo = []; for (let p = 0; p < n; p += 1) if (body[p] > 128) { own[p] = 255; todo.push(p); }
		while (todo.length) { const p = todo.pop(); const x = p % w; for (const q of [x ? p - 1 : -1, x < w - 1 ? p + 1 : -1, p - w, p + w]) if (q >= 0 && q < n && !own[q] && fill[q * 3 + 1] < 0.9) { own[q] = 255; todo.push(q); } }
		const rim = await soft(Buffer.from((await soft(own, 16)).map((v) => (v > 3 ? 255 : 0))), 12);
		for (let p = 0; p < n; p += 1) for (let c = 0; c < 3; c += 1) fill[p * 3 + c] = 1 - (1 - fill[p * 3 + c]) * (rim[p] / 255);
		// The light bounced around the object, carried on behind it, so its outline does not show there.
		const bounce = []; const side = Buffer.alloc(n); for (let p = 0; p < n; p += 1) side[p] = known[p] && deep[p] < 1 ? 255 : 0;
		const sf = await gray(side, w, h).blur(14).toColourspace('b-w').raw().toBuffer();
		for (let c = 0; c < 3; c += 1) { const v = Buffer.alloc(n); for (let p = 0; p < n; p += 1) v[p] = side[p] ? Math.max(0, Math.min(255, Math.round((real[at(p) * 3 + c] / Math.max(1, bare[odd][at(p) * 3 + c] * fill[p * 3 + c])) * 128))) : 0; bounce.push(await gray(v, w, h).blur(14).toColourspace('b-w').raw().toBuffer()); }
		const glow = []; for (let c = 0; c < 3; c += 1) glow.push(await soft(Buffer.from(bounce[c].map((v, p) => Math.round(200 * Math.max(0.8, Math.min(1.15, (v / 128 + 0.06) / (sf[p] / 255 + 0.06)))))), 7)); // smoothed, or its rounding shows as dots
		const warm = (p, c) => glow[c][p] / 200;

		const wide = await soft(Buffer.from(deep.map((v) => (v > 1 ? 255 : 0))), 5); const blend = Float32Array.from(wide, (v, p) => { const g = Math.min(1, v / 120); return deep[p] > 1 ? 1 : g * g * (3 - 2 * g); });
		const under = Buffer.alloc(n * 4); const sh = Buffer.alloc(w * (edge + LONG) * 3, 255); const fl = Buffer.alloc(w * (h - edge) * 3, 255);
		for (let p = 0; p < n; p += 1) {
			const x = p % w; const y = Math.floor(p / w); const keep = Math.min(1, Math.min(x, y, w - 1 - x, h - 1 - y) / 60); const fade = keep * keep * (3 - 2 * keep); const seen = !hidden(p); const a = dull(seen ? real : bare[odd], p); let most = 0;
			for (let c = 0; c < 3; c += 1) {
				const t = Math.round(255 * Math.min(1, fill[p * 3 + c] ** fade)); const plain = bare[odd][at(p) * 3 + c] * warm(p, c); let u = seen ? a[c] : plain;
				// Under times shadow is the photo; it passes into the plain wall behind the object over a few pixels.
				if (seen && !taken(p)) { const gone = y > edge + 1 && m[p * 3 + 1] < 0.72 ? 1 : blend[p]; u = ((a[c] * 255) / t) * (1 - gone) + plain * gone; }
				u = Math.min(255, Math.round(u));
				under[p * 4 + c] = u; if (y < edge) sh[(y * w + x) * 3 + c] = t; else fl[((y - edge) * w + x) * 3 + c] = t; most = Math.max(most, 255 - t);
			}
			under[p * 4 + 3] = taken(p) && seen ? 0 : Math.min(255, Math.round(keep * 255 * 4));
		}
		for (let y = edge; y < edge + LONG; y += 1) sh.copy(sh, y * w * 3, (edge - 1) * w * 3, edge * w * 3);
		const raw = (b, hh, channels) => s(b, { raw: { width: w, height: hh, channels } }); const fine = { quality: 94, smartSubsample: true };
		await s(art, { raw: { width: W, height: H, channels: 4 } }).extract(thing).webp({ ...fine, quality: 92 }).toFile(`${to}/${i}.webp`);
		await raw(under, h, 4).webp(fine).toFile(`${to}/${i}-under.webp`); await raw(sh, edge + LONG, 3).webp(fine).toFile(`${to}/${i}-shade.webp`); await raw(fl, h - edge, 3).webp(fine).toFile(`${to}/${i}-floor.webp`);
		const mask = Buffer.alloc(n * 4); for (let p = 0; p < n; p += 1) mask[p * 4 + 3] = hidden(p) && i !== 1 ? 255 : 255 - near[p]; await raw(mask, h, 4).webp({ quality: 60 }).toFile(`${to}/${i}-mask.webp`);
		if (i === 1) { const b = Buffer.alloc(n * 4); for (let p = 0; p < n; p += 1) for (let c = 0; c < 4; c += 1) b[p * 4 + c] = loose[at(p) * 4 + c]; await raw(b, h, 4).webp({ ...fine, quality: 92 }).toFile(`${to}/1-front.webp`); }
		const pct = (b) => [(b.left / W) * 100, (b.top / H) * 100, (b.width / W) * 100, (b.height / H) * 100].map((v) => +v.toFixed(4));
		plan.push({ thing: pct(thing), all: pct(all), line: +((edge / h) * 100).toFixed(4), long: +((LONG / edge) * 100).toFixed(4), feet: [f0, f1, low, (x0 + x1) / 2, (y0 + y1) / 2].map((v) => +(v / W).toFixed(5)) });
	}
	fs.writeFileSync(`${__dirname}/../../components/projects/shelfPlan.js`, `// Where each shelf object is in the laptop photo, in percent (left, top, width, height): \`thing\` itself, \`all\` the part of the shelf around it.\n// \`line\`: how far down that part the wall ends, and \`long\` how much its shadow goes on below. \`feet\`, in shares of the photo's width: where it\n// stands on the left and on the right, how low, and its middle. Made by design/projects-draft/props.js.\nexport const CAST = [${CAST.map((v) => +(v / W).toFixed(5)).join(', ')}]; // how far the light throws a shadow\nexport const PROPS = [\n${plan.map((p) => `\t${JSON.stringify(p).replace(/"/g, '').replace(/([:,])/g, '$1 ')},`).join('\n')}\n];\n`);
})();
