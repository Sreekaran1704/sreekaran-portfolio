// Draws the front page's Kalamkari branch in the hand of its headline. Run: node design/kalamkari-type.js
//
// The plant is Kalamkari: a lotus vine, black line first, then dye. The strokes are the
// headline's (Merriweather, heavy cut), measured from the page at 72px:
//   - upright strokes are 12px, level ones 3px. Here too a line's weight comes from its
//     direction: heavy going up, a hairline going across, always 4 to 1.
//   - curves end in a round drop, like the f, the a and the y.
//   - edges are crisp and the black is the headline's own, #161412.
//   - one phrase is marked in marigold; here one ring of petals is, and the rest is quiet madder and leaf green.
// The vine is drawn at the weight of the light "future self", so the words stay the heaviest thing.
const fs = require('fs');
const sharp = require('sharp');

const INK = '#161412';
const f = (n) => Math.round(n * 100) / 100;
const lerp = (a, b, t) => a + (b - a) * t;
const THIN = 0.25; // 3px against 12px

let out = [];
const fill = (d, c) => out.push(`<path d="${d}" fill="${c}"/>`);
function smooth(pts, n = 14) {
	const r = [];
	for (let i = 0; i < pts.length - 1; i += 1) {
		const [a, b, c, d] = [pts[i - 1] || pts[i], pts[i], pts[i + 1], pts[i + 2] || pts[i + 1]];
		for (let k = 0; k < n; k += 1) {
			const t = k / n;
			r.push([0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3)));
		}
	}
	return [...r, pts[pts.length - 1]];
}
const poly = (pts) => `M${pts.map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}Z`;
const angle = (l, i) => { const a = l[Math.max(0, i - 1)]; const b = l[Math.min(l.length - 1, i + 1)]; return Math.atan2(b[1] - a[1], b[0] - a[0]); };
const nib = (a) => lerp(THIN, 1, Math.abs(Math.sin(a)) ** 1.5);
const place = (x, y, a, s = 1) => ([u, v]) => [x + (Math.cos(a) * u - Math.sin(a) * v) * s, y + (Math.sin(a) * u + Math.cos(a) * v) * s];
const drop = (x, y, r) => out.push(`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${INK}"/>`);

// One stroke. `land` and `lift` taper its ends; between them only the direction decides the weight.
function stroke(pts, w, { land = 0.3, lift = 0.1, end = 0, colour = INK, floor = 0, n: each = 14, weight = (w) => w } = {}) {
	const l = smooth(pts, each); const L = []; const R = []; const n = l.length - 1;
	// weights are averaged along the line so a turn swells the way a letter's bowl does
	const raw = l.map((_, i) => nib(angle(l, i)));
	l.forEach(([x, y], i) => {
		const t = i / n; let q = 0; let c = 0; for (let k = -5; k <= 5; k += 1) if (raw[i + k] !== undefined) { q += raw[i + k]; c += 1; }
		const taper = Math.min(1, lerp(land, 1, Math.min(1, t / 0.22)), lerp(lift, 1, Math.min(1, (1 - t) / 0.3)));
		const h = weight(Math.max(floor, w * (q / c) * taper), x) / 2; const a = angle(l, i) + Math.PI / 2;
		L.push([x + Math.cos(a) * h, y + Math.sin(a) * h]); R.unshift([x - Math.cos(a) * h, y - Math.sin(a) * h]);
	});
	fill(poly([...L, ...R]), colour);
	if (end) drop(...l[n], end);
	return l;
}

