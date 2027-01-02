// The opening. "Next project" sends the letter out of the night window: day breaks behind it, it becomes
// an airliner, the clouds turn into white paper, and it lands on the chart of the Southwest study
// (lib/letterFilm.js), which carries on from there. It also draws the phone the letter comes home to.
//
// Every picture is drawn from one number, the seconds into the move, so it runs backward as well.
import BOX from '../data/filmFrames.json';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const pt = (t, a, b) => cl((t - a) / (b - a));
const io = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;

// ---------- the phone at rest, shared with the last picture of the story ----------
export const PHONE_W = 2200; // the app's picture, in its own pixels
export const PHONE_H = 4618;
export const NIGHT = '#070a12';
// Where the phone stands, under the masthead: beside the words on a wide screen, above them on a phone.
// `top` is where the masthead ends, `foot` where the picture has to end, `words` where the words begin.
export function restingPhone({ W, nar, top, foot, words }) {
	const shape = PHONE_H / PHONE_W;
	if (nar) {
		const w = Math.max(90, Math.min(W * 0.76, (words - 44 - top) * (PHONE_W / 3084)));
		return { x: (W - w) / 2, y: top, w, h: w * shape };
	}
	const h = Math.min((foot - top) * (PHONE_H / 3250), W * 0.344 * shape);
	const w = h / shape;
	return { x: W / 2 - 49 * Math.min(1, W / 1440) - w, y: top + Math.max(0, (foot - top - h) / 3), w, h };
}
// The moonlight that falls out of the phone on a wide screen, as the six numbers of a transform.
export function moonlight(W, H) {
	const k = H / 900;
	return [0.86 * k, 0, Math.tan((-46 * Math.PI) / 180) * 0.5 * k, 0.5 * k, W / 2 + 130 * k, H * 0.65];
}
export const LIGHT = 0.42;

// ---------- seconds ----------
export const AT = [0, 2.35]; // the night window, Southwest
const FIRST = 108; // the frames in which the paper plane turns into the airliner
const LANDED = 180;
// Where the moon hangs in the phone's own picture: middle and width.
const MOON = [982, 2590, 445];

