// Draws the front page's Kalamkari: the tree behind the phone and the border
// around the masthead, the peacock on the last page, and the soft branches behind four sections. Run: node design/kalamkari.js
//
// Drawn the way the cloth is made. The kalam (pen) puts down every line in
// black first; the dyes come after and never sit quite inside the lines. The
// black & white edition is the cloth before the dyes. Motifs studied from
// Srikalahasti and Coromandel cloths; nothing here is traced from one.
const fs = require('fs');
const sharp = require('sharp');

const DYES = { ink: '#1f1613', madder: '#a63428', rose: '#c9685a', indigo: '#2e5078', sky: '#7f9fb8', gold: '#d59f34', green: '#66763f', cloth: '#f3eadb' };
const LINES = { ink: '#141414', madder: '#fff', rose: '#fff', indigo: '#fff', sky: '#fff', gold: '#fff', green: '#fff', cloth: '#fff' };

let C; // the dyes in use
let seed = 7;
const rnd = (a = 0, b = 1) => { seed = (seed * 16807) % 2147483647; return a + (seed / 2147483647) * (b - a); };
const f = (n) => Math.round(n * 10) / 10;
const P = (x, y) => `${f(x)} ${f(y)}`;
const TAU = Math.PI * 2;
const at = (x, y, deg, s, body) => `<g transform="translate(${P(x, y)}) rotate(${f(deg)}) scale(${f(s * 100) / 100})">${body}</g>`;

// One shape: dye first, a hair off, then the pen line over it.
const shape = (d, fill, w = 2.4, off = 1.3) => `<path d="${d}" fill="${C[fill] || fill}" transform="translate(${off} ${-off * 0.7})"/><path d="${d}" fill="none" stroke="${C.ink}" stroke-width="${w}"/>`;
const pen = (d, w = 1.6, col = 'ink') => `<path d="${d}" fill="none" stroke="${C[col]}" stroke-width="${w}"/>`;
const dot = (x, y, r, col = 'ink') => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${C[col]}"/>`;
const ring = (x, y, r, fill, w = 2) => `<circle cx="${f(x + 1)}" cy="${f(y - 0.7)}" r="${r}" fill="${C[fill]}"/><circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="none" stroke="${C.ink}" stroke-width="${w}"/>`;

// A leaf with a lobed edge, a curling tip and a pen-drawn rib. Grows along +x, 100 long.
function leaf(fill, lobes = 4) {
	const half = (t) => 27 * Math.sin(Math.PI * t ** 0.72);
	const bend = (t) => 10 * Math.sin(t * Math.PI * 0.9) - 6 * t * t;
	let d = 'M0 0';
	for (const side of [-1, 1]) {
		const steps = [...Array(lobes)].map((_, i) => (side < 0 ? i + 1 : lobes - 1 - i) / lobes);
		for (const t of steps) {
			const from = side < 0 ? t - 1 / lobes : t + 1 / lobes;
			const mid = (from + t) / 2;
			const end = t === 0 || t === 1 ? 0 : half(t) * 0.8;
			d += `Q${P(mid * 100 + 5, bend(mid) + side * (half(mid) * 1.42 + 3))} ${P(t * 100 + (t === 1 ? 8 : 0), bend(t) + side * end)}`;
		}
	}
	const rib = `M-2 0Q50 ${f(bend(0.5) * 1.6)} 94 ${f(bend(0.94))}`;
	let veins = '';
	for (let t = 0.24; t < 0.8; t += 0.19) for (const side of [-1, 1]) veins += `M${P(t * 100, bend(t))}q9 ${f(side * half(t) * 0.25)} 14 ${f(side * half(t) * 0.68)}`;
	return shape(`${d}Z`, fill, 2.6) + pen(rib, 2.4) + pen(veins, 1.4);
}