// A petal along +x. Paper first, so it covers what is behind; a wash of dye with a second coat at
// the root; fine pen hatching over it; then two strokes that meet in a point like a serif.
function petal(at, L, w, { pen = 8, dye = 'MADDER', hatch = 5 } = {}) {
	const side = (s, k = 1) => [[0, s * w * 0.22 * k], [L * 0.26, s * w * 0.82 * k], [L * 0.55, s * w * k], [L * 0.8, s * w * 0.62 * k], [L, 0]];
	const shape = (k, l = 1) => poly([...smooth(side(-1, k).map(([x, y]) => at([x * l, y])), 10), ...smooth(side(1, k).map(([x, y]) => at([x * l, y])), 10).reverse()]);
	fill(shape(1), 'PAPER'); fill(shape(0.94, 0.97), dye); fill(shape(0.66, 0.52), dye);
	for (let i = 0; i < hatch; i += 1) {
		const q = hatch === 1 ? 0 : lerp(-0.6, 0.6, i / (hatch - 1)); const r = L * (0.7 - Math.abs(q) * 0.4 - (i % 2) * 0.09);
		stroke([[L * 0.06, q * w * 0.32], [r * 0.5, q * w * 0.9], [r, q * w * 0.84]].map(at), 2.6, { land: 1, lift: 0.2, floor: 1.1 });
	}
	stroke(side(-1).map(at), pen, { land: 0.6, lift: 0.4, floor: 2.4 }); stroke(side(1).map(at), pen, { land: 0.6, lift: 0.4, floor: 2.4 });
}

function bloom(x, y, R) {
	const at = (a) => (p) => place(x, y, a)(p);
	const ring = (n, from, L, w, o, off) => { for (let i = 0; i < n; i += 1) petal((p) => at(((i + off) / n) * Math.PI * 2)([p[0] + from, p[1]]), L, w, o); };
	ring(12, R * 0.34, R * 0.66, R * 0.175, { pen: 8, hatch: 7 }, 0.5);
	ring(12, R * 0.22, R * 0.46, R * 0.13, { pen: 6.5, hatch: 5 }, 0);
	ring(8, R * 0.12, R * 0.34, R * 0.115, { pen: 5.5, dye: 'GOLD', hatch: 3 }, 0.5);
	out.push(`<circle cx="${x}" cy="${y}" r="${R * 0.16}" fill="${INK}"/>`);
	for (let i = 0; i < 7; i += 1) { const a = (i / 7) * Math.PI * 2; out.push(`<circle cx="${f(x + Math.cos(a) * R * 0.1)}" cy="${f(y + Math.sin(a) * R * 0.1)}" r="${R * 0.02}" fill="PAPER"/>`); }
	out.push(`<circle cx="${x}" cy="${y}" r="${R * 0.026}" fill="PAPER"/>`);
}
function lotus(x, y, a, s) {
	const go = (d) => (p) => place(x, y, a + d, s)([p[0] + 4, p[1]]);
	for (const [d, L, w] of [[-1.1, 64, 13], [1.1, 64, 13], [-0.7, 84, 16], [0.7, 84, 16]]) petal(go(d), L, w, { pen: 6.5, hatch: 5 });
	for (const d of [-0.34, 0.34]) petal(go(d), 98, 18, { pen: 7.5, hatch: 6 });
	petal(go(0), 104, 20, { pen: 8.5, dye: 'GOLD', hatch: 5 });
	drop(x, y, 10 * s);
}
function bud(x, y, a, s) {
	for (const d of [-0.3, 0.3]) petal(place(x, y, a + d, s), 58, 12, { pen: 7, hatch: 3 });
	petal(place(x, y, a, s), 70, 14, { pen: 8, dye: 'GOLD', hatch: 3 });
	drop(x, y, 7.5 * s);
}
// A leaf is a comma: one half solid black with the veins cut out of it, the other left as paper with a few strokes.
function leaf(x, y, a, L, bend) {
	const at = place(x, y, a); const mid = (t) => [L * t, bend * L * (0.2 * Math.sin(t * Math.PI * 0.85) - 0.24 * t * t)];
	const wide = (t) => L * 0.19 * Math.sin(Math.PI * Math.min(1, t) ** 0.72);
	const T = [0, 0.12, 0.28, 0.46, 0.64, 0.82, 1]; const edge = (s) => T.map((t) => { const [mx, my] = mid(t); return [mx, my + s * wide(t)]; });
	const spine = T.map(mid); const line = (p) => smooth(p.map(at), 10); const dark = bend > 0 ? -1 : 1;
	fill(poly([...line(edge(-1)), ...line(edge(1)).reverse()]), 'PAPER');
	fill(poly([...line(edge(-dark)), ...line(spine).reverse()]), 'GREEN');
	fill(poly([...line(edge(dark)), ...line(spine).reverse()]), INK);
	for (let i = 1; i < 6; i += 1) {
		const t = i / 7; const u = t + 0.13; const [px, py] = mid(t); const [qx, qy] = mid(u); const w = wide(u);
		const vein = (s, k) => [[px, py], [lerp(px, qx, 0.6), lerp(py, qy, 0.6) + s * w * 0.42 * k], [qx, qy + s * w * k]].map(at);
		stroke(vein(dark, 0.86), 3.4, { land: 1, lift: 0.3, colour: 'PAPER', floor: 1.6 });
		stroke(vein(-dark, 0.62), 3.6, { land: 1, lift: 0.1, floor: 1.3 });
	}
	stroke(edge(-dark).map(at), 7.5, { land: 0.5, lift: 0.4, floor: 2.4 });
	stroke(spine.map(at), 6, { land: 1, lift: 0.3, colour: INK, floor: 2.2 });
}
const tendril = (x, y, a, s, flip) => stroke([[0, 0], [24, -2], [44, -16], [48, -38], [34, -50], [20, -42]].map(([u, v]) => place(x, y, a, s)([u, v * flip])), 6, { land: 1, lift: 0.7, end: 5.4 * s, floor: 2.6 });
const along = (l, t) => { const i = Math.round(t * (l.length - 1)); return [...l[i], angle(l, i)]; };
const foliage = (l, list) => list.forEach(([t, side, L, lean]) => { const [x, y, a] = along(l, t); leaf(x, y, a + side * lean, L, -side); });

