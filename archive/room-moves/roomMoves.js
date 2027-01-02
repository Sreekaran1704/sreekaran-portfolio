// How one project turns into the next (components/projects/ProjectsGrid.jsx). The page scrolls as it
// always does; while it does, the next room opens over the last one, each in its own way:
//   window  the wax seal opens into an airplane window, and you look through it at the seats
//   cloth   marigold cloth drops over the seats, like a flag over a stadium stand
//   thumb   the sweep of a right thumb, from the corner of the phone it holds
//   planks  white boards stand up side by side and become the shelves
// Every shape is drawn twice: once for the room, once a little bigger for the edge around it.
const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const ease = (p) => p * p * (3 - 2 * p);
const n1 = (n) => n.toFixed(1);

function windowShape(p, w, h, rim, phone, seal) {
	const x = w * (phone ? 0.5 : 0.69);
	const y = seal; // where the letter's wax seal is
	const far = Math.max(y, h - y) + Math.max(x, w - x);
	const b = 14 + far * 1.3 * p ** 2.2 + rim;
	const a = b * (0.68 + 0.3 * p);
	const r = a * 0.86;
	return `M${n1(x - a)} ${n1(y - b + r)}a${n1(r)} ${n1(r)} 0 0 1 ${n1(r)} ${n1(-r)}h${n1(2 * (a - r))}a${n1(r)} ${n1(r)} 0 0 1 ${n1(r)} ${n1(r)}v${n1(2 * (b - r))}a${n1(r)} ${n1(r)} 0 0 1 ${n1(-r)} ${n1(r)}h${n1(-2 * (a - r))}a${n1(r)} ${n1(r)} 0 0 1 ${n1(-r)} ${n1(-r)}z`;
}

function clothShape(p, w, h, rim, phone) {
	const folds = phone ? 4 : 9;
	const deep = (phone ? 26 : 40) * (1 - p * 0.5);
	const step = w / folds;
	const hem = (i) => ease(p) * (h + 130) - 65 + rim + deep * Math.sin(i * 1.9 + p * 7) + deep * 0.8 * Math.sin(i * 0.7 - p * 5);
	let d = `M0 -200L0 ${n1(hem(0))}`;
	for (let i = 0; i < folds; i++) d += `C${n1((i + 0.5) * step)} ${n1(hem(i))} ${n1((i + 0.5) * step)} ${n1(hem(i + 1))} ${n1((i + 1) * step)} ${n1(hem(i + 1))}`;
	return `${d}L${w} -200z`;
}

function thumbShape(p, w, h, rim) {
	const x = w * 1.04;
	const y = h * 1.04;
	const r = Math.hypot(x, y) * 1.02 * ease(p) + (p > 0 ? rim : 0);
	return `M${n1(x - r)} ${n1(y)}a${n1(r)} ${n1(r)} 0 1 1 ${n1(2 * r)} 0a${n1(r)} ${n1(r)} 0 1 1 ${n1(-2 * r)} 0z`;
}

function planksShape(p, w, h, rim, phone) {
	const n = phone ? 2 : 5;
	const step = w / n;
	let d = '';
	for (let i = 0; i < n; i++) {
		const up = ease(clamp((p - i * 0.09) / (1 - (n - 1) * 0.09)));
		const top = h - up * h - (up > 0 ? rim : 0);
		d += `M${n1(i * step - (rim ? 2 : 0))} ${n1(top)}h${n1(step + 1)}V${h * 4}h${n1(-step - 1)}z`;
	}
	return d;
}

const SHAPES = { window: [windowShape, 16], cloth: [clothShape, 12], thumb: [thumbShape, 9], planks: [planksShape, 10] };