// A ring of n petals, r out to R. `fine` hatches each root the way the pen shades.
function petals(n, r, R, fill, { pointed = false, fine = true, turn = 0, dots = false } = {}) {
	let out = '';
	for (let i = 0; i < n; i += 1) {
		const w = Math.sin(Math.PI / n) * (r + R) * 0.56;
		const L = R - r;
		const d = pointed
			? `M${P(r, 0)}C${P(r + L * 0.25, -w)} ${P(r + L * 0.7, -w)} ${P(R, 0)}C${P(r + L * 0.7, w)} ${P(r + L * 0.25, w)} ${P(r, 0)}Z`
			: `M${P(r, -w * 0.5)}C${P(r + L * 0.5, -w * 1.25)} ${P(R + L * 0.1, -w)} ${P(R - L * 0.08, 0)}C${P(R + L * 0.1, w)} ${P(r + L * 0.5, w * 1.25)} ${P(r, w * 0.5)}Z`;
		let body = shape(d, fill, 2.2);
		if (fine) body += pen(`M${P(r, 0)}h${f(L * 0.52)}M${P(r, -w * 0.28)}l${P(L * 0.38, -w * 0.16)}M${P(r, w * 0.28)}l${P(L * 0.38, w * 0.16)}`, 1.3);
		if (dots) body += dot(r + L * 0.74, 0, 2.6, 'cloth');
		out += `<g transform="rotate(${f((i * 360) / n + turn)})">${body}</g>`;
	}
	return out;
}
const beads = (n, r, size, col) => [...Array(n)].map((_, i) => dot(Math.cos((i / n) * TAU) * r, Math.sin((i / n) * TAU) * r, size, col)).join('');

// Three open flowers and a side-on one, each about 60 from middle to edge.
const FLOWERS = {
	sun: () => petals(12, 26, 62, 'madder', { pointed: true, dots: true }) + petals(10, 16, 38, 'gold', { turn: 9 }) + ring(0, 0, 17, 'cloth') + beads(10, 11.5, 2.3, 'ink') + ring(0, 0, 6.5, 'indigo'),
	lotus: () => petals(8, 18, 64, 'sky', { pointed: true, turn: 22 }) + petals(8, 14, 52, 'indigo', { pointed: true, dots: true }) + petals(8, 9, 27, 'cloth', { fine: false }) + ring(0, 0, 11, 'gold') + beads(6, 6, 1.9, 'ink'),
	rose: () => petals(7, 20, 60, 'rose', { dots: true }) + petals(7, 12, 41, 'madder', { turn: 26 }) + ring(0, 0, 18, 'gold') + beads(9, 12.5, 2.2, 'ink') + ring(0, 0, 7.5, 'cloth') + dot(0, 0, 2.6),
	side: () => {
		let out = '';
		for (const [a, L, c] of [[-74, 48, 'rose'], [74, 48, 'rose'], [-46, 62, 'madder'], [46, 62, 'madder'], [-18, 70, 'rose'], [18, 70, 'rose'], [0, 60, 'gold']]) out += `<g transform="rotate(${a})">${shape(`M4 0C${P(L * 0.3, -17)} ${P(L * 0.8, -15)} ${P(L, 0)}C${P(L * 0.8, 15)} ${P(L * 0.3, 17)} 4 0Z`, c, 2.2)}${pen(`M8 0H${f(L * 0.62)}M12-4l${f(L * 0.3)}-3M12 4l${f(L * 0.3)} 3`, 1.3)}${dot(L * 0.8, 0, 2.3, 'cloth')}</g>`;
		return out + shape('M-14 0C-10-24 8-26 18-20 10-10 10 10 18 20 8 26-10 24-14 0Z', 'green') + pen('M-8-6q10-8 18-8M-10 0h16M-8 6q10 8 18 8', 1.3);
	},
	bud: () => shape('M0 0C10-20 38-20 54 0 38 20 10 20 0 0Z', 'madder') + pen('M8 0H44M14-5q12-5 22-4M14 5q12 5 22 4', 1.4) + shape('M-4 0C-2-15 14-20 26-15 16-8 16 8 26 15 14 20-2 15-4 0Z', 'green'),
};

// A smooth line through points, sampled evenly.
function spline(pts, n = 60) {
	const out = [];
	for (let i = 0; i < pts.length - 1; i += 1) {
		const [a, b, c, d] = [pts[i - 1] || pts[i], pts[i], pts[i + 1], pts[i + 2] || pts[i + 1]];
		for (let k = 0; k < n; k += 1) {
			const t = k / n;
			out.push([0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3)));
		}
	}
	out.push(pts[pts.length - 1]);
	return out;
}
const heading = (line, i) => { const a = line[Math.max(0, i - 2)]; const b = line[Math.min(line.length - 1, i + 2)]; return Math.atan2(b[1] - a[1], b[0] - a[0]); };

