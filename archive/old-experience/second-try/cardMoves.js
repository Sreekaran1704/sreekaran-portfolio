// The strange little moments in the project cards. Everything here is print, so
// it should stay put; for two or three seconds it doesn't. Each moment is a
// function of time, draw(root, t), and tells its own project's story. At the end
// every change is wiped, which leaves the still picture exactly as it was.

const clamp = (v) => Math.max(0, Math.min(1, v));
const part = (t, from, to) => clamp((t - from) / (to - from));
const smooth = (p) => p * p * (3 - 2 * p);
const out = (p) => 1 - (1 - p) ** 3;
const mix = (a, b, p) => a + (b - a) * p;
const thud = (t, at, speed = 5) => (t < at ? 0 : Math.exp(-speed * (t - at)));

const all = (root, name) => [...root.querySelectorAll(`[data-m="${name}"]`)];
const one = (root, name) => root.querySelector(`[data-m="${name}"]`);
const move = (el, x, y = 0, rest = '') => { el.style.transform = `translate(${x}px, ${y}px) ${rest}`; };
const show = (el, opacity = 1) => { el.style.visibility = 'visible'; el.style.opacity = opacity; };

// Lettersplus: a year runs by on the seal's clock, then something knocks from
// inside, and the flap lifts just enough to look out.
function letter(root, t) {
	const turned = smooth(part(t, 0.1, 1.5));
	const knock = thud(t, 1.55, 9) * Math.sin((t - 1.55) * 48) + thud(t, 1.85, 8) * Math.sin((t - 1.85) * 48);
	const lift = smooth(part(t, 2.05, 2.5)) - smooth(part(t, 2.95, 3.25));
	one(root, 'envelope').style.transform = `translateY(${-Math.abs(knock) * 4}px) rotate(${knock * 1.6}deg)`;
	show(one(root, 'inside'));
	const flap = one(root, 'flap');
	show(flap);
	flap.style.transform = `rotateX(${lift * 52}deg)`;
	one(root, 'minute').style.transform = `rotate(${turned * 360 * 12}deg)`;
	one(root, 'hour').style.transform = `rotate(${turned * 360}deg)`;
}

// Southwest: the shadow of a plane nobody sees crosses the page, words and all.
// The months duck as it goes over, and bob back up behind it.
function shadow(root, t) {
	const plane = one(root, 'plane');
	const w = root.clientWidth;
	const size = plane.clientWidth;
	const p = part(t, 0, 2);
	const x = mix(0, w - size, p);
	show(plane, 0.34 * smooth(part(p, 0, 0.16)) * (1 - smooth(part(p, 0.86, 1))));
	move(plane, x, mix(root.clientHeight * 1.05, -10, p ** 0.85), 'rotate(62deg)');
	const bars = all(root, 'bar');
	bars.forEach((bar, i) => {
		const since = t - 2 * clamp(((i + 0.5) / bars.length * w - size / 2) / (w - size)) - 0.04;
		const duck = 0.82 * Math.exp(-(since * since) / 0.02);
		const bob = since > 0.16 ? 0.3 * Math.exp(-6 * (since - 0.16)) * Math.sin(17 * (since - 0.16)) : 0;
		bar.style.transform = `scaleY(${1 - duck + bob})`;
	});
}

// Nothing X: the buttons a thumb can't reach lose their grip, drop out of the
// old screen, and land in the new one's bottom bar, where they now live.
const FALLS = [[0.914, 0.088, 0.866], [0.914, 0.159, 0.414], [0.0795, 0.159, 0.154]];
function fall(root, t) {
	const [before, after] = all(root, 'phone');
	const gap = after.getBoundingClientRect().left - before.getBoundingClientRect().left;
	const w = before.clientWidth;
	const h = before.clientHeight;
	const home = smooth(part(t, 2.35, 2.8));
	const empty = all(root, 'empty');
	const waiting = all(root, 'waiting');
	let jolt = 0;
	all(root, 'button').forEach((button, i) => {
		const [x0, y0, x1] = FALLS[i];
		const start = 0.35 + i * 0.32;
		const p = part(t, start, start + 0.8);
		const loose = t < start ? Math.sin(t * 60) * part(t, start - 0.3, start) * 1.2 : 0;
		// Up a little, then down faster and faster, as a dropped thing goes.
		move(button, (gap + (x1 - x0) * w) * p + loose, (0.925 - y0) * h * (1.45 * p * p - 0.45 * p), `rotate(${p * 360}deg) scale(${1 + 1.3 * Math.sin(Math.PI * p)})`);
		const landed = t >= start + 0.8;
		show(button, landed ? 0 : 1);
		show(empty[i], 1 - home);
		show(waiting[i], landed ? 0 : 1);
		jolt += thud(t, start + 0.8, 11) * Math.cos((t - start - 0.8) * 40);
	});
	move(after, 0, jolt * 3);
}