// ---------- the pictures ----------
// CSS pins this one by its bottom left corner, 128px out from the words and 135px below them.
// So everything right of x 256 and above y 986 must stay bare: that is where the words are.
function branch() {
	const up = stroke([[150, 1100], [98, 960], [142, 820], [96, 690], [130, 560], [112, 474]], 15, { land: 1, lift: 0.7, floor: 5 });
	const over = stroke([[160, 1116], [330, 1168], [520, 1146], [700, 1104], [880, 1150], [1000, 1128]], 15, { land: 1, lift: 0.8, floor: 5 });
	foliage(up, [[0.26, 1, 118, 0.8], [0.44, -1, 88, 0.72], [0.62, 1, 108, 0.78], [0.8, -1, 80, 0.8]]);
	foliage(over, [[0.26, -1, 122, 0.85], [0.42, 1, 92, 0.62], [0.58, -1, 110, 0.8], [0.76, 1, 86, 0.6]]);
	tendril(...along(up, 0.54), 0.9, 1); tendril(...along(over, 0.68), 0.9, -1);
	lotus(112, 478, -Math.PI / 2, 1);
	bud(1000, 1128, -0.2, 1.05);
	bloom(146, 1112, 124);
	return [1140, 1256];
}
// Phones: the same plant, one stem beside the picture.
function stem() {
	const up = stroke([[70, 960], [130, 800], [78, 640], [130, 480], [112, 366]], 21, { land: 1, lift: 0.7, floor: 7 });
	foliage(up, [[0.2, 1, 150, 0.72], [0.38, -1, 112, 0.6], [0.56, 1, 146, 0.72], [0.78, -1, 106, 0.66]]);
	lotus(112, 370, -Math.PI / 2, 1.35);
	return [300, 900];
}
// The vine that grows out of every section title (.grown in styles/edition.css). A stem is the letter's own last
// stroke carried on: it leaves at the stroke's thickness and in its direction, both read off the headline font's
// outlines, and only then thins into a vine. So there is one start for each way a letter ends:
//   slab   the flat foot of P, E, A and Y        serif  the flat top of the y
//   spur   the blunt lower left of the S         beak   the blunt upper right of the s
//   tail   the sweep of the e
// All are drawn growing left; CSS mirrors the ones on the right. Points are [x, y, width] in the title's pixels at
// 52px type: x from the edge of the letter's box, y from the baseline. `near` is `wide` for the longest title.
const REACH = { wide: 384, near: 300, mid: 186, small: 40 };
const flat = (y) => [[8, y, 1.9], [2, y, 1.9], [-4, y, 1.9], [-10, y, 1.8]];
const STARTS = {
	slab: flat(-0.95),
	serif: flat(-26.25),
	spur: [[4.5, -5.2, 6], [1.9, -5.1, 6.8], [-0.5, -4.6, 5.3], [-3.5, -4.15, 4], [-7.5, -3.75, 3], [-12.5, -3.4, 2.3], [-18, -3.2, 1.9]],
	beak: [[4.5, -23.8, 5], [2.1, -23.6, 6], [-0.5, -23.7, 4.8], [-3.5, -23.65, 3.7], [-7.5, -23.45, 2.8], [-12.5, -23.1, 2.2], [-18, -22.6, 1.8]],
	tail: [[5.3, -2.2, 2.8], [3.3, -3.2, 2.6], [1.7, -4.45, 2.3], [-3, -8, 2.1], [-10, -11.4, 1.8]],
};
const LOW = { wide: [[-72, -17], [-124, -34], [-182, -14], [-240, 2], [-296, -18], [-330, -26]], mid: [[-60, -17], [-100, -28], [-136, -14]] };
const HIGH = { wide: [[-72, -13], [-124, -1], [-182, -18], [-240, -34], [-296, -14], [-330, -8]], mid: [[-60, -15], [-100, -4], [-136, -20]] };
const THEN = {
	slab: { wide: [[-22, -0.6], [-40, -4], ...LOW.wide], mid: [[-20, -0.8], [-36, -5], ...LOW.mid], small: [[-15, -3.6], [-20, -11], [-22, -22]] },
	spur: { wide: [[-40, -5.5], ...LOW.wide], mid: [[-36, -6.5], ...LOW.mid], small: [[-20.5, -11], [-22, -22]] },
	tail: { wide: [[-22, -13], [-40, -13], ...LOW.wide], mid: [[-20, -13], [-36, -13], ...LOW.mid], small: [[-16, -15], [-21, -21], [-22, -29]] },
	serif: { wide: [[-22, -26.4], [-40, -23.5], ...HIGH.wide], mid: [[-20, -26.2], [-36, -23], ...HIGH.mid], small: [[-15, -24], [-20, -25], [-25, -34]] },
	beak: { wide: [[-40, -19.5], ...HIGH.wide], mid: [[-36, -19.5], ...HIGH.mid], small: [[-19.5, -25], [-24, -34]] },
};
const LEAVES = {
	wide: [[0.13, 1, 76, 0.8], [0.25, -1, 90, 0.75], [0.38, 1, 98, 0.8], [0.52, -1, 92, 0.7], [0.65, 1, 98, 0.8], [0.8, -1, 82, 0.7]],
	mid: [[0.26, 1, 72, 0.8], [0.44, -1, 82, 0.75], [0.64, 1, 78, 0.75], [0.8, -1, 60, 0.7]],
	small: [[0.55, -1, 40, 0.7]],
};
// the same line again in even steps, so a leaf's place is a share of its length
function even(l, step) {
	const r = [l[0]]; let left = step;
	for (let i = 1; i < l.length; i += 1) {
		let [x, y] = l[i - 1]; let d = Math.hypot(l[i][0] - x, l[i][1] - y);
		while (d >= left) { const k = left / d; x = lerp(x, l[i][0], k); y = lerp(y, l[i][1], k); r.push([x, y]); d -= left; left = step; }
		left -= d;
	}
	return r;
}
function titleVine(start, size) {
	const shape = size === 'near' ? 'wide' : size; const k = size === 'near' ? REACH.near / REACH.wide : 1; const reach = REACH[size]; const high = start === 'serif' || start === 'beak';
	const X = (x) => (x + reach) * 3; const root = STARTS[start].filter(([x]) => shape !== 'small' || x > -13); const last = root[root.length - 1];
	const l0 = [...root, ...THEN[start][shape].map(([x, y]) => [x * k, y])].map(([x, y]) => [X(x), (y + 62) * 3]);
	// the letter's own width up to the end of the start, then over 20px the vine's
	const weight = (w, px) => {
		const x = px / 3 - reach; if (x <= last[0]) return lerp(last[2] * 3, w, Math.min(1, (last[0] - x) / 20));
		const i = Math.max(1, root.findIndex((q) => q[0] <= x)); const [a, b] = [root[i - 1], root[i]];
		return lerp(a[2], b[2], Math.min(1, Math.max(0, (a[0] - x) / (a[0] - b[0])))) * 3;
	};
	const l = stroke(even(smooth(l0, 24), 4), { wide: 14, mid: 13, small: 12 }[shape], { land: 1, lift: 0.6, floor: 4.5, n: 1, weight });
	// where a high vine dips lowest its leaf turns up, clear of the line of text under the title
	const dips = high ? { wide: 0.38, mid: 0.64 }[shape] : null;
	foliage(l, LEAVES[shape].map(([at, side, L, lean]) => [at, shape === 'small' || !high || at === dips ? side : -side, L, lean]));
	if (shape === 'small') bud(...along(l, 1), 0.6); else lotus(...along(l, 1), shape === 'mid' ? 0.95 : 1.12);
	return [(reach + 8) * 3, 114 * 3];
}
// The frame of the Late Edition box. Its own line does not stop at a corner: it runs on out of it as the
// titles' vine, and the side of the box joins it there as a branch would. A border-image at 4x: each corner is
// 54 by 32px, of which 44 and 12 lie outside the box, clear of the words. One corner is drawn, then mirrored.
const LABEL = { W: 464, H: 280, x: 216, y: 128 };
function labelFrame() {
	const { W, H, x, y } = LABEL;
	const corner = () => {
		const l = stroke([[x, 48], [188, 48], [156, 56], [120, 66], [84, 54], [46, 40]], 9, { land: 1, lift: 0.7, floor: 5 });
		stroke([[176, y], [176, 76], [170, 62], [152, 57]], 5, { land: 1, lift: 0.8, floor: 5 });
		foliage(l, [[0.36, 1, 46, 0.8], [0.6, -1, 44, 0.75], [0.8, 1, 38, 0.7]]);
		bud(...along(l, 1), 0.5);
	};
	for (const flip of ['1 1', '-1 1', '1 -1', '-1 -1']) {
		const [sx, sy] = flip.split(' ');
		out.push(`<g transform="translate(${sx < 0 ? W : 0} ${sy < 0 ? H : 0}) scale(${flip})">`); corner(); out.push('</g>');
	}
	for (const [rx, ry, w, h] of [[x, 45.5, W - 2 * x, 5], [x, H - 50.5, W - 2 * x, 5], [173.5, y, 5, H - 2 * y], [W - 178.5, y, 5, H - 2 * y]]) out.push(`<rect x="${rx}" y="${ry}" width="${w}" height="${h}" fill="${INK}"/>`);
	return [W, H];
}
// The hook's buttons, by the same pen. Two masks that CSS colours (see .links a in HookScenes.module.css):
// the line, heavy at the sides and a hairline along the top and foot, each stroke running a little past
// the corner; and the dye, laid by hand a hair off the line. Drawn at 4x for a button about 176 by 44.
function buttonLine() {
	stroke([[13, 1], [10, 50], [12, 122], [11, 175]], 15, { land: 0.25, lift: 0.15, floor: 3 });
	stroke([[692, 1], [694, 52], [691, 120], [693, 175]], 15, { land: 0.25, lift: 0.15, floor: 3 });
	stroke([[2, 11], [180, 8], [420, 12], [702, 9]], 22, { land: 0.6, lift: 0.4, floor: 5 });
	stroke([[4, 165], [240, 168], [500, 164], [700, 167]], 22, { land: 0.6, lift: 0.4, floor: 5 });
	return [704, 176];
}
// the same line for a button about 328 by 48, full width on a phone
function buttonLineWide() {
	stroke([[13, 1], [10, 54], [12, 132], [11, 191]], 15, { land: 0.25, lift: 0.15, floor: 3 });
	stroke([[1300, 1], [1302, 56], [1299, 130], [1301, 191]], 15, { land: 0.25, lift: 0.15, floor: 3 });
	stroke([[2, 11], [330, 8], [800, 12], [1310, 9]], 22, { land: 0.6, lift: 0.4, floor: 5 });
	stroke([[4, 181], [440, 184], [930, 180], [1308, 183]], 22, { land: 0.6, lift: 0.4, floor: 5 });
	return [1312, 192];
}
function buttonDye() {
	const edge = [[18, 16], [200, 13], [430, 17], [690, 14], [698, 60], [694, 120], [699, 169], [470, 172], [230, 168], [20, 171], [16, 110], [20, 60], [18, 16]];
	fill(poly(edge.slice(0, -1).flatMap((p, i) => [0, 1, 2, 3].map((k) => [lerp(p[0], edge[i + 1][0], k / 4) + Math.sin(i * 5 + k * 2) * 1.6, lerp(p[1], edge[i + 1][1], k / 4) + Math.cos(i * 3 + k * 2) * 1.6]))), INK);
	return [704, 176];
}

