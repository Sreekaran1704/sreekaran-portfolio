// Weaves the ikat behind the nameplate. Run: node design/ikat.js
//
// Pochampally ikat, made the way it is made: the pattern is dyed into the warp before weaving,
// so every thread carries its own piece of it and slips a little up or down on the loom. That
// slip is the feathered edge. One row of diamonds, in the rose and marigold of the vine below, with indigo at the edge.
// The picture repeats sideways and fades out towards the top, where the small print is.
const fs = require('fs');
const sharp = require('sharp');

const W = 1120, H = 440; // twice the size it is shown: 560 by 220
const PITCH = 224; // one diamond, so five to a picture
const MIDDLE = 290; // level with the middle of the name
const THREAD = 3;

let seed = 7;
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const clamp = (n) => Math.max(0, Math.min(1, n));
const ease = (a, b, n) => { const t = clamp((n - a) / (b - a)); return t * t * (3 - 2 * t); };

// Which dye the pattern asks for at a point: 0 none, 1 madder, 2 marigold, 3 indigo
function motif(x, y) {
	const u = Math.abs((((x + PITCH / 2) % PITCH) + PITCH) % PITCH - PITCH / 2) / (PITCH / 2); const v = Math.abs(y - MIDDLE) / 140;
	const d = u + v;
	if (d < 0.16) return 2;
	if (d < 0.27) return 0;
	if (d < 0.5) return 1;
	if (d < 0.6) return 0;
	if (d < 0.7) return 2;
	if (d < 0.8) return 0;
	if (d < 0.94) return 3;
	return 0;
}

// Threads are dyed in small bundles, so neighbours slip together and then each a little more.
const n = Math.ceil(W / THREAD); const slip = [];
for (let i = 0, b = 0; i < n; i += 1) { if (i % 4 === 0) b = (rnd() - 0.5) * 20; slip.push(b + (rnd() - 0.5) * 16); }
const weight = slip.map(() => 0.72 + rnd() * 0.4);