// Connect Head: more bass. The printed screen ripples as if paper could hear.
function bass(root, t) {
	const beat = [0.1, 0.65, 1.2, 1.4].reduce((sum, at) => sum + (t < at ? 0 : Math.min(1, (t - at) * 18) * Math.exp(-4.2 * (t - at))), 0);
	const quiet = 1 - part(t, 2, 2.5);
	all(root, 'strip').forEach((strip, i) => {
		show(strip);
		move(strip, Math.sin(i * 0.4 - t * 15) * 8 * beat * quiet);
	});
	one(root, 'screen').style.opacity = 0;
	one(root, 'cans').style.transform = `scale(${1 + 0.07 * beat * quiet}, ${1 - 0.025 * beat * quiet})`;
}

// DialHack: the dial in the picture turns the newspaper it is printed on, one
// click at a time, and then clicks it straight again.
const CLICKS = [[0.25, 1], [0.5, 1], [0.75, 1], [1.55, -1], [1.75, -1], [1.95, -1]];
function dial(root, t) {
	const turns = CLICKS.reduce((sum, [at, way]) => {
		if (t < at) return sum;
		const s = t - at;
		return sum + way * (1 - Math.exp(-16 * s) * Math.cos(34 * s));
	}, 0);
	show(one(root, 'dial'));
	one(root, 'hand').style.transform = `rotate(${turns * 30}deg)`;
	const card = root.closest('article');
	card.style.transformOrigin = '15% 11rem';
	card.style.rotate = `${turns * 0.75}deg`;
}

// PhotoCull: nine photos of the same moment. Eight of them admit it: the person
// walks out of each frame and into the one worth keeping.
function twins(root, t) {
	const people = all(root, 'person');
	const keeper = people.find((el) => el.dataset.keep);
	const begin = smooth(part(t, 0, 0.35)); // First the finished sheet comes undone.
	let nudge = 0;
	people.forEach((el, i) => {
		if (el === keeper) return;
		const start = 0.3 + i * 0.06;
		const p = part(t, start, start + 1.05);
		const at = smooth(p);
		const stride = p > 0 && p < 1 ? Math.sin(p * Math.PI * 7) : 0;
		move(el, Number(el.dataset.x) * at, Number(el.dataset.y) * at - Math.abs(stride) * 3, `rotate(${stride * 6}deg)`);
		el.style.opacity = p < 1 ? mix(0.62, 1, begin) : 0;
		nudge += thud(t, start + 1.05, 9) * 0.1;
		if (t > 2.4) { el.style.transform = 'none'; el.style.opacity = 0.62 * part(t, 2.4, 2.9); }
	});
	keeper.style.transform = `scale(${1 + nudge})`;
	all(root, 'frame').forEach((el, i) => { el.style.opacity = 1 - 0.38 * Math.max(1 - begin, part(t, 1.5 + i * 0.07, 1.65 + i * 0.07)); });
	all(root, 'cross').forEach((el, i) => draw(el, Math.max(1 - begin, part(t, 1.5 + i * 0.07, 1.7 + i * 0.07))));
	draw(one(root, 'ring'), Math.max(1 - begin, smooth(part(t, 2.15, 2.75))));
}
function draw(el, p) {
	el.style.strokeDasharray = '1 1.2';
	el.style.strokeDashoffset = 1.1 * (1 - p);
}

// The loan forecast: the good score had a leak, so it leaks. Ink runs out of the
// chart and down the page, and the newer models slide back to their true error.
function leak(root, t) {
	// Too good to be true, and then not.
	const honest = 1 - smooth(part(t, 0, 0.4)) * (1 - smooth(part(t, 0.9, 2)));
	all(root, 'rival').forEach((el) => move(el, Number(el.dataset.x) * (1 - honest)));
	all(root, 'stem').forEach((el) => { el.style.transform = `scaleX(${honest})`; });
	all(root, 'drip').forEach((el, i) => {
		const start = 0.35 + [0.3, 0, 0.5, 0.15, 0.4][i];
		const length = [300, 215, 180, 250, 120][i];
		const head = length * part(t, start, start + 1.7) ** 1.7;
		const tail = head * part(t, start + 0.8, start + 2) ** 2;
		const trail = one(el, 'trail');
		trail.style.strokeDasharray = `${Math.max(0.1, head - tail)} 999`;
		trail.style.strokeDashoffset = -tail;
		// The bead swells before it lets go, and thins as it leaves ink behind.
		const swell = Math.min(1, (t - start) * 3) * (1 - 0.35 * part(t, start + 0.6, start + 1.7));
		one(el, 'bead').style.transform = `translateY(${head}px) scale(${Math.max(0, swell)})`;
		show(el, t < start ? 0 : 1 - smooth(part(t, start + 1.5, start + 2.1)));
	});
}

