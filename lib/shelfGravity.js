// Gravity for the ten shelf objects. The mouse gives one a push; it tips over the edge it stands on, falls back under its
// own weight, knocks on the shelf, tips the other way a little less, and settles. Every push adds to whatever it is doing.
import { CAST, PROPS } from '../components/projects/shelfPlan';

const G = 1.9; // gravity, in widths of the shelf per second per second
// `tip`: how far a push tips it, in degrees (heavy things less). `keep`: how much speed is left after it knocks on the shelf.
// `toss`: thrown up this far. `drive`: rolls this far forward on its wheels.
const THINGS = [
	{ tip: 5, keep: 0.45 }, // little bank: solid and heavy
	{ tip: 6, keep: 0.5 }, // earbuds case: small and dense
	{ tip: 6.5, keep: 0.5 }, // photos
	{ tip: 7, keep: 0.5 }, // headphones
	{ tip: 7.5, keep: 0.5 }, // wooden sign
	{ tip: 4, keep: 0.45 }, // three books: the heaviest
	{ tip: 11, keep: 0.64 }, // tall, half-empty bottle
	{ tip: 9, keep: 0.42, drive: 0.021 }, // car
	{ tip: 8, keep: 0.5 }, // popcorn
	{ tip: 5, keep: 0.42, toss: 0.021 }, // cap
];

export function gravity(i, parts) { // parts: { root, thing, shade, ground }
	const [left, right, floor, cx, cy] = PROPS[i].feet;
	const { tip, keep, toss, drive } = THINGS[i];
	const peak = (tip * Math.PI) / 180;
	let angle = 0; let spin = 0; let x = 0; let vx = 0; let y = 0; let vy = 0; let goal = 0; let frame = 0; let then = 0; let spare = 0;
	// Each side it can tip over: how far its weight is from that edge, and the angle where it would fall over for good.
	const edge = (way) => { const foot = way > 0 ? right : left; const b = Math.max(0.004, Math.abs(foot - cx)); const h = floor - cy; return { foot, balance: Math.atan2(b, h), pull: (0.75 * G) / Math.hypot(b, h) }; };
	const sides = { 1: edge(1), '-1': edge(-1) };
	const launch = (way) => { const { balance, pull } = sides[way]; const a = Math.min(peak, balance * 0.7); return Math.sqrt(2 * pull * (Math.cos(balance - a) - Math.cos(balance))); };

	const step = (dt) => {
		if (drive) { vx += (70 * (goal - x) - 13 * vx) * dt; x += vx * dt; }
		if (y > 0 || vy > 0) { // in the air
			vy -= G * dt; y += vy * dt; angle += spin * dt;
			if (y <= 0) { y = 0; vy = vy < -0.06 ? -vy * 0.36 : 0; spin *= 0.3; }
			return;
		}
		if (!angle && !spin) return;
		const way = Math.sign(angle || spin); const { balance, pull } = sides[way];
		spin -= way * pull * Math.sin(balance - Math.abs(angle)) * dt;
		const next = angle + spin * dt;
		if (next * way <= 0 && spin * way < 0) { // knocks on the shelf
			spin *= keep;
			if (Math.abs(spin) < 0.16) { angle = 0; spin = 0; } else if (drive) { angle = 0; spin = -spin; } else angle = next;
		} else angle = next;
	};
	const draw = () => {
		const wide = parts.root.offsetWidth; const way = angle >= 0 ? 1 : -1; const [sin, cos] = [Math.sin(angle), Math.cos(angle)];
		const put = (el, [l, t, w, h], dx, dy) => { // turn round the foot it stands on
			const px = sides[way].foot + dx - (l + w / 2) / 100; const py = floor + dy - ((t + h / 2) / 100) * 0.625;
			el.style.transform = `translate(${(x + px - px * cos + py * sin) * wide}px, ${(-y + py - px * sin - py * cos) * wide}px) rotate(${angle}rad)`;
		};
		const { all: [l, t, w, h], line, long, thing } = PROPS[i];
		put(parts.thing, thing, 0, 0); put(parts.shade, [l, t, w, h * (line / 100) * (1 + long / 100)], ...CAST);
		// The shadow on the shelf slides along, and grows fainter the higher the object is.
		parts.ground.style.transform = `translateX(${x * wide}px)`; parts.ground.style.opacity = Math.max(0.35, 1 - y * 22 - Math.abs(angle) * 1.6);
	};
	const tick = (now) => {
		spare += Math.min(0.05, (now - then) / 1000); then = now;
		while (spare > 0) { step(1 / 480); spare -= 1 / 480; }
		const still = !angle && !spin && !y && !vy && Math.abs(goal - x) < 0.00005 && Math.abs(vx) < 0.0005;
		if (still) x = goal;
		draw();
		if (still) { frame = 0; if (!x) delete parts.root.dataset.moving; } else frame = requestAnimationFrame(tick);
	};
	const wake = () => { if (!frame) { then = performance.now(); spare = 0; frame = requestAnimationFrame(tick); } };
	return {
		push(way) {
			if ([...parts.root.querySelectorAll('img')].some((img) => !img.complete || !img.naturalWidth)) return;
			const to = drive ? -1 : way;
			if (toss) { if (!y && !vy) { vy = Math.sqrt(2 * G * toss); spin = (to * peak * G) / (2 * vy); } }
			else if (!angle || Math.sign(angle) !== to || spin * to < 0) spin = to * Math.max(launch(to), Math.abs(spin) * 0.7); // already falling: caught and pushed again
			goal = drive || 0; parts.root.dataset.moving = ''; draw(); wake();
		},
		release() { if (drive && goal) { goal = 0; wake(); } },
		stop() { cancelAnimationFrame(frame); frame = 0; },
	};
}