// A stem that thins as it grows.
function stem(line, w0, w1, fill = 'madder', bark = false, edge = 2.6) {
	const L = []; const R = []; let marks = '';
	line.forEach(([x, y], i) => {
		const t = i / (line.length - 1); const a = heading(line, i) + Math.PI / 2; const w = (w0 + (w1 - w0) * t ** 0.75) / 2;
		if (i % 4 === 0 || i === line.length - 1) { L.push(P(x + Math.cos(a) * w, y + Math.sin(a) * w)); R.unshift(P(x - Math.cos(a) * w, y - Math.sin(a) * w)); }
		if (bark && i % 9 === 4) { const k = w * 0.62; marks += `M${P(x - Math.cos(a) * k, y - Math.sin(a) * k)}Q${P(x + Math.cos(a - 1.57) * 9, y + Math.sin(a - 1.57) * 9)} ${P(x + Math.cos(a) * k, y + Math.sin(a) * k)}`; }
	});
	return shape(`M${[...L, ...R].join('L')}Z`, fill, edge, edge / 2) + (bark ? pen(marks, 1.6, 'ink') : '');
}

// Leaves up both sides of a stem, kept clear of flowers and each other.
function dress(line, taken, { step = 17, size = 0.72, dyes, from = 0.06, inside = () => true }) {
	let out = ''; let side = 1; let k = 0;
	for (let i = Math.floor(line.length * from); i < line.length - 3; i += step) {
		side = -side;
		const a = heading(line, i) + side * rnd(0.75, 1.15);
		const s = size * rnd(0.82, 1.12); const [x, y] = line[i];
		const c = [x + Math.cos(a) * 52 * s, y + Math.sin(a) * 52 * s];
		if (!inside(c) || taken.some(([u, v, r]) => Math.hypot(u - c[0], v - c[1]) < r + 23 * s)) continue;
		taken.push([...c, 21 * s]);
		out += at(x, y, (a * 180) / Math.PI, side < 0 ? s : s, `<g transform="scale(1 ${side})">${leaf(dyes[k % dyes.length])}</g>`);
		k += 1;
	}
	return out;
}
const curl = (x, y, a, s, flip = 1) => at(x, y, (a * 180) / Math.PI, s, `<g transform="scale(1 ${flip})">${pen('M0 0C26-4 44-20 40-36 37-47 22-46 22-36 22-29 31-27 34-32', 3.4)}</g>`);

// The hill of patterned scales every Tree of Life stands on.
function hill(cx, base, w, h) {
	let out = ''; const R = 58; let row = 0;
	const dyes = ['madder', 'indigo', 'gold', 'madder', 'green', 'gold'];
	const rows = [];
	for (let y = base - h; y <= base - R; y += R * 0.62) {
		const half = w / 2 * Math.sqrt(Math.min(1, (y - (base - h) + 26) / h));
		for (let x = cx - half + (row % 2 ? R * 0.8 : 0); x <= cx + half; x += R * 1.6) rows.push([x, y, row]);
		row += 1;
	}
	rows.forEach(([x, y, r], i) => {
		const dye = dyes[(i * 2 + r) % 6]; const inner = dyes[(i * 2 + r + 3) % 6];
		let g = ring(0, 0, R, 'cloth', 2.6) + ring(0, 0, R - 8, dye, 2) + beads(26, R - 14, 2.1, 'cloth') + ring(0, 0, R - 21, 'cloth', 2) + petals(10, 11, R - 24, inner, { fine: false }) + ring(0, 0, 9, 'gold') + dot(0, 0, 3);
		if (i % 3 === 1) g = ring(0, 0, R, 'cloth', 2.6) + ring(0, 0, R - 8, dye, 2) + [40, 31, 22, 13].map((q, n) => ring(0, 0, q, n % 2 ? dye : 'cloth', 1.8)).join('') + beads(20, 35.5, 2, 'ink') + dot(0, 0, 4);
		out += at(x, y, 0, 1, g);
	});
	return out;
}

