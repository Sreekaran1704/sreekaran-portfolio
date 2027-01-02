import { useEffect, useRef } from 'react';
import s from './AskMe.module.css';

const MOUTHS = ['a', 'd', 'b', 'hm', 'c', 'a', 'b', 'd', 'soft', 'c', 'b', 'a', 'hm', 'd'];
const EYES = { wait: 'front', look: 'down', listen: 'down', think: 'up', talk: 'front' };

const Layer = ({ name, part }) => <img src={`/ask/${name}.webp`} alt="" loading="lazy" decoding="async" draggable="false" data-part={part} data-name={name} />;

// The drawn me. Each part is a picture; one loop leans the head, raises an arm, blinks and moves the mouth.
// It runs only while the chair is on screen. Every value eases to where it should be, so no change of mood can jump.
export default function AskMeCharacter({ mood }) {
	const box = useRef(null);
	const now = useRef(mood);
	const pose = useRef(null);

	useEffect(() => {
		const el = box.current;
		const all = [...el.querySelectorAll('img')];
		const named = (start) => all.filter((img) => img.dataset.name.startsWith(start));
		const part = (name) => all.filter((img) => img.dataset.part === name);
		const [head, rest, ear, hand, body, eyes, mouths] = [part('head'), part('rest'), part('ear'), part('hand'), part('body'), named('eyes-'), named('mouth-')];
		const at = { lean: 0, nod: 0, ear: 0, hand: 0 };
		const move = (imgs, transform) => imgs.forEach((img) => { img.style.transform = transform; });
		const show = (imgs, on) => imgs.forEach((img) => { const v = on ? 'visible' : 'hidden'; if (img.style.visibility !== v) img.style.visibility = v; });
		const pick = (imgs, name) => imgs.forEach((img) => show([img], img.dataset.name.endsWith(`-${name}`)));
		const draw = (t, dt) => {
			const m = now.current;
			const ease = (key, to, speed) => { at[key] += (to - at[key]) * (1 - Math.exp(-dt * speed)); };
			// one arm goes down before the other comes up
			ease('ear', m === 'listen' && at.hand < 0.1 ? 1 : 0, 11);
			ease('hand', m === 'talk' && at.ear < 0.1 ? 1 : 0, 11);
			ease('lean', { listen: 5, think: -3, talk: Math.sin(t * 1.9) * 2 }[m] || 0, 9);
			ease('nod', { listen: Math.max(0, Math.sin(t * 3.4)) * 0.9, talk: Math.sin(t * 5.2) * 0.45 }[m] ?? Math.sin(t * 1.6) * 0.18, 14);
			show(ear, at.ear > 0.03); show(hand, at.hand > 0.03); show(rest, at.ear <= 0.03 && at.hand <= 0.03);
			move(ear, `rotate(${(1 - at.ear) * 62}deg)`);
			move(hand, `rotate(${(1 - at.hand) * 34 + at.hand * Math.sin(t * 3.1) * 5}deg)`);
			move([...head, ...eyes, ...mouths], `translateY(${at.nod}%) rotate(${at.lean}deg)`);
			move(body, `scaleY(${1 + Math.sin(t * 1.6) * 0.004})`);
			const beat = t % 7.3; // two blinks, unevenly
			pick(eyes, (beat > 2.1 && beat < 2.23) || (beat > 5.6 && beat < 5.73) ? 'shut' : EYES[m]);
			pick(mouths, m === 'talk' ? MOUTHS[Math.floor(t / 0.11) % MOUTHS.length] : m === 'think' ? 'hm' : 'soft');
		};
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			pose.current = () => draw(0, 10);
			pose.current(); pose.current();
			return () => { pose.current = null; };
		}
		let frame = 0; let was = 0;
		const loop = (ms) => { draw(ms / 1000, Math.min(0.05, (ms - was) / 1000)); was = ms; frame = requestAnimationFrame(loop); };
		const seen = new IntersectionObserver(([entry]) => {
			cancelAnimationFrame(frame);
			if (entry.isIntersecting) frame = requestAnimationFrame(loop);
		});
		seen.observe(el);
		draw(0, 0);
		return () => { seen.disconnect(); cancelAnimationFrame(frame); };
	}, []);

	useEffect(() => { now.current = mood; pose.current?.(); pose.current?.(); }, [mood]);

	return (
		<div ref={box} className={s.character} data-mood={mood} role="img" aria-label="A drawing of Sreekaran in an armchair, across the table from you">
			{['body', 'right', 'ear', 'hand', 'head'].map((name) => <Layer key={name} name={`${name}-edge`} part={name === 'right' ? 'rest' : name} />)}
			<Layer name="body" part="body" /><Layer name="head" part="head" />
			{['front', 'down', 'up', 'shut'].map((name) => <Layer key={name} name={`eyes-${name}`} part="eyes" />)}
			{['soft', 'hm', 'a', 'b', 'c', 'd'].map((name) => <Layer key={name} name={`mouth-${name}`} part="mouth" />)}
			<Layer name="right" part="rest" /><Layer name="ear" part="ear" /><Layer name="hand" part="hand" />
		</div>
	);
}
