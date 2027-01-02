// The Southwest study on the front page, and the way home. The opening (lib/openingFilm.js) lands
// an airliner on this chart; here it flies the study from morning to night, until the letter
// comes home a year on, to the phone it left.
//
// It moves like a stack of pictures: one press of a button, one picture, then it
// waits. Scrolling is left alone. Every frame was rendered in
// Blender with one sun and one moon, so light and shadow agree all the way through.
import BOX from '../data/filmFrames.json';
import study from '../data/southwestMonthly.json';
import { PHONE_W, moonlight, restingPhone } from './openingFilm';

const DATA = study.months.map((m) => m.dep);
const SRC = '/film/';

// ---------- small maths ----------
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const part = (p, a, b) => cl((p - a) / (b - a));
const io = (t) => t * t * (3 - 2 * t);
const out = (t) => 1 - (1 - t) ** 3;
const lerp = (a, b, t) => a + (b - a) * t;
const mix = (a, b, t) => ({ l: lerp(a.l, b.l, t), r: lerp(a.r, b.r, t), t: lerp(a.t, b.t, t), b: lerp(a.b, b.b, t) });
// One smooth curve through every stop, so nothing in the air ever halts or jerks.
function glide(K, x) {
	const m = K.length;
	if (x <= K[0][0]) return K[0].slice(1);
	if (x >= K[m - 1][0]) return K[m - 1].slice(1);
	let i = 0;
	while (x > K[i + 1][0]) i += 1;
	const h = K[i + 1][0] - K[i][0];
	const t = (x - K[i][0]) / h;
	const t2 = t * t;
	const t3 = t2 * t;
	return K[0].slice(1).map((_, n) => {
		const c = n + 1;
		const d = (j) => (K[j + 1][c] - K[j][c]) / (K[j + 1][0] - K[j][0]);
		const slope = (j) => {
			if (j === 0 || j === m - 1) return 0;
			const a = d(j - 1);
			const b = d(j);
			return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
		};
		return (2 * t3 - 3 * t2 + 1) * K[i][c] + (t3 - 2 * t2 + t) * h * slope(i) + (-2 * t3 + 3 * t2) * K[i + 1][c] + (t3 - t2) * h * slope(i + 1);
	});
}

// Averages a curve over a short stretch either side, so speed itself changes gently.
// The stretch closes up at both ends, which stay exactly where they were.
const soft = (f, x, a, b, w) => {
	const r = Math.min(w, x - a, b - x);
	if (r <= 0) return f(cl(x, a, b));
	let sum = null;
	let all = 0;
	for (let i = -5; i <= 5; i += 1) {
		const k = Math.cos((i / 6) * (Math.PI / 2)) ** 2;
		const v = f(x + (i / 5) * r);
		all += k;
		sum = sum ? sum.map((q, j) => q + v[j] * k) : v.map((q) => q * k);
	}
	return sum.map((q) => q / all);
};

let seed = 7;
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

// ---------- the story, as places from 0 to 1 ----------
const DRAW = [0.71, 0.93];
const HOME = [0.745, 0.915];
const END = 0.725;
const flight = (P) => (P < END ? lerp(0.05, 0.93, (P - 0.1) / (END - 0.1)) : 0.93);
// [second, place]. The pictures wait at STOPS.
const FILM = [[3.4, 0.585], [4, 0.6266], [5.2, 0.6665], [6.7, 0.725], [7, 0.738], [7.6, 0.785],
	// Ease through the moonlit window before the paper unfolds.
	[7.95, 0.812], [8.35, 0.828], [8.65, 0.848], [9.28, 0.918], [9.7, 0.955],
];
const STOPS = [4, 5.2, 7, FILM[FILM.length - 1][0]];
const LAST = STOPS.length - 1;
const PACE = 1.6; // how much quicker than the clock the story is told
const place = (t) => {
	// Smoothed between stops, exact on them, so every picture rests where it should.
	const i = Math.max(0, STOPS.findIndex((s) => t < s) - 1);
	if (t >= STOPS[LAST]) return FILM[FILM.length - 1][1];
	return soft((q) => glide(FILM, q), cl(t, STOPS[0], STOPS[LAST]), STOPS[i], STOPS[i + 1], 0.32)[0];
};
// The clouds keep the story's own clock, so they start, slow and stop together with everything else.
const wind = (t) => 0.4 + 0.21 * t;
// Hour of the story: 0 sunrise, 1 afternoon, 2 sunset, 3 night. The same table lit the frames.
const HOURS = [[0.6266, 0.14], [0.6665, 1], [0.725, 1.96], [0.745, 2], [0.8, 3]];
const hour = (P) => {
	if (P <= HOURS[0][0]) return HOURS[0][1];
	for (let i = 0; i < HOURS.length - 1; i += 1) {
		const [a, x] = HOURS[i];
		const [b, y] = HOURS[i + 1];
		if (P <= b) return lerp(x, y, (P - a) / (b - a));
	}
	return 3;
};
const SKIES = [
	[[93, 127, 174], [201, 169, 174], [255, 196, 142]],
	[[47, 120, 189], [127, 182, 222], [211, 232, 241]],
	[[63, 79, 134], [185, 130, 143], [255, 158, 94]],
	[[7, 13, 32], [20, 35, 63], [44, 67, 102]],
];