// A peacock at the foot of the tree, looking up at the letter. Faces left.
function peacock() {
	const tail = spline([[92, 150], [134, 196], [146, 262], [120, 344]], 20);
	const L = []; const R = []; let eyes = '';
	tail.forEach(([x, y], i) => { const t = i / (tail.length - 1); const a = heading(tail, i) + Math.PI / 2; const w = 20 + 34 * Math.sin(Math.min(1, t * 1.05) * 2.45); L.push(P(x + Math.cos(a) * w, y + Math.sin(a) * w)); R.unshift(P(x - Math.cos(a) * w, y - Math.sin(a) * w)); });
	const eye = (x, y, a, s) => at(x, y, (a * 180) / Math.PI, s, shape('M-15 0C-10-15 12-16 20 0 12 16-10 15-15 0Z', 'gold', 2.2) + ring(4, 0, 8.5, 'indigo', 1.8) + dot(5, 0, 3, 'cloth'));
	for (let r = 0; r < 8; r += 1) { const i = 6 + r * 7; const a = heading(tail, i); const [x, y] = tail[i]; const w = 20 + 34 * Math.sin((i / 60) * 2.45); for (const k of r % 2 ? [-0.5, 0.5] : [-0.92, 0, 0.92]) eyes += eye(x - Math.sin(a) * w * k * 0.82, y + Math.cos(a) * w * k * 0.82, a, 0.74 + r * 0.035); }
	let barbs = ''; for (let i = 4; i < 58; i += 4) { const a = heading(tail, i); const [x, y] = tail[i]; const w = 17 + 32 * Math.sin((i / 60) * 2.45); barbs += `M${P(x, y)}Q${P(x - Math.sin(a) * w * 0.5 + 4, y + Math.cos(a) * w * 0.5)} ${P(x - Math.sin(a) * w + Math.cos(a) * 13, y + Math.cos(a) * w + Math.sin(a) * 13)}M${P(x, y)}Q${P(x + Math.sin(a) * w * 0.5 + 4, y - Math.cos(a) * w * 0.5)} ${P(x + Math.sin(a) * w + Math.cos(a) * 13, y - Math.cos(a) * w + Math.sin(a) * 13)}`; }
	const bodyD = 'M-13 2C-12 30-2 48-14 74-28 98-40 112-32 138-20 176 36 194 84 176 118 162 122 138 104 122 66 104 34 88 24 58 18 36 18 18 14-2 8-17-10-16-13 2Z';
	let scales = ''; for (let r = 0; r < 4; r += 1) for (let k = 0; k < 4 - (r > 2 ? 1 : 0); k += 1) scales += `M${P(-24 + k * 17 + r * 7, 104 + r * 15)}q8.500 11 17 0`;
	let bands = ''; for (let i = 0; i < 6; i += 1) bands += `M${P(-9 + (i > 3 ? (3 - i) * 7 : 2), 20 + i * 11)}q${P(12 + (i > 3 ? 5 : 0), 9)} ${P(24 + (i > 3 ? i * 3 : 0), 0)}`;
	const wing = shape('M14 112C44 92 92 104 124 146 96 152 70 176 40 166 14 158 2 130 14 112Z', 'gold') + pen('M30 120q12 8 8 22M46 116q14 10 8 30M64 118q12 10 4 32M82 124q8 9 0 26', 1.8) + shape('M14 112C28 104 44 108 40 124 34 138 16 136 10 128Z', 'madder', 2) + dot(24, 120, 3, 'cloth');
	return pen('M34 180L28 226M28 226l-16 7M28 226l4 10M28 226l16 5M58 180L60 224M60 224l-14 9M60 224l5 10M60 224l16 4', 4.6)
		+ shape(`M${[...L, ...R].join('L')}Z`, 'green', 2.8) + pen(barbs, 1.4) + eyes
		+ shape(bodyD, 'indigo', 2.8) + pen(bands, 1.8, 'cloth') + pen(bands.replace(/M/g, 'M'), 0.9) + pen(scales, 1.7, 'cloth') + wing
		+ [[-0.42, 34], [-0.08, 38], [0.26, 35]].map(([a, l]) => pen(`M2-10L${P(2 + Math.sin(a) * l, -10 - Math.cos(a) * l)}`, 2) + at(2 + Math.sin(a) * l, -10 - Math.cos(a) * l, 0, 1, ring(0, 0, 5.5, 'gold', 2) + dot(0, 0, 2, 'indigo'))).join('')
		+ shape('M-12-6L-33 3-12 7Z', 'gold', 2.2) + ring(-3, -1, 5.6, 'cloth', 1.8) + dot(-4, -1, 2.6);
}

const small = (x, y, a, s) => at(x, y, a, s, pen('M0 0q16-4 30 0', 2.6) + `<g transform="translate(32 0) scale(.42)">${petals(6, 6, 34, 'madder', { fine: false })}${ring(0, 0, 9, 'gold')}</g>`);

