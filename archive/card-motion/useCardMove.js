import { useEffect, useRef } from 'react';
import { MOVES, settle } from './cardMoves';

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// On a phone a card has no neighbours beside it, so it needn't wait its turn.
const alone = () => window.matchMedia('(max-width: 719px)').matches;

// Runs a card's moment once, when most of its picture is on screen, and again
// when a mouse comes to the picture. Neighbours take turns, so there is one
// thing to watch at a time. With less motion asked for, or no JavaScript, the
// pictures just stay still.
export default function useCardMove(url, turn = 0) {
	const ref = useRef(null);
	const frame = useRef(0);

	const play = () => {
		const root = ref.current;
		if (!root || frame.current || still()) return;
		const [draw, length] = MOVES[url];
		let begun = 0;
		const step = (now) => {
			begun ||= now;
			const t = (now - begun) / 1000;
			if (t >= length) {
				frame.current = 0;
				settle(root);
				return;
			}
			draw(root, t);
			frame.current = requestAnimationFrame(step);
		};
		frame.current = requestAnimationFrame(step);
	};

	useEffect(() => {
		const root = ref.current;
		if (!root || typeof IntersectionObserver === 'undefined') return undefined;
		let timer;
		const observer = new IntersectionObserver(([entry]) => {
			if (!entry.isIntersecting) return;
			observer.disconnect();
			timer = setTimeout(play, alone() ? 250 : 350 + turn * 1300);
		}, { threshold: 0.7 });
		observer.observe(root);
		return () => {
			observer.disconnect();
			clearTimeout(timer);
			cancelAnimationFrame(frame.current);
			frame.current = 0;
			settle(root);
		};
		// A card keeps its project for as long as it is on the page.
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	return { ref, onPointerEnter: (event) => event.pointerType === 'mouse' && play() };
}