// ---------- the study ----------
// The periods and averages are the ones on the case study page.
const n = DATA.length;
const BAG = 16.4;
const SEAT = 24.4;
const LOW = -7;
const HIGH = 12.5;
const ZERO = -LOW / (HIGH - LOW); // how far up the chart its zero line stands
// The big figure turns over with the words beside it, and rests exactly on each average.
const figure = (q) => 1.5 + 1.9 * io(part(q, 14.6, 18.6)) + 3.6 * io(part(q, 22.8, 29));
const path = (q) => 1.5 + 1.9 * io(part(q, BAG, BAG + 4)) + 3.6 * io(part(q, SEAT, SEAT + 5));
// Nose angle each cruise frame was rendered at, so only the difference is turned here.
const nose = (i) => { const q = (i / 48) * 32 + 2.6; return Math.min(12, (Math.atan2((path(q + 1.44) - path(q - 0.36)) * 17, 54) * 180 / Math.PI) * 0.8); };
const PERIODS = [
	{ from: -0.4, to: BAG, color: '#c5cfee', name: 'Before the changes', short: 'Before', when: 'January 2024 to May 2025', brief: 'from Jan 2024' },
	{ from: BAG, to: SEAT, color: '#7f93dc', name: 'Bag fees', short: 'Bag fees', when: 'from May 2025', brief: 'May 2025' },
	{ from: SEAT, to: n - 0.6, color: '#233fba', name: 'Assigned seats', short: 'Seats', when: 'from January 2026', brief: 'Jan 2026' },
];
const INK = '#161412';

const FINE = 2; // the last phone is laid out this much larger, so one painting serves both far and near