export function mountOpening(root, { landing, onTone } = {}) {
	const $ = (name) => root.querySelector(`[data-open="${name}"]`);
	const [canvas, sky, moonEl, cloudsEl, planeEl, winEl, curtain, shade, words] = ['canvas', 'sky', 'moon', 'clouds', 'plane', 'window', 'curtain', 'shade', 'words'].map($);
	const main = canvas.getContext('2d');
	let c = main;
	const dim = document.createElement('canvas'); // the plane by moonlight is mixed here
	const d = dim.getContext('2d');
	const small = window.innerWidth <= 760;
	const dir = `/film/${small ? 's' : 'l'}/`;
	let dead = false;
	let W = 0;
	let H = 0;
	let D = 1;
	let G = null;
	let t = AT[0];
	let raf = 0;

	// ---------- pictures: each part is fetched when it is asked for, unpacked off the main thread ----------
	const pics = {};
	const load = async (key, url) => {
		if (pics[key] || dead) return;
		const img = new Image();
		img.decoding = 'async';
		img.src = url;
		await img.decode().catch(() => {});
		if (!img.naturalWidth || dead) return;
		const bmp = await createImageBitmap(img).catch(() => img);
		if (dead) { bmp.close?.(); return; }
		pics[key] = bmp;
	};
	const wide = (i) => i.naturalWidth || i.width;
	const high = (i) => i.naturalHeight || i.height;
	const frames = Array.from({ length: LANDED - FIRST + 1 }, (_, i) => `A${FIRST + i}`);
	const first = Promise.all([load(frames[0], `${dir}${frames[0]}.webp`), load('deck0', `${dir}deck0.webp`), load('deck1', `${dir}deck1.webp`)]);
	const once = (job) => { let run; return () => (run ||= job()); };
	const second = once(() => first.then(async () => {
		for (let i = 0; i < frames.length; i += 8) await Promise.all(frames.slice(i, i + 8).map((f) => load(f, `${dir}${f}.webp`)));
	}));
	const third = once(() => second().then(() => Promise.all([load('phone', `/film/phone-night-${window.innerWidth > 1500 ? 'm' : 's'}.webp`), load('moon', `${dir}moon.webp`), load('clouds', '/night/clouds.webp'), load('light', '/film/moonlight.webp')])));

	// The graphics chip gets every picture while nothing moves. Handing one over mid-move is what freezes it.
	const warm = async (keys) => {
		for (const key of keys) {
			await new Promise((r) => { setTimeout(() => requestAnimationFrame(r), 8); });
			while (raf && !dead) await new Promise((r) => { setTimeout(r, 120); });
			if (dead) return;
			if (!pics[key]) continue;
			canvas.style.visibility = 'visible';
			main.globalAlpha = 0.004;
			main.drawImage(pics[key], 0, 0, 4, 4);
		}
		if (!raf && !dead && t === 0) draw();
	};

	// ---------- layout: the letter is read from the live window, so it leaves from where it is ----------
	const nar = () => W <= 760;
	function size() {
		const r = root.getBoundingClientRect();
		W = root.clientWidth;
		H = root.clientHeight;
		D = Math.min(2, window.devicePixelRatio || 1, Math.max(1, Math.sqrt(6.5e6 / (W * H))));
		const pw = Math.round(W * D);
		const ph = Math.round(H * D);
		if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph; }
		const mid = (el) => { const b = el.getBoundingClientRect(); return [b.left + b.width / 2 - r.left, b.top + b.height / 2 - r.top, el.offsetWidth]; };
		G = { plane: mid(planeEl) };
		// Flying out of the window: everything around the letter grows past it, from where the letter is.
		for (const el of [winEl, curtain, moonEl, cloudsEl]) el.style.transformOrigin = `${G.plane[0] - el.offsetLeft}px ${G.plane[1] - el.offsetTop}px`;
	}

	// ---------- drawing ----------
	const round = (x, y, w, h, r0) => {
		const r = Math.max(0, Math.min(r0, w / 2, h / 2));
		c.beginPath();
		c.moveTo(x + r, y);
		c.arcTo(x + w, y, x + w, y + h, r);
		c.arcTo(x + w, y + h, x, y + h, r);
		c.arcTo(x, y + h, x, y, r);
		c.arcTo(x, y, x + w, y, r);
		c.closePath();
	};
	const wash = (a, stops) => {
		if (a <= 0) return;
		const g = c.createLinearGradient(0, 0, 0, H);
		stops.forEach(([at, tone]) => g.addColorStop(at, tone));
		c.globalAlpha = a;
		c.fillStyle = g;
		c.fillRect(0, 0, W, H);
	};
	const glow = (x, y, r0, r1, tone, a) => {
		if (a <= 0) return;
		const g = c.createRadialGradient(x, y, r0, x, y, r1);
		g.addColorStop(0, `rgba(${tone},${a})`);
		g.addColorStop(0.45, `rgba(${tone},${a * 0.3})`);
		g.addColorStop(1, `rgba(${tone},0)`);
		c.globalAlpha = 1;
		c.fillStyle = g;
		c.fillRect(x - r1, y - r1, r1 * 2, r1 * 2);
	};
	// A bank of clouds: `up` is how far it has risen, in its own heights, from below the screen.
	const bank = (img, w, x, up, a) => {
		if (!img || a <= 0) return;
		const h = (w * high(img)) / wide(img);
		c.globalAlpha = a;
		c.drawImage(img, x, H - h * up, w, h);
	};
	// One frame of the plane in its square, by its middle, its width across the whole square and its tilt.
	function plane(i, x, y, s, rot, lit) {
		let k = i;
		while (k > 0 && !pics[frames[k]]) k -= 1;
		const img = pics[frames[k]];
		if (!img) return;
		const [bx, by, bw, bh] = BOX[frames[k]];
		const w = bw * s;
		const h = bh * s;
		let face = img;
		if (lit < 1) {
			glow(x + (bx - 0.5 + bw / 2) * s, y + (by - 0.5 + bh / 2) * s, 0, w * 0.72, '190,210,255', 0.17 * (1 - lit));
			dim.width = Math.max(1, Math.ceil(Math.min(w * D, wide(img))));
			dim.height = Math.max(1, Math.ceil((dim.width * h) / w));
			d.globalAlpha = 1;
			d.drawImage(img, 0, 0, dim.width, dim.height);
			d.globalAlpha = 0.65 * (1 - lit);
			d.globalCompositeOperation = 'saturation';
			d.fillStyle = '#808080';
			d.fillRect(0, 0, dim.width, dim.height);
			d.globalAlpha = 0.1 * (1 - lit);
			d.globalCompositeOperation = 'source-over';
			d.fillStyle = '#0a1024';
			d.fillRect(0, 0, dim.width, dim.height);
			d.globalAlpha = 1;
			d.globalCompositeOperation = 'destination-in';
			d.drawImage(img, 0, 0, dim.width, dim.height);
			d.globalCompositeOperation = 'source-over';
			face = dim;
		}
		c.save();
		c.globalAlpha = 1;
		c.translate(x, y);
		c.rotate(rot);
		c.drawImage(face, (bx - 0.5) * s, (by - 0.5) * s, w, h);
		c.restore();
	}

	// The phone with its night sky; the moon goes between its sky and its frame.
	function phone() {
		const S = G.s;
		const { x, y } = G.box;
		c.save();
		c.globalAlpha = 1;
		round(x + 30 * S, y + 30 * S, 2140 * S, 4558 * S, 200 * S);
		c.clip();
		const [mx, my, mw] = [x + MOON[0] * S, y + MOON[1] * S, MOON[2] * S];
		const g = c.createRadialGradient(mx, my, 0, mx, my, 2300 * S);
		g.addColorStop(0, '#2a3f68');
		g.addColorStop(0.5, '#182746');
		g.addColorStop(1, '#0c1426');
		c.fillStyle = g;
		c.fillRect(x, y, PHONE_W * S, PHONE_H * S);
		if (pics.clouds) { const w = 2500 * S; const h = (w * high(pics.clouds)) / wide(pics.clouds); c.globalAlpha = 0.3; c.drawImage(pics.clouds, x - 300 * S, y + 3050 * S - h, w, h); }
		c.restore();
		glow(mx, my, mw * 0.42, mw * 1.05, '170,195,245', 0.42);
		c.globalAlpha = 1;
		c.drawImage(pics.moon, mx - mw / 2, my - mw / 2, mw, mw);
		c.drawImage(pics.phone, x, y, PHONE_W * S, PHONE_H * S);
		for (const [inset, w, tone] of [[-13, 26, '#15181f'], [-2.5, 5, '#3a4150'], [-28.5, 5, '#2b303b']]) {
			round(x + inset * S, y + inset * S, (PHONE_W - 2 * inset) * S, (PHONE_H - 2 * inset) * S, (200 - inset) * S);
			c.lineWidth = w * S;
			c.strokeStyle = tone;
			c.stroke();
		}
	}
	function beam() {
		if (!pics.light || nar()) return;
		c.save();
		c.transform(...moonlight(W, H));
		c.globalCompositeOperation = 'screen';
		c.globalAlpha = LIGHT;
		c.drawImage(pics.light, 0, 0, 900, 632);
		c.restore();
	}
	// On a phone the words stand where the picture melts into the night.
	function melt() {
		if (!nar()) return;
		const g = c.createLinearGradient(0, G.words - 64, 0, G.words);
		g.addColorStop(0, 'rgba(7,10,18,0)');
		g.addColorStop(1, NIGHT);
		c.globalAlpha = 1;
		c.fillStyle = g;
		c.fillRect(0, G.words - 64, W, H);
	}
	const LAYERS = [canvas, sky, moonEl, cloudsEl, planeEl, winEl, curtain, shade, words];
	const see = (el, a) => { el.style.opacity = a; el.style.visibility = a > 0.001 ? 'visible' : 'hidden'; };

	function draw(at = t) {
		t = at;
		if (!G || !W) return;
		c.setTransform(D, 0, 0, D, 0, 0);
		c.clearRect(0, 0, W, H);
		if (t <= 0) { rest(); return; }
		const n = nar();
		const b0 = BOX[frames[0]];
		// The window's picture is trimmed to the plane, the film's is a square: from one middle to the other.
		const centre = (x, y, s, rot) => { const ox = (b0[0] + b0[2] / 2 - 0.5) * s; const oy = (b0[1] + b0[3] / 2 - 0.5) * s; return [x - (ox * Math.cos(rot) - oy * Math.sin(rot)), y - (ox * Math.sin(rot) + oy * Math.cos(rot))]; };
		const tilt = (14 * Math.PI) / 180;
		const P = G.plane;
		const dawn = io(pt(t, 0.1, 0.62));
		const white = io(pt(t, 1.05, 1.75));
		const paper = document.documentElement.dataset.edition === 'bw' ? '#ffffff' : '#faf9f5';
		if (white < 1) {
			wash(dawn, [[0, '#5d7fae'], [0.58, '#c9a9ae'], [1, '#ffc48e']]);
			wash(io(pt(t, 0.75, 1.35)), [[0, '#4f93c9'], [0.55, '#a5cde9'], [1, '#e4eef3']]);
			const d0 = pt(t, 0.2, 2);
			bank(pics.deck0, Math.max(1.5 * W, 1.6 * H), -0.2 * W - d0 * W * 0.1, lerp(0.2, 1.01, io(pt(t, 0.2, 1.15))), pt(t, 0.25, 0.6));
			bank(pics.deck1, Math.max(2.95 * W, 3.7 * H), -0.95 * W - d0 * W * 0.2, lerp(-0.05, 1.01, io(pt(t, 0.75, 1.7))), pt(t, 0.75, 1));
		}
		c.globalAlpha = white;
		c.fillStyle = paper;
		c.fillRect(0, 0, W, H);

		const out = io(pt(t, 0, 0.85));
		const f = pt(t, 0.35, 1.1); // one frame for every picture shown, so the turning is as smooth as the flying
		const s0 = P[2] / b0[2];
		const near = (n ? W * 0.64 : Math.min(W * 0.326, H * 0.56)) / b0[2];
		const rot = tilt * (1 - io(pt(t, 0.2, 0.9)));
		const from = centre(P[0], P[1], s0, tilt);
		const E = landing?.() || { x: W * 0.6, y: H * 0.56, s: W * 0.2, rot: 0 };
		const L = io(pt(t, 1.15, 2));
		const i = Math.round(f * 42 + pt(t, 1.1, 1.75) * (LANDED - FIRST - 42));
		const size1 = lerp(lerp(s0, near, out), near * 0.82, io(f));
		plane(i, lerp(lerp(from[0], W * 0.52, out), E.x, L), lerp(lerp(from[1], H * (n ? 0.46 : 0.54), out), E.y, L), lerp(size1, E.s, L), lerp(rot, E.rot, L), dawn);
		onTone?.(white < 0.08);

		// ---------- the live window around it ----------
		see(canvas, 1);
		planeEl.style.visibility = 'hidden';
		const past = 1 + 0.42 * pt(t, 0, 0.66) ** 2;
		for (const el of [winEl, curtain]) el.style.scale = past;
		for (const el of [moonEl, cloudsEl]) el.style.scale = 1 + (past - 1) * 0.3;
		for (const el of [sky, moonEl, cloudsEl, winEl]) el.style.visibility = dawn < 1 ? '' : 'hidden';
		see(curtain, 1 - io(pt(t, 0.2, 0.6)));
		see(shade, 1 - io(pt(t, 0, 0.45)));
		see(words, 1 - pt(t, 0, 0.2));
		root.style.opacity = 1 - io(pt(t, 1.8, 2.35));
	}

	// The phone at night without the letter, which the study draws on top as it comes home.
	// `box` is where the phone stands and `top` where the words under it begin.
	function snapshot(box, top) {
		if (!G || !pics.phone || !pics.moon || !canvas.width) return null;
		const sheet = document.createElement('canvas');
		sheet.width = canvas.width;
		sheet.height = canvas.height;
		const keep = G;
		G = { ...G, box, words: top, s: box.w / PHONE_W };
		c = sheet.getContext('2d');
		c.setTransform(D, 0, 0, D, 0, 0);
		c.fillStyle = NIGHT;
		c.fillRect(0, 0, W, H);
		phone();
		beam();
		melt();
		c = main;
		G = keep;
		return sheet;
	}

	// Hand everything back to the stylesheet: the live window is on screen again.
	function rest() {
		for (const el of LAYERS) { el.style.opacity = ''; el.style.visibility = ''; el.style.scale = ''; }
		root.style.opacity = '';
		onTone?.(true);
	}

	// From one stop to another, at the story's own speed; quicker on the way back.
	let done = null;
	function play(i) {
		cancelAnimationFrame(raf);
		done?.(false);
		return new Promise((resolve) => {
			done = resolve;
			const goal = AT[i];
			const way = Math.sign(goal - t);
			if (!way) { draw(); done = null; resolve(true); return; }
			const rate = way > 0 ? 1 : 1.2;
			let was = 0;
			const step = (now) => {
				if (dead) return;
				const dt = was ? Math.min(50, now - was) / 1000 : 1 / 60;
				was = now;
				const next = t + way * rate * dt;
				draw(way > 0 ? Math.min(goal, next) : Math.max(goal, next));
				if (t === goal) { raf = 0; done = null; resolve(true); return; }
				raf = requestAnimationFrame(step);
			};
			raf = requestAnimationFrame(step);
		});
	}

	return {
		first,
		second, // the flight out of the window
		third, // what the letter comes home to
		size,
		draw,
		play,
		snapshot,
		ready: once(async () => { await second(); await warm(['deck0', 'deck1', ...frames]); }),
		readyHome: once(async () => { await third(); await warm(['phone', 'moon', 'clouds', 'light']); }),
		rest,
		home() { t = AT[0]; rest(); },
		destroy() {
			dead = true;
			cancelAnimationFrame(raf);
			rest();
			for (const b of Object.values(pics)) b.close?.();
		},
	};
}