function tree() {
	seed = 11; const W = 1080; const H = 1200;
	const taken = [[905, 900, 135], [985, 1060, 90]];
	const inside = ([x, y]) => x > 34 && x < W - 34 && y > 30 && y < H - 40 && !(x > 330 && x < 750 && y > 90);
	const trunk = spline([[262, 1120], [196, 960], [262, 800], [182, 630], [232, 460], [330, 330], [470, 200]], 40);
	// [where it leaves the trunk or a point, path, thickness, flower, size]
	const limbs = [
		[[[212, 930], [130, 880], [84, 800], [104, 726]], 13, 'rose', 0.92],
		[[[252, 830], [300, 760], [318, 690]], 11, null],
		[[[196, 690], [110, 650], [66, 560], [98, 482]], 14, 'lotus', 1],
		[[[196, 560], [262, 540], [300, 600]], 9, null],
		[[[224, 470], [150, 410], [84, 380], [70, 300]], 14, 'side', 0.9],
		[[[272, 398], [220, 300], [200, 210], [236, 132]], 15, 'sun', 1.02],
		[[[372, 288], [330, 180], [370, 80], [470, 48]], 13, null],
		[[[180, 250], [110, 200], [76, 130], [116, 74]], 10, 'rose', 0.72],
		[[[470, 200], [620, 110], [770, 92], [872, 150]], 18, 'lotus', 0.98],
		[[[560, 140], [680, 40], [800, 30], [900, 44]], 11, null],
		[[[800, 100], [900, 70], [985, 88], [1006, 160]], 12, 'side', 0.78],
		[[[840, 128], [830, 250], [890, 320], [968, 330]], 14, 'sun', 1.08],
		[[[838, 240], [796, 350], [836, 450], [900, 500]], 12, 'rose', 0.92],
		[[[930, 330], [1022, 400], [1030, 500], [1000, 590]], 11, 'lotus', 0.82],
		[[[836, 440], [796, 540], [828, 640], [872, 690]], 10, 'side', 0.8],
		[[[1024, 440], [1050, 560], [1040, 660], [980, 730]], 8, 'bud', 0.9],
	];
	const built = limbs.map(([pts, w, flower, size]) => ({ line: spline(pts, 34), w, flower, size }));
	built.forEach(({ line, flower, size }) => { if (flower) { const [x, y] = line[line.length - 1]; taken.push([x, y, flower === 'bud' ? 28 : 60 * size]); } });
	const dyes = [['gold', 'gold', 'green'], ['gold', 'green', 'gold', 'gold'], ['gold', 'gold', 'rose', 'green']];
	let leaves = dress(trunk, taken, { step: 15, size: 0.6, dyes: dyes[0], from: 0.16, inside });
	let stems = ''; let heads = '';
	built.forEach(({ line, w, flower, size }, i) => {
		leaves += dress(line, taken, { step: 8, size: 0.66, dyes: dyes[i % 3], from: 0.12, inside });
		stems = stem(line, w, 5) + stems;
		const [x, y] = line[line.length - 1]; const a = heading(line, line.length - 1);
		if (flower) heads += at(x, y, flower === 'side' || flower === 'bud' ? (a * 180) / Math.PI : rnd(0, 40), size, FLOWERS[flower]());
	});
	// Little sprigs wherever the cloth is still bare.
	let sprigs = '';
	for (let i = 0; i < 1500; i += 1) {
		const x = rnd(24, W - 24); const y = rnd(20, 1000);
		if (!inside([x, y]) || taken.some(([u, v, r]) => Math.hypot(u - x, v - y) < r + 21) || [...built.map((b) => b.line), trunk].some((l) => l.some(([u, v], n) => n % 5 === 0 && Math.hypot(u - x, v - y) < 26))) continue;
		taken.push([x, y, 20]);
		sprigs += small(x - 16, y, rnd(-50, 50), 0.72);
	}
	const ground = hill(330, 1194, 560, 214) + hill(800, 1194, 400, 142);
	const root = shape('M210 1140C236 1090 232 1060 224 1010L276 1010C276 1060 300 1100 330 1140Z', 'madder');
	// Nothing is drawn where the phone stands: its window is see-through.
	const phone = `<mask id="m"><path d="M0 0H${W}V${H}H0Z" fill="#fff"/><rect x="290" y="52" width="500" height="1096" rx="50"/></mask>`;
	return { W, H, body: `${phone}<g mask="url(#m)">` + sprigs + leaves + stems + root + stem(trunk, 50, 14, 'madder', true) + heads + ground + at(872, 800, 0, 1, peacock()) + '</g>' };
}