export function mountFilm(root, { home, homeReady, onStop, onTone } = {}) {
	const $ = (name) => root.querySelector(`[data-film="${name}"]`);
	const [two, say, cap, fint, phone2, phone1, glow, veil, num] = ['two', 'say', 'cap', 'fint', 'phone2', 'phone1', 'glow', 'veil', 'num'].map($);
	const under = $('under');
	const over = $('over');
	const mid = $('mid'); // the chart has its own sheet: fine lines and big clouds on one sheet are slow
	let u = under.getContext('2d');
	const o = over.getContext('2d');
	const g2 = mid.getContext('2d');
	const onMid = (f) => { const keep = u; u = g2; f(); u = keep; };
	const say3 = [...root.querySelectorAll('[data-film-say]')];
	const frame = root.parentElement;
	const still = root.dataset.still === 'true';
	const show = (e, a) => { e.style.opacity = a; e.style.visibility = a > 0.001 ? 'visible' : 'hidden'; };
	let dead = false;
	let W = 0;
	let H = 0;
	let D = 1;
	let V = null;
	let door = null; // the picture the letter comes home to

	// ---------- pictures ----------
	const small = window.innerWidth <= 760;
	const dir = SRC + (small ? 's/' : 'l/');
	const picture = (name) => { const i = new Image(); i.decoding = 'async'; i.name2 = name; i.box = BOX[name]; return i; };
	const series = (p) => { const L = []; for (const k of Object.keys(BOX)) if (k[0] === p) L[Number(k.slice(1))] = picture(k); return L; };
	const fb = series('S');
	const fd = series('d');
	const decks = [0, 1, 2, 3].map((i) => picture(`deck${i}`));
	const wisp = picture('wisp');
	const moon = picture('moon');
	// Unpacked from the file itself: done on another thread. From an <img> it holds up the page.
	const unpack = (img, opts) => createImageBitmap(img.blob || img, opts);
	const drawable = (i) => i && i.complete && i.naturalWidth > 0;
	const pick = (L, f) => {
		let i = cl(Math.round(f * 2), 0, L.length - 1);
		while (i > 0 && !drawable(L[i])) i -= 1;
		return L[i];
	};
	// The next few pictures are unpacked before they are needed, off the main thread,
	// and let go once passed. Unpacking one mid-flight is what makes film stutter.
	const open = new Map();
	const ahead = (L, i, way, n, wide = 0) => {
		for (let k = -2; k <= n; k += 1) {
			const img = L[i + k * way];
			if (!drawable(img)) continue;
			const had = open.get(img);
			if (had) had.at = tickNo;
			else if (fresh < 3) {
				fresh += 1;
				const o1 = { at: tickNo, bmp: null };
				open.set(img, o1);
				unpack(img, wide ? { resizeWidth: Math.round(img.box[2] * wide * D), resizeQuality: 'high' } : undefined).then((b) => { if (dead || open.get(img) !== o1) b.close(); else o1.bmp = b; }).catch(() => open.delete(img));
			}
		}
	};
	let tickNo = 0;
	let fresh = 0; // at most three a frame
	const tidy = () => { for (const [img, v0] of open) if (tickNo - v0.at > 40) { v0.bmp?.close(); open.delete(img); } };
	function put(c, img, x, y, s, rot = 0) {
		if (!drawable(img)) return;
		const face = open.get(img)?.bmp || img;
		const [bx, by, bw, bh] = img.box;
		c.save();
		c.translate(x, y);
		c.rotate(rot);
		c.drawImage(face, (bx - 0.5) * s, (by - 0.5) * s, bw * s, bh * s);
		c.restore();
	}

	// ---------- layout ----------
	function size() {
		stamps.clear();
		W = root.clientWidth;
		H = still ? two.clientHeight : root.clientHeight;
		// Sharp, but never more dots than a graphics chip can move sixty times a second.
		D = Math.min(2, window.devicePixelRatio || 1, Math.max(1, Math.sqrt(6.5e6 / (W * H))));
		for (const c of [under, over, mid]) { c.width = Math.round(W * D); c.height = Math.round(H * D); }
		for (const c of [u, o, g2]) c.imageSmoothingQuality = 'high';
		const nar = W <= 760;
		const fw = Math.min(1176, W - (nar ? 40 : 200));
		const fl = (W - fw) / 2;
		V = { nar, fl, fw };
		// The chart stands straight on the paper: beside the big figure, or under it on a phone.
		const axis = nar ? 50 : 66;
		const pill = parseFloat(getComputedStyle(frame).getPropertyValue('--pill')) || 0; // the floating bar
		const low = (nar ? 70 : 0) + pill; // room for the buttons on a phone
		const cl0 = nar ? 20 : fl + fw * 0.41;
		const cr0 = nar ? W - 20 : fl + fw;
		// On a tablet on its side the controls stand next to the small print, so it keeps to their left.
		const beside = !nar && W < 1080 && W > H ? frame.parentElement.querySelector('[data-back]')?.getBoundingClientRect().left : 0;
		const capw = (beside ? beside - 24 : cr0) - cl0;
		cap.style.width = `${capw}px`;
		const ch = cap.offsetHeight;
		const head = say.querySelector('h2');
		const block = say.lastElementChild; // the chart's small print ends level with the words
		const sb = say.offsetTop + (nar ? say.offsetHeight + 8 : head.offsetTop + head.offsetHeight + 20);
		V.C = { l: cl0, r: cr0, t: sb, b: (nar ? H - low : say.offsetTop + block.offsetTop + block.offsetHeight - 4) - ch - axis };
		if (!nar) V.C.t = Math.max(V.C.t, V.C.b - (cr0 - cl0) * 1.05); // never a tall, thin chart
		V.foot = V.C.b;
		// The big stamp stands under the chart, always in the same place: the zero line keeps clear of it.
		const next = nar ? null : frame.parentElement.querySelector('[data-next]')?.getBoundingClientRect();
		if (next?.height) {
			const room = next.top - root.getBoundingClientRect().top - 50;
			const zero = V.C.b - (V.C.b - V.C.t) * ZERO;
			if (zero > room) V.C.b = (room - V.C.t * ZERO) / (1 - ZERO);
		}
		cap.style.cssText = `left:${cl0}px;width:${capw}px;top:${V.foot + axis + 4}px`;
		V.pw = nar ? 74 : Math.min(170, (V.C.r - V.C.l) * 0.25);
		V.box = { l: V.C.l + (nar ? 4 : 8), r: V.C.r - (nar ? 62 : V.pw * 0.94), t: V.C.t + (nar ? 6 : 10), b: V.C.b - (nar ? 6 : 10) };
		// The last page is the phone exactly where the opening left it, with the letter in front.
		const top = fint.getBoundingClientRect().top - fint.closest('section').getBoundingClientRect().top;
		door = null;
		V.words = top;
		V.P = restingPhone({ W, nar, top: parseFloat(getComputedStyle(frame).getPropertyValue('--head')) + (nar ? 6 : 26), foot: H - Math.max(28, pill), words: top });
		const { x: px, y: py, w: wp, h: hp } = V.P;
		for (const img of [phone2, phone1]) if (img) {
			img.style.width = `${wp * FINE}px`;
			img.style.height = `${hp * FINE}px`;
			const line = (wp * FINE) / PHONE_W;
			img.style.borderRadius = `${200 * line}px`;
			img.style.boxShadow = `inset 0 0 0 ${5 * line}px #3a4150, 0 0 0 ${26 * line}px #15181f, 0 0 0 ${31 * line}px #2b303b`;
		}
		if (phone1) phone1.style.transform = `translate(${px}px,${py}px) scale(${1 / FINE})`;
		if (glow) glow.style.transform = `matrix(${moonlight(W, H).join()})`;
		if (veil) veil.style.top = `${top - 64}px`;
		const lh = nar ? Math.min(wp * 0.95, (top - py) * 0.62) : Math.min(H * 0.44, wp * 0.9);
		V.end = { x: px + wp * (nar ? 0.3 : 0.2), y: nar ? top - 44 - lh / 2 : Math.min(H - lh * 0.56, py + hp * 0.52), s: lh / 0.56 };
	}

	// ---------- the sky ----------
	const stars = Array.from({ length: 170 }, () => [rnd(), rnd() ** 1.35 * 0.72, 0.35 + rnd() * 0.95, 0.35 + rnd() * 0.65]);
	// Clouds are huge. Each is shrunk once for the full view and once for the chart, not every frame.
	const sizes = new Map();
	const fit = async (img) => {
		if (!V || !drawable(img)) return;
		const part1 = img === wisp ? 1 : 0.52;
		const list = [];
		for (const h of [H, V.C.b - V.C.t]) {
			const px = Math.min(img.naturalHeight, Math.round(h * part1 * D));
			list.push([h * part1, await unpack(img, { resizeHeight: px, resizeWidth: Math.round((px * img.naturalWidth) / img.naturalHeight), resizeQuality: 'high' }).catch(() => null)]);
		}
		sizes.get(img)?.forEach(([, b]) => b?.close());
		sizes.set(img, list);
	};
	const fitAll = () => [...decks, wisp].map(fit);
	const sized = (img, h) => {
		const list = sizes.get(img);
		if (!list) return img;
		return (h <= list[1][0] * 1.12 ? list[1][1] : list[0][1]) || img;
	};
	function sky(q, drift, tau) {
		const s = (q.b - q.t) / H;
		const w = q.r - q.l;
		const h = q.b - q.t;
		const i = Math.min(2, Math.floor(tau));
		const t = tau - i;
		const tone = SKIES[i].map((c, j) => c.map((v, k) => Math.round(lerp(v, SKIES[i + 1][j][k], t))).join());
		u.save();
		u.beginPath();
		u.rect(q.l, q.t, w, h);
		u.clip();
		const g = u.createLinearGradient(0, q.t, 0, q.b);
		g.addColorStop(0, `rgb(${tone[0]})`);
		g.addColorStop(0.55, `rgb(${tone[1]})`);
		g.addColorStop(1, `rgb(${tone[2]})`);
		u.fillStyle = g;
		u.fillRect(q.l, q.t, w, h);
		// The glow sits where the sun is: ahead of the plane at dawn, behind it at dusk.
		const dawn = 1 - part(tau, 0, 0.8);
		const dusk = part(tau, 1.2, 1.9) * (1 - part(tau, 2.05, 2.7));
		for (const [a, x, c] of [[dawn, q.r - w * 0.02, '255,214,150'], [dusk, q.l + w * 0.02, '255,176,98']]) if (a > 0) {
			const r = u.createRadialGradient(x, q.b - h * 0.24, 0, x, q.b - h * 0.24, Math.max(w * 0.55, h));
			r.addColorStop(0, `rgba(${c},${0.85 * a})`);
			r.addColorStop(0.4, `rgba(${c},${0.28 * a})`);
			r.addColorStop(1, `rgba(${c},0)`);
			u.fillStyle = r;
			u.fillRect(q.l, q.t, w, h);
		}
		const night = part(tau, 2.35, 3);
		if (night > 0) {
			u.globalAlpha = night;
			u.save();
			u.translate(q.l, q.t);
			u.scale(w / W, h / H);
			stamp('stars', W, H, () => {
				u.fillStyle = '#fff';
				for (const [x, y, r, a] of stars) { u.globalAlpha = a; u.beginPath(); u.arc(x * W, y * H, r, 0, 7); u.fill(); }
			});
			u.restore();
			if (drawable(moon)) { const z = 0.13 * h;
				const mx = q.l + w * 0.70;
				const my = q.t + h * 0.17;
				const halo = u.createRadialGradient(mx, my, z * 0.45, mx, my, z * 2.4);
				halo.addColorStop(0, 'rgba(205,220,250,.30)');
				halo.addColorStop(1, 'rgba(205,220,250,0)');
				u.globalAlpha = night;
				u.fillStyle = halo;
				u.fillRect(mx - z * 2.5, my - z * 2.5, z * 5, z * 5); u.drawImage(moon, q.l + w * 0.70 - z / 2, q.t + h * 0.17 - z / 2, z, z); }
		}
		// Clouds go round for ever. The far, thin ones pass slower than the near ones.
		const row = (img, y, hh, speed, a) => {
			if (!drawable(img) || a <= 0) return;
			const ww = (img.naturalWidth / img.naturalHeight) * hh;
			const face = sized(img, hh);
			let x = q.l - (((drift * speed * H * s) % ww) + ww) % ww;
			u.globalAlpha = a;
			while (x < q.r) { if (x + ww > q.l) u.drawImage(face, x, y, ww + 0.5, hh); x += ww; }
		};
		row(wisp, q.t, h, 0.45, lerp(0.9, 0.16, night) * (0.65 + 0.35 * part(tau, 0.2, 1)));
		row(decks[i], q.t + h * 0.48, h * 0.52, 1, drawable(decks[i + 1]) && t >= 1 ? 0 : 1);
		row(decks[i + 1], q.t + h * 0.48, h * 0.52, 1, t);
		u.restore();
	}

	// ---------- the chart ----------
	const DX = () => (V.box.r - V.box.l) / (n - 1);
	const X = (i) => V.box.l + i * DX();
	const Y = (v) => lerp(V.box.b, V.box.t, (v - LOW) / (HIGH - LOW));
	const family = getComputedStyle(under).fontFamily;
	const sans = (w, z) => `${w} ${z}px ${family}`;
	function word(s, x, y, w = 600, z = 14, al = 'left', c = INK) {
		u.font = sans(w, z);
		u.textAlign = al;
		u.fillStyle = c;
		u.fillText(s, x, y);
		return u.measureText(s).width;
	}
	// Anything with a soft shadow is drawn once, kept, and stamped.
	const stamps = new Map();
	function stamp(key, w, h, paintIt) {
		let c = stamps.get(key);
		if (!c) {
			c = document.createElement('canvas');
			c.width = Math.ceil(w * D);
			c.height = Math.ceil(h * D);
			const keep = u;
			u = c.getContext('2d');
			u.scale(D, D);
			paintIt();
			u = keep;
			stamps.set(key, c);
		}
		u.drawImage(c, 0, 0, c.width / D, c.height / D);
	}
	const bw = () => document.documentElement.dataset.edition === 'bw';
	let hatch = null;
	const fillOf = (p) => {
		if (!bw()) return PERIODS[p].color;
		if (p === 0) return '#ffffff';
		if (p === 2) return INK;
		if (!hatch) {
			const c = document.createElement('canvas');
			c.width = c.height = 6;
			const g = c.getContext('2d');
			g.fillStyle = '#fff';
			g.fillRect(0, 0, 6, 6);
			g.strokeStyle = INK;
			g.lineWidth = 1.8;
			g.beginPath();
			g.moveTo(-1, 7); g.lineTo(7, -1); g.moveTo(-1, 1); g.lineTo(1, -1); g.moveTo(5, 7); g.lineTo(7, 5);
			g.stroke();
			hatch = u.createPattern(c, 'repeat');
		}
		return hatch;
	};
	// The plane's centre, a little ahead of the newest month, nose raised only while it climbs.
	function pilot(k) {
		const d = DX();
		const w = V.pw;
		const q = k * (n - 1) + (w * 0.40) / d;
		const e = 0.9;
		const g = (Math.atan2(Y(path(q - e * 0.4)) - Y(path(q + e * 1.6)), 2 * e * d) * 180) / Math.PI;
		return { k, q, x: X(q), y: Y(path(q)), w, up: Math.min(14, g * 0.8) };
	}
	const SCALE = 0.56; // how much of its square frame the plane fills
	function plane(p, c = u, x = p.x, y = p.y, w = p.w) {
		let i = cl(Math.round(p.k * 48), 0, 48);
		while (i > 0 && !drawable(fd[i])) i -= 1;
		const turn = (-(p.up - nose(i)) * Math.PI) / 180;
		// A little paper around it, as around the line, so its blue tail never sinks into a blue bar.
		c.save();
		c.shadowColor = bw() ? '#fff' : '#faf9f5';
		c.shadowBlur = (V.nar ? 2.5 : 4) * D;
		for (let j = 0; j < 3; j += 1) put(c, fd[i], x, y, w / SCALE, turn);
		c.restore();
		put(c, fd[i], x, y, w / SCALE, turn);
	}
	// The plane draws the average behind it: one line, with a little paper either side.
	function trail(q0, q1) {
		const M = Math.max(2, Math.ceil((q1 - q0) * 5));
		u.beginPath();
		for (let i = 0; i <= M; i += 1) { const q = lerp(q0, q1, i / M); u[i ? 'lineTo' : 'moveTo'](X(q), Y(path(q))); }
		u.lineJoin = 'round';
		for (const [c, w] of [[bw() ? '#fff' : '#faf9f5', V.nar ? 4.5 : 7], [INK, V.nar ? 1.5 : 2.25]]) { u.strokeStyle = c; u.lineWidth = w; u.stroke(); }
	}
	function chart(k, f, pl) {
		if (f <= 0) return;
		const t = k * (n - 1);
		const { nar } = V;
		const d = DX();
		const w = d * 0.68;
		const seen = [1, part(t, BAG - 1.2, BAG + 1), part(t, SEAT - 1.4, SEAT + 0.8)];
		u.save();
		u.globalAlpha = f;
		const { l, r } = V.C;
		const step5 = Y(0) - Y(5);
		const axisSize = nar ? 12 : 14;
		for (const v of [10]) {
			u.fillStyle = 'rgba(22,20,18,.14)';
			u.fillRect(l, Y(v), r - l, 1);
			word(nar ? `+${v} min` : `${v} min later`, r, Y(v) - 6, 450, axisSize, 'right', '#56534c');
		}
		// bars: one month each, colored by period
		for (let i = 0; i < n; i += 1) {
			const p = i < BAG ? 0 : i < SEAT ? 1 : 2;
			const start = [0, BAG - 1, SEAT - 0.8][p];
			const a = out(part(t, start + (i - [0, 17, 25][p]) * 0.12, start + 2.8 + (i - [0, 17, 25][p]) * 0.12));
			if (a <= 0) continue;
			const y0 = Y(0);
			const y1 = Y(DATA[i] * a);
			const x = X(i) - w / 2;
			u.fillStyle = fillOf(p);
			u.fillRect(x, y0, w, y1 - y0);
			if (bw()) { u.lineWidth = 1; u.strokeStyle = INK; u.strokeRect(x, y0, w, y1 - y0); }
		}
		u.fillStyle = INK;
		u.fillRect(l, Y(0), r - l, 1.25);
		const row = nar || d * (SEAT - BAG) < 72; // too narrow for names under the line
		const same = word(row ? 'Same' : 'Same as rivals', r, Y(0) + (nar ? 15 : 19), 450, axisSize, 'right', '#56534c');
		if (!nar && step5 > 40 && X(BAG) - X(6) > 128) {
			u.globalAlpha = f * part(t, 3, 6);
			['July 2024:', 'CrowdStrike outage', 'hit Delta hardest'].forEach((line, i) => word(line, X(6) + w / 2 + 8, Y(-5) - 24 + i * 17, 450, 13, 'left', '#56534c'));
			u.globalAlpha = f;
		}
		trail(-(V.box.l - V.C.l) / d + 0.05, pl.q - (pl.w * 0.36) / d);
		// What changed, and when: a hairline from the first month it touched. On a wide screen the name
		// sits right under the line; on a phone, in a row below the chart.
		const y = V.foot + 7;
		PERIODS.forEach((p, i) => {
			const a = seen[i];
			if (a <= 0) return;
			u.globalAlpha = f * a;
			const tone = i === 2 && !bw() ? p.color : INK;
			if (row || !i) {
				const left = i ? X(p.from) : l;
				if (i) { u.fillStyle = i === 2 && !bw() ? p.color : 'rgba(22,20,18,.45)'; u.fillRect(left, Y(0), 1, (y + 8 - Y(0)) * io(a)); }
				word(row ? p.short : p.name, left, y + (nar ? 22 : 26), 600, row ? 12 : 15, 'left', tone);
				word(p.brief, left, y + (nar ? 36 : 44), 400, row ? 12 : 14, 'left', '#56534c');
				return;
			}
			const at = X(p.from);
			const left = i === 2 ? X(25) + w / 2 + 7 : at + 8; // clear of February, which hangs below the line
			u.fillStyle = tone;
			u.fillRect(at, Y(0), 1, 42 * io(a));
			word(d * (SEAT - BAG) < 96 || left + 118 > r - same ? p.short : p.name, left, Y(0) + 20, 600, 14, 'left', tone);
			word(p.brief, left, Y(0) + 38, 400, 14, 'left', '#56534c');
		});
		u.restore();
	}

	// Night falls over the chart, and melts into the picture the letter left from.
	function dusk(P, sec, air) {
		if (air > 0) {
			sky({ l: 0, r: W, t: 0, b: H }, wind(sec), hour(P));
			if (air < 1) { u.save(); u.globalCompositeOperation = 'destination-in'; u.fillStyle = `rgba(0,0,0,${air})`; u.fillRect(0, 0, W, H); u.restore(); }
		}
		if (P > 0.78) {
			door ||= home?.(V.P, V.words);
			if (door) { u.save(); u.globalCompositeOperation = 'destination-over'; u.drawImage(door, 0, 0, W, H); u.restore(); }
		}
	}

	// ---------- one picture ----------
	let last = -1;
	function draw(P, sec = x) {
		if (!V || V.C.b - V.C.t < 40) return; // no window yet, or one too short to hold the sky
		last = P;
		for (const c of [o, u, g2]) { c.setTransform(D, 0, 0, D, 0, 0); c.clearRect(0, 0, W, H); }
		if (still) {
			num.textContent = '7.0';
			const e = pilot(1);
			onMid(() => { chart(1, 1, e); plane(e); });
			say3.forEach((s, i) => show(s, i === 2 ? 1 : 0));
			phone2.style.transform = `translate(${V.P.x}px,${V.P.y}px) scale(${1 / FINE})`;
			const back = $('back');
			if (back) back.style.cssText = `height:${V.end.s * 0.56}px;left:${V.end.x}px;top:${V.end.y}px`;
			return;
		}
		const p = flight(P);
		const k = part(p, ...DRAW);
		const dq = k * (n - 1);
		// Change the date and its explanation together at each policy boundary.
		const turns = [part(dq, 14.2, 17), part(dq, 22.4, 25)];
		const count = figure(dq).toFixed(1);
		if (num.textContent !== count) num.textContent = count;
		two.style.visibility = 'visible';
		under.style.visibility = 'visible';
		// the sky comes back as night falls, and melts into the picture the letter left from
		const gone = part(P, HOME[0], 0.768);
		const air = io(part(P, HOME[0], 0.775)) * (1 - io(part(P, 0.79, 0.85)));
		onTone?.(P > 0.768);
		dusk(P, sec, air);

		// words
		const sh = 1 - gone;
		show(say, sh);
		show(cap, sh);
		show(say3[0], sh * (1 - part(turns[0], 0, 0.5)));
		show(say3[1], sh * part(turns[0], 0.5, 1) * (1 - part(turns[1], 0, 0.5)));
		show(say3[2], sh * part(turns[1], 0.5, 1));
		const fi = io(part(P, 0.905, 0.943));
		show(fint, fi);
		fint.style.transform = `translateY(${(1 - out(fi)) * 14}px)`;

		// the letter and the plane
		const pl = pilot(k);
		mid.style.visibility = gone < 1 ? 'visible' : 'hidden';
		if (gone < 1) onMid(() => chart(k, 1 - gone, pl));
		if (P <= HOME[0]) onMid(() => plane(pl));
		else {
			// home: a climbing left turn, then it opens and comes down as a sheet of paper does
			const e = [pl.x, pl.y, pl.w / SCALE];
			const { end: T, nar } = V;
			const m = Math.min(W, H);
			const K = [
				[HOME[0], 0, ...e],
				[0.775, 9, Math.min(e[0] + W * 0.03, W * (nar ? 0.80 : 0.88)), e[1] - H * 0.035, e[2] * (nar ? 1.7 : 1.5)],
				[0.805, 20, lerp(e[0], T.x, nar ? 0.45 : 0.35), lerp(e[1], T.y, 0.55) - H * 0.03, m * (nar ? 1.05 : 0.95)],
				[0.838, 31, lerp(e[0], T.x, 0.85), T.y - H * 0.10, lerp(m * 0.95, T.s, 0.6)],
				[0.875, 43, T.x, T.y - H * 0.055, T.s * 1.06],
				[HOME[1], 54, T.x, T.y, T.s],
			];
			const Q = P;
			const [f, x, y, s] = soft((v) => glide(K, v), Q, HOME[0], HOME[1], 0.012);
			// Air resistance swings a falling sheet from side to side: it leans into each
			// swing, drops quickest in the middle of it, and the swings die away.
			const l = part(Q, 0.838, HOME[1]);
			const a = Math.PI * 3 * l;
			const fade = (1 - l) ** 1.4;
			const sway = Math.sin(a) * fade * io(part(l, 0, 0.12));
			const lean = Math.cos(a) * fade * io(part(l, 0, 0.12));
			put(o, pick(fb, f), x + sway * W * (nar ? 0.03 : 0.018), y - Math.abs(sway) * H * 0.012, s, lean * 0.075 - 0.026 * io(l));
		}
	}

	// ---------- moving from picture to picture ----------
	let x = STOPS[0];
	let stop = 0;
	let v = 0;
	let raf = 0;
	let was = 0;
	const got = [false, false, false];
	const inView = () => { const b = root.getBoundingClientRect(); return b.bottom > 0 && b.top < window.innerHeight && !document.hidden; };
	const paint = () => {
		const P = place(x);
		tickNo += 1;
		fresh = 0;
		if (!still) {
			const way = Math.sign(STOPS[stop] - x) || 1;
			const p = flight(P);
			if (P < HOME[0] + 0.01) ahead(fd, Math.round(part(p, ...DRAW) * 48), way, 8, V.pw / SCALE);
			if (P > 0.70) ahead(fb, Math.round(part(P, ...HOME) * 108), way, 14);
			tidy();
		}
		draw(P);
	};
	let told = null;
	const tell = () => { const s = x === STOPS[stop] ? stop : -1; if (s !== told) { told = s; onStop?.(s, stop); if (s >= 0 && got[2]) warm(); } };
	function tick(t) {
		raf = 0;
		if (dead || still || !V) return;
		const d = (PACE * cl(t - was, 0, 40)) / 1000;
		was = t;
		const goal = STOPS[stop];
		const left = goal - x;
		if (!left) return;
		const way = Math.sign(left);
		const act = STOPS.findIndex((s) => x < s) - 1;
		if (way > 0 && !got[cl(act, 0, 2)]) { v = 0; if (inView()) raf = requestAnimationFrame(tick); return; }
		// Pushed gently up to speed, braked gently to a stop. More pictures to go means more speed.
		const far = Math.abs(stop - (way > 0 ? act : act + 1));
		const top = far > 1 ? 2 : 1; // the same speed both ways
		const brake = Math.sqrt(2 * 1.5 * Math.abs(left)) + 0.04;
		v = v * way < 0 ? 0 : v;
		// Speed leans toward its goal instead of snapping to it, so starts are as soft as stops.
		v = way * Math.min(brake, Math.abs(v) + (top - Math.abs(v)) * (1 - Math.exp(-6 * d)) + 0.02 * d);
		x += v * d;
		if ((goal - x) * way <= 0.0005) { x = goal; v = 0; }
		paint();
		tell();
		if (x !== goal && inView()) raf = requestAnimationFrame(tick);
	}
	const wake = () => { if (!raf && !dead) { was = performance.now(); raf = requestAnimationFrame(tick); } };
	const goTo = (i) => {
		const next = cl(i, 0, LAST);
		if (next === stop) return;
		stop = next;
		told = null;
		tell();
		need(next);
		wake();
	};

	// A picture that scrolled out of sight halfway carries on when it is back.
	const scrolled = () => { if (x !== STOPS[stop]) wake(); };
	let fitting = 0;
	const resized = () => { if (dead || !root.isConnected) return; size(); open.forEach((v0) => v0.bmp?.close()); open.clear(); clearTimeout(fitting); fitting = setTimeout(() => Promise.all(fitAll()).then(() => { if (!dead && !still) warm(); }), 250); if (still) draw(0); else paint(); };
	const watch = new MutationObserver(() => { hatch = null; stamps.clear(); if (V) (still ? draw(0) : paint()); });
	watch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-edition'] });
	const ro = new ResizeObserver(() => { if (V && (root.clientWidth !== W || (!still && root.clientHeight !== H))) resized(); });
	ro.observe(root);
	window.addEventListener('scroll', scrolled, { passive: true });
	document.addEventListener('visibilitychange', scrolled);
	window.addEventListener('resize', resized);
	// Fonts that arrive late change how tall the words are, so everything is measured again.
	const lettered = () => { stamps.clear(); if (V) resized(); };
	document.fonts.addEventListener('loadingdone', lettered);

	// ---------- loading: the first page at once, then each scene while the one before it is on screen ----------
	const after = (ms) => new Promise((r) => { setTimeout(r, ms); });
	const load = (list) => Promise.all(list.filter(Boolean).map((i) => {
		if (i.ready) return i.ready;
		const url = `${dir}${i.name2}.webp`;
		const shown = (src) => new Promise((r) => { i.onload = r; i.onerror = r; i.src = src; });
		i.ready = fetch(url).then((a) => (a.ok ? a.blob() : Promise.reject(new Error(url)))).then((b) => {
			if (dead) return undefined;
			i.blob = b;
			i.url = URL.createObjectURL(b);
			return shown(i.url);
		}).catch(() => shown(url));
		return i.ready;
	}));
	// While a picture rests, whatever the next one needs goes to the graphics chip, one a frame.
	const rest = async () => {
		do await new Promise((r) => { setTimeout(() => requestAnimationFrame(r), 30); });
		while (!dead && frame.parentElement?.dataset.view === 'moving'); // never during the opening's own moves
	};
	let warmed = false;
	const warm = async () => {
		if (!got[2] || warmed) return;
		const show1 = [...sizes.values()].flat().map(([, b]) => b).filter(Boolean);
		for (const b of show1) {
			await rest();
			if (dead || x !== STOPS[stop]) return;
			if (!b.width) continue; // let go of by a resize in the meantime
			for (const c of [u, o]) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 0.004; c.drawImage(b, 0, 0, 2, 2); c.restore(); }
		}
		// The way home is rehearsed on a sheet nobody sees: the first time a graphics chip does it, it stops for a moment.
		const sheet = document.createElement('canvas');
		for (const P of [0.745, 0.755, 0.765, 0.785, 0.8, 0.82, 0.84, 0.86]) {
			await rest();
			if (dead || !V || x !== STOPS[stop]) return;
			if (sheet.width !== under.width || sheet.height !== under.height) { sheet.width = under.width; sheet.height = under.height; }
			const keep = u;
			u = sheet.getContext('2d');
			u.imageSmoothingQuality = 'high';
			u.setTransform(D, 0, 0, D, 0, 0);
			u.clearRect(0, 0, W, H);
			dusk(P, 9, P > 0.86 ? 0 : 0.5 + P / 2.1);
			u = keep;
			o.save(); o.globalAlpha = 0.004; o.drawImage(sheet, 0, 0, 2, 2); o.restore();
		}
		sheet.width = 0;
		await rest();
		if (dead || !V || x !== STOPS[stop]) return;
		onMid(() => { u.setTransform(D, 0, 0, D, 0, 0); chart(1, 1, pilot(1)); u.setTransform(1, 0, 0, 1, 0, 0); u.clearRect(0, 0, mid.width, mid.height); });
		paint();
		warmed = true;
	};
	const begin = async () => {
		await Promise.all([Promise.race([document.fonts.ready, after(1200)]), load([fd[18], fd[17]])]);
		if (dead) return;
		size();
		if (still) draw(0); else paint();
		tell();
		if (still) { await load([wisp, decks[3], moon, fd[48]]); if (!dead) draw(0); return; }
	};
	const begun = begin();
	// The chart's planes, for the first two presses.
	let study = null;
	const loadStudy = () => (study ||= begun.then(() => (still || dead ? undefined : load(fd))).then(() => { got[0] = got[1] = true; }));
	// The evening sky and the letter unfolding, for the way home.
	let evening = null;
	const loadEvening = () => (evening ||= loadStudy().then(async () => {
		if (still || dead) return;
		await Promise.all([load([...fb, wisp, ...decks.slice(1), moon]), homeReady?.()]);
		if (dead) return;
		await Promise.all([wisp, ...decks.slice(1)].map(fit));
		if (dead) return;
		door ||= home?.(V.P, V.words);
		got[2] = true;
		root.dataset.loaded = 'true';
		warm();
	}));
	// Always one scene ahead of the visitor, and never more.
	const need = (i) => { loadStudy(); if (i >= 1) loadEvening(); };

	return {
		goTo,
		need,
		// Where the airliner rests on the chart, so the opening can land it there.
		landing() {
			if (!V) return null;
			const e = pilot(part(flight(place(STOPS[0])), ...DRAW));
			return { x: e.x, y: e.y, s: e.w / SCALE, rot: (-(e.up - nose(Math.round(e.k * 48))) * Math.PI) / 180 };
		},
		at(i) { x = STOPS[i]; stop = i; v = 0; told = null; if (V) paint(); tell(); },
		measure: () => { if (!dead) resized(); },
		state: () => ({ x, stop, place: last, got: [...got] }),
		destroy() {
			dead = true;
			for (const [, v0] of open) v0.bmp?.close();
			open.clear();
			for (const [, list] of sizes) list.forEach(([, b]) => b?.close());
			sizes.clear();
			for (const i of [...fb, ...fd, ...decks, wisp, moon]) if (i?.url) URL.revokeObjectURL(i.url);
			clearTimeout(fitting);
			cancelAnimationFrame(raf);
			two.style.cssText = '';
			watch.disconnect();
			ro.disconnect();
			window.removeEventListener('scroll', scrolled);
			document.removeEventListener('visibilitychange', scrolled);
			window.removeEventListener('resize', resized);
			document.fonts.removeEventListener('loadingdone', lettered);
		},
	};
}
