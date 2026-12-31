// The pictures of Experience (three buildings with the front wall off) About (the comic of how I got here)
// and Articles (one scene each).
// They blend two hands: my comic (the rooms, the jokes, the cartoon me) and Cheriyal painting (flat
// colour, bold black outline, long eyes, rows of white dots, a flowered border). A Cheriyal scroll tells its story in
// stacked panels, and so does a cut-open building. The room you open is painted; the rest wait as pen lines on cloth.
// Run: node design/comic.js [name]   Writes public/comic/. Give a name (avanthi, letter) to redraw only that: a full run
// changes the wobble of every line a little. Needs one `next build` or `next dev` first, for the label font.
// It borrows the pen and petals of kalamkari-type.js, so lines weigh what the headline's letters weigh.
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const fontkit = require('../node_modules/next/dist/compiled/@next/font/dist/fontkit');

const source = fs.readFileSync(path.join(__dirname, 'kalamkari-type.js'), 'utf8').split('// ---------- the pictures ----------')[0].replace(/const (fs|sharp) = .*\n/g, '');
const pen = new Function(`${source}; return { INK, f, lerp, fill, smooth, poly, stroke, petal, leaf, bud, lotus, along, foliage, drop, tendril, get out() { return out; }, set out(v) { out = v; } };`)();
const { INK, f, lerp, fill, smooth, poly, stroke, petal, bud, along, foliage } = pen;
// Cool holds the space, warm carries the story (from Camila Nogueira's paintings, Hiroshige's blues and the Lettersplus
// store strip). Sixty: flat blue, on walls and skies. Thirty: cream cloth, rose and plum
// wood, on people and furniture. Ten: marigold, only on the thing to remember in a room.
// Mixed a step lighter than they should look: the site multiplies the pictures into its newsprint, as a press would.
// LEAF is for things that grow and nothing else. No clay, sage or beige grounds: that mix looks machine-made.
const PAPER = '#ffffff'; const WHITE = '#ffffff'; const ROOM = '#f8f6f1'; const DYE = { BLUE: '#7796cc', SKY: '#d3e1f3', MADDER: '#cd6070', WOOD: '#7c4552', GOLD: '#fcc544', LEAF: '#66a55f', SKIN: '#ecb18b', CLOTH: '#fdf3de' };
const DUSK = '#8fa9d6'; const DAWN = '#d3e0f0'; const DAY = '#a9c6ea'; const NIGHT = '#26345f'; // flat, as newspaper ink is: fades tired the eyes
const S = 3; // one unit of a drawing is 3px here

