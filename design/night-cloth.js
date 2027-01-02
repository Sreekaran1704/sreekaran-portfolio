// Weaves the curtain in the night window. Run: node design/night-cloth.js
//   public/night/curtain.webp   a Pochampally ikat curtain, woven flat and then folded
const path = require('path');
const sharp = require('sharp');

const at = (...p) => path.join(__dirname, ...p);
let seed = 11;
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const clamp = (n) => Math.max(0, Math.min(1, n));

// ---- Ikat. The pattern is dyed into the lengthwise threads before weaving, so each
// thread slips a little up or down on the loom. That slip is the feathered edge.
const W = 760, H = 1700, THREAD = 2.6, PITCH = 236, TALL = 330, EDGE = 92;
const DYE = { ground: [30, 44, 88], madder: [158, 44, 46], gold: [214, 158, 62], cloth: [226, 214, 190] };
const slips = []; const tone = [];
for (let i = 0, b = 0; i < 1600; i += 1) { if (i % 5 === 0) b = (rnd() - 0.5) * 24; slips.push(b + (rnd() - 0.5) * 15); tone.push(0.86 + rnd() * 0.24); }
function dye(u, v) {
	if (u < EDGE) { // the border a saree has along its edge
		if (u < 10 || (u > EDGE - 16 && u < EDGE - 8)) return 'gold';
		const a = Math.abs(u - 43) / 30 + Math.abs((((v % 104) + 104) % 104) - 52) / 46;
		return a < 0.3 ? 'cloth' : a < 0.85 ? 'gold' : 'madder';
	}
	const col = Math.floor((u - EDGE) / PITCH);
	const x = Math.abs(((u - EDGE) % PITCH) - PITCH / 2) / (PITCH / 2);
	const y = Math.abs((((v + (col % 2) * (TALL / 2)) % TALL) + TALL) % TALL - TALL / 2) / (TALL / 2);
	const d = x + y;
	if (d < 0.13) return 'gold';
	if (d < 0.24) return 'ground';
	if (d < 0.46) return 'madder';
	if (d < 0.56) return 'cloth';
	if (d < 0.68) return 'ground';
	if (d < 0.78) return 'gold';
	return 'ground';
}
async function curtain() {
	const px = Buffer.alloc(W * H * 4);
	for (let y = 0; y < H; y += 1) {
		const t = y / H;
		const left = 46 + 26 * Math.sin(t * 4.2 + 0.4) + 34 * (1 - t) * (1 - t);
		for (let x = 0; x < W; x += 1) {
			const s = (x - left) / (W - left);
			if (s < 0) continue;
			// Folds run the length of the cloth, drifting and opening a little on the way down.
			const p = s * 7.2 * Math.PI * 2 + 0.7 * Math.sin(t * 3 + s * 5) + 0.9 * Math.sin(s * 9);
			const slope = Math.cos(p) + 0.34 * Math.cos(p * 2.3 + 1 + t);
			const depth = Math.sin(p);
			const u = s * 1120 + 20 * Math.sin(p);
			const i = Math.floor(u / THREAD);
			const c = DYE[dye(u, y * 1.04 + depth * 7 + slips[(i + 1600) % 1600])];
			// The moon is to the left: the side of each fold that faces it is lit.
			const lit = clamp(0.4 + 0.3 * slope + 0.24 * depth) * (1 - 0.5 * s) * tone[(i + 1600) % 1600] * (y % 3 === 0 ? 0.93 : 1);
			const k = 0.1 + lit * 0.92; const o = (y * W + x) * 4;
			px[o] = Math.min(255, c[0] * k * 0.94); px[o + 1] = Math.min(255, c[1] * k * 0.98); px[o + 2] = Math.min(255, c[2] * k * 1.1 + 4 * lit);
			px[o + 3] = 255 * clamp(x - left);
		}
	}
	await sharp(px, { raw: { width: W, height: H, channels: 4 } }).blur(0.5).webp({ quality: 84, alphaQuality: 95 }).toFile(at('../public/night/curtain.webp'));
}
curtain();