export function playRooms(root) {
	// On a phone or tablet held upright the posters simply stack (Projects.module.css).
	const ok = window.matchMedia('(prefers-reduced-motion: no-preference) and (min-aspect-ratio: 401/500)');
	const scenes = [...root.children].map((el) => {
		const [stage] = el.children;
		const q = (name) => stage.querySelector(`[data-part="${name}"]`);
		return { el, stage, move: el.dataset.move, open: q('open'), edge: q('edge'), room: q('room'), words: q('words'), photo: stage.querySelector('img'), folds: q('folds'), shown: null };
	});
	let w = 0;
	let h = 0;
	let move = 0;
	let seal = 0;
	let frame = 0;
	const measure = () => {
		w = root.clientWidth;
		h = scenes[0].stage.offsetHeight;
		move = (h * parseFloat(getComputedStyle(root).getPropertyValue('--move'))) / 100; // in svh, from the stylesheet
		for (const s of scenes) s.over = Math.max(0, s.room.offsetHeight - h);
		const { photo, over } = scenes[0];
		seal = photo.offsetTop + photo.offsetHeight * (upright() ? 0.66 : 0.68) - over;
	};
	const upright = () => w < 761 && w / h < 0.9;
	const clear = () => {
		for (const s of scenes) {
			s.shown = null;
			for (const el of [s.open, s.edge, s.room, s.words, s.photo, s.folds]) for (const name of ['clip-path', 'opacity', 'transform']) el?.style.removeProperty(name);
		}
	};
	const draw = (s, p) => {
		const done = p >= 1;
		const phone = upright();
		if (s.move) {
			const [shape, rim] = SHAPES[s.move];
			s.open.style.clipPath = done ? 'none' : p <= 0 ? 'inset(100%)' : `path("${shape(p, w, h, 0, phone, seal)}")`;
			s.edge.style.clipPath = done || p <= 0 ? 'inset(100%)' : `path("${shape(p, w, h, rim, phone, seal)}")`;
			// The boards stay blank until they stand; the cloth's folds iron out as it lands.
			if (s.folds) s.folds.style.opacity = String(1 - ease(s.move === 'planks' ? clamp((p - 0.6) / 0.38) : p));
			const late = ease(clamp((p - 0.5) / 0.45));
			if (s.words) {
				s.words.style.opacity = String(late);
				s.words.style.transform = late === 1 ? 'none' : `translateY(${n1(44 * (1 - late))}px)`;
			}
			if (s.move !== 'planks') s.photo.style.transform = done ? 'none' : `scale(${(1.16 - 0.16 * ease(p)).toFixed(4)})`;
		}
	};
	const update = () => {
		frame = 0;
		if (!ok.matches) return;
		let again = false;
		for (const s of scenes) {
			const top = s.el.getBoundingClientRect().top;
			const travel = s.move ? move : 0;
			const p = s.move ? clamp(-top / travel) : 1;
			// A wheel moves the page in notches. The shape follows just behind, so it never
			// jumps, and even one fast swipe shows the whole move.
			const was = s.shown ?? p;
			let now = was + (p - was) * 0.17;
			if (Math.abs(p - now) < 0.002) now = p; else again = true;
			if (now !== s.shown) { s.shown = now; draw(s, now); }
			// A room taller than the screen slides up to show the rest before the next one opens.
			if (s.over && s.move !== 'planks') s.room.style.transform = `translateY(${n1(-clamp(-top - travel, 0, s.over))}px)`;
		}
		if (again) frame = requestAnimationFrame(update);
	};
	const soon = () => { if (!frame) frame = requestAnimationFrame(update); };
	const resize = () => { clear(); if (ok.matches) measure(); soon(); };
	// Reaching a link with the keyboard takes you to its room, fully open.
	const focus = (event) => {
		const s = scenes.find((one) => one.el.contains(event.target));
		if (!ok.matches || !s?.move || s.shown >= 1 || !event.target.matches(':focus-visible')) return;
		window.scrollTo({ top: window.scrollY + s.el.getBoundingClientRect().top + move + 1, behavior: 'instant' });
	};
	const size = new ResizeObserver(resize);
	size.observe(root);
	window.addEventListener('scroll', soon, { passive: true });
	ok.addEventListener('change', resize);
	root.addEventListener('focusin', focus);
	return () => {
		cancelAnimationFrame(frame);
		size.disconnect();
		window.removeEventListener('scroll', soon);
		ok.removeEventListener('change', resize);
		root.removeEventListener('focusin', focus);
		clear();
	};
}
