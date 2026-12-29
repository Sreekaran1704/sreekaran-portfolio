// The front page's moving picture. A letter from Lettersplus folds into a paper
// plane, tears through the page and becomes a real plane that flies the
// Southwest study, from sunrise to night, until the letter comes home a year on.
//
// It moves like a stack of pictures: one press of a button, one picture, then it
// waits. Scrolling is left alone. Every frame was rendered in
// Blender with one sun and one moon, so light and shadow agree all the way through.
import BOX from '../data/filmFrames.json';
import study from '../data/southwestMonthly.json';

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

// ---------- the tear: the same ragged outline the Blender scene was cut from ----------
let seed = 7;
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const N = 150;
const rough = [];
{
	const a = [0, 1, 2, 3, 4].map(() => rnd() * 6.28);
	let j = 0;
	for (let i = 0; i < N; i += 1) {
		const t = (i / N) * 2 * Math.PI;
		j = j * 0.55 + (rnd() - 0.5) * 0.09;
		rough.push(1 + 0.13 * Math.sin(3 * t + a[0]) + 0.09 * Math.sin(5 * t + a[1]) + 0.05 * Math.sin(9 * t + a[2]) + j);
	}
}
const TEARS = 10;
const scraps = Array.from({ length: 16 }, (_, i) => {
	const a = rnd() * 6.28;
	const v = 0.7 + rnd() * 1.5;
	return { x: Math.cos(a) * v, y: Math.sin(a) * v - 0.9, s: 0.16 + rnd() * 0.22, w: (rnd() - 0.5) * 9, f: 1.2 + rnd() * 2.2, front: rnd() < 0.35, row: i % 8 };
});