// FanHouse: "no change" is elastic. What people bought tears itself free of it;
// what they paid pulls, and gets pulled back.
function elastic(root, t) {
	const string = one(root, 'string');
	const [bought, paid] = all(root, 'estimate');
	const SNAP = 1.15;
	const back = smooth(part(t, 0, 0.35));
	const pull = 78 * out(part(t, 0.3, SNAP)) * (1 + 0.02 * Math.sin(t * 50));
	const s = t - SNAP;
	const twang = s > 0 ? 24 * Math.exp(-3 * s) * Math.cos(30 * s) : 0;
	const at = (y) => (s <= 0
		? pull * (y < 78 ? (y - 24) / 54 : (222 - y) / 144)
		: twang * Math.sin(((y - 24) / 198) * Math.PI));
	const x0 = Number(string.dataset.x);
	string.setAttribute('d', Array.from({ length: 34 }, (_, i) => 24 + i * 6).map((y, i) => `${i ? 'L' : 'M'}${(x0 + at(y)).toFixed(1)} ${y}`).join(''));
	const far = Number(bought.dataset.x);
	const free = s > 0 ? 1 - Math.exp(-6 * s) * Math.cos(11 * s) : 0;
	move(bought, s <= 0 ? far * back + pull : mix(far + 78, 0, free));
	move(paid, Number(paid.dataset.x) * back * (1 - smooth(part(t, 1.4, 2.5))) + at(178));
}

// Sree Nirman: the tape is pulled all the way out, trembles at full stretch as
// real ones do, then gets away and snaps back to half, kicking its case.
function tape(root, t) {
	const pull = smooth(part(t, 0.1, 1.25)) * (t < 1.75 ? 1 : 0);
	const shake = t > 1.25 && t < 1.75 ? Math.sin(t * 70) * 1.6 : 0;
	const back = t < 1.75 ? 0 : 1 - out(part(t, 1.75, 1.95));
	const bounce = thud(t, 1.95, 6) * Math.abs(Math.sin((t - 1.95) * 13)) * 26;
	move(one(root, 'blade'), 190 * Math.max(pull, back) + bounce, shake);
	// The word waits until there is room for it again.
	show(one(root, 'half'), t < 0.1 ? 1 : smooth(part(t, 2, 2.2)));
	move(one(root, 'case'), 0, 0, `rotate(${thud(t, 1.93, 7) * Math.sin((t - 1.93) * 30) * 5}deg)`);
}

// Avanthi: ten questions stand in line. The eleventh saw the last date, runs in
// late, and bumps the whole line, which passes the shove along.
function late(root, t) {
	const at = 1.15;
	move(one(root, 'late'), 170 * (1 - part(t, 0.35, at) ** 1.6) + thud(t, at, 5) * Math.sin((t - at) * 16) * 9, -Math.abs(Math.sin(t * 14)) * 9 * (t < at ? 1 : 0));
	show(one(root, 'late'), part(t, 0.3, 0.5));
	all(root, 'ask').forEach((ask, i) => {
		const hit = at + (9 - i) * 0.07;
		move(ask, -thud(t, hit, 6) * Math.sin((t - hit) * 15) * 10);
	});
}

export const MOVES = {
	'sree-nirman': [tape, 2.9],
	avanthi: [late, 2.9],
	'lookback-daily-memory-journal': [letter, 3.4],
	'southwest-assigned-seating': [shadow, 2.8],
	'nothing-x-one-handed-redesign': [fall, 2.9],
	'connect-head-sony-ult-wear': [bass, 2.5],
	'dialhack-cmf-buds-dial': [dial, 2.6],
	photocull: [twins, 3],
	'loan-default-forecasting': [leak, 3],
	'fanhouse-membership-analysis': [elastic, 3],
};

// Back to the still picture.
export function settle(root) {
	const card = root.closest('article');
	card.style.rotate = '';
	card.style.transformOrigin = '';
	root.querySelectorAll('[data-m]').forEach((el) => {
		['transform', 'opacity', 'visibility', 'strokeDasharray', 'strokeDashoffset'].forEach((k) => { el.style[k] = ''; });
		if (el.dataset.rest) el.setAttribute('d', el.dataset.rest);
	});
}
