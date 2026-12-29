// Draws the ikat cloths: the frame around the portrait, the lining of the
// contact envelope, and the piece that marks where you are in the menu. Run: node design/ikat.js
//
// Made the way double ikat is made. Every thread is dyed before weaving and
// lands a little off, so each row and each column of the pattern is shifted
// by its own small amount. That is what feathers the edges. Colours and the
// ruled grid follow Telia Rumal, the oil-dyed cloth of Telangana and Andhra;
// the motifs are our own.
const fs = require('fs');
const sharp = require('sharp');

const COLOUR = { ink: '#1f1613', madder: '#a63428', cloth: '#f3eadb' };
const BW = { ink: '#141414', madder: '#6b6b6b', cloth: '#ffffff' };
const CELL = 6; // pixels in one step of the pattern
const PITCH = 16; // steps from one motif to the next
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

let seed = 5;
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

// Each motif is read from its middle outwards: x and y are steps from the centre.
const MOTIFS = {
	diamond: (x, y) => { const d = x + y; return d < 1 ? 'cloth' : d < 3 ? 'madder' : d < 4 ? 'ink' : d < 6 ? 'cloth' : d < 7 && x && y ? 'madder' : 'ink'; },
	star: (x, y) => { const far = Math.max(x, y); const near = Math.min(x, y); if (far < 1) return 'madder'; if (far > 6) return 'ink'; if (far - near < 2 && far > 1 && far < 6) return 'cloth'; if (near < 1 && far > 2) return 'madder'; return 'ink'; },
	wheel: (x, y) => { const r = Math.hypot(x, y); return r < 1.2 ? 'cloth' : r < 2.6 ? 'ink' : r < 4.6 ? 'madder' : r < 6.2 ? 'cloth' : 'ink'; },
	squares: (x, y) => { const far = Math.max(x, y); if (x < 1 || y < 1) return far < 2 ? 'cloth' : 'ink'; if (far > 5) return 'ink'; return far > 4 || x < 2 || y < 2 ? 'cloth' : 'madder'; },
};
const motif = (name, x, y) => MOTIFS[name](Math.abs(x - PITCH / 2), Math.abs(y - PITCH / 2));

// Weaves a cloth of w by h steps. `look` gives the dye at any step.
async function weave(w, h, look, dyes) {
	const W = w * CELL; const H = h * CELL;
	const slip = (n) => { let v = 0; return Array.from({ length: n }, () => { v = v * 0.45 + (rnd() - 0.5) * 0.95; return v; }); };
	const rows = slip(H); const cols = slip(W);
	const ink = Object.fromEntries(Object.entries(dyes).map(([k, v]) => [k, rgb(v)]));
	const px = Buffer.alloc(W * H * 4);
	for (let y = 0; y < H; y += 1) for (let x = 0; x < W; x += 1) {
		const u = Math.floor((((x / CELL + rows[y]) % w) + w) % w);
		const v = Math.floor((((y / CELL + cols[x]) % h) + h) % h);
		const shade = 1 - 0.05 * ((x + y) % 2);
		const dye = ink[look(u, v)];
		if (!dye) continue; // past the cloth's edge
		dye.forEach((c, i) => { px[(y * W + x) * 4 + i] = c * shade; });
		px[(y * W + x) * 4 + 3] = 255;
	}
	return sharp(px, { raw: { width: W, height: H, channels: 4 } });
}

// The lining: four motifs, each with a plain square beside it that holds only
// a small undyed cross. The bare cloth is what keeps it calm.
const ORDER = [['diamond', '', 'wheel', ''], ['', 'star', '', 'squares']];
const lining = (x, y) => {
	const u = x % PITCH; const v = y % PITCH;
	const name = ORDER[Math.floor(y / PITCH)][Math.floor(x / PITCH)];
	if (name) return motif(name, u, v);
	const a = Math.abs(u - PITCH / 2); const b = Math.abs(v - PITCH / 2);
	return a + b < 2 ? 'cloth' : 'ink';
};

// The frame: a red selvedge, one undyed thread, then one motif at a time with
// plain cloth between, so it stays quiet beside a face.
const EDGE = 4; const BAND = EDGE + PITCH + 1; const RUN = PITCH * 2.5; const SIDE = BAND * 2 + RUN;
const frame = (x, y) => {
	const out = Math.min(x, y, SIDE - 1 - x, SIDE - 1 - y);
	if (out < EDGE - 1) return 'madder';
	if (out === EDGE - 1 || out === BAND - 1) return 'cloth';
	if (out >= BAND) return 'ink';
	// A corner square, or the middle of a run; anything else is plain cloth.
	const gap = (RUN - PITCH) / 2;
	const place = (n) => (n < BAND ? n - EDGE : n >= SIDE - BAND ? SIDE - 1 - n - EDGE : n - BAND >= gap && n - BAND < gap + PITCH ? n - BAND - gap : -1);
	const u = place(x); const v = place(y);
	if (u < 0 || v < 0) return 'ink';
	const corner = (x < BAND || x >= SIDE - BAND) && (y < BAND || y >= SIDE - BAND);
	return motif(corner ? 'star' : 'diamond', u, v);
};

// The menu's marker. Red selvedges above and below, loose thread ends at the
// sides, and small diamonds kept to the edge so the word or icon has plain cloth.
const small = (x, y) => { const d = Math.abs(x) + Math.abs(y); return d < 1 ? 'cloth' : d < 3 ? 'madder' : d < 5 ? 'cloth' : 'ink'; };
const TAB = { w: 36, h: 32, side: 5, top: 4, foot: 15 };
const tab = (x, y) => {
	if (x < 2 || x >= TAB.w - 2) return 'none';
	if (y < 2 || y >= TAB.h - 3) return 'madder';
	if (y === TAB.h - 4) return 'cloth';
	return y >= TAB.h - TAB.foot ? small(x - TAB.w / 2, y - (TAB.h - 9)) : 'ink';
};
const KNOT = { w: 60, h: 34 };
const knot = (x, y) => {
	if (x < 2 || x >= KNOT.w - 2) return 'none';
	if (y < 3 || y >= KNOT.h - 3) return 'madder';
	return small(Math.min(x, KNOT.w - 1 - x) - 9, y - KNOT.h / 2);
};

(async () => {
	const out = `${__dirname}/../public/ikat`;
	fs.mkdirSync(out, { recursive: true });
	for (const [edition, dyes] of [['', COLOUR], ['-bw', BW]]) for (const [name, w, h, look] of [['lining', PITCH * 4, PITCH * 2, lining], ['frame', SIDE, SIDE, frame], ['tab', TAB.w, TAB.h, tab], ['knot', KNOT.w, KNOT.h, knot]]) {
		seed = 5;
		const buf = await (await weave(w, h, look, dyes)).webp({ quality: 88, effort: 6 }).toBuffer();
		fs.writeFileSync(`${out}/${name}${edition}.webp`, buf);
		console.log(`${name}${edition}.webp`, `${w * CELL}x${h * CELL}`, Math.round(buf.length / 1024), 'KB', name === 'frame' ? `slice ${BAND * CELL}` : '');
	}
})();