// The masthead's border: a corner, one repeat of the creeper, a corner, on all
// four sides. CSS repeats the middle part, so it fits any width without stretching.
const BAND = 44; const REPEAT = 132;
function border() {
	seed = 23; const S = BAND * 2 + REPEAT; const mid = BAND / 2;
	const wave = (x) => mid + 6.5 * Math.sin((x / REPEAT) * TAU);
	const line = []; for (let x = -REPEAT; x <= REPEAT * 2; x += 2) line.push([x, wave(x)]);
	const run = stem(line, 4.4, 4.4, 'madder', false, 1.4);
	const dyes = ['gold', 'green', 'gold', 'rose', 'gold', 'green', 'gold', 'indigo'];
	let heads = ''; let tips = '';
	for (let k = -1; k < 2; k += 1) {
		[0.05, 0.1, 0.41, 0.46, 0.55, 0.6, 0.91, 0.96].forEach((q, i) => {
			const x = (k + q) * REPEAT; const a = Math.atan2(wave(x + 1) - wave(x - 1), 2) + (i % 2 ? 0.8 : -0.8) ;
			tips += at(x, wave(x), (a * 180) / Math.PI, 0.27, leaf(dyes[i]));
		});
		heads += at((k + 0.25) * REPEAT, wave(REPEAT * 0.25) - 5, 0, 0.275, FLOWERS.sun()) + at((k + 0.75) * REPEAT, wave(REPEAT * 0.75) + 5, 12, 0.275, FLOWERS.lotus());
	}
	const rules = pen(`M0 1.4H${S}`, 2.8) + pen(`M0 ${BAND - 1}H${S}`, 1.6);
	const side = `<g clip-path="url(#run)"><g transform="translate(${BAND} 0)">${run}${tips}${heads}</g></g>`;
	// Each corner turns the vine under one large flower, and leaves from both sides grow into it.
	const near = `<g transform="translate(${BAND} 0)">${tips}</g>`;
	const turn = `<g clip-path="url(#turn)">${near}<g transform="rotate(-90 ${S / 2} ${S / 2})">${near}</g>${stem(spline([[BAND + 4, mid], [mid + 8, mid - 1], [mid, mid + 8], [mid, BAND + 4]], 20), 4.4, 4.4, 'madder', false, 1.4)}${at(mid + 3, mid + 3, 0, 0.29, FLOWERS.rose())}</g>`;
	const lines = `<g clip-path="url(#edge)">${rules}</g>`;
	const all = [0, 90, 180, 270].map((r) => `<g transform="rotate(${r} ${S / 2} ${S / 2})">${side}${turn}${lines}</g>`).join('');
	return { W: S, H: S, body: `<clipPath id="run"><path d="M${BAND} 0H${BAND + REPEAT}V${BAND}H${BAND}Z"/></clipPath><clipPath id="turn"><path d="M0 0H${BAND}V${BAND}H0Z"/></clipPath><clipPath id="edge"><path d="M0 0H${S}L${S - BAND} ${BAND}H${BAND}Z"/></clipPath>${all}` };
}

// The same peacock again, sitting on the name at the end of the paper.
const bird = () => ({ W: 250, H: 430, body: at(48, 58, 0, 1, peacock()) });