// ---------- any shape, re-inked ----------
let at = [0, 0, 1, 1, 0]; // where we are: x, y, scale, mirror, turn
let lit = true;
const put = ([x, y]) => { const c = Math.cos(at[4]); const n = Math.sin(at[4]); const X = x * at[2] * at[3]; const Y = y * at[2]; return [(at[0] + X * c - Y * n) * S, (at[1] + X * n + Y * c) * S]; };
const inside = (x, y, s, draw, flip = 1, turn = 0) => { const was = at; const [px, py] = put([x, y]); at = [px / S, py / S, was[2] * s, was[3] * flip, was[4] + turn]; draw(); at = was; };
function lines(d) {
	const n = d.match(/[a-zA-Z]|-?\d*\.?\d+/g); const all = []; let run = null; let i = 0; let c = ''; let p = [0, 0]; let start = p;
	const num = () => Number(n[i++]); const pt = (rel) => { const x = num(); const y = num(); return rel ? [p[0] + x, p[1] + y] : [x, y]; };
	const go = (seg) => { run.segs.push(seg); p = seg[seg.length - 1]; };
	while (i < n.length) {
		if (/[a-zA-Z]/.test(n[i])) c = n[i++];
		const rel = c === c.toLowerCase(); const C = c.toUpperCase();
		if (C === 'M') { p = pt(rel); start = p; run = { segs: [], closed: false }; all.push(run); c = rel ? 'l' : 'L'; }
		else if (C === 'L') go([p, pt(rel)]);
		else if (C === 'H') go([p, [rel ? p[0] + num() : num(), p[1]]]);
		else if (C === 'V') go([p, [p[0], rel ? p[1] + num() : num()]]);
		else if (C === 'Q') { const q = pt(rel); const e = pt(rel); const a = p; go(Array.from({ length: 13 }, (_, k) => { const t = k / 12; return [0, 1].map((j) => (1 - t) ** 2 * a[j] + 2 * t * (1 - t) * q[j] + t * t * e[j]); })); }
		else if (C === 'Z') { if (Math.hypot(p[0] - start[0], p[1] - start[1]) > 0.1) go([p, start]); run.closed = true; p = start; }
		else throw new Error(`path command ${c} in ${d}`);
	}
	return all;
}
const round = (x, y, rx, ry = rx) => { const k = 24; return `M${Array.from({ length: k + 1 }, (_, i) => { const a = (i / k) * Math.PI * 2 - 2; return `${f(x + Math.cos(a) * rx)} ${f(y + Math.sin(a) * ry)}`; }).join('L')}Z`; };
const box = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}z`;
const turnOf = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]);
let shake = 1; const rnd = () => { shake = (shake * 16807) % 2147483647; return shake / 2147483647 - 0.5; };
// `d` takes its dye only in the room that is lit. The dye sits a hair off the line and the pen presses on the uprights.
function ink(d, dye, { w = 9, line = true, bare = false } = {}) {
	for (const { segs, closed } of lines(d)) {
		const flatPts = segs.flatMap((s, i) => (i ? s.slice(1) : s)).map(put);
		if (closed) {
			if (dye === 'INK') { fill(poly(flatPts), lit || bare ? INK : PAPER); } else {
				fill(poly(flatPts), PAPER);
				if (dye && (lit || bare)) fill(poly(flatPts), dye);
			}
		}
		if (!line) continue;
		// strokes break where the shape has a corner
		const strokes = []; for (const s of segs) {
			const last = strokes[strokes.length - 1]; const a = last && turnOf(last[last.length - 2], last[last.length - 1]); const b = turnOf(s[0], s[1]);
			if (last && Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b))) < 0.5) last.push(...s.slice(1)); else strokes.push([...s]);
		}
		for (const s of strokes) {
			let q = s.map(put); if (q.length === 2) { const [a, b] = q; const L = Math.hypot(b[0] - a[0], b[1] - a[1]); const o = Math.min(1.6, L / 90); const u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; q = [[a[0] - u[0] * o, a[1] - u[1] * o], ...[0.35, 0.7].map((t) => { const k = rnd() * Math.min(2.4, L / 60); return [lerp(a[0], b[0], t) - u[1] * k, lerp(a[1], b[1], t) + u[0] * k]; }), [b[0] + u[0] * o, b[1] + u[1] * o]]; }
			stroke(q, lit || bare ? w : w * 0.72, { land: 0.8, lift: 0.55, floor: lit || bare ? 2.7 : 2 });
		}
	}
}
const pale = (d, w = 3) => { for (const { segs } of lines(d)) for (const s of segs) stroke(s.length === 2 ? [s[0], [lerp(s[0][0], s[1][0], 0.5), lerp(s[0][1], s[1][1], 0.5)], s[1]].map(put) : s.map(put), w, { land: 0.8, lift: 0.4, floor: 1.8, colour: lit ? PAPER : INK }); };
const hatch = (x, y, w, h, n, lean = 0.35) => { for (let i = 0; i < n; i += 1) { const u = x + (w * (i + 0.5)) / n; ink(`M${u} ${y}L${u - h * lean} ${y + h}`, null, { w: 2.6 }); } };

// ---------- words, as outlines ----------
const media = path.join(__dirname, '../.next/static/media');
const sans = fs.readdirSync(media).filter((n) => n.endsWith('.woff2')).map((n) => { try { return (fontkit.default || fontkit)(fs.readFileSync(path.join(media, n))); } catch { return null; } }).find((x) => x && x.familyName === 'Merriweather Sans' && !/Italic/.test(x.subfamilyName) && x.hasGlyphForCodePoint(65));
// (drawn from the light weight and thickened; on the site these are live text)
function words(t, x, y, size, colour) {
	const g = [...t].map((c) => sans.glyphForCodePoint(c.codePointAt(0))); const k = size / sans.unitsPerEm; const W = g.reduce((a, q) => a + q.advanceWidth, 0) * k; let u = x - W / 2;
	const [ox, oy] = put([0, 0]); g.forEach((q) => { pen.out.push(`<path transform="translate(${f(ox + u * at[2] * S)} ${f(oy + y * at[2] * S)}) scale(${k * S * at[2]} ${-k * S * at[2]})" d="${q.path.toSVG()}" fill="${colour}" stroke="${colour}" stroke-width="${sans.unitsPerEm * 0.045}"/>`); u += q.advanceWidth * k; });
}

// ---------- people ----------
const ARMS = { down: [[-15, 65], [-29, 84], [-25, 112]], pin: [[14, 68], [46, 54], [50, 8]], present: [[14, 66], [36, 90], [58, 82]] };
function arm(p, dye) {
	const l = smooth(p, 8); const L = []; const R = []; l.forEach((q, i) => { const a = turnOf(l[Math.max(0, i - 1)], l[Math.min(l.length - 1, i + 1)]) + Math.PI / 2; const h = lerp(7, 5, i / (l.length - 1)); L.push([q[0] + Math.cos(a) * h, q[1] + Math.sin(a) * h]); R.unshift([q[0] - Math.cos(a) * h, q[1] - Math.sin(a) * h]); });
	const path1 = (r) => `M${r.map((q) => q.map(f).join(' ')).join('L')}`; const end = p[p.length - 1];
	ink(round(end[0], end[1], 6), DYE.SKIN, { w: 6 }); fill(poly([...L, ...R].map(put)), PAPER); if (dye) fill(poly([...L, ...R].map(put)), dye);
	stroke(L.map(put), 6.5, { n: 1, land: 0.8, lift: 0.6, floor: 2.7 }); stroke(R.map(put), 6.5, { n: 1, land: 0.6, lift: 0.8, floor: 2.7 }); ink(`M${L[L.length - 1].join(' ')}L${R[0].join(' ')}`, null, { w: 5 });
}
const onHead = (draw) => inside(0, 52, 1.16, () => inside(0, -46, 1, draw));
// `mood` is empty for the comic's grin, or { eyes: 'closed' or where they look, mouth: 'soft' or 'flat' }
function face(mood) {
		ink('M-24 2Q-31 2 -30 10Q-29 16 -23 15M24 2Q31 2 30 10Q29 16 23 15', null, { w: 6 });
		ink(round(-26, 8.5, 4, 6), DYE.SKIN, { w: 5 }); ink(round(26, 8.5, 4, 6), DYE.SKIN, { w: 5 });
		ink('M-24 2Q-25 -30 0 -31Q25 -30 24 2Q24 30 13 40Q0 48 -13 40Q-24 30 -24 2Z', DYE.SKIN, { w: 7 });
		ink('M-27 6Q-34 -6 -28 -19Q-32 -34 -17 -39Q-11 -51 3 -46Q17 -53 25 -41Q37 -36 33 -22Q37 -9 28 3Q27 -8 21 -14Q18 -6 10 -9Q8 -16 2 -15Q-2 -8 -9 -11Q-12 -18 -17 -13Q-22 -7 -27 6Z', 'INK', { w: 5 });
		// the curls are cut out of the black, as the veins are out of a leaf
		pale('M-27 -10Q-29 -24 -18 -27Q-10 -28 -11 -20M-20 -33Q-10 -44 -2 -36Q3 -29 -4 -25M4 -41Q17 -45 20 -34Q20 -26 11 -26M27 -8Q32 -19 25 -26M3 -20Q10 -22 14 -14', 3.4);
		if (mood?.eyes === 'closed') { ink('M-17 1Q-11 6.5 -4 1M4 1Q11 6.5 17 1M-6 22Q0 27 6 22', null, { w: 9 }); ink('M0 7Q-2 11.5 1 12.8', null, { w: 5 }); return; }
		const [gx, gy] = mood?.eyes || [0, 0];
		ink('M-18 -10.5Q-11 -16 -3.5 -11.5M3.5 -11.5Q11 -16 18 -10.5', null, { w: 11 });
		for (const x of [-10.6, 10.6]) { ink(`M${x - 8} 0.6Q${x - 1} -7.6 ${x + 7.6} -0.4Q${x} 6.6 ${x - 8} 0.6Z`, WHITE, { w: 6 }); ink(round(x + 1 + gx, -0.5 + gy, 3, 3.3), 'INK', { line: false }); ink(round(x + 2 + gx, -1.7 + gy, 0.9), WHITE, { line: false }); if (gy > 1) ink(`M${x - 8} 0Q${x - 1} -5 ${x + 7.6} -0.4`, DYE.SKIN, { w: 7 }); }
		for (const x of [-19.5, 2.5]) stroke(Array.from({ length: 33 }, (_, i) => { const a = (i / 32) * Math.PI * 2; const sq = (v) => Math.sign(v) * Math.abs(v) ** 0.55; return put([x + 8.5 + sq(Math.cos(a)) * 9.3, -0.5 + sq(Math.sin(a)) * 7.8]); }), 5, { n: 1, land: 1, lift: 1, floor: 3 });
		ink('M-2.5 -2Q0 -4 2.5 -2M-19.5 -3L-24 -4M19.5 -3L24 -4', null, { w: 5 });
		ink('M0 7Q-2 11.5 1 12.8', null, { w: 5 });
		if (mood) { ink(mood.mouth === 'flat' ? 'M-6 23Q1 21 7 23' : 'M-8 21Q0 28 9 20', null, { w: 9 }); return; }
		ink('M-11 19Q0 36 11 19Q0 23 -11 19Z', 'INK', { w: 5 }); ink('M-9 20.4Q0 24 9 20.4L8 23.4Q0 26.6 -8 23.4Z', WHITE, { line: false });
}
function me(pose, holds, wears, mood) {
	legs(); arm(ARMS.down, DYE.CLOTH); shirt();
	arm(ARMS[pose] || pose, DYE.CLOTH); if (holds) holds();
	head(mood, wears);
}
// at a table: draw this, then the table, then the arms that rest on it
function sit(mood, wears) { shirt(); head(mood, wears); }
function head(mood, wears) { ink('M-8 44V56Q0 60 8 56V44Z', DYE.SKIN, { w: 5 }); onHead(() => face(mood)); if (wears) onHead(wears); }
function legs() {
	ink('M-20 116L-18 158L-6 158L-2 126L4 158L16 158L20 116Z', 'INK'); beads(-12, 124, -12, 154); beads(10, 124, 10, 154);
	ink('M-20 158Q-28 162 -26 166H-4V158ZM4 158V166H24Q26 161 16 158Z', DYE.WOOD, { w: 5 });
}
function shirt() {
	ink('M-28 120Q-32 60 0 54Q32 60 28 120Z', DYE.CLOTH);
	ink('M-10 56Q0 62 10 56L8 120H-8Z', WHITE, { w: 5 });
	ink('M-10 56L-16 66L-6 72ZM10 56L16 66L6 72Z', DYE.CLOTH, { w: 5 });
	// the comic's overshirt, finished like a painted figure's: a green hem and rows of dots
	ink('M-29 106H-9V120H-28ZM9 106H29L28 120H9Z', DYE.BLUE, { w: 5 }); beads(-25, 113, -12, 113); beads(12, 113, 25, 113); beads(-14, 76, -13, 102, DYE.MADDER); beads(14, 76, 13, 102, DYE.MADDER);
}
function kid(hair, dye) { // seen from behind their desk, hands up
	const wear = dye || (hair ? DYE.CLOTH : DYE.MADDER); arm([[-6, 48], [-20, 24], [-15, 2]], wear); arm([[6, 48], [20, 24], [15, 2]], wear);
	ink('M-15 74Q-17 38 0 36Q17 38 15 74Z', wear, { w: 6 }); beads(-9, 56, 9, 56, wear === DYE.CLOTH ? DYE.MADDER : DYE.CLOTH);
	ink(round(0, 20, 14, 15), DYE.SKIN, { w: 6 });
	ink('M-15 20Q-17 2 0 1Q17 2 15 20Q8 8 0 10Q-8 8 -15 20Z', 'INK', { w: 4 }); pale('M-10 10Q-6 4 1 5', 2.8);
	if (hair) for (const x of [-15, 15]) { ink(round(x, 26, 3.6, 7), 'INK', { w: 4 }); ink(round(x, 34, 2.4), DYE.MADDER, { w: 3 }); }
	for (const x of [-5.6, 5.6]) { ink(`M${x - 4.4} 20.4Q${x} 15.8 ${x + 4.4} 20Q${x} 24 ${x - 4.4} 20.4Z`, WHITE, { w: 4 }); ink(round(x + 0.4, 20, 1.6, 1.9), 'INK', { line: false }); }
	ink('M-5 26Q0 32 5 26', null, { w: 6 });
}

// anyone else: hair is 'cap' (a hard hat), 'bun' or 'short'
function person(hair, wear, wave, [gx, gy] = [0, 0]) {
	arm([[-14, 58], [-29, 82], [-22, 106]], wear); ink('M-26 114Q-30 52 0 46Q30 52 26 114Z', wear); beads(-22, 106, 22, 106, wear === DYE.CLOTH ? DYE.MADDER : DYE.CLOTH, 1.6, 7); beads(0, 56, 0, 98, wear === DYE.CLOTH ? DYE.MADDER : DYE.CLOTH, 1.6, 8);
	if (wave) arm([[14, 58], [36, 44], [34, 12]], wear); else arm([[14, 58], [30, 82], [22, 106]], wear);
	ink('M-7 34V48Q0 52 7 48V34Z', DYE.SKIN, { w: 5 });
	if (hair === 'bun') { ink(round(20, -20, 9), 'INK', { w: 5 }); ink(round(27, -25, 3.4), DYE.GOLD, { w: 4 }); }
	ink('M-20 6Q-22 -24 0 -26Q22 -24 20 6Q19 32 0 38Q-19 32 -20 6Z', DYE.SKIN, { w: 7 });
	if (hair === 'cap') { ink('M-22 -9Q-20 -36 0 -36Q20 -36 22 -9Z', DYE.GOLD, { w: 7 }); ink('M-27 -9H27M0 -36V-12', null, { w: 9 }); } else { ink('M-21 4Q-25 -30 0 -30Q25 -30 21 4Q15 -14 1 -13Q-14 -14 -21 4Z', 'INK', { w: 5 }); pale('M-14 -14Q-10 -24 2 -24', 3.2); }
	for (const x of [-8, 8]) { ink(`M${x - 6.4} 3.4Q${x} -3.4 ${x + 6.4} 2.8Q${x} 8.6 ${x - 6.4} 3.4Z`, WHITE, { w: 5 }); ink(round(x + 0.6 + gx, 2.8 + gy, 2.4, 2.7), 'INK', { line: false }); }
	ink('M-15 -5Q-8 -9 -2 -5.5M2 -5.5Q8 -9 15 -5', null, { w: 8 }); ink('M0 8Q-2 13 1 14M-7 22Q0 30 8 21', null, { w: 6 });
}
const hardHat = () => { ink('M-34 -13Q-34 -56 0 -56Q34 -56 34 -13Z', DYE.GOLD, { w: 9 }); ink('M-40 -13H40M0 -56V-18M-14 -53Q-19 -36 -18 -18M14 -53Q19 -36 18 -18', null, { w: 8 }); };

// ---------- furniture ----------
// a row of dots, the way Cheriyal painters finish a hem, a pot or a frame
function beads(x1, y1, x2, y2, c = DYE.CLOTH, r = 1.25, gap = 5.4) { if (!lit) return; const n = Math.max(1, Math.round(Math.hypot(x2 - x1, y2 - y1) / gap)); for (let i = 0; i <= n; i += 1) ink(round(lerp(x1, x2, i / n), lerp(y1, y2, i / n), r), c, { line: false }); }
// a small flower: the filler between things on a red ground
function sprig(x, y, s = 1, c = DYE.CLOTH) { for (let i = 0; i < 5; i += 1) { const a = (i / 5) * Math.PI * 2 - 1.57; ink(round(x + Math.cos(a) * 3.1 * s, y + Math.sin(a) * 3.1 * s, 1.7 * s), c, { line: false }); } ink(round(x, y, 1.4 * s), DYE.GOLD, { line: false }); }
const table = (x, y, w, h) => { ink(box(x, y, w, 7), DYE.WOOD); ink(`M${x + 8} ${y + 7}V${y + h}M${x + w - 8} ${y + 7}V${y + h}`, null, { w: 11 }); };
const desk = (x, y, w, h) => { ink(box(x, y, w, h), DYE.WOOD); ink(box(x, y + 5, w, 5), DYE.CLOTH, { w: 4 }); beads(x + 5, y + h - 6, x + w - 5, y + h - 6); };
const chair = (x, y) => { ink(`M${x} ${y - 42}V${y}M${x} ${y - 20}h17V${y}`, null, { w: 8 }); ink(box(x - 2.5, y - 42, 6, 20), DYE.SKY, { w: 5 }); };
function board(x, y, w, h) { ink(box(x, y, w, h), 'INK', { w: 6 }); ink(`M${x - 5} ${y + h}H${x + w + 5}`, null, { w: 14 }); }
const pot = (x, y, w, h, dye) => { ink(`M${x - w * 0.3} ${y - h}Q${x - w * 0.75} ${y - h * 0.45} ${x - w * 0.3} ${y}H${x + w * 0.3}Q${x + w * 0.75} ${y - h * 0.45} ${x + w * 0.3} ${y - h}Z`, dye, { w: 5 }); ink(`M${x - w * 0.42} ${y - h}H${x + w * 0.42}`, null, { w: 8 }); };
// every room's lamp is a bud hanging by its stem; it opens where the light is
function lamp(x) {
	ink(`M${x} 0V8`, null, { w: 7 }); const [px, py] = put([x, 8]);
	if (lit) for (const [d, L, w, dye] of [[-0.95, 44, 10, 'GOLD'], [0.95, 44, 10, 'GOLD'], [-0.5, 50, 11, 'MADDER'], [0.5, 50, 11, 'MADDER'], [0, 52, 12, 'GOLD']]) petal((q) => { const a = Math.PI / 2 + d; return [px + Math.cos(a) * q[0] - Math.sin(a) * q[1], py + Math.sin(a) * q[0] + Math.cos(a) * q[1]]; }, L, w, { pen: 6, hatch: 3, dye });
	else ink(`M${x} 8Q${x - 7} 15 ${x} 24Q${x + 7} 15 ${x} 8Z`, null, { w: 6 });
}

// ---------- how I sit, think and turn my back ----------
// `seat` puts the waist on a table top. People are only there while the room is open.
const seat = (x, top, s, draw) => { if (lit) inside(x, top - 110 * s, s, draw); };
const wait = (x, top, s, hair, wear, gaze) => seat(x, top, s, () => person(hair, wear, false, gaze));
const rest = (left, right) => { arm([[-16, 66], [-36, 92], left || [-14, 104]], DYE.CLOTH); arm([[16, 66], [36, 92], right || [14, 104]], DYE.CLOTH); };
function behind(wears) { // me from the back
	ink('M-28 120Q-32 60 0 54Q32 60 28 120Z', DYE.CLOTH); ink('M-29 106H29L28 120H-28Z', DYE.BLUE, { w: 5 }); beads(-24, 113, 24, 113); ink('M0 62V104', null, { w: 4 });
	ink('M-8 44V56Q0 60 8 56V44Z', DYE.SKIN, { w: 5 });
	onHead(() => { for (const k of [-1, 1]) ink(round(k * 27, 8, 4, 7), DYE.SKIN, { w: 5 }); ink('M-27 12Q-35 -6 -28 -19Q-32 -34 -17 -39Q-11 -51 3 -46Q17 -53 25 -41Q37 -36 33 -22Q37 -4 27 12Q24 33 0 35Q-22 33 -27 12Z', 'INK', { w: 5 }); pale('M-24 -8Q-26 -22 -15 -25Q-7 -26 -8 -18M-17 -33Q-7 -43 1 -35Q6 -28 -1 -24M8 -39Q20 -42 22 -31Q22 -23 13 -23M24 -4Q29 -15 22 -22M-18 12Q-20 0 -9 -2Q-2 -2 -4 5M6 -8Q18 -12 19 0M2 20Q12 22 15 12', 3.4); if (wears) wears(); });
}
const sheet = (x, y, w, h, rows, dye = WHITE) => { ink(box(x, y, w, h), dye, { w: 5 }); for (let i = 0; i < rows; i += 1) ink(`M${x + w * 0.18} ${y + ((i + 1) * h) / (rows + 1)}H${x + w * (i === rows - 1 ? 0.6 : 0.82)}`, null, { w: 4 }); };

// ---------- the school's rooms ----------
const SCHOOL = [
	(w, h) => { // the same ad on two screens, but for one line
		const tv = (x, more) => {
			for (let i = 0; i < 15; i += 1) { const X = x + 7 + (i % 5) * 20; const Y = 24 + Math.floor(i / 5) * 13; ink(`M${X - 4} ${Y}V${Y - 5}L${X} ${Y - 9}L${X + 4} ${Y - 5}V${Y}Z`, more ? DYE.SKY : DYE.CLOTH, { w: 4 }); }
			table(x - 8, h - 30, 110, 30); ink(box(x, h - 88, 94, 57), DYE.SKY); ink(box(x + 7, h - 82, 68, 45), WHITE, { w: 5 }); ink(round(x + 84.5, h - 72, 3), PAPER, { w: 4 }); ink(round(x + 84.5, h - 60, 3), PAPER, { w: 4 });
			ink(`M${x + 14} ${h - 73}h50M${x + 14} ${h - 66}h42M${x + 14} ${h - 59}h47`, null, { w: 6 }); if (more) { ink(box(x + 7, h - 53, 68, 16), DYE.GOLD, { w: 5 }); words('Last date', x + 41, h - 41, 11.5, INK); }
		};
		tv(128, false); tv(262, true);
		if (lit) inside(56, h - 104, 0.61, () => { legs(); arm(ARMS.down, DYE.CLOTH); shirt(); head(look(3.2, 0.8, 'flat')); arm([[16, 66], [38, 88], [20, 106]], DYE.CLOTH); }); else { ink(`M42 ${h}V${h - 34}H74V${h}M42 ${h - 34}V${h - 66}H48V${h - 34}`, null, { w: 7 }); }
	},
	(w, h) => { // three chairs nobody needs now, and one close call
		ink(box(98, 14, 78, 50), DYE.CLOTH); for (const [x, y, q, dye] of [[142, 24, 26, DYE.BLUE], [122, 38, 30, DYE.GOLD], [146, 52, 22, DYE.BLUE]]) ink(box(x, y - 4, q, 8), dye, { w: 4 }); ink('M136 14V64', null, { w: 9 });
		for (const x of [112, 137, 162]) chair(x, h - 1); seat(46, h - 34, 0.5, () => sit(look(0.6, 3.4, 'flat'))); desk(6, h - 34, 84, 34); for (let i = 0; i < 5; i += 1) ink(box(9 + (i % 2) * 2, h - 38 - i * 4, 18, 4), WHITE, { w: 4 });
		seat(46, h - 34, 0.5, () => { rest([-14, 100], [18, 100]); inside(2, 88, 1, () => sheet(-17, -13, 34, 26, 3, DYE.GOLD)); }); if (!lit) sheet(42, h - 42, 24, 8, 1);
	},
	(w, h) => { // a year of shopping, on one long bill
		ink('M102 38h78', null, { w: 14 }); pot(113, 38, 15, 18, DYE.CLOTH); pot(132, 38, 11, 23, DYE.WOOD); pot(151, 38, 18, 15, DYE.SKY); pot(170, 38, 11, 18, DYE.CLOTH);
		seat(50, h - 38, 0.5, () => sit(look(3, 3))); desk(10, h - 38, 112, 38); ink(`M76 ${h - 41}H126Q134 ${h - 41} 134 ${h - 33}V${h - 18}Q134 ${h - 5} 147 ${h - 5}H184V${h - 19}H157Q150 ${h - 19} 150 ${h - 26}V${h - 44}Q150 ${h - 55} 138 ${h - 55}H86Z`, WHITE, { w: 6 });
		ink(`M134.5 ${h - 38}H150V${h - 25}H134.5Z`, DYE.GOLD, { w: 4 }); for (const x of [92, 102, 112, 122, 132]) ink(`M${x} ${h - 51}l-5 7`, null, { w: 4 }); for (const x of [158, 166, 174]) ink(`M${x} ${h - 16}v8`, null, { w: 4 });
		seat(50, h - 38, 0.5, () => rest(null, [56, 100]));
	},
	(w, h) => { // sitting on the desk, halfway through the story
		board(90, 12, 92, 38); words('print(“hello”)', 136, 36, 12, lit ? PAPER : INK); desk(4, h - 38, 78, 38);
		if (lit) { inside(42, h - 91, 0.5, () => { legs(); shirt(); arm([[-15, 66], [-44, 70], [-58, 40]], DYE.CLOTH); arm([[15, 66], [44, 74], [66, 46]], DYE.CLOTH); head(); }); seen(108, h - 36, 0.56, 'plaits', DYE.CLOTH); seen(158, h - 33, 0.56, 'short', DYE.MADDER); } else for (const x of [92, 138]) desk(x, h - 22, 38, 22);
	},
	(w, h) => { // on the floor, holding two cards that are the same person
		ink(box(134, h - 98, 44, 98), DYE.SKY); ink(`M134 ${h - 66}h44M134 ${h - 33}h44M148 ${h - 82}h16M148 ${h - 17}h16`, null, { w: 8 }); ink(box(126, h - 62, 50, 24), DYE.SKY); ink(`M143 ${h - 50}h16`, null, { w: 14 }); for (let i = 0; i < 5; i += 1) ink(`M${132 + i * 8} ${h - 62}v-7h6v7`, null, { w: 4 });
		for (const [x, y, q] of [[6, 16, 0.2], [100, 14, -0.15], [108, 24, 0.3]]) inside(x + 8, h - y, 1, () => sheet(-10, -6, 20, 12, 2), 1, q);
		if (lit) inside(60, h - 82, 0.54, () => { shirt(); ink('M-26 116Q-50 126 -46 140Q-30 150 0 143Q30 150 46 140Q50 126 26 116Z', 'INK'); beads(-36, 136, -8, 139); beads(8, 139, 36, 136); head(look(0, 3.4, 'soft')); arm([[-16, 66], [-38, 88], [-22, 100]], DYE.CLOTH); arm([[16, 66], [38, 88], [22, 100]], DYE.CLOTH); sheet(-34, 78, 30, 21, 3, DYE.GOLD); sheet(4, 78, 30, 21, 3, DYE.GOLD); }); else inside(60, h - 20, 1, () => { sheet(-24, -8, 22, 15, 2); sheet(2, -8, 22, 15, 2); });
	},
];

const binder = (x, y, h, dye) => { ink(box(x, y - h, 10, h), dye, { w: 5 }); ink(`M${x + 3} ${y - h + 5}h4`, null, { w: 8 }); };
const helmet = (x, y, dye) => { ink(`M${x - 8} ${y}Q${x - 8} ${y - 12} ${x} ${y - 12}Q${x + 8} ${y - 12} ${x + 8} ${y}Z`, dye, { w: 6 }); ink(`M${x - 10.5} ${y}h21`, null, { w: 9 }); };
const laptop = (x, y, w = 34) => { ink(box(x, y - 24, w, 22), DYE.CLOTH, { w: 6 }); ink(box(x + 4, y - 20, w - 8, 14), 'INK', { w: 4 }); ink(`M${x - 4} ${y - 2}h${w + 8}v3h${-w - 8}z`, DYE.CLOTH, { w: 5 }); };
const tripod = (x, y, h) => { ink(`M${x} ${y}L${x - 16} ${y + h}M${x} ${y}L${x + 16} ${y + h}M${x} ${y}V${y + h}`, null, { w: 9 }); };
const camera = (x, y) => { ink(box(x, y, 40, 30), 'INK', { w: 6 }); ink(`M${x} ${y + 6}l-14 -6v30l14 -6z`, DYE.WOOD, { w: 6 }); ink(round(x + 28, y - 7, 8), DYE.WOOD, { w: 6 }); ink(round(x + 31, y + 8, 2.6), DYE.GOLD, { line: false }); };
const house = (x, y, k) => pale(`M${x} ${y}V${y - 16 * k}L${x + 15 * k} ${y - 26 * k}L${x + 30 * k} ${y - 16 * k}V${y}HXZ`.replace('HXZ', `H${x}`) + `M${x + 38 * k} ${y}V${y - 13 * k}H${x + 54 * k}V${y}H${x + 38 * k}`, 5);

// ---------- the construction startup's rooms ----------
const SITE = [
	(w, h) => { // the day we saw old prices would mislead us
		ink(box(268, 14, 104, 74), DYE.CLOTH); ink('M278 24V78H360', null, { w: 8 }); ink('M282 70L300 60L316 50L328 38', null, { w: 10 }); for (const [x, y] of [[334, 32], [341, 26], [348, 20]]) ink(round(x, y, 1.5), 'INK', { line: false }); ink('M328 38L340 52L356 66', DYE.GOLD, { w: 15 }); if (lit) ink(round(356, 66, 4), DYE.GOLD, { w: 6 });
		ink(box(20, 18, 58, 48), 'INK', { w: 6 }); house(25, 56, 0.9);
		seat(124, h - 44, 0.58, () => sit(look(3.4, -0.6, 'flat'))); wait(188, h - 44, 0.56, 'short', DYE.MADDER, [2.4, -0.6]); wait(240, h - 44, 0.56, 'bun', DYE.CLOTH, [2, -1.4]);
		desk(80, h - 44, 220, 44); laptop(141, h - 44, 32); helmet(284, h - 44, DYE.GOLD); sheet(200, h - 49, 28, 5, 0); seat(124, h - 44, 0.58, () => rest([-12, 104], [30, 104]));
	},
	(w, h) => { // pinning up what each number means
		ink(box(64, 12, 74, 62), WHITE); ink(box(64, 12, 74, 15), DYE.GOLD, { w: 5 }); words('Cost =', 101, 24, 12, INK); ink('M74 38H128M74 48H122M74 58H126', null, { w: 5 });
		ink('M146 58h36M146 92h36', null, { w: 14 }); for (const i of [0, 1, 2]) { binder(148 + i * 11, 58, 24, DYE.SKY); binder(148 + i * 11, 92, 24, DYE.SKY); }
		if (lit) inside(40, h - 91, 0.54, () => { arm([[-15, 65], [-29, 84], [-25, 112]], DYE.CLOTH); legs(); arm([[14, 68], [42, 48], [50, 6]], DYE.CLOTH); behind(); }); else ink(`M26 ${h}v-40h24v40M26 ${h - 20}h24`, null, { w: 7 });
		for (const [x, y, q] of [[88, 8, 0.12], [112, 10, -0.2]]) inside(x, h - y, 1, () => sheet(-11, -6, 22, 12, 2), 1, q);
	},
	(w, h) => { // the thin margin I flagged
		ink(box(62, 12, 66, 44), DYE.CLOTH); [[68, 26], [82, 32], [111, 29]].forEach(([x, q]) => ink(box(x, 50 - q, 11, q), DYE.BLUE, { w: 5 })); ink(box(96.5, 44, 11, 6), DYE.GOLD, { w: 5 }); if (lit) ink('M102 24V37M97.5 32L102 38L106.5 32', null, { w: 8 });
		seat(36, h - 34, 0.5, () => sit(look(3.4, 0.4, 'flat'))); wait(161, h - 34, 0.52, 'short', DYE.MADDER, [-2.4, 0.6]); desk(16, h - 34, 156, 34); sheet(80, h - 38, 28, 4, 0);
		seat(36, h - 34, 0.5, () => { arm([[-16, 66], [-36, 92], [-12, 104]], DYE.CLOTH); arm([[16, 66], [46, 86], [84, 102]], DYE.CLOTH); });
	},
	(w, h) => { // ten pegs again, and the last hat goes to the person at the door
		ink('M80 12H184', null, { w: 16 }); for (let i = 0; i < 10; i += 1) { ink(`M${86 + i * 10.4} 13v5`, null, { w: 8 }); if (i < 9) inside(86 + i * 10.4, 24, 0.46, () => helmet(0, 0, i < 8 ? DYE.GOLD : DYE.SKY)); }
		ink(box(118, 34, 58, h - 34), DYE.WOOD); ink(box(125, 41, 44, h - 41), WHITE, { w: 5 });
		if (lit) { inside(147, h - 74, 0.62, () => person('short', DYE.MADDER, false, [-2.4, 0.6])); inside(32, h - 90, 0.53, () => me([[14, 66], [44, 82], [76, 74]], () => inside(82, 72, 2.1, () => helmet(0, 0, DYE.SKY)), null, look(3.2, 0.6))); } else { ink(round(162, h - 38, 2.4), DYE.GOLD, { w: 4 }); helmet(60, h - 24, DYE.SKY); ink(box(44, h - 24, 34, 24), DYE.WOOD); }
	},
	(w, h) => { // the edit, long after the filming
		tripod(160, h - 50, 50); inside(143, h - 74, 0.82, () => camera(0, 0));
		ink(box(34, 12, 92, 62), DYE.CLOTH); ink('M76 46V33L88 25L100 33V46ZM106 46V36H119V46Z', null, { w: 6 }); ink(box(40, 54, 34, 6), DYE.BLUE, { w: 4 }); ink(box(76, 54, 16, 6), DYE.GOLD, { w: 4 }); ink(box(94, 54, 26, 6), DYE.BLUE, { w: 4 }); ink(box(40, 63, 22, 6), DYE.CLOTH, { w: 4 }); ink(box(64, 63, 40, 6), DYE.MADDER, { w: 4 }); ink('M84 51V71', null, { w: 5 }); ink(`M80 74V${h - 40}`, null, { w: 16 });
		table(14, h - 42, 126, 42); if (lit) inside(50, h - 66, 0.5, () => behind(headphones)); ink(box(35, h - 24, 30, 24), DYE.SKY);
	},
];
// ---------- the university's rooms ----------
const CAMPUS = [
	(w, h) => { // behind the printer, finding the page it swallowed
		sheet(10, 14, 32, 40, 5); if (lit) { ink(box(10, 14, 32, 8), DYE.GOLD, { w: 4 }); }
		seat(80, h - 38, 0.5, () => sit(look(0.6, 3.6, 'flat'))); table(34, h - 38, 92, 38); ink(box(44, h - 76, 72, 38), DYE.SKY); ink(`M54 ${h - 60}H106`, null, { w: 14 }); ink(`M60 ${h - 59}H98L102 ${h - 34}L92 ${h - 38}L84 ${h - 31}L74 ${h - 37}L58 ${h - 32}Z`, WHITE, { w: 5 }); ink(round(109, h - 66, 2.6), DYE.GOLD, { w: 4 });
		if (lit) { for (const x of [54, 106]) ink(round(x, h - 76, 3.8), DYE.SKIN, { w: 6 }); inside(156, h - 74, 0.62, () => person('bun', DYE.CLOTH, false, [-2.4, 1])); } else ink(box(142, h - 30, 32, 30), DYE.WOOD);
	},
	(w, h) => { // two of us looking at the one dot that doesn't fit
		ink(box(62, 12, 62, 46), DYE.CLOTH); ink('M68 52L118 24', null, { w: 8 }); for (const [x, y] of [[72, 47], [82, 46], [91, 37], [101, 36], [111, 26]]) ink(round(x, y, 2.2), DYE.BLUE, { w: 4 }); ink(round(110, 48, 3.6), DYE.GOLD, { w: 5 });
		seat(36, h - 32, 0.5, () => sit(look(3.2, -0.8, 'flat'))); wait(160, h - 32, 0.53, 'short', DYE.MADDER, [-2.4, -1]); desk(12, h - 32, 166, 32); laptop(84, h - 32, 32); seat(36, h - 32, 0.5, () => { arm([[-16, 66], [-36, 92], [-14, 104]], DYE.CLOTH); arm([[16, 66], [54, 72], [100, 38]], DYE.CLOTH); });
	},
];

// ---------- the buildings ----------
const PLAN = [[8, 74, 384, 150], [8, 250, 188, 126], [204, 250, 188, 126], [8, 402, 188, 126], [204, 402, 188, 126]]; const SLAB = 26;
const gable = () => {
	ink('M200 14V-20', null, { w: 9 }); ink('M200 -20H228L221 -12.5L228 -5H200Z', DYE.GOLD, { w: 7 });
	ink('M-8 74L200 12L408 74Z', DYE.WOOD); ink('M38 68L200 21L362 68Z', DYE.CLOTH, { w: 6 });
	beads(24, 69, 196, 18, DYE.CLOTH, 1.25, 7); beads(376, 69, 204, 18, DYE.CLOTH, 1.25, 7);
	for (const s of [-1, 1]) { sprig(200 + s * 36, 54, 1.3, DYE.MADDER); sprig(200 + s * 66, 58, 1, DYE.MADDER); ink(`M${200 + s * 84} 62Q${200 + s * 96} 54 ${200 + s * 112} 63Q${200 + s * 98} 66 ${200 + s * 84} 62Z`, DYE.LEAF, { w: 5 }); }
	ink(round(200, 47, 16.5), 'INK', { w: 6 }); ink(round(200, 47, 13.4), WHITE, { line: false }); ink('M200 47V37.5M200 47L206 50.5', null, { w: 7 }); for (let i = 0; i < 12; i += 1) { const a = (i * Math.PI) / 6; ink(round(200 + Math.cos(a) * 11, 47 + Math.sin(a) * 11, i % 3 ? 0.5 : 0.95), 'INK', { line: false }); }
};
const crane = () => { // still going up
	ink('M14 74V50M60 74V54M108 74V48M154 74V56M388 74V52', null, { w: 9 }); ink('M-6 66H162', null, { w: 8 });
	ink('M308 74V-14H326V74Z', DYE.WOOD); ink('M308 74L326 58L308 42L326 26L308 10L326 -6', null, { w: 5 });
	ink('M317 -38L186 -20M317 -38L368 -20', null, { w: 6 }); ink('M172 -22H372V-10H172Z', DYE.WOOD); beads(180, -16, 366, -16, DYE.CLOTH, 1.6, 9); ink('M309 -22L317 -39L325 -22Z', DYE.CLOTH, { w: 6 });
	ink(box(344, -10, 24, 18), DYE.SKY); ink('M208 -10V24', null, { w: 7 }); ink(box(188, 24, 40, 18), DYE.GOLD); ink('M188 33H228M201 24V33M215 24V33M208 33V42', null, { w: 5 });
};
const slab = () => {
	ink('M-8 88L28 62H372L408 88Z', DYE.WOOD); beads(30, 69, 370, 69, DYE.CLOTH, 1.4, 8.5); ink('M12 76H388', null, { w: 5 }); beads(16, 82, 384, 82, DYE.GOLD, 1.4, 8.5);
};
const STREET = {
	avanthi: { rooms: SCHOOL, plan: PLAN, roof: gable, view: [-10, -44, 420, 602], top: 74, lamps: [246, 82, 86, 76, 108] },
	'sree-nirman': { rooms: SITE, plan: PLAN, roof: crane, view: [-10, -44, 420, 602], top: 74, lamps: [214, 164, 141, 66, 16] },
	umkc: { rooms: CAMPUS, plan: [[8, 92, 188, 126], [204, 92, 188, 126]], roof: slab, view: [-10, 54, 420, 194], top: 88, lamps: [130, 138] },
};
function room({ rooms, lamps }, i, w, h, open) {
	lit = open; const [X, Y] = put([0, 0]); const all = `x="${f(X)}" y="${f(Y)}" width="${w * S}" height="${h * S}"`;
	pen.out.push(`<clipPath id="r${i}"><rect ${all}/></clipPath><rect ${all} fill="${open ? DUSK : ROOM}"/><g clip-path="url(#r${i})"${open ? '' : ' opacity="0.7"'}>`);
	if (open) ink(`M0 ${h - 9}H${w}V${h}H0Z`, DYE.CLOTH, { w: 5 });
	rooms[i](w, h); lamp(lamps[i]); pen.out.push('</g>'); lit = true;
}
// the walls are the scroll's border: cloth, with flowers and leaves by turns
function strip(x, y, h, w) {
	ink(box(x, y, w, h), DYE.CLOTH); const n = Math.round(h / 15); const c = x + w / 2;
	for (let i = 0; i < n; i += 1) {
		const Y = y + ((i + 0.5) * h) / n;
		if (i % 2) for (const k of [-1, 1]) ink(`M${c} ${f(Y + 4)}Q${c + k * w * 0.5} ${f(Y + 1)} ${c + k * w * 0.32} ${f(Y - 5)}Q${c} ${f(Y - 3)} ${c} ${f(Y + 4)}Z`, DYE.LEAF, { w: 3 });
		else { for (let q = 0; q < 6; q += 1) { const a = (q / 6) * Math.PI * 2; ink(round(c + Math.cos(a) * w * 0.25, Y + Math.sin(a) * w * 0.25, w * 0.15), DYE.MADDER, { line: false }); } ink(round(c, Y, w * 0.13), DYE.GOLD, { line: false }); }
	}
}
function building(b) {
	const [vx, vy, , vh] = b.view; const foot = vy + vh - 4; const mid = b.plan.find(([x]) => x > 100)[1];
	at = [-vx, -vy, 1, 1, 0]; lit = true; b.roof(); strip(-6, b.top, foot - b.top, 14); strip(392, b.top, foot - b.top, 14); strip(196, mid, foot - mid, 8);
	b.plan.forEach(([x, y, w, h], i) => { inside(x, y, 1, () => room(b, i, w, h, false)); ink(`M${x} ${y}V${y + h}M${x + w} ${y}V${y + h}M${x} ${y}H${x + w}`, null, { w: 7 }); ink(box(x, y + h, w, SLAB), PAPER, { w: 6 }); });
}

// ---------- the comic of how I got here ----------
// Each panel is one moment that was mine, not a symbol for it: where I was, what I was looking at, what I felt.
// Drawn 800 by 270 with what matters between x 225 and 575. `layer` starts a part that moves on its own.
// Grounds are skies: dawn, dusk or night. Dots stay on cloth, where a dyer puts them.
let layers = []; const layer = (name) => { layers.push([name, pen.out]); pen.out = []; };
const back = (dye, floor) => { ink('M-5 -5H805V275H-5Z', dye, { line: false }); if (floor) ink('M-5 236H805V275H-5Z', floor); };
const CLOSED = { eyes: 'closed' }; const look = (x, y, mouth = 'soft') => ({ eyes: [x, y], mouth });
const bench = (x, y, w, h) => { ink(box(x + 8, y + 8, 8, h - 8), DYE.WOOD, { w: 6 }); ink(box(x + w - 16, y + 8, 8, h - 8), DYE.WOOD, { w: 6 }); ink(box(x, y, w, 9), DYE.WOOD); };
// a desk with a cloth over its front
const laid = (x, y, w, h, dye) => { ink(box(x + 8, y + 8, w - 16, h - 8), dye); beads(x + 18, y + h - 11, x + w - 18, y + h - 11, dye === DYE.CLOTH ? DYE.MADDER : DYE.CLOTH, 2, 9); ink(box(x, y, w, 9), DYE.WOOD); };
const headphones = () => { stroke(smooth([[-33, 4], [-34, -36], [0, -56], [34, -36], [33, 4]], 10).map(put), 22, { n: 1, land: 1, lift: 1, floor: 17 }); for (const k of [-1, 1]) { ink(round(k * 31, 9, 8, 15), DYE.MADDER, { w: 9 }); ink(round(k * 31, 9, 3, 7), 'INK', { line: false }); } };
const seen = (x, y, s, kind, wear) => inside(x, y, s, () => { // a kid on the bench in front of you, from behind
	ink('M-40 90Q-42 44 -12 38H12Q42 44 40 90Z', wear); beads(-32, 66, 32, 66, wear === DYE.CLOTH ? DYE.MADDER : DYE.CLOTH, 1.8, 8); ink('M-9 28V42Q0 47 9 42V28Z', DYE.SKIN, { w: 5 });
	for (const k of [-1, 1]) ink(round(k * 25, 8, 4, 7), DYE.SKIN, { w: 5 });
	ink('M-25 6Q-28 -28 0 -29Q28 -28 25 6Q22 32 0 33Q-22 32 -25 6Z', 'INK', { w: 5 });
	if (kind === 'plaits') { pale('M0 -27V30', 3); for (const k of [-1, 1]) { ink(`M${k * 17} 22Q${k * 31} 36 ${k * 23} 62Q${k * 14} 50 ${k * 11} 28Z`, 'INK', { w: 5 }); ink(`M${k * 23} 60l${k * 9} 9l${-k * 9} 1l${-k * 7} 6z`, DYE.MADDER, { w: 5 }); } } else pale('M-14 -14Q-6 -22 6 -19M-16 -2Q-8 -10 3 -8M8 -4Q14 -8 17 -2', 3);
});
const gate = () => { for (const k of [1, -1]) inside(0, 0, 1, () => { ink('M54 -62Q55 -50 45 -46Q42 -44 40 -38V-62Z', DYE.CLOTH, { w: 6 }); ink('M30 0V-62H41V0ZM15 0V-62H26V0Z', DYE.CLOTH, { w: 6 }); }, k); ink('M-35 -71V-84H35V-71Z', DYE.CLOTH, { w: 6 }); ink('M-58 -61V-71H58V-61Z', DYE.CLOTH, { w: 6 }); for (const k of [1, -1]) inside(-48 * k, -71, 1, () => ink('M-10 -11Q-7 0 0 0Q8 -1 6 -9Q4.5 -13 7 -13.5L11.5 -12.5Q10 -20 4 -18Q0 -16 0.8 -11Q-4 -7 -10 -11Z', DYE.WOOD, { w: 5 }), k); };
const pane = (x, y, w, h) => `M${x + 22} ${y}H${x + w - 22}Q${x + w} ${y} ${x + w} ${y + 26}V${y + h - 26}Q${x + w} ${y + h} ${x + w - 22} ${y + h}H${x + 22}Q${x} ${y + h} ${x} ${y + h - 26}V${y + 26}Q${x} ${y} ${x + 22} ${y}Z`;
const cup = (x, y) => { ink(`M${x - 7} ${y - 13}H${x + 7}L${x + 5} ${y}H${x - 5}Z`, DYE.CLOTH, { w: 6 }); };
const COMIC = {
	script() { // the message leaves my dark room for the one window still lit across the street
		back(NIGHT, DYE.WOOD);
		ink(box(336, 16, 92, 112), DYE.CLOTH); ink(box(343, 23, 78, 98), 'INK', { w: 5 }); for (const [x, y] of [[352, 34], [372, 30], [408, 40], [356, 56]]) ink(round(x, y, 1.3), WHITE, { line: false });
		ink('M362 121V78L386 58L410 78V121Z', DYE.BLUE, { w: 5 }); ink(box(376, 82, 20, 20), DYE.GOLD, { w: 5 }); ink('M386 82V102M376 92H396', null, { w: 4 });
		ink(box(220, 118, 14, 122), DYE.WOOD); ink(box(228, 202, 208, 34), DYE.WOOD); ink('M235 204V122Q235 98 262 98H300Q326 98 326 122V204Z', WHITE);
		inside(276, 152, 0.92, () => face(CLOSED), 1, -0.24);
		ink('M250 208Q252 176 294 180Q364 182 428 186Q438 186 438 208V224H250Z', DYE.MADDER); ink('M250 214H438V224H250Z', DYE.CLOTH, { w: 6 }); beads(258, 219, 432, 219);
		bench(452, 186, 126, 50); ink(box(466, 104, 98, 72), DYE.CLOTH); ink(box(473, 111, 84, 58), DYE.GOLD, { w: 5 }); ink('M456 177H574V186H456Z', DYE.CLOTH, { w: 6 }); words('12:00', 515, 147, 22, INK);
		layer('fly'); ink('M446 46Q446 36 456 36H562Q572 36 572 46V64Q572 74 562 74H522L512 86L508 74H456Q446 74 446 64Z', WHITE); words('Happy Birthday!', 509, 60, 13, INK);
	},
	school() { // from the last bench
		back(DUSK);
		ink(box(330, 14, 226, 128), 'INK'); ink(box(322, 140, 242, 9), DYE.WOOD); words('WHEN YOUR CODE', 443, 40, 17, DYE.CLOTH); words('RUNS FIRST TRY', 443, 130, 17, DYE.CLOTH);
		inside(443, 81, 1.1, () => { ink('M-24 -6L-28 -26L-14 -17Q0 -23 14 -17L28 -26L24 -6Q28 24 0 24Q-28 24 -24 -6Z', DYE.GOLD, { w: 7 }); ink('M-16 -4H-2V5H-16ZM2 -4H16V5H2Z', 'INK', { w: 5 }); ink('M-16 -3H16M-6 12Q0 18 6 12', null, { w: 6 }); });
		inside(272, 72, 0.78, () => me([[14, 68], [46, 76], [74, 48]], () => ink('M74 44L84 34', null, { w: 16 }), null, look(3, 1.5)));
		layer('hop'); inside(400, 200, 1, () => arm([[30, 60], [46, 24], [40, -12]], DYE.CLOTH)); seen(362, 200, 1, 'plaits', DYE.CLOTH);
		layer('later'); seen(262, 208, 1, 'short', DYE.MADDER); seen(552, 204, 1, 'plaits', DYE.MADDER);
		layer('front'); seen(458, 212, 1, 'short', DYE.CLOTH); seen(166, 206, 1, 'plaits', DYE.CLOTH); seen(646, 212, 1, 'short', DYE.CLOTH);
	},
	startup() { // ten pegs, two hats
		back(DAWN, DYE.BLUE);
		ink(box(222, 14, 236, 10), DYE.WOOD); for (let i = 0; i < 10; i += 1) ink(`M${234 + i * 23.4} 24V34`, null, { w: 13 }); for (const i of [0, 1]) inside(234 + i * 23.4, 44, 1.05, () => helmet(0, 0, i ? DYE.MADDER : DYE.GOLD));
		ink(box(484, 22, 92, 104), DYE.WOOD); ink(box(491, 29, 78, 90), WHITE, { w: 6 }); for (const x of [502, 524, 546]) ink(`M${x} 119V52`, null, { w: 9 }); for (const y of [58, 80, 102]) ink(`M498 ${y}H${y === 58 ? 530 : 556}`, null, { w: 9 }); ink('M530 29V119', null, { w: 5 });
		inside(334, 97, 0.78, () => sit(look(3, 3), null));
		laid(236, 180, 232, 56, DYE.MADDER); inside(334, 97, 0.78, () => { arm([[-16, 66], [-34, 90], [-20, 104]], DYE.CLOTH); arm([[16, 66], [36, 92], [54, 102]], DYE.CLOTH); });
		laptop(374, 180, 58); for (let i = 0; i < 4; i += 1) ink(box(246 + (i % 2) * 3, 174 - i * 6, 48, 6), i === 3 ? DYE.GOLD : WHITE, { w: 5 }); cup(454, 180);
		tripod(532, 168, 68); camera(512, 138);
	},
	move() { // one seat, two skies
		back(DAWN); ink('M-5 214H805V275H-5Z', DYE.WOOD); ink('M-5 206H805V216H-5Z', DYE.CLOTH, { w: 6 });
		for (const x of [40, 652]) { ink(pane(x, 24, 108, 148), DYE.CLOTH); ink(pane(x + 10, 34, 88, 128), x < 400 ? DAY : NIGHT, { w: 6 }); }
		ink(pane(226, 24, 112, 154), DYE.CLOTH); ink(pane(235, 33, 94, 136), DAY, { w: 6 }); ink(round(304, 62, 12), DYE.GOLD, { w: 7 }); ink('M236 138Q282 126 328 138V146Q328 168 308 168H256Q236 168 236 146Z', DYE.LEAF, { w: 5 }); inside(282, 142, 0.66, gate);
		ink(pane(462, 24, 112, 154), DYE.CLOTH); ink(pane(471, 33, 94, 136), NIGHT, { w: 6 }); for (const [x, y] of [[486, 58], [506, 48], [548, 54], [556, 80], [490, 88]]) ink(round(x, y, 1.4), WHITE, { line: false });
		ink(box(484, 116, 18, 51), DYE.CLOTH, { w: 5 }); ink('M504 96L513 82L522 96Z', DYE.WOOD, { w: 5 }); ink(box(504, 96, 18, 71), DYE.WOOD, { w: 5 }); ink(box(524, 126, 22, 41), DYE.MADDER, { w: 5 }); for (let i = 0; i < 8; i += 1) ink(box(i % 2 ? 514 : 507, 104 + Math.floor(i / 2) * 14, 4, 7), DYE.GOLD, { line: false }); for (let i = 0; i < 4; i += 1) ink(box(i % 2 ? 537 : 529, 134 + Math.floor(i / 2) * 14, 4, 7), DYE.GOLD, { line: false });
		words('Warangal', 282, 196, 15, INK); words('Kansas City', 518, 196, 15, INK);
		ink('M342 280V104Q342 76 370 76H430Q458 76 458 104V280Z', DYE.MADDER); ink('M356 62Q356 48 370 48H430Q444 48 444 62V112H356Z', DYE.CLOTH, { w: 7 }); beads(364, 104, 436, 104, DYE.MADDER);
		inside(400, 96, 0.92, () => { sit(look(-3.4, 1, 'soft')); arm([[-16, 66], [-36, 92], [-14, 106]], DYE.CLOTH); arm([[16, 66], [36, 94], [10, 110]], DYE.CLOTH); }); ink('M368 208Q400 220 432 208V219Q400 231 368 219Z', 'INK', { w: 5 }); ink(box(392, 208, 16, 16), DYE.GOLD, { w: 6 });
		for (const x of [330, 446]) ink(box(x, 196, 24, 80), DYE.WOOD);
	},
	look() { // the good part is usually in the second look
		back(DAWN, DYE.BLUE);
		ink(box(384, 20, 186, 196), WHITE); words('+40.6%', 486, 182, 31, INK); words('before it existed', 482, 204, 16, INK); inside(306, 98, 0.83, () => { legs(); arm(ARMS.down, DYE.CLOTH); shirt(); head(look(3.2, 1.6, 'flat')); });
		layer('peel'); ink('M384 20H570V104Q480 112 384 146Z', DYE.GOLD); ink('M384 146Q480 112 570 104Q566 120 548 124Q470 134 402 162Q386 160 384 146Z', DYE.CLOTH, { w: 7 }); words('22.3%', 477, 66, 36, INK); words('more!', 477, 90, 19, INK); ink(round(394, 30, 3), 'INK', { line: false }); ink(round(560, 30, 3), 'INK', { line: false });
		layer('hand'); inside(306, 98, 0.83, () => arm([[14, 68], [56, 88], [100, 67]], DYE.CLOTH));
	},
	rock() { // flat on the rug, volume up
		back(DUSK); for (const y of [54, 108, 162, 216]) ink(`M-5 ${y}H805`, null, { w: 3 });
		ink('M216 92H584V250H216Z', DYE.CLOTH); ink('M226 102H574V240H226Z', null, { w: 5 }); beads(233, 109, 568, 109, DYE.MADDER, 2, 9); beads(233, 233, 568, 233, DYE.MADDER, 2, 9); for (let i = 0; i < 24; i += 1) for (const x of [216, 584]) ink(`M${x} ${95 + i * 6.6}h${x < 400 ? -9 : 9}`, null, { w: 5 });
		inside(300, 172, 0.98, () => { legs(); arm([[-15, 65], [-40, 78], [-52, 104]], DYE.CLOTH); shirt(); arm([[15, 65], [40, 76], [54, 100]], DYE.CLOTH); head(CLOSED, headphones); }, 1, -Math.PI / 2);
		ink('M522 214L516 202L526 190L542 187L556 196L558 209L550 218Z', WHITE); ink('M526 196L537 203L546 194M533 212L539 203L553 206', null, { w: 5 });
		ink(box(500, 18, 74, 54), 'INK'); ink(box(507, 25, 60, 40), DYE.CLOTH, { w: 5 });
		layer('wave'); { const l = Array.from({ length: 121 }, (_, i) => { const u = i / 120; const v = Math.min(1, u / 0.22); return [303 + u * 197, 45 + 84 * (1 - v) ** 2 + Math.sin(u * 30) * 16 * Math.sin(u * Math.PI) ** 0.7]; }); stroke(l.map(put), 9, { n: 1, land: 0.6, lift: 0.7, floor: 4 }); }
		layer('pop'); for (const [i, h] of [22, 12, 26, 16, 20].entries()) { ink(`M${515 + i * 11} 31V59`, null, { w: 4 }); ink(round(515 + i * 11, 60 - h, 3.8), DYE.MADDER, { w: 5 }); }
	},
	letter() { // one table, one year
		back(DAWN, DYE.BLUE);
		ink(box(340, 12, 120, 120), DYE.WOOD); ink(box(348, 20, 104, 104), DAY, { w: 6 }); ink('M400 124Q396 96 400 66Q386 56 372 40M399 88Q382 82 362 84M400 74Q392 62 390 34M400 66Q416 56 430 40M401 88Q418 82 438 84M400 74Q408 62 412 34', null, { w: 13 });
		for (const [x, y] of [[430, 40], [438, 84], [412, 34], [420, 54], [424, 80], [410, 60], [438, 58]]) sprig(x, y, 1.5, DYE.MADDER); for (const [x, y] of [[418, 40], [430, 68], [414, 82]]) ink(`M${x} ${y}q6 -7 13 -2q-5 7 -13 2z`, DYE.LEAF, { w: 4 }); ink('M400 20V124', null, { w: 10 });
		inside(276, 92, 0.8, () => sit(look(2, 3.2))); inside(526, 92, 0.8, () => sit(look(-2, 3.2)));
		laid(206, 180, 388, 56, DYE.MADDER); ink('M264 180L270 168H322L330 180Z', WHITE, { w: 6 }); ink('M278 172H308M276 176H300', null, { w: 4 });
		inside(276, 92, 0.8, () => { arm([[-16, 66], [-36, 90], [-16, 104]], DYE.CLOTH); arm([[16, 66], [44, 84], [40, 98]], DYE.CLOTH); ink('M37 104L50 82', DYE.GOLD, { w: 15 }); });
		inside(526, 92, 0.8, () => { arm([[16, 66], [38, 92], [12, 98]], DYE.CLOTH); arm([[-16, 66], [-38, 92], [-26, 98]], DYE.CLOTH); }); ink('M482 134L526 130L532 172L488 176Z', WHITE); words('Dear me', 506, 148, 10, INK); ink('M492 156L522 153M493 163L516 161', null, { w: 4 }); ink(round(488, 172, 5), DYE.SKIN, { w: 6 }); ink(round(533, 168, 5), DYE.SKIN, { w: 6 });
		ink(box(110, 54, 62, 74), WHITE); words('2026', 141, 96, 19, INK); ink(box(110, 54, 62, 14), DYE.MADDER, { w: 6 }); ink(box(628, 54, 62, 74), WHITE); words('2027', 659, 96, 19, INK); ink(box(628, 54, 62, 14), DYE.MADDER, { w: 6 });
		layer('glide'); inside(400, 158, 1, () => { ink(box(-25, -16, 50, 32), WHITE); ink('M-25 -16L0 4L25 -16', null, { w: 8 }); ink(round(0, 3, 4.5), DYE.MADDER, { w: 5 }); }, 1, -0.08);
	},
	next() { // the table is laid; the people I haven't met wait like the rooms do, not painted yet
		ink('M-5 -5H805V275H-5Z', ROOM, { line: false }); ink('M-5 236H805', null, { w: 9 });
		lit = false; for (const x of [388, 462, 536, 640]) { ink(`M${x - 24} 190V104Q${x} 90 ${x + 24} 104V190Z`, PAPER); ink(`M${x - 14} 180V114M${x} 180V110M${x + 14} 180V114`, null, { w: 6 }); } lit = true;
		inside(286, 92, 0.8, () => sit(look(3.4, 0.6)));
		laid(226, 180, 474, 56, DYE.MADDER); inside(286, 92, 0.8, () => { arm([[-16, 66], [-36, 92], [-14, 104]], DYE.CLOTH); arm([[16, 66], [38, 92], [32, 104]], DYE.CLOTH); }); cup(330, 180);
		lit = false; for (const x of [388, 462, 536, 640]) cup(x, 180); lit = true;
	},
};

// ---------- the seven articles ----------
// Each scene does what its article explains. They stand on the bare page, so there is no ground colour, only a floor.
const floor = (w, h) => ink(`M4 ${h - 5}H${w - 4}`, null, { w: 9 });
const card = (x, y, w, h, t, size, dye = WHITE, turn = 0) => inside(x, y, 1, () => { ink(box(-w / 2, -h / 2, w, h), dye, { w: 7 }); words(t, 0, size * 0.34, size, INK); }, 1, turn);
const dots = (list) => list.forEach(([x, y, q]) => ink(round(x, y, q), 'INK', { w: 4 }));
const WRITING = {
	6: [640, 330, (w, h) => { // laying a plain ruler on a bank's customers
		floor(w, h); ink(box(10, 12, 446, 296), DYE.CLOTH); ink('M52 40V262H436', null, { w: 12 }); words('Missed payments', 128, 32, 16, INK); words('Credit limit', 388, 288, 16, INK);
		[[74, 66], [96, 92], [112, 58], [138, 112], [160, 84], [184, 130], [206, 102], [232, 152], [256, 122], [280, 172], [306, 146], [328, 196], [352, 168], [376, 216], [400, 188], [420, 232]].forEach(([x, y]) => ink(round(x, y, 7.5), DYE.BLUE, { w: 6 }));
		inside(270, 150, 1, () => { ink(box(-226, -9, 452, 18), DYE.GOLD, { w: 8 }); for (let i = 1; i < 30; i += 1) ink(`M${-226 + i * 15} -9v${i % 5 ? 5 : 10}`, null, { w: 5 }); }, 1, 0.413);
		ink('M300 34Q300 24 310 24H430Q440 24 440 34V58L470 66L440 74V78Q440 88 430 88H310Q300 88 300 78Z', WHITE); words('Cause?', 370, 67, 31, INK);
		inside(546, 106, 1.3, () => { legs(); arm([[16, 66], [31, 86], [26, 112]], DYE.CLOTH); shirt(); head(look(-3.2, 0.8, 'flat')); arm([[-16, 66], [-40, 88], [-54, 100]], DYE.CLOTH); });
	}],
	7: [366, 170, (w, h) => { // one with an invitation walks away; one without is climbing in
		floor(w, h); ink(box(92, 26, 226, h - 31), DYE.BLUE); ink('M80 26L98 8H312L330 26Z', DYE.WOOD); beads(100, 18, 310, 18); ink(box(146, 36, 92, 22), DYE.CLOTH, { w: 6 }); words('Training', 192, 52, 14, INK);
		ink(box(112, 72, 46, h - 77), 'INK'); ink(`M112 72L98 80V${h - 5}L112 ${h - 5}Z`, DYE.WOOD, { w: 7 });
		ink(box(210, 72, 80, 48), DYE.WOOD); ink(box(217, 79, 66, 41), 'INK', { w: 5 }); ink('M226 120Q226 98 250 97Q274 98 274 120V128H226Z', DYE.CLOTH, { w: 7 }); ink('M227 122H273L277 148L262 150L252 132L238 156L224 150Z', DYE.WOOD, { w: 7 }); ink('M261 149L278 146L284 155L264 158ZM224 149L239 156L234 164L215 155Z', 'INK', { w: 5 }); ink(box(204, 120, 24, 7), DYE.CLOTH, { w: 5 }); ink(box(272, 120, 24, 7), DYE.CLOTH, { w: 5 });
		inside(44, h - 5 - 114 * 0.86, 0.86, () => { person('bun', DYE.MADDER, false, [-2.4, 0.4]); }); card(24, 142, 32, 22, 'Invited', 7.5, DYE.GOLD, -0.16);
	}],
	5: [366, 170, (w, h) => { // "she" pulls on the thread that leads back to "girl"
		floor(w, h); const y = 44; card(118, y, 40, 26, 'girl', 18, DYE.GOLD); card(274, y, 40, 26, 'she', 18, DYE.GOLD); words('The', 76, y + 6, 18, INK); words('yawned, so', 197, y + 6, 18, INK);
		ink('M274 30Q268 8 196 8Q126 8 118 28', null, { w: 13 }); ink('M111 21L118 30L126 22', null, { w: 11 });
		ink(box(330, 86, 12, 79), DYE.WOOD); ink('M262 118Q262 98 282 98H330V128H262Z', WHITE, { w: 7 });
		inside(292, 86, 1.06, () => { ink(round(0, 20, 14, 15), DYE.SKIN, { w: 6 }); ink('M-15 20Q-17 2 0 1Q17 2 15 20Q8 8 0 10Q-8 8 -15 20Z', 'INK', { w: 4 }); for (const x of [-15, 15]) { ink(round(x, 28, 3.6, 7), 'INK', { w: 4 }); ink(round(x, 36, 2.4), DYE.MADDER, { w: 3 }); } for (const x of [-5.6, 5.6]) { ink(`M${x - 4.4} 20.4Q${x} 15.8 ${x + 4.4} 20Q${x} 24 ${x - 4.4} 20.4Z`, WHITE, { w: 4 }); ink(round(x - 1.4, 20, 1.6, 1.9), 'INK', { line: false }); } ink(round(0, 29, 2.6, 3), 'INK', { line: false }); });
		ink('M186 128Q256 116 330 126V152H186Z', DYE.MADDER); ink('M186 143H330V152H186Z', DYE.BLUE, { w: 6 }); beads(192, 147.5, 324, 147.5); ink(box(180, 152, 154, 9), DYE.WOOD, { w: 7 });
		inside(118, h - 9 - 114 * 0.66, 0.66, () => { person('short', DYE.BLUE, false, [2.4, 0.8]); ink('M-9 19Q0 14 9 19Q0 21.5 -9 19Z', 'INK', { w: 4 }); }); ink('M106 134L123 139L140 134V148L123 153L106 148Z', WHITE, { w: 7 }); ink('M123 139V153', null, { w: 6 }); ink(box(92, 156, 54, 7), DYE.WOOD, { w: 5 });
	}],
	4: [366, 170, (w, h) => { // she means a gap; he sees a planet
		floor(w, h); ink('M20 14Q20 6 28 6H138Q146 6 146 14V34Q146 42 138 42H80L70 54L64 42H28Q20 42 20 34Z', WHITE, { w: 7 }); words('I need space.', 83, 29, 16, INK);
		ink('M206 40Q198 20 220 14Q234 -2 260 6Q286 -4 304 10Q328 12 326 32Q334 52 310 56Q292 68 268 60Q240 70 226 56Q204 56 206 40Z', 'INK');  for (const [x, y] of [[224, 30], [236, 48], [300, 22], [310, 42], [250, 16], [290, 52]]) ink(round(x, y, 1.6), WHITE, { line: false });
		inside(268, 33, 1, () => { ink(round(0, 0, 13), DYE.GOLD, { w: 5 }); stroke(smooth([[-13, 3], [-25, 9], [-12, 12], [12, 5], [25, -6], [13, -4]], 10).map(put), 7, { n: 1, land: 0.8, lift: 0.8, floor: 4, colour: WHITE }); }, 1, -0.15);
		inside(62, h - 28 - 108 * 0.68, 0.68, () => person('bun', DYE.MADDER, false, [-2.4, 1])); inside(312, h - 28 - 108 * 0.68, 0.68, () => person('short', DYE.BLUE, false, [-1.8, -2]));
		ink(box(18, h - 30, 332, 9), DYE.WOOD); for (const x of [34, 324]) ink(box(x, h - 21, 9, 16), DYE.WOOD, { w: 6 });
	}],
	3: [366, 170, (w, h) => { // a tailor's answer to a word that doesn't fit
		floor(w, h); inside(196, 43, 0.5, () => { sit(look(2.6, 3.2)); }); ink(box(8, 98, 350, 10), DYE.WOOD); ink(box(22, 108, 9, 57), DYE.WOOD, { w: 6 }); ink(box(335, 108, 9, 57), DYE.WOOD, { w: 6 });
		for (const [t1, x, ww, dye] of [['un', 74, 70, DYE.GOLD], ['believ', 178, 122, DYE.CLOTH], ['able', 293, 92, DYE.GOLD]]) { ink(`M${x - ww / 2} 100L${x - ww / 2 + 1} 150H${x + ww / 2}L${x + ww / 2 - 1} 100Z`, dye); beads(x - ww / 2 + 6, 144, x + ww / 2 - 6, 144, DYE.MADDER, 1.5, 7); words(t1, x, 132, 27, INK); }
		inside(196, 43, 0.5, () => { arm([[-16, 66], [-40, 88], [-62, 102]], DYE.CLOTH); arm([[16, 66], [52, 82], [92, 80]], DYE.CLOTH); });
		inside(243, 84, 1, () => { ink('M-3 -6L3 24M3 -6L-3 24', null, { w: 13 }); for (const k of [-1, 1]) { stroke(smooth([[k * 2, -6], [k * 10, -8], [k * 10, -19], [k * 3, -18], [k * 2, -6]], 8).map(put), 9, { n: 1, land: 1, lift: 1, floor: 6 }); } });
	}],
	2: [366, 170, (w, h) => { // every letter has a number on its back
		floor(w, h); ink('M6 14Q183 30 360 14', null, { w: 8 });
		[['109', 38, 0], ['97', 110, 0], ['103', 183, 0.13], ['i', 256, 0], ['c', 328, 0]].forEach(([t1, x, q], i) => { const y = 56 + (i === 0 || i === 4 ? -3 : 0); card(x, y, 58, 58, t1, i < 3 ? 25 : 38, i < 3 ? DYE.GOLD : WHITE, q); ink(box(x - 4, y - 36, 8, 14), DYE.WOOD, { w: 5 }); });
		inside(183, h - 5 - 74 * 1.08, 1.08, () => kid(true, DYE.MADDER));
	}],
	1: [366, 170, (w, h) => { // guessing the next word, the likeliest one biggest
		floor(w, h); words('Once upon a', 116, 34, 28, INK); ink('M212 40H318', null, { w: 13 });
		inside(62, h - 5 - 166 * 0.55, 0.55, () => me([[14, 66], [48, 82], [92, 70]], null, null, look(3.2, -0.6)));
		card(166, 104, 104, 48, 'time', 32, DYE.GOLD, -0.05); card(262, 134, 74, 28, 'midnight', 14.5, DYE.CLOTH, 0.04); card(330, 146, 52, 18, 'mountain', 9.5, DYE.CLOTH, -0.05); ink('M198 74Q222 62 246 50M236 49L248 48L242 58', null, { w: 9 });
	}],
};

(async () => {
	const dir = path.join(__dirname, '../public/comic'); fs.mkdirSync(dir, { recursive: true }); const only = process.argv[2]; const jobs = [];
	const save = (name, w, h, parts, back1) => { if (only && !name.startsWith(only)) return; const body = parts.map((p) => p.replaceAll('"PAPER"', `"${PAPER}"`).replace(/"(MADDER|GOLD|GREEN)"/, (_, d) => `"${DYE[d === 'GREEN' ? 'LEAF' : d]}"`)).join(''); jobs.push(sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w * S}" height="${h * S}">${back1 || ''}${body}</svg>`), { unlimited: true }).webp({ quality: 88, alphaQuality: 95, effort: 5 }).toFile(`${dir}/${name}.webp`).then((i) => console.log(name, Math.round(i.size / 1024), 'KB'))); };
	for (const [id, b] of Object.entries(STREET)) {
		shake = 1; pen.out = []; building(b); save(id, b.view[2], b.view[3], pen.out);
		b.plan.forEach(([, , w, h], i) => { pen.out = []; at = [0, 0, 1, 1, 0]; room(b, i, w, h, true); save(`${id}-${i}`, w, h, pen.out); });
	}
	for (const [id, draw] of Object.entries(COMIC)) { layers = []; pen.out = []; at = [0, 0, 1, 1, 0]; draw(); layer('end'); layers.forEach(([, parts], i) => save(i ? `${id}-${layers[i - 1][0]}` : id, 800, 270, parts)); }
	for (const [id, [w, h, draw]] of Object.entries(WRITING)) { pen.out = []; at = [0, 0, 1, 1, 0]; lit = true; draw(w, h); save(`article-${id}`, w, h, pen.out); }
	await Promise.all(jobs);
})();