// The rule under the nameplate, a mask that CSS colours (see the end of styles/edition.css). At 4x.
function menuRule() {
	const l = smooth([[4, 17], [900, 15], [2300, 18], [3700, 15], [4700, 17]], 40);
	const h = (x) => 1.5 + 6.5 * Math.sin(Math.PI * Math.min(1, Math.max(0, x / 4704))) ** 0.45; // swells from hairline to full, as a cut rule does
	fill(poly([...l.map(([x, y]) => [x, y - h(x)]), ...l.map(([x, y]) => [x, y + h(x)]).reverse()]), INK);
	return [4704, 32];
}

// Contact. The last writing line of the letter does not stop at its end: it turns down and runs on as the titles' vine,
// into the empty corner beside the buttons. Drawn at 3x; the line's end is at x 690 (wide) or 300 (narrow), y 3.
function letterVine() {
	const l = stroke([[640, 3], [692, 4], [728, 26], [724, 84], [664, 140], [570, 170], [470, 232], [370, 268], [270, 240], [206, 200]], 13, { land: 1, lift: 0.6, floor: 5.5 });
	foliage(l, [[0.3, 1, 84, 0.8], [0.43, -1, 92, 0.75], [0.56, 1, 92, 0.8], [0.7, -1, 90, 0.75], [0.84, 1, 74, 0.7]]);
	lotus(...along(l, 1), 1.2);
	return [750, 390];
}
// `drop` lengthens the stem, so on a phone the flower opens below the wide button, beside the narrow one
function letterSprig(drop = 0) {
	const l = stroke([[250, 3], [302, 4], [326, 30], [318, 120 + drop * 0.6], [276, 230 + drop], [196, 300 + drop], [118, 280 + drop], [92, 206 + drop]], 13, { land: 1, lift: 0.6, floor: 5.5 });
	foliage(l, [[0.34, 1, 76, 0.8], [0.52, -1, 70, 0.75], [0.7, 1, 72, 0.8]]);
	lotus(...along(l, 1), 0.95);
	return [345, 390 + drop];
}
// The stamp on that letter: one flower of the same vine, on cloth. At 3x for 92 by 108.
function stamp() {
	const edge = []; for (let i = 0; i < 9; i += 1) edge.push([12 + 28 * (i + 0.5), 12], [12 + 28 * (i + 0.5), 312]); for (let i = 0; i < 11; i += 1) edge.push([12, 12 + 27.27 * (i + 0.5)], [264, 12 + 27.27 * (i + 0.5)]);
	edge.forEach(([x, y]) => out.push(`<circle cx="${f(x)}" cy="${f(y)}" r="10.5" fill="#fffaf0" stroke="${INK}" stroke-width="2.4"/>`));
	out.push('<rect x="12" y="12" width="252" height="300" fill="#fffaf0"/>', `<rect x="38" y="38" width="200" height="248" fill="#efe6d3" stroke="${INK}" stroke-width="4"/>`);
	const up = stroke([[128, 284], [150, 236], [126, 190], [138, 150]], 15, { land: 1, lift: 0.7, floor: 5.5 });
	foliage(up, [[0.2, 1, 78, 0.8], [0.42, -1, 82, 0.8], [0.68, 1, 58, 0.75]]); lotus(...along(up, 1), 0.92);
	return [276, 324];
}

