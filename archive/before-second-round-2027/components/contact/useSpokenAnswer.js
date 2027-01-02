import { useCallback, useEffect, useState } from 'react';

const WORDS_A_SECOND = 9;
const LONGEST = 9; // seconds: a long answer is said faster, so nobody waits for it

// Lets an answer out word by word. `turn` tells two answers with the same words apart.
export function useSpokenAnswer(answer, turn) {
	const [said, setSaid] = useState({ turn: 0, words: 0 });
	const total = answer.split(/\s+/).filter(Boolean).length;
	const heard = said.turn === turn ? said.words : 0;

	useEffect(() => {
		if (!total) return undefined;
		const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const pace = still ? Infinity : Math.max(WORDS_A_SECOND, total / LONGEST);
		const start = performance.now();
		const timer = setInterval(() => {
			const words = Math.min(total, Math.ceil(((performance.now() - start) / 1000) * pace));
			setSaid((was) => (was.turn === turn && was.words >= words ? was : { turn, words }));
			if (words === total) clearInterval(timer);
		}, 60);
		return () => clearInterval(timer);
	}, [turn, total]);

	const finish = useCallback(() => setSaid({ turn, words: Infinity }), [turn]);
	return { heard, talking: total > 0 && heard < total, finish };
}