// ---------- the story, as places from 0 to 1 ----------
const PUNCH = 0.385;
const THRU = [0.44, 0.575];
const GO = [0.635, 0.71];
const DRAW = [0.71, 0.93];
const HOME = [0.745, 0.915];
const END = 0.725;
const flight = (P) => (P < 0.1 ? 0.05 * part(P, 0.012, 0.1) : P < END ? lerp(0.05, 0.93, (P - 0.1) / (END - 0.1)) : 0.93);
// [second, place]. The pictures wait at STOPS.
const FILM = [[0, 0.012], [0.3, 0.11], [0.95, 0.25], [1.35, 0.335], [1.6, 0.365], [2, 0.445], [2.45, 0.5], [2.9, 0.545], [3.4, 0.585], [4, 0.6266], [5.2, 0.6665], [6.7, 0.725], [7, 0.738], [7.6, 0.785], [8.2, 0.848], [8.9, 0.918], [9.4, 0.955]];
const STOPS = [0, 4, 5.2, 7, 9.4];
const LAST = STOPS.length - 1;
const place = (t) => {
	// Smoothed between stops, exact on them, so every picture rests where it should.
	const i = Math.max(0, STOPS.findIndex((s) => t < s) - 1);
	if (t >= STOPS[LAST]) return FILM[FILM.length - 1][1];
	return soft((q) => glide(FILM, q), cl(t, 0, STOPS[LAST]), STOPS[i], STOPS[i + 1], 0.32)[0];
};
// The clouds keep the story's own clock, so they start, slow and stop together with everything else.
const wind = (t) => 0.4 + 0.21 * t;
// Hour of the story: 0 sunrise, 1 afternoon, 2 sunset, 3 night. The same table lit the frames.
const HOURS = [[0.338, 0], [0.6266, 0.14], [0.6665, 1], [0.725, 1.96], [0.745, 2], [0.8, 3]];
const hour = (P) => {
	if (P <= HOURS[0][0]) return 0;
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
const HIGH = 16.4;
const path = (q) => 1.5 + 1.9 * io(part(q, BAG, BAG + 4)) + 3.6 * io(part(q, SEAT, SEAT + 5));
// Nose angle each cruise frame was rendered at, so only the difference is turned here.
const nose = (i) => { const q = (i / 48) * 32 + 2.6; return Math.min(12, (Math.atan2((path(q + 1.44) - path(q - 0.36)) * 17, 54) * 180 / Math.PI) * 0.8); };
const PERIODS = [
	{ from: -0.4, to: BAG, color: '#1a5aa6', name: 'Before the changes', short: 'Before', when: 'January 2024 to May 2025', brief: 'from Jan 2024' },
	{ from: BAG, to: SEAT, color: '#d98a00', name: 'Bag fees', short: 'Bag fees', when: 'from May 2025', brief: 'May 2025' },
	{ from: SEAT, to: n - 0.6, color: '#a33d05', name: 'Assigned seats', short: 'Seats', when: 'from January 2026', brief: 'Jan 2026' },
];
const INK = '#161412';
const CREAM = '#fbf6ea';

// ---------- where the window sits inside the app's screen ----------
const WIN = { l: 194 / 1272, r: 1107 / 1272, t: 427 / 2670, b: 1783 / 2670, e: 0.362 };
const PHONE = 1272 / 2670;
const FINE = 2; // the last phone is laid out this much larger, so one painting serves both far and near

export function mountFilm(root, { onStop, onReady } = {}) {
	const $ = (name) => root.querySelector(`[data-film="${name}"]`);
	const [page, phone, two, say, cap, fin, fint, phone2, date, slot, lines] = ['page', 'phone', 'two', 'say', 'cap', 'fin', 'fint', 'phone2', 'date', 'slot', 'line'].map($);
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
	let cx = 0;
	let cy = 0;
	let base = 0;

	// ---------- pictures ----------
	const small = window.innerWidth <= 760;
	const dir = SRC + (small ? 's/' : 'l/');
	const picture = (name) => { const i = new Image(); i.decoding = 'async'; i.name2 = name; i.box = BOX[name]; return i; };
	const series = (p) => { const L = []; for (const k of Object.keys(BOX)) if (k[0] === p) L[Number(k.slice(1))] = picture(k); return L; };
	const fa = series('A');
	const fb = series('S');
	const fd = series('d');
	const tears = Array.from({ length: TEARS }, (_, i) => picture(`t${String(i).padStart(2, '0')}`));
	const decks = [0, 1, 2, 3].map((i) => picture(`deck${i}`));
	const wisp = picture('wisp');
	const moon = picture('moon');
	const bits = picture('scraps');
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
	const keepOpen = new Set([...tears, bits]);
	const tidy = () => { for (const [img, v0] of open) if (!keepOpen.has(img) && tickNo - v0.at > 40) { v0.bmp?.close(); open.delete(img); } };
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
		H = still ? page.clientHeight : root.clientHeight;
		// Sharp, but never more dots than a graphics chip can move sixty times a second.
		D = Math.min(2, window.devicePixelRatio || 1, Math.max(1, Math.sqrt(6.5e6 / (W * H))));
		for (const c of [under, over, mid]) { c.width = Math.round(W * D); c.height = Math.round(H * D); }
		for (const c of [u, o, g2]) c.imageSmoothingQuality = 'high';
		const keep = page.style.transform;
		page.style.transform = 'none';
		phone.style.transform = '';
		const a = page.getBoundingClientRect();
		const b = phone.getBoundingClientRect();
		const q = slot.getBoundingClientRect();
		page.style.transform = keep;
		const nar = W <= 760;
		const fw = Math.min(1176, W - (nar ? 40 : 200));
		const fl = (W - fw) / 2;
		const x0 = b.left - a.left;
		const y0 = b.top - a.top;
		V = { nar, fl, fw, dy: q.top - a.top + q.height / 2, ph: { x: x0 + b.width / 2, y: y0 + b.height * 0.5, w: b.width } };
		cx = x0 + b.width * (WIN.l + WIN.r) / 2;
		cy = y0 + b.height * WIN.e;
		base = b.width * 0.47;
		// The printed photograph that holds the chart, with its dates on the paper below it.
		const axis = 46;
		const low = nar ? 70 : 0; // room for the buttons on a phone
		cap.style.width = `${nar ? W - 24 : fw}px`;
		const ch = cap.offsetHeight;
		const sb = say.offsetTop + say.offsetHeight;
		V.C = nar ? { l: 12, r: W - 12, t: sb + 10, b: H - ch - axis - low } : { l: fl, r: fl + fw, t: Math.max(sb + 18, H - 900), b: H - ch - axis - 32 - low };
		cap.style.cssText = `left:${V.C.l}px;width:${V.C.r - V.C.l}px;top:${V.C.b + axis + 4}px`;
		frame.style.setProperty('--mid', `${Math.round((V.C.t + V.C.b) / 2)}px`);
		V.pw = nar ? 74 : 190;
		V.box = { l: V.C.l + (nar ? 14 : 34), r: V.C.r - (nar ? 76 : 178), t: V.C.t + (nar ? (V.C.b - V.C.t < 170 ? 46 : 60) : 40), b: V.C.b - (nar ? 10 : 14) };
		// The last page: the phone, its window, and the letter in front of it.
		const top = nar ? fint.offsetTop + fint.offsetHeight + 16 + (fint.offsetParent === fin ? 0 : fint.offsetParent.offsetTop) : 0;
		const hp = nar ? H - top - 80 : Math.min(660, H - 96 - low);
		const wp = hp * PHONE;
		const px = nar ? W / 2 : fl + fw * 0.745;
		const py = nar ? top + hp / 2 : H * 0.53;
		V.P = { x: px - wp / 2, y: py - hp / 2, w: wp, h: hp };
		phone2.style.width = `${wp * FINE}px`;
		phone2.style.height = `${hp * FINE}px`;
		V.E = { l: V.P.x + wp * WIN.l, r: V.P.x + wp * WIN.r, t: V.P.y + hp * WIN.t, b: V.P.y + hp * WIN.b };
		const lh = Math.min(hp * (nar ? 0.8 : 0.66), (nar ? W - 56 : fw * (fw < 800 ? 0.36 : 0.4)) * 1.4);
		V.end = { x: px - (nar ? 0 : wp * (fw < 800 ? 0.06 : 0.30)), y: py + hp * (nar ? 0.06 : 0.09), s: lh / 0.56 };
	}

	// ---------- the letter and plane, on their way out: [place, frame, x, y, size] ----------
	function route(p) {
		const h = V.ph;
		const z = (h.w * 0.86) / 0.4;
		const m = Math.min(W, H);
		const { nar } = V;
		const fx = nar ? W * 0.44 : W * 0.45;
		return glide([
			[0.05, 0, h.x, h.y, z],
			[0.10, 3, lerp(h.x, fx, 0.10), h.y - H * 0.015, z * 1.18],
			[0.18, 16, lerp(h.x, fx, 0.72), H * (nar ? 0.56 : 0.55), m * (nar ? 1.4 : 1.2)],
			[0.255, 29, fx, H * (nar ? 0.60 : 0.58), m * (nar ? 1.4 : 1.2)],
			[0.325, 42, lerp(fx, cx, 0.42), lerp(H * 0.62, cy, 0.22), m * (nar ? 0.9 : 0.72)],
			[0.385, 51, cx, cy, base * 2.2],
			[0.43, 53, cx + W * 0.004, cy - H * 0.008, base * 1.6],
			[0.50, 58, cx + W * 0.012, cy - H * 0.004, m * (nar ? 0.74 : 0.66)],
			[0.635, 73, cx, cy + H * (nar ? 0.05 : 0.07), m * (nar ? 1.5 : 1.2)],
		], p);
	}
	const point = (i, R) => { const j = ((i % N) + N) % N; const t = (j / N) * 2 * Math.PI; return [R * rough[j] * 1.12 * Math.cos(t), R * rough[j] * 0.92 * Math.sin(t)]; };
	// Scraps leave with the plane's push, then gravity and drag take them.
	function shreds(c, p, front) {
		const t = part(p, PUNCH, 0.60);
		if (t <= 0 || t >= 1 || !drawable(bits)) return;
		const cell = bits.naturalWidth / 12;
		const face = open.get(bits)?.bmp || bits;
		for (const s of scraps) if (s.front === front) {
			const drag = (1 - Math.exp(-2.2 * t)) / 2.2;
			const x = cx + base * (s.x * drag * 4.6 + Math.sin(t * s.f * 5) * 0.16 * t);
			const y = cy + base * (s.y * drag * 3.6 + 6.4 * (t - drag));
			const z = base * s.s * 1.9 * (front ? 1 + t * 1.2 : 1 - t * 0.4);
			const turn = Math.floor(((t * s.f * 12) % 12 + 12) % 12);
			c.save();
			c.translate(x, y);
			c.rotate(s.w * drag);
			c.globalAlpha = 1 - part(t, 0.82, 1);
			c.drawImage(face, turn * cell, s.row * cell, cell, cell, -z / 2, -z / 2, z, z);
			c.restore();
		}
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
	const sans = (w, z) => `${w} ${z}px "Merriweather Sans", sans-serif`;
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
	// Labels in the sky are cut from paper, so they read the same at dawn and at dusk.
	function chip(s, x, y, { al = 'left', w = 600, z = 13, a = 1, dot } = {}) {
		if (a <= 0) return;
		u.save();
		u.globalAlpha *= a;
		u.font = sans(w, z);
		const pad = z * 0.55;
		const lead = dot ? z * 1.05 : 0;
		const ww = u.measureText(s).width + pad * 2 + lead;
		const hh = z * 1.75;
		const l = al === 'right' ? x - ww : al === 'center' ? x - ww / 2 : x;
		u.translate(Math.round((l - 8) * D) / D, Math.round((y - hh / 2 - 8) * D) / D);
		stamp(`chip|${s}|${w}|${z}|${dot}`, ww + 16, hh + 16, () => {
			u.shadowColor = 'rgba(26,16,6,.35)';
			u.shadowBlur = 3 * D;
			u.shadowOffsetY = 1 * D;
			u.fillStyle = CREAM;
			u.fillRect(8, 8, ww, hh);
			u.shadowColor = 'transparent';
			if (dot) { u.fillStyle = dot; u.fillRect(8 + pad, 8 + hh / 2 - z * 0.36, z * 0.72, z * 0.72); }
			u.textBaseline = 'middle';
			word(s, 8 + pad + lead, 8 + hh / 2 + 0.5, w, z);
		});
		u.restore();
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
		put(c, fd[i], x, y, w / SCALE, (-(p.up - nose(i)) * Math.PI) / 180);
	}
	function trail(q0, q1) {
		const M = Math.max(2, Math.ceil((q1 - q0) * 5));
		const big = V.nar ? 0.5 : 0.9;
		const edge = (s, g) => {
			u.beginPath();
			for (let z = 0; z <= 1; z += 1) for (let i = 0; i <= M; i += 1) {
				const j = z ? M - i : i;
				const q = lerp(q0, q1, j / M);
				const old = Math.min(1, (q1 - q) / 9);
				const h = (1.6 + g * old * (1 + 0.16 * Math.sin(q * 3.1 + z * 2) + 0.10 * Math.sin(q * 7.3 + z))) * big;
				u[z || i ? 'lineTo' : 'moveTo'](X(q), Y(path(q)) + (z ? h : -h));
			}
			u.closePath();
			u.fillStyle = s;
			u.fill();
		};
		edge('#ffffff47', 11);
		edge('#ffffff80', 7);
		edge('#fffdf8', 3.4);
	}
	function chart(k, f, pl) {
		if (f <= 0) return;
		const t = k * (n - 1);
		const { nar } = V;
		const d = DX();
		const w = d * 0.64;
		const seen = [1, part(t, BAG - 1.2, BAG + 1), part(t, SEAT - 1.4, SEAT + 0.8)];
		u.save();
		u.globalAlpha = f;
		// how to read it: up is later, the line is level with the rivals
		const step5 = Y(0) - Y(5);
		for (const v of [5, 10]) {
			u.strokeStyle = 'rgba(255,255,255,.62)';
			u.lineWidth = 1;
			u.beginPath();
			u.moveTo(V.C.l + 1, Y(v));
			u.lineTo(V.C.r - 1, Y(v));
			u.stroke();
			if (v === 10 || step5 > 24) chip(nar ? `${v} min` : `${v} min later`, V.C.r - (nar ? 5 : 10), Y(v), { al: 'right', z: nar ? 11 : 13 });
		}
		// bars: one month each, colored by period
		for (let i = 0; i < n; i += 1) {
			const p = i < BAG ? 0 : i < SEAT ? 1 : 2;
			const start = [0, BAG - 1, SEAT - 0.8][p];
			const a = out(part(t, start + (i - [0, 17, 25][p]) * 0.12, start + 2.8 + (i - [0, 17, 25][p]) * 0.12));
			if (a <= 0) continue;
			const y0 = Y(0);
			const y1 = Y(DATA[i] * a);
			const r = Math.min(3, w / 4, Math.abs(y1 - y0) / 2);
			const x = X(i) - w / 2;
			u.beginPath();
			if (y1 < y0) u.roundRect(x, y1, w, y0 - y1, [r, r, 0, 0]);
			else u.roundRect(x, y0, w, y1 - y0, [0, 0, r, r]);
			u.lineWidth = nar ? 1.5 : 2.5;
			u.strokeStyle = CREAM;
			u.stroke();
			u.fillStyle = fillOf(p);
			u.fill();
			if (bw()) { u.lineWidth = 1; u.strokeStyle = INK; u.stroke(); }
		}
		u.strokeStyle = CREAM;
		u.lineWidth = 4;
		u.beginPath(); u.moveTo(V.C.l + 1, Y(0)); u.lineTo(V.C.r - 1, Y(0)); u.stroke();
		u.strokeStyle = INK;
		u.lineWidth = 2;
		u.beginPath(); u.moveTo(V.C.l + 1, Y(0)); u.lineTo(V.C.r - 1, Y(0)); u.stroke();
		chip(nar ? 'Same' : 'Same as rivals', V.C.r - (nar ? 5 : 10), Y(0), { al: 'right', z: nar ? 11 : 13, w: 700 });
		if (!nar) chip('5 min earlier', V.C.r - 10, Y(-5), { al: 'right' });
		// the day each thing changed
		const tight = d * (SEAT - BAG) < 190;
		const snug = !nar && d * (SEAT - BAG) < 135; // a tablet held upright
		for (const [at, a, label] of [[BAG, part(t, BAG - 0.6, BAG + 0.8), tight ? 'Bag fees' : 'Bag fees begin'], [SEAT, part(t, SEAT - 0.8, SEAT + 0.6), nar || snug ? 'Seats' : tight ? 'Assigned seats' : 'Assigned seats begin']]) if (a > 0) {
			const y = lerp(Y(0), (nar ? V.C.t + 18 : V.box.t - 6), io(a));
			u.save();
			u.globalAlpha = f * a;
			u.strokeStyle = CREAM; u.lineWidth = 4; u.beginPath(); u.moveTo(X(at), Y(0)); u.lineTo(X(at), y); u.stroke();
			u.strokeStyle = INK; u.lineWidth = 1.75; u.beginPath(); u.moveTo(X(at), Y(0)); u.lineTo(X(at), y); u.stroke();
			u.restore();
			chip(label, X(at) - (nar ? 0 : 6), y, { al: nar ? 'center' : 'right', w: 700, z: nar ? 11 : 14, a });
		}
		if (!nar) chip('July 2024: the CrowdStrike outage hit Delta hardest', X(6) + w / 2 + 8, Y(-5.4), { z: 12.5, a: part(t, 3, 6) });
		trail(-(V.box.l - V.C.l) / d + 0.05, pl.q - (pl.w * 0.36) / d);
		// each period's average, cut out like the headline number of a front page
		const shrink = nar ? cl((V.box.b - V.box.t) / 130, 0.68, 1) : 1;
		const big = (s, x, y, z0, p, a, tail) => {
			if (a <= 0) return;
			const z = z0 * shrink;
			const e = out(a);
			u.save();
			u.globalAlpha = f * Math.min(1, a * 1.6);
			u.translate(x, y + (1 - e) * z * 0.22);
			const font = `800 ${z}px Merriweather, serif`;
			u.font = font;
			const ww = u.measureText(s).width;
			const m = z * 0.3;
			u.translate(-m, -z - m);
			stamp(`big|${s}|${z}`, ww + m * 2, z * 1.3 + m * 2, () => {
				u.translate(m, z + m);
				u.font = font;
				u.textAlign = 'left';
				u.lineJoin = 'round';
				u.strokeStyle = CREAM;
				u.lineWidth = z * 0.17;
				u.shadowColor = '#1a100666';
				u.shadowBlur = z * 0.12 * D;
				u.shadowOffsetY = z * 0.05 * D;
				u.strokeText(s, 0, 0);
				u.shadowColor = 'transparent';
				u.fillStyle = bw() ? INK : [PERIODS[0].color, '#8a5200', PERIODS[2].color][p];
				u.fillText(s, 0, 0);
			});
			u.restore();
			if (tail) chip(tail, x + ww + z * 0.16, y - z * 0.30, { z: nar ? 11 : 14, w: 700, a });
		};
		big('1.5', X(0) - w / 2 + 4, Y(nar ? 7.2 : 6.2), nar ? 30 : 54, 0, part(t, 1.5, 5), nar ? 'min later' : 'min later on average');
		big('3.4', X(BAG) + (nar ? 4 : 16), Y(nar ? 9.4 : 8.6), nar ? 34 : 64, 1, part(t, BAG + 0.6, BAG + 3), nar || tight ? '' : 'min');
		big('7.0', X(SEAT) + (nar ? 5 : 18), Y(nar ? 11.7 : 12.4), nar ? 46 : 92, 2, part(t, SEAT + 0.6, SEAT + 3.4), nar ? '' : 'min');
		// dates, on the paper under the picture, in the same colors as the bars
		const y = V.C.b + 7;
		PERIODS.forEach((p, i) => {
			const a = seen[i];
			if (a <= 0) return;
			const l = i ? X(p.from) + 2 : V.C.l;
			const r = i === 2 ? V.C.r : X(p.to) - 2;
			u.globalAlpha = f * a;
			u.fillStyle = fillOf(i);
			u.fillRect(l, y, (r - l) * io(a), 6);
			if (bw()) { u.strokeStyle = INK; u.lineWidth = 1; u.strokeRect(l + 0.5, y + 0.5, (r - l) * io(a) - 1, 5); }
			word(nar ? p.short : p.name, l, y + (nar ? 20 : 23), 700, W < 350 ? 10.5 : nar ? 12 : 14.5);
			const lw = u.measureText(p.name).width;
			if (nar) word(p.brief, l, y + 33, 400, W < 350 ? 10 : 11, 'left', '#474b51');
			else if (snug) word(p.brief, l, y + 39, 400, 13, 'left', '#474b51');
			else if (r - l > lw + 190 || (i === 0 && r - l > lw + 185)) word(p.when, l + lw + 9, y + 23, 400, 13.5, 'left', '#474b51');
			else word(p.when, l, y + 39, 400, 13, 'left', '#474b51');
		});
		u.restore();
	}

	// ---------- the dates ----------
	const long = (t) => new Date(t).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
	const month = (i) => new Date(2024, i, 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
	const names = [long(Date.now()), month(0), month(16), month(24)];
	const later = long(new Date(2027, 11, 26));

	// Before it tears, the page already wears its cutting path, with the hole out of sight.
	// Putting one on for the first time takes a moment, and that moment was the punch.
	const uncut = () => `path(evenodd,'M-9 -999H${W + 9}V${H + 9}H-9ZM-6 -900L-2 -897L-5 -893Z')`;

	// ---------- one picture ----------
	let last = -1;
	function draw(P, sec = x) {
		if (!V || V.C.b - V.C.t < 40) return; // no window yet, or one too short to hold the sky
		last = P;
		for (const c of [o, u, g2]) { c.setTransform(D, 0, 0, D, 0, 0); c.clearRect(0, 0, W, H); }
		if (still) {
			put(o, fa[0], V.ph.x, V.ph.y, (V.ph.w * 0.86) / 0.4);
			date.style.opacity = 0; // the masthead already carries today's date
			sky(V.C, 0.5, 1.96);
			const e = pilot(1);
			onMid(() => { chart(1, 1, e); plane(e); });
			say3.forEach((s, i) => show(s, i === 2 ? 1 : 0));
			phone2.style.transform = `translate(${V.P.x}px,${V.P.y}px) scale(${1 / FINE})`;
			const back = $('back');
			if (back) back.style.cssText = `height:${V.end.s * 0.56}px;left:${V.end.x}px;top:${V.end.y}px`;
			return;
		}
		const p = flight(P);
		const thru = part(p, ...THRU);
		const tz = io(thru);
		const z = 1 + thru ** 2.3 * (V.nar ? 17 : 19);
		const open = p < PUNCH ? 0 : lerp(0.28, 1, out(part(p, PUNCH, PUNCH + 0.028)));
		const R = base * 0.95 * open;
		const on = thru < 1;
		const k = part(p, ...DRAW);
		const dx = (W / 2 - cx) * tz;
		const dy = (H / 2 - cy) * tz;

		// the date runs through the whole story
		const dq = k * (n - 1);
		const turn = [part(P, 0.02, 0.105), part(dq, 14.2, 17), part(dq, 22.4, 25)];
		let di = 0;
		let dc = 0;
		turn.forEach((c, i) => { if (c >= 0.5) di = i + 1; if (c > 0 && c < 1) dc = c; });
		const dv = dc ? 1 - Math.abs(dc - 0.5) * 2 : 0;
		const text = P > 0.85 ? later : names[di];
		if (date.textContent !== text) date.textContent = text;
		date.style.transform = `translateY(${lerp(V.dy, V.nar ? 26 : 32, tz) + (dc < 0.5 ? -1 : 1) * dv * 13}px) translateY(-50%)`;
		// The masthead already carries today's date, so none shows until the story goes back.
		date.style.opacity = di === 0 ? 0 : (1 - part(thru, 0.02, 0.16) + part(p, 0.655, 0.70) - part(P, 0.752, 0.766) + part(P, 0.866, 0.882)) * (1 - dv);

		// the front page, torn open and flown through
		// Once flown through, it stays where it is, unseen and at its own size. If it were taken away,
		// the browser would paint it again on the way back at twenty times the size, run out of
		// room, and show it with pieces missing.
		page.style.opacity = on ? '' : 0.002;
		page.inert = !on;
		// Both wait behind the front page from the first move, so nothing has to be built as it tears.
		two.style.visibility = P > 0.02 ? 'visible' : 'hidden';
		under.style.visibility = P > 0.02 ? 'visible' : 'hidden';
		page.style.transformOrigin = `${cx}px ${cy}px`;
		page.style.transform = on && z > 1 ? `translate(${dx}px,${dy}px) scale(${z})` : 'none';
		if (R && on) {
			let d = `M-9 -999H${W + 9}V${H + 9}H-9Z`;
			for (let i = 0; i < N; i += 1) { const q = point(i, R); d += `${i ? 'L' : 'M'}${(cx + q[0]).toFixed(1)} ${(cy + q[1]).toFixed(1)}`; }
			page.style.clipPath = `path(evenodd,'${d}Z')`;
			const img = tears[cl(Math.floor(part(p, PUNCH, PUNCH + 0.12) * TEARS), 0, TEARS - 1)];
			put(o, img, cx + dx, cy + dy, 3.4 * R * z);
		} else page.style.clipPath = uncut();

		// the sky settles into its frame, and later into the app's window
		const go = io(part(p, ...GO));
		const gone = part(P, HOME[0], 0.768);
		const w1 = io(part(P, 0.752, 0.795));
		const w2 = io(part(P, 0.79, 0.862));
		let q = V.C;
		if (go < 1) { q = mix({ l: 0, r: W, t: 0, b: H }, V.C, go); q.t = lerp(0, V.C.t, io(part(go, 0, 0.6))); }
		const E = V.E;
		const ew = E.r - E.l;
		const eh = E.b - E.t;
		const z0 = Math.max(W / ew, H / eh) * 1.12;
		let z2 = 1;
		if (w1) {
			z2 = Math.exp(lerp(Math.log(z0), 0, w2));
			const j = (z2 - 1) / (z0 - 1);
			const x = lerp((E.l + E.r) / 2, W / 2, j);
			const y = lerp((E.t + E.b) / 2, H / 2, j);
			q = mix(V.C, { l: x - (ew * z2) / 2, r: x + (ew * z2) / 2, t: y - (eh * z2) / 2, b: y + (eh * z2) / 2 }, w1);
		}
		const tau = hour(P);
		if (P > 0.27) {
			sky(q, wind(sec), tau);
			const edge = part(go, 0.6, 1) * (1 - part(w1, 0, 0.3));
			if (edge > 0) { u.save(); u.globalAlpha = edge; u.strokeStyle = INK; u.lineWidth = 1.5; u.strokeRect(q.l, q.t, q.r - q.l, q.b - q.t); u.restore(); }
		}
		// The window's bars, the branches and the book fade in over the sky. Arriving all in one
		// picture, they looked like a skip. Until the sky fills the page they wait where they will be.
		show(phone2, P > 0.6 ? Math.max(0.002, io(part(P, 0.774, 0.8))) : 0);
		const zp = w1 ? z2 : z0;
		const set = w1 < 1;
		const px = set ? W / 2 : (q.l + q.r) / 2;
		const py = set ? (H - eh * zp) / 2 : q.t;
		// Until it is wanted it waits at its own size: painted at six times that, it took the room the page needs.
		phone2.style.transform = P < 0.765 ? `translate(${V.P.x}px,${V.P.y}px) scale(${1 / FINE})` : `translate(${px - ((V.P.w * (WIN.l + WIN.r)) / 2) * zp}px,${py - V.P.h * WIN.t * zp}px) scale(${zp / FINE})`;

		// words
		const sh = part(p, 0.68, 0.71) * (1 - gone);
		show(say, sh);
		show(cap, sh);
		const turns = [part(dq, 14.6, 16.2), part(dq, 22.6, 24.2)];
		show(say3[0], sh * (1 - part(turns[0], 0, 0.5)));
		show(say3[1], sh * part(turns[0], 0.5, 1) * (1 - part(turns[1], 0, 0.5)));
		show(say3[2], sh * part(turns[1], 0.5, 1));
		lines.style.opacity = part(p, 0.66, 0.71);
		const fi = part(P, 0.89, 0.935);
		show(fint, fi);
		fint.style.transform = `translateY(${(1 - out(fi)) * 14}px)`;

		// the letter and the plane
		const pl = pilot(k);
		const charted = (k > 0 || go > 0.6) && gone < 1;
		mid.style.visibility = charted || (go >= 1 && P <= HOME[0]) ? 'visible' : 'hidden';
		if (charted) onMid(() => chart(k, part(go, 0.6, 1) * (1 - gone), pl));
		if (p < GO[0]) {
			const [f, x, y, s] = p < 0.05 ? route(0.05) : soft(route, p, 0.05, 0.635, 0.03);
			shreds(u, p, false);
			put(p < PUNCH + 0.012 ? o : u, pick(fa, f), x + dx, y + dy, s);
			shreds(o, p, true);
		} else if (P <= HOME[0]) {
			const a = route(1);
			if (go < 1) put(u, pick(fa, lerp(73, 90, Math.min(1, go * 1.3))), lerp(a[1] + dx, pl.x, go), lerp(a[2] + dy, pl.y, go), lerp(a[3], pl.w / SCALE, go));
			else onMid(() => plane(pl));
		} else {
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
	let x = 0;
	let stop = 0;
	let v = 0;
	let raf = 0;
	let was = 0;
	let frozen = false;
	const got = [false, false, false, false];
	const pinTop = () => { const nav = document.querySelector('.np-sections'); const s = nav && getComputedStyle(nav); return s && s.position === 'sticky' ? nav.offsetHeight : 0; };
	const inView = () => { const b = root.getBoundingClientRect(); return b.bottom > 0 && b.top < window.innerHeight && !document.hidden; };
	const paint = () => {
		const P = place(x);
		tickNo += 1;
		fresh = 0;
		if (!still) {
			const way = Math.sign(STOPS[stop] - x) || 1;
			const p = flight(P);
			if (p < GO[1] + 0.06) ahead(fa, Math.round((p < GO[0] ? route(Math.max(p, 0.05))[0] : lerp(73, 90, Math.min(1, io(part(p, ...GO)) * 1.3))) * 2), way, 14);
			if (p > 0.6 && P < HOME[0] + 0.01) ahead(fd, Math.round(part(p, ...DRAW) * 48), way, 8, V.pw / SCALE);
			if (P > 0.70) ahead(fb, Math.round(part(P, ...HOME) * 108), way, 14);
			tidy();
		}
		draw(P);
	};
	let told = null;
	const tell = () => { const s = x === STOPS[stop] ? stop : -1; if (s !== told) { told = s; onStop?.(s, stop); } };
	function tick(t) {
		raf = 0;
		if (dead || frozen || still || turning || !V) return;
		const d = cl(t - was, 0, 40) / 1000;
		was = t;
		const goal = STOPS[stop];
		const left = goal - x;
		if (!left) return;
		const way = Math.sign(left);
		const act = STOPS.findIndex((s) => x < s) - 1;
		if (way > 0 && !got[cl(act, 0, 3)]) { v = 0; if (inView()) raf = requestAnimationFrame(tick); return; }
		// Pushed gently up to speed, braked gently to a stop. More pictures to go means more speed.
		const far = Math.abs(stop - (way > 0 ? act : act + 1));
		const top = far > 1 ? 2 : 1; // the same speed both ways
		const brake = Math.sqrt(2 * 1.5 * Math.abs(left)) + 0.04;
		v = v * way < 0 ? 0 : v;
		// Speed leans toward its goal instead of snapping to it, so starts are as soft as stops.
		v = way * Math.min(brake, Math.abs(v) + (top - Math.abs(v)) * (1 - Math.exp(-6 * d)) + 0.02 * d);
		x += v * d;
		// Going back, the frame closes only once the page is whole, so nothing is cut off on the way.
		if (!stop && x < 1.1 && frame.dataset.open === 'true') settle(false);
		if ((goal - x) * way <= 0.0005) { x = goal; v = 0; }
		paint();
		tell();
		if (x !== goal && inView()) raf = requestAnimationFrame(tick);
	}
	const wake = () => { if (!raf && !dead && !turning) { was = performance.now(); raf = requestAnimationFrame(tick); } };
	const goTo = (i) => {
		const next = cl(i, 0, LAST);
		if (!still && next > 0) settle(true);
		if (next === stop) return;
		stop = next;
		told = null;
		tell();
		// From a later picture the story turns over; from the next one, the torn page simply mends.
		if (!still && !next && !turning && x > STOPS[1]) again();
		else wake();
	};

	// Start again. The night phone glides to where the first one stands
	// and day comes up over it: one short move, with no scene rushed through on the way.
	let turning = 0;
	const TURN = 1000;
	function turnOver(e, from) {
		const up = io(part(e, 0.25, 0.9));
		const home = [V.ph.x, V.ph.y, (V.ph.w * 0.86) / 0.4];
		draw(place(from), from);
		const ended = from === STOPS[LAST];
		if (ended) {
			const m = io(e);
			const { P: a, end: T } = V;
			const w = lerp(a.w, V.ph.w, m);
			const h = w / PHONE;
			const mx = lerp(a.x + a.w / 2, V.ph.x, m);
			const my = lerp(a.y + a.h / 2, V.ph.y, m);
			const l = mx - w / 2;
			const t = my - h / 2;
			u.clearRect(0, 0, W, H);
			sky({ l: l + w * WIN.l, r: l + w * WIN.r, t: t + h * WIN.t, b: t + h * WIN.b }, wind(from) + 0.12 * m, 3);
			phone2.style.transform = `translate(${l}px,${t}px) scale(${w / a.w / FINE})`;
			// The first phone travels on top of this one, so there is only ever one to see.
			phone.style.transform = `translate(${mx - V.ph.x}px,${my - V.ph.y}px) scale(${w / V.ph.w})`;
			show(fint, 1 - part(e, 0, 0.3));
			o.clearRect(0, 0, W, H);
			const at = [T.x, T.y, T.s].map((q, i) => lerp(q, home[i], m));
			put(o, fb[108], ...at, -0.026 * (1 - m));
			o.globalAlpha = up;
			put(o, fa[0], ...at, -0.026 * (1 - m));
			o.globalAlpha = 1;
		} else {
			// Pressed before the letter landed: whatever is in the air fades, then the first letter is there.
			over.style.opacity = e < 0.5 ? 1 - part(e, 0, 0.45) : part(e, 0.55, 0.9);
			if (e >= 0.5) { o.clearRect(0, 0, W, H); put(o, fa[0], ...home); }
		}
		date.style.opacity *= 1 - part(e, 0, 0.3);
		page.style.transform = 'none';
		page.style.opacity = Math.max(0.002, up);
	}
	const endTurn = () => {
		cancelAnimationFrame(turning);
		turning = 0;
		for (const e of [page, over]) e.style.opacity = '';
		phone.style.transform = '';
	};
	function again() {
		cancelAnimationFrame(raf);
		raf = 0;
		v = 0;
		settle(false, TURN);
		const from = x;
		const t0 = performance.now();
		const f = (t) => {
			if (dead) return;
			const e = cl((t - t0) / TURN);
			tickNo += 1;
			fresh = 0;
			ahead(fa, 0, 1, 14);
			if (e < 1) { turnOver(e, from); turning = requestAnimationFrame(f); return; }
			endTurn();
			x = 0;
			paint();
			tell();
			if (x !== STOPS[stop]) wake(); // the next arrow was pressed in the meantime
		};
		turning = requestAnimationFrame(f);
	}

	// The first picture shares the screen with the masthead. As the story starts, the page
	// slides up and its frame grows by the same amount, so its lower edge never moves.
	let slide = 0;
	const settle = (full, ms = 460) => {
		cancelAnimationFrame(slide);
		const y0 = window.scrollY;
		const h0 = frame.offsetHeight;
		const y1 = full ? y0 + root.getBoundingClientRect().top - pinTop() : 0;
		frame.dataset.open = full;
		frame.style.height = '';
		const h1 = frame.offsetHeight;
		if (Math.abs(y1 - y0) < 1 && h1 === h0) return;
		const t0 = performance.now();
		const f = (t) => {
			const e = io(cl((t - t0) / ms));
			frame.style.height = e < 1 ? `${lerp(h0, h1, e)}px` : '';
			window.scrollTo({ top: lerp(y0, y1, e), behavior: 'instant' });
			if (e < 1 && !dead) slide = requestAnimationFrame(f);
		};
		f(t0);
	};
	// Anyone who scrolls while the page is sliding into place takes over at once.
	const letGo = () => { cancelAnimationFrame(slide); frame.style.height = ''; };
	// A picture that scrolled out of sight halfway carries on when it is back.
	const scrolled = () => { if (x !== STOPS[stop]) wake(); };
	let fitting = 0;
	// A turned phone or a resized window keeps the picture squarely in view, if it was.
	let off = 1e4;
	const seat = () => { off = root.getBoundingClientRect().top - pinTop(); };
	const reseat = () => {
		if (still || frame.dataset.open !== 'true' || Math.abs(off) > 4) return;
		const by = root.getBoundingClientRect().top - pinTop();
		if (Math.abs(by) > 1) window.scrollBy({ top: by, behavior: 'instant' });
	};
	const resized = () => { if (dead || !root.isConnected) return; size(); reseat(); open.forEach((v0) => v0.bmp?.close()); open.clear(); clearTimeout(fitting); fitting = setTimeout(() => Promise.all(fitAll()).then(() => { if (!dead && !still) warm(); }), 250); if (!frozen) (still ? draw(0) : paint()); };
	const watch = new MutationObserver(() => { hatch = null; stamps.clear(); if (V) (still ? draw(0) : paint()); });
	watch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-edition'] });
	const ro = new ResizeObserver(() => { if (V && (root.clientWidth !== W || (!still && root.clientHeight !== H))) resized(); });
	ro.observe(root);
	window.addEventListener('scroll', scrolled, { passive: true });
	window.addEventListener('scroll', seat, { passive: true });
	window.addEventListener('wheel', letGo, { passive: true });
	window.addEventListener('touchmove', letGo, { passive: true });
	document.addEventListener('visibilitychange', scrolled);
	window.addEventListener('resize', resized);
	// Fonts that arrive late change how tall the words are, so everything is measured again.
	const lettered = () => { stamps.clear(); if (V) resized(); };
	document.fonts.addEventListener('loadingdone', lettered);

	// ---------- loading: the first page at once, then picture by picture behind it ----------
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
	const rest = () => new Promise((r) => { setTimeout(() => requestAnimationFrame(r), 30); });
	const warm = async () => {
		for (const img of [...tears, bits]) {
			if (dead) return;
			if (!open.has(img)) { const b = await unpack(img).catch(() => null); open.set(img, { at: 0, bmp: b }); }
		}
		const show1 = [...[...tears, bits].map((i) => open.get(i)?.bmp), ...[...sizes.values()].flat().map(([, b]) => b)].filter(Boolean);
		for (const b of show1) {
			await rest();
			if (dead || x !== STOPS[stop]) return;
			if (!b.width) continue; // let go of by a resize in the meantime
			for (const c of [u, o]) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 0.004; c.drawImage(b, 0, 0, 2, 2); c.restore(); }
		}
		await rest();
		if (dead || !V || x > 3) return;
		onMid(() => { u.setTransform(D, 0, 0, D, 0, 0); chart(1, 1, pilot(1)); u.setTransform(1, 0, 0, 1, 0, 0); u.clearRect(0, 0, mid.width, mid.height); });
	};
	const begin = async () => {
		await Promise.all([Promise.race([document.fonts.ready, after(1200)]), load([fa[0]]), Promise.race([phone.decode ? phone.decode().catch(() => {}) : null, after(1500)])]);
		if (dead) return;
		size();
		if (still) draw(0); else paint();
		onReady?.();
		tell();
		if (still) { await load([wisp, decks[1], decks[2], fd[48]]); if (!dead) draw(0); return; }
		await load([...fa, ...tears, bits, wisp, decks[0], decks[1]]);
		await Promise.all([wisp, decks[0], decks[1]].map(fit));
		got[0] = true;
		if (dead) return;
		await load([...fd, decks[2]]);
		await fit(decks[2]);
		got[1] = got[2] = true;
		if (dead) return;
		phone2.loading = 'eager';
		await load([...fb, decks[3], moon]);
		await fit(decks[3]);
		got[3] = true;
		if (dead) return;
		root.dataset.loaded = 'true';
		warm();
	};
	begin();

	return {
		goTo,
		seek(P) {
			frozen = true;
			let a = 0;
			let b = STOPS[LAST];
			for (let i = 0; i < 24; i += 1) { const c = (a + b) / 2; if (place(c) < P) a = c; else b = c; }
			draw(P, b);
		},
		at(i) { endTurn(); frozen = false; x = STOPS[i]; stop = i; v = 0; frame.dataset.open = i > 0; told = null; paint(); tell(); },
		state: () => ({ x, stop, place: last, got: [...got] }),
		destroy() {
			dead = true;
			for (const [, v0] of open) v0.bmp?.close();
			open.clear();
			for (const [, list] of sizes) list.forEach(([, b]) => b?.close());
			sizes.clear();
			for (const i of [...fa, ...fb, ...fd, ...tears, ...decks, wisp, moon, bits]) if (i?.url) URL.revokeObjectURL(i.url);
			clearTimeout(fitting);
			cancelAnimationFrame(raf);
			endTurn();
			cancelAnimationFrame(slide);
			frame.style.height = '';
			page.inert = false;
			page.style.cssText = '';
			watch.disconnect();
			ro.disconnect();
			window.removeEventListener('scroll', scrolled);
			window.removeEventListener('scroll', seat);
			window.removeEventListener('wheel', letGo);
			window.removeEventListener('touchmove', letGo);
			document.removeEventListener('visibilitychange', scrolled);
			window.removeEventListener('resize', resized);
			document.fonts.removeEventListener('loadingdone', lettered);
		},
	};
}