async function weave(name, dyes, strength) {
	const px = Buffer.alloc(W * H * 4); seed = 99;
	const weft = Array.from({ length: H }, () => 0.86 + rnd() * 0.2);
	for (let x = 0; x < W; x += 1) {
		const t = Math.floor(x / THREAD); const cx = Math.floor(x / 12) * 12 + 6; // the pattern steps, a bundle at a time
		for (let y = 0; y < H; y += 1) {
			const dye = [0, 0, 0, 0]; for (let k = -2; k <= 2; k += 1) dye[motif(cx, y + slip[t] + k * 3)] += 0.2; // dye creeps along the thread
			const total = 1 - dye[0]; if (total <= 0) continue;
			const c = [0, 1, 2].map((j) => (dyes[1][j] * dye[1] + dyes[2][j] * dye[2] + dyes[3][j] * dye[3]) / total);
			const gap = x % THREAD === THREAD - 1 ? 0.8 : 1;
			const fade = ease(110, 330, y); // nothing behind the date and the small print
			const a = total * strength * weight[t] * weft[y] * gap * fade; const i = (y * W + x) * 4;
			px[i] = c[0]; px[i + 1] = c[1]; px[i + 2] = c[2]; px[i + 3] = Math.round(255 * clamp(a));
		}
	}
	const buf = await sharp(px, { raw: { width: W, height: H, channels: 4 } }).webp({ quality: 80, alphaQuality: 70, effort: 6 }).toBuffer();
	fs.writeFileSync(`${__dirname}/../public/kalamkari/${name}.webp`, buf); console.log(`${name}.webp`, Math.round(buf.length / 1024), 'KB');
}
// The border around the photo in Section A: a row of diamonds down each side and one at each corner. The
// dyes are the vine's own (kalamkari-type.js): mostly paper, then madder, and only a grain of marigold, so
// the resume button stays the brightest thing in the section. Drawn at 4x for 232 by 254, with the middle left open for the picture.
async function border() {
	const BW = 928, BH = 1016, B = 80; const px = Buffer.alloc(BW * BH * 4); seed = 41;
	const slips = []; for (let i = 0, b = 0; i < BW / 4; i += 1) { if (i % 3 === 0) b = (rnd() - 0.5) * 9; slips.push(b + (rnd() - 0.5) * 8); }
	const warp = slips.map(() => 0.9 + rnd() * 0.18); const weft = Array.from({ length: BH / 4 }, () => 0.93 + rnd() * 0.12);
	const PAPER = [236, 232, 224], INK = [22, 20, 18], MADDER = [192, 92, 110], GOLD = [237, 185, 63];
	const diamond = (d) => (d < 0.2 ? GOLD : d < 0.34 ? PAPER : d < 0.8 ? MADDER : PAPER);
	const dyeAt = (x, y) => {
		const ex = Math.min(x, BW - x), ey = Math.min(y, BH - y);
		if (ex < B && ey < B) return diamond((Math.abs(ex - B / 2) + Math.abs(ey - B / 2)) / 40);
		const across = ey < B ? ey : ex; const run = ey < B ? x - B : y - B; const len = ey < B ? BW - 2 * B : BH - 2 * B;
		const pitch = len / (ey < B ? 6 : 7); const u = Math.abs((((run % pitch) + pitch) % pitch) - pitch / 2) / (pitch / 2);
		return diamond(u + Math.abs(across - B / 2) / 36);
	};
	for (let x = 0; x < BW; x += 1) for (let y = 0; y < BH; y += 1) {
		const ex = Math.min(x, BW - 1 - x), ey = Math.min(y, BH - 1 - y); if (Math.min(ex, ey) >= B) continue;
		const k = Math.floor(x / 4); const c = [0, 0, 0];
		for (let s = -1; s <= 1; s += 1) dyeAt(k * 4 + 2, Math.max(1, Math.min(BH - 1, y + slips[k] + s * 3))).forEach((q, j) => { c[j] += q / 3; });
		const line = Math.min(ex, ey) >= B - 5; const g = warp[k] * weft[Math.floor(y / 4)] * (x % 4 === 3 ? 0.88 : 1); const i = (y * BW + x) * 4;
		for (let j = 0; j < 3; j += 1) px[i + j] = Math.min(255, line ? INK[j] : c[j] * g);
		px[i + 3] = 255;
	}
	const buf = await sharp(px, { raw: { width: BW, height: BH, channels: 4 } }).webp({ quality: 78, effort: 6 }).toBuffer();
	fs.writeFileSync(`${__dirname}/../public/kalamkari/ikat-border.webp`, buf); console.log('ikat-border.webp', Math.round(buf.length / 1024), 'KB');
}
// The strip of saree border that parts the sizes of project: diamonds between two dark lines, on bare paper.
// It repeats sideways. Drawn at 4x for 288 by 16.
async function strip() {
	const SW = 1152, SH = 64; const px = Buffer.alloc(SW * SH * 4); seed = 23;
	const slips = []; for (let i = 0, b = 0; i < SW / 4; i += 1) { if (i % 3 === 0) b = (rnd() - 0.5) * 7; slips.push(b + (rnd() - 0.5) * 6); }
	const warp = slips.map(() => 0.78 + rnd() * 0.22);
	for (let x = 0; x < SW; x += 1) for (let y = 0; y < SH; y += 1) {
		const i = (y * SW + x) * 4; const k = Math.floor(x / 4); const line = y < 5 || y >= SH - 5;
		const d = Math.abs(((k * 4 + 2) % 144) - 72) / 72 + Math.abs(y + slips[k] - SH / 2) / 25;
		const c = line ? [22, 20, 18] : d < 0.24 ? [237, 185, 63] : d >= 0.38 && d < 0.86 ? [188, 81, 100] : null;
		if (c) { c.forEach((q, j) => { px[i + j] = q; }); px[i + 3] = Math.round(255 * (line ? 0.95 : warp[k] * (x % 4 === 3 ? 0.8 : 1))); }
	}
	const buf = await sharp(px, { raw: { width: SW, height: SH, channels: 4 } }).webp({ quality: 80, alphaQuality: 80, effort: 6 }).toBuffer();
	fs.writeFileSync(`${__dirname}/../public/kalamkari/ikat-strip.webp`, buf); console.log('ikat-strip.webp', Math.round(buf.length / 1024), 'KB');
}
// Skills. A marked skill lies on a piece of marigold cloth whose threads slip at both ends; the key above the list
// shows the same cloth on its own, with its row of diamonds. Both at 4x, for 120 by 28 and 132 by 34.
async function cloth(name, CW, CH, diamonds) {
	const px = Buffer.alloc(CW * CH * 4); seed = 87; const rows = CH / 4;
	const ends = [0, 1].map(() => { let b = 0; return Array.from({ length: rows }, (_, k) => { if (k % 2 === 0) b = rnd() * 14; return 4 + b + rnd() * 12; }); });
	const slips = []; for (let i = 0, b = 0; i < CW / 4; i += 1) { if (i % 3 === 0) b = (rnd() - 0.5) * 9; slips.push(b + (rnd() - 0.5) * 7); }
	for (let x = 0; x < CW; x += 1) for (let y = 0; y < CH; y += 1) {
		const r = Math.floor(y / 4); const k = Math.floor(x / 4); if (x < ends[0][r] || x >= CW - ends[1][r]) continue;
		const d = diamonds && x > 36 && x < CW - 36 ? Math.abs(((k * 4 + 2 - 36) % 76) - 38) / 38 + Math.abs(y + slips[k] - CH / 2) / 46 : 9;
		const c = d < 0.24 ? [22, 20, 18] : d >= 0.4 && d < 0.88 ? [188, 81, 100] : [243, 207, 115]; const g = (y % 4 === 3 ? 0.965 : 1) * (diamonds && x % 4 === 3 ? 0.96 : 1); const i = (y * CW + x) * 4;
		c.forEach((q, j) => { px[i + j] = q * g; }); px[i + 3] = 255;
	}
	const buf = await sharp(px, { raw: { width: CW, height: CH, channels: 4 } }).webp({ quality: 90, alphaQuality: 90, effort: 6 }).toBuffer();
	fs.writeFileSync(`${__dirname}/../public/kalamkari/${name}.webp`, buf); console.log(`${name}.webp`, Math.round(buf.length / 1024), 'KB');
}
// The project filters: the chosen word lies on a small ikat label, in the shape Sreekaran sketched, a point at each end
// with sagging shoulders. One big diamond fills each end, because at this size a row of small ones turns to specks. The
// cloth is most of it, then madder, then ink, and only a grain of marigold. Two pieces at 4x for 44px high: an end, 44
// wide (and its mirror), and a length of plain cloth with the saree's stripes, which repeats under the word.
const LABEL = 176;
async function label(name, LW, end) {
	const px = Buffer.alloc(LW * LABEL * 4); seed = 61; const m = LABEL / 2; const TOP = m - 5;
	const CLOTH = [241, 234, 218], INK = [22, 20, 18], MADDER = [188, 81, 100], PALE = [143, 169, 214], GOLD = [237, 185, 63];
	const edge = [[4, 0], [16, 5], [30, 13], [44, 25], [56, 41], [64, 58], [68, TOP]]; // the shoulder: x, half height
	const half = (x) => { if (!end || x >= 68) return TOP; if (x < 4) return -1; const q = edge.findIndex(([a]) => a > x); const [a, b] = [edge[q - 1], edge[q]]; return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]); };
	const near = (x, v) => Math.min(...edge.slice(1).map((b, q) => { const a = edge[q]; const [dx, dy] = [b[0] - a[0], b[1] - a[1]]; const s = clamp(((x - a[0]) * dx + (v - a[1]) * dy) / (dx * dx + dy * dy)); return Math.hypot(x - a[0] - dx * s, v - a[1] - dy * s); }));
	const weft = Array.from({ length: LABEL / 4 }, () => 0.975 + rnd() * 0.04); // first, so both pieces get the same and no seam shows
	const slips = []; for (let i = 0, b = 0; i < LW / 4; i += 1) { if (i % 3 === 0) b = (rnd() - 0.5) * 9; slips.push(b + (rnd() - 0.5) * 7); }
	const warp = slips.map(() => 0.965 + rnd() * 0.06);
	const dye = (x, y) => {
		const v = Math.abs(y - m); const d = end ? Math.abs(x - 82) / 70 + v / 76 : 9;
		if (d < 0.15) return INK; if (d < 0.32) return GOLD; if (d < 0.42) return CLOTH; if (d < 0.74) return MADDER; if (d < 0.86) return CLOTH; if (d < 0.99) return PALE;
		return CLOTH;
	};
	for (let x = 0; x < LW; x += 1) for (let y = 0; y < LABEL; y += 1) {
		const v = Math.abs(y + 0.5 - m); const h = half(x + 0.5); if (v > h) continue;
		const k = Math.floor(x / 4); const c = [0, 0, 0]; const line = v > TOP - 5 || (end && x < 76 && near(x + 0.5, v) < 5);
		for (let s = -1; s <= 1; s += 1) dye(k * 4 + 2, y + slips[k] + s * 2).forEach((q, j) => { c[j] += q / 3; });
		const stripe = v > TOP - 18 && v < TOP - 11 && (!end || x > 74); const g = warp[k] * weft[Math.floor(y / 4)] * (x % 4 === 3 ? 0.95 : 1); const i = (y * LW + x) * 4;
		for (let j = 0; j < 3; j += 1) px[i + j] = Math.min(255, line ? INK[j] : (stripe ? MADDER[j] : c[j]) * g);
		px[i + 3] = 255;
	}
	const buf = await sharp(px, { raw: { width: LW, height: LABEL, channels: 4 } }).webp({ quality: 90, alphaQuality: 95, effort: 6 }).toBuffer();
	fs.writeFileSync(`${__dirname}/../public/kalamkari/${name}.webp`, buf); console.log(`${name}.webp`, Math.round(buf.length / 1024), 'KB');
	if (end) await sharp(px, { raw: { width: LW, height: LABEL, channels: 4 } }).flop().webp({ quality: 90, alphaQuality: 95, effort: 6 }).toFile(`${__dirname}/../public/kalamkari/${name}-right.webp`);
}
const labels = async () => { await label('ikat-label-end', 176, true); await label('ikat-label-cloth', 176, false); };
if (process.argv[2] === 'label') labels();
else if (process.argv[2] === 'mark') Promise.all([cloth('ikat-mark', 480, 112, false), cloth('ikat-key', 528, 136, true)]);
else (async () => {
	await cloth('ikat-mark', 480, 112, false); await cloth('ikat-key', 528, 136, true);
	await labels();
	await strip();
	await border();
	await weave('ikat', { 1: [188, 81, 100], 2: [237, 185, 63], 3: [119, 150, 204] }, 0.5);
	await weave('ikat-bw', { 1: [120, 120, 120], 2: [165, 165, 165], 3: [150, 150, 150] }, 0.4);
})();
