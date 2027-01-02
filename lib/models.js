// How the Experience section moves (components/experience/Experience.jsx).
//   openFronts  each model arrives with its front wall on, and the wall swings open as you scroll to it
//   goIn        press a building or a room and you move in close
//   goOut       back out to the whole world
// With Reduce Motion on, the walls are simply off and every press is a plain jump.
const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (n) => Math.min(1, Math.max(0, n));
const ease = (p) => p * p * (3 - 2 * p);
const upright = () => window.matchMedia('(max-width: 760px) and (max-aspect-ratio: 4/5)').matches;
const DISTANCE = 12.5; // from the camera to the front wall, in the model's units

export function openFronts(root) {
	const quiet = window.matchMedia('(prefers-reduced-motion: reduce)');
	const models = [...root.querySelectorAll('[data-model]')].map((el) => ({ el, front: el.querySelector('[aria-hidden="true"]'), shown: null }));
	let frame = 0;
	const draw = ({ front }, p) => {
		const wall = front.querySelector('picture');
		front.style.visibility = p < 1 ? 'visible' : 'hidden';
		// Past this angle the wall is edge-on to the camera, and gone.
		const end = (Math.atan(DISTANCE / parseFloat(getComputedStyle(front).getPropertyValue(upright() ? '--hinge2' : '--hinge'))) * 180) / Math.PI;
		const turn = ease(p);
		wall.style.transform = `rotateY(${(turn * end).toFixed(2)}deg)`;
		wall.style.opacity = String(clamp((1 - p) / 0.06).toFixed(3));
	};
	const update = () => {
		frame = 0;
		let again = false;
		const h = window.innerHeight;
		for (const m of models) {
			const { top, bottom } = m.el.getBoundingClientRect();
			const p = quiet.matches ? 1 : clamp((h * 0.55 - top) / (h * 0.5));
			const seen = top < h && bottom > 0;
			const was = m.shown ?? p;
			let now = seen ? was + (p - was) * 0.12 : p;
			if (Math.abs(p - now) < 0.002) now = p; else again = true;
			if (now !== m.shown) { m.shown = now; draw(m, now); }
		}
		if (again) frame = requestAnimationFrame(update);
	};
	const soon = () => { if (!frame) frame = requestAnimationFrame(update); };
	soon();
	window.addEventListener('scroll', soon, { passive: true });
	window.addEventListener('resize', soon);
	quiet.addEventListener('change', soon);
	return () => {
		cancelAnimationFrame(frame);
		window.removeEventListener('scroll', soon);
		window.removeEventListener('resize', soon);
		quiet.removeEventListener('change', soon);
	};
}

// A copy of a screen's photo, laid over the page exactly where the photo is (or will be, once its screen is at the top).
function copy(screen, [wide, tall], atTop) {
	const photos = screen.querySelectorAll('img');
	const photo = [...photos].filter((img) => !img.closest('[aria-hidden]')).pop();
	const r = photo.getBoundingClientRect();
	const lift = atTop ? screen.getBoundingClientRect().top : 0;
	const f = photo.closest('picture').parentElement.getBoundingClientRect();
	const [x, y, w, h] = upright() ? tall : wide;
	const sheet = document.createElement('div');
	const img = document.createElement('img');
	sheet.setAttribute('aria-hidden', 'true');
	Object.assign(sheet.style, { position: 'fixed', inset: 0, zIndex: 40, overflow: 'hidden', pointerEvents: 'none', background: getComputedStyle(screen).backgroundColor });
	Object.assign(img.style, { position: 'absolute', left: `${r.left}px`, top: `${r.top - lift}px`, width: `${r.width}px`, height: `${r.height}px`, maxWidth: 'none', filter: getComputedStyle(photo).filter, willChange: 'transform', transformOrigin: `${f.left - r.left + ((x + w / 2) * f.width) / 100}px ${f.top - r.top + ((y + h / 2) * f.height) / 100}px` });
	img.alt = '';
	img.src = photo.currentSrc;
	sheet.append(img);
	return { sheet, img, near: Math.min(3.2, Math.max(1.5, 90 / w)) };
}

export function goIn(screen, spot, land) {
	if (still()) { land(); return; }
	const { sheet, img, near } = copy(screen, spot);
	document.body.append(sheet);
	land();
	img.animate({ transform: ['scale(1)', `scale(${near})`] }, { duration: 680, easing: 'cubic-bezier(0.5, 0, 0.3, 1)', fill: 'forwards' });
	sheet.animate({ opacity: [1, 1, 0], offset: [0, 0.5, 1] }, { duration: 680, fill: 'forwards' }).finished.finally(() => sheet.remove());
}

export function goOut(screen, spot, land) {
	if (still()) { land(); return; }
	const { sheet, img, near } = copy(screen, spot, true);
	document.body.append(sheet);
	img.animate({ transform: [`scale(${near})`, 'scale(1)'] }, { duration: 680, easing: 'cubic-bezier(0.5, 0, 0.2, 1)', fill: 'forwards' });
	sheet.animate({ opacity: [0, 1] }, { duration: 220, fill: 'forwards' }).finished.finally(land);
	sheet.animate({ opacity: [1, 0] }, { delay: 680, duration: 160 }).finished.finally(() => sheet.remove());
}
