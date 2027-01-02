// There is one name on the page. On the cover it is the masthead; once the story starts it is the
// small one at the top (SiteNav.jsx), and in between it is this: the same letters, shrinking from one
// place to the other. Only position, size and opacity change, so the graphics chip does all of it.
const html = () => document.documentElement;
export const FLIGHT = { duration: 760, easing: 'cubic-bezier(0.62, 0, 0.18, 1)' };
// The menu is out of the way before the name lands, and closes up only after it has left.
export const MAKE_ROOM = { duration: 430, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' };
export const CLOSE_UP = { ...MAKE_ROOM, duration: 520, delay: 200, fill: 'backwards' };
let now = null;

const settle = (small) => {
	if (small) html().dataset.story = '';
	else delete html().dataset.story;
	window.dispatchEvent(new Event('namechange'));
};

// `small` is where the name should end up. Without `fly` it is simply there.
export function setName(small, fly = true) {
	now?.();
	if (small === 'story' in html().dataset) return;
	const big = document.querySelector('.np-masthead .np-plate');
	const mark = document.querySelector('[data-site-nav] [data-mark] img');
	const a = big?.getBoundingClientRect();
	settle(small);
	const b = mark?.getBoundingClientRect();
	if (!fly || !a?.width || !b?.width || a.bottom < 0) return;
	// Both are drawn to one scale, so matching their letters is matching their heights.
	const share = 1767 / (big.naturalWidth || 2771); // how much of the title is the name
	const scale = b.width / (share * a.width);
	const box = document.createElement('div');
	box.setAttribute('aria-hidden', 'true');
	box.className = 'np-flier';
	box.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
	const letters = new Image();
	letters.src = mark.currentSrc || mark.src;
	letters.style.width = `${share * 100}%`;
	const title = new Image(); // the whole title, with its shadow: "Portfolio" is left behind as it goes
	title.src = big.currentSrc || big.src;
	title.style.width = '100%';
	box.append(letters, title);
	document.body.append(box);
	html().dataset.flying = '';
	const way = { ...FLIGHT, direction: small ? 'normal' : 'reverse', fill: 'both' };
	title.animate([{ opacity: 1 }, { opacity: 0, offset: 0.4 }, { opacity: 0 }], { ...way, easing: 'linear' });
	// It shrinks a little ahead of its climb, so it is already small when it reaches the menu.
	box.animate([{ scale: 1, easing: FLIGHT.easing }, { scale, offset: 0.72 }, { scale }], { ...way, easing: 'linear' });
	const move = box.animate([{ translate: '0px 0px' }, { translate: `${b.left - a.left}px ${b.top - a.top}px` }], way);
	now = () => { now = null; move.onfinish = null; box.remove(); delete html().dataset.flying; };
	move.onfinish = () => now?.();
}