// Dye soaks in unevenly; the line only trembles as much as a steady hand does.
const CLOTH = `<filter id="dye" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="4" seed="7"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.7 0 0 0 -0.12"/><feComposite in="SourceGraphic" operator="in"/></filter>
<filter id="hand" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.2" xChannelSelector="R" yChannelSelector="G"/></filter>`;
const EDITIONS = [
	['', { PAPER: '#ece8e0', BAND: '#ece8e0', MADDER: '#bc5164', GOLD: '#edb93f', GREEN: '#6a9f60', INK }],
	['-bw', { PAPER: '#ffffff', BAND: '#f5f5f5', MADDER: '#a8a8a8', GOLD: '#d0d0d0', GREEN: '#c4c4c4', INK: '#0d0d0d' }],
];
(async () => {
	const dir = `${__dirname}/../public/kalamkari`; fs.mkdirSync(dir, { recursive: true });
	const buttons = process.argv[2] === 'buttons'; // node design/kalamkari-type.js buttons: just the button lines, dye and menu rule
	const only = process.argv[2] === 'letter' || buttons; // node design/kalamkari-type.js letter: just the pieces in Contact
	const titles = Object.keys(STARTS).flatMap((start) => Object.keys(REACH).filter((size) => size !== 'near' || start === 'slab' || start === 'beak').map((size) => [`title-${start}-${size}`, () => titleVine(start, size), true]));
	for (const [name, draw, title] of only ? [] : [['hook-branch', branch], ['hook-stem', stem], ['label-frame', labelFrame], ...titles]) for (const [edition, dyes] of EDITIONS) {
		out = []; const [W, H] = draw();
		// each dye lands a hair out of register with the line, as it does on cloth
		const body = out.map((p) => p.replace(/"(MADDER|GOLD|GREEN)"/, (_, d) => `"${dyes[d]}" filter="url(#dye)" transform="translate(2 2)"`).replace('PAPER', dyes[title ? 'BAND' : 'PAPER'])).join('');
		// a title's vine is shaded like a saree: the line leaves the letters black and turns to madder as it goes
		const stops = name.endsWith('-small') ? [[0, dyes.MADDER], [0.2, dyes.MADDER], [0.68, dyes.INK]] : [[0, dyes.MADDER], [0.45, dyes.MADDER], [name.endsWith('-mid') ? 0.86 : 0.92, dyes.INK]];
		const label = name === 'label-frame'; const end = label ? 180 : W;
		const shade = title || label ? `<linearGradient id="shade" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${end}" y2="0">${stops.map(([o, c]) => `<stop offset="${f(o * 100)}%" stop-color="${c}"/>`).join('')}</linearGradient>` : '';
		// the titles melt in CSS; a border-image cannot, so the frame's vines melt here
		const m = (o, a) => `<stop offset="${f(o * 100)}%" stop-color="#fff" stop-opacity="${a}"/>`;
		const melt = label ? `<linearGradient id="fade">${m(0, 0)}${m(0.12, 0.35)}${m(0.24, 0.75)}${m(0.36, 1)}${m(0.64, 1)}${m(0.76, 0.75)}${m(0.88, 0.35)}${m(1, 0)}</linearGradient><mask id="melt" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="url(#fade)"/></mask>` : '';
		const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs>${CLOTH}${shade}${melt}</defs><g ${label ? 'mask="url(#melt)"' : title ? '' : 'filter="url(#hand)"'}>${shade ? body.replace(/(<rect[^>]*)"#161412"/g, '$1"#161413"').replaceAll(`"${INK}"`, '"url(#shade)"') : body}</g></svg>`;
		const buf = await sharp(Buffer.from(svg)).webp({ quality: 90, alphaQuality: 95, effort: 6 }).toBuffer();
		fs.writeFileSync(`${dir}/${name}${edition}.webp`, buf); console.log(`${name}${edition}.webp`, Math.round(buf.length / 1024), 'KB');
	}
	for (const [name, draw, paper] of buttons ? [] : [['letter-vine', letterVine, '#ece8e0'], ['letter-sprig', () => letterSprig(), '#ece8e0'], ['letter-sprig-long', () => letterSprig(165), '#ece8e0'], ['letter-stamp', stamp, '#efe6d3']]) {
		out = []; const [W, H] = draw(); const dyes = EDITIONS[0][1];
		const body = out.map((p) => p.replace(/"(MADDER|GOLD|GREEN)"/, (_, d) => `"${dyes[d]}" filter="url(#dye)" transform="translate(2 2)"`).replace('PAPER', paper)).join('');
		const shade = `<linearGradient id="shade" gradientUnits="userSpaceOnUse" x1="0" y1="${H}" x2="${W}" y2="0"><stop offset="35%" stop-color="${dyes.MADDER}"/><stop offset="82%" stop-color="${INK}"/></linearGradient>`;
		const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs>${CLOTH}${shade}</defs>${name === 'letter-stamp' ? body : body.replaceAll(`"${INK}"`, '"url(#shade)"')}</svg>`;
		fs.writeFileSync(`${dir}/${name}.webp`, await sharp(Buffer.from(svg)).webp({ quality: 90, alphaQuality: 95, effort: 6 }).toBuffer()); console.log(`${name}.webp`);
	}
	// the dye never drops far, so the words on it stay easy to read
	const wash = '<filter id="wash" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="4" seed="12"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.7 0 0 0 0.6"/><feComposite in="SourceGraphic" operator="in"/></filter>';
	for (const [name, draw, filter] of only && !buttons ? [] : [['button-line', buttonLine, 'hand'], ['button-line-wide', buttonLineWide, 'hand'], ['button-dye', buttonDye, 'wash'], ['menu-rule', menuRule, '']]) {
		out = []; const [W, H] = draw();
		const buf = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs>${CLOTH}${wash}</defs><g${filter && ` filter="url(#${filter})"`}>${out.join('')}</g></svg>`)).webp({ quality: 80, alphaQuality: 90, effort: 6 }).toBuffer();
		fs.writeFileSync(`${dir}/${name}.webp`, buf); console.log(`${name}.webp`, Math.round(buf.length / 1024), 'KB');
	}
})();