// Flowering branches that lean in from the right edge, one plant for each
// section that has them. They are saved already out of focus, as if the cloth
// hung a little way behind the page.
// [main stem, [limb, flower, size]..., leaf dyes]
const PLANTS = {
	byline: { seed: 31, main: [[700, 780], [560, 690], [520, 540], [560, 390], [500, 250], [380, 170]], dyes: ['gold', 'gold', 'green', 'rose'], limbs: [
		[[[534, 640], [440, 630], [340, 660], [270, 610]], 'sun', 1.15],
		[[[522, 520], [420, 480], [330, 430], [300, 350]], 'lotus', 1.05],
		[[[556, 420], [620, 340], [610, 240], [560, 150]], 'rose', 1.1],
		[[[500, 250], [420, 180], [330, 130], [230, 170]], 'side', 0.95],
	] },
	// Writing: a lotus creeper, its buds still closed.
	writing: { seed: 47, main: [[700, 60], [590, 130], [540, 270], [580, 420], [530, 570], [420, 680]], dyes: ['green', 'gold', 'green', 'gold'], limbs: [
		[[[566, 190], [470, 160], [390, 190], [340, 260]], 'lotus', 1.15],
		[[[566, 370], [480, 380], [400, 430], [350, 510]], 'bud', 1.15],
		[[[576, 440], [630, 520], [630, 610], [590, 690]], 'lotus', 0.95],
		[[[470, 640], [400, 710], [340, 720], [290, 690]], 'side', 0.95],
	] },
	// Skills: many small blooms of every kind on one stem.
	skills: { seed: 59, main: [[700, 760], [590, 650], [560, 500], [590, 350], [550, 200], [460, 90]], dyes: ['gold', 'rose', 'gold', 'green'], limbs: [
		[[[584, 640], [500, 640], [420, 690], [370, 660]], 'rose', 0.85],
		[[[562, 520], [470, 510], [390, 480], [330, 510]], 'side', 0.85],
		[[[582, 390], [500, 350], [430, 310], [380, 330]], 'sun', 0.85],
		[[[576, 280], [630, 220], [630, 150], [600, 90]], 'lotus', 0.8],
		[[[530, 160], [460, 170], [390, 150], [340, 170]], 'bud', 1.05],
	] },
	// Contact: one large marigold and a rose, bending towards the letter.
	contact: { seed: 71, main: [[700, 720], [600, 640], [530, 520], [530, 370], [460, 250], [340, 220]], dyes: ['gold', 'green', 'rose', 'gold'], limbs: [
		[[[556, 580], [460, 590], [380, 560], [340, 600]], 'rose', 1.1],
		[[[528, 420], [440, 440], [370, 420], [310, 440]], 'bud', 1.05],
		[[[520, 330], [600, 280], [620, 200], [570, 120]], 'side', 0.95],
		[[[460, 250], [400, 190], [360, 190], [320, 210]], 'sun', 1.3],
	] },
};
const branch = (name) => () => {
	const plant = PLANTS[name]; seed = plant.seed; const W = 640; const H = 800; const taken = [];
	const inside = ([x, y]) => x > 40 && x < W + 60 && y > 40 && y < H - 40;
	const main = spline(plant.main, 40);
	const built = plant.limbs.map(([pts, flower, size]) => ({ line: spline(pts, 34), flower, size }));
	built.forEach(({ line, size, flower }) => taken.push([...line[line.length - 1], (flower === 'bud' ? 34 : 62) * size]));
	let leaves = dress(main, taken, { step: 13, size: 0.8, dyes: ['gold', 'green', 'gold'], inside }); let stems = ''; let heads = '';
	built.forEach(({ line, flower, size }) => {
		leaves += dress(line, taken, { step: 10, size: 0.8, dyes: plant.dyes, from: 0.12, inside });
		stems += stem(line, 12, 5);
		const a = heading(line, line.length - 1);
		heads += at(...line[line.length - 1], flower === 'side' || flower === 'bud' ? (a * 180) / Math.PI : 12, size, FLOWERS[flower]());
	});
	return { W, H, body: leaves + stems + stem(main, 24, 9, 'madder') + heads };
};

const svg = ({ W, H, body }) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
(async () => {
	const out = `${__dirname}/../public/kalamkari`;
	const pieces = {
		tree: [tree, 1080, 78],
		peacock: [bird, 375, 86],
		...Object.fromEntries(Object.keys(PLANTS).map((name) => [`branch-${name}`, [branch(name), 640, 60, 3]])),
		border: [border, (BAND * 2 + REPEAT) * 2, 90],
	};
	for (const [edition, dyes] of [['', DYES], ['-bw', LINES]]) for (const [name, [draw, width, quality, blur]] of Object.entries(pieces)) {
		C = dyes;
		const art = await sharp(Buffer.from(svg(draw())), { density: name === 'tree' ? 72 : 288 }).resize({ width }).png().toBuffer();
		const buf = await (blur ? sharp(art).blur(blur) : sharp(art)).webp({ quality, alphaQuality: 90, effort: 6 }).toBuffer();
		fs.writeFileSync(`${out}/${name}${edition}.webp`, buf);
		console.log(`${name}${edition}.webp`, Math.round(buf.length / 1024), 'KB');
	}
})();
