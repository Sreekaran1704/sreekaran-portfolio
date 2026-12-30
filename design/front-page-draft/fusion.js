// DRAFT, not used by the site. A Kalamkari lotus (pen-drawn curves, hatched
// petals) held in an ikat diamond (stepped, with edges that feather because each
// thread slips a little before it is woven). Run: node design/front-page-draft/fusion.js
const sharp = require('sharp');
const INK = [22, 20, 18]; const MADDER = [140, 50, 38]; const PAPER = [228, 220, 210];
let seed = 23;
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const K = '#000'; const R = '#f00'; const W = '#fff';

// A front-facing lotus about 40 wide, growing up from 0,0. `a` draws, `b` cuts.
const petal = (deg, L, w, c, b) => `<g transform="rotate(${deg})"><path d="M0 0C${-w} ${-L * 0.3} ${-w} ${-L * 0.68} 0 ${-L}C${w} ${-L * 0.68} ${w} ${-L * 0.3} 0 0Z" fill="${c}" stroke="${b}" stroke-width="1.1"/><path d="M0 ${-L * 0.3}V${-L * 0.78}M${-w * 0.32} ${-L * 0.36}V${-L * 0.6}M${w * 0.32} ${-L * 0.36}V${-L * 0.6}" stroke="${b}" stroke-width=".9"/></g>`;
const lotus = (x, y, s, a, b, dye = R) => `<g transform="translate(${x} ${y}) scale(${s})">${[-80, 80, -56, 56].map((d) => petal(d, 21, 5.4, a, b)).join('')}${[-30, 30].map((d) => petal(d, 24, 6, a, b)).join('')}${petal(0, 26, 6.6, dye, b)}
<path d="M-13 2.5Q0 9 13 2.5Q0 14 -13 2.5Z" fill="${a}"/><circle cy="15" r="1.7" fill="${a}"/></g>`;
const diamond = (x, y, w, h, c) => `<path d="M${x - w} ${y}L${x} ${y - h}L${x + w} ${y}L${x} ${y + h}Z" fill="${c}"/>`;

async function weave(svg, w, h, slip, px) {
	const over = 4;
	const data = await sharp(Buffer.from(svg)).resize(w * over, h * over, { fit: 'fill' }).ensureAlpha().raw().toBuffer();
	let v = 0; const slips = [];
	for (let x = 0; x < w; x += 1) { if (x % 2 === 0) v = v * 0.2 + (rnd() - 0.5) * 2 * slip; slips.push(v + (rnd() - 0.5) * 0.6); }
	const O = Buffer.alloc(w * h * px * px * 4);
	for (let Y = 0; Y < h * px; Y += 1) for (let X = 0; X < w * px; X += 1) {
		const x = Math.floor(X / px); const y = Math.max(0, Math.min(h - 0.01, Y / px + slips[x]));
		const i = (Math.floor(y * over) * w * over + x * over + 2) * 4;
		if (data[i + 3] < 128) continue;
		const c = data[i] > 128 ? (data[i + 1] < 128 ? MADDER : PAPER) : INK;
		const o = (Y * w * px + X) * 4;
		c.forEach((n, k) => { O[o + k] = n; }); O[o + 3] = 255;
	}
	return sharp(O, { raw: { width: w * px, height: h * px, channels: 4 } }).png();
}

(async () => {
	// The ornament: three diamonds, the middle one holding the lotus.
	const H = 72; const m = H / 2;
	const side = (x) => diamond(x, m, 30, 20, K) + diamond(x, m, 23, 15, W) + diamond(x, m, 17, 11, K) + diamond(x, m, 8, 5, R) + diamond(x, m, 3, 2, W);
	const orn = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 ${H}" width="960" height="${H * 4}">${side(46)}${side(194)}${diamond(10, m, 6, 4, K)}${diamond(230, m, 6, 4, K)}
	${diamond(120, m, 56, 35, K)}${diamond(120, m, 50, 31, W)}${diamond(120, m, 46, 28.5, K)}${lotus(120, m + 7, 0.9, W, K)}</svg>`;
	await (await weave(orn, 240, H, 1.5, 4)).toFile(`${__dirname}/img/ornament.png`);
})();
