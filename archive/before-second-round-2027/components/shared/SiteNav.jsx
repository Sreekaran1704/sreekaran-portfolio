import Link from 'next/link';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import EditionToggle from './EditionToggle';
import Nameplate from './Nameplate';
import PhoneBar from './PhoneBar';
import { resumePdf } from '../../data/resume';
import { CLOSE_UP, MAKE_ROOM } from '../../lib/nameFlight';
import styles from './SiteNav.module.css';

// `id` is the section a link stands for; a phone keeps the first few in reach and the rest in More.
const lists = {
	portfolio: [
		{ name: 'Home', href: '/', id: 'home' },
		{ name: 'Experience', href: '/#experience', id: 'experience' },
		{ name: 'Projects', href: '/#projects', id: 'projects' },
		{ name: 'About', href: '/#about', id: 'about' },
		{ name: 'Writing', href: '/#articles', id: 'articles' },
		{ name: 'Skills', href: '/#skills', id: 'skills' },
		{ name: 'Contact', href: '/#contact', id: 'contact' },
		{ name: 'Resume', href: resumePdf, label: 'Resume, a PDF (opens in a new tab)' },
	],
};

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;
// Where a word sits on the pencil, without any movement it is in the middle of.
const leftOn = (el, pencil) => { let x = 0; for (let at = el; at && at !== pencil; at = at.offsetParent) x += at.offsetLeft; return x; };
const readSpots = (pencil) => Object.fromEntries([...pencil.querySelectorAll('[data-spot]')].map((word) => [word.dataset.spot, [leftOn(word, pencil), word.offsetWidth]]));

// Bare wood under the word: one blade stroke on each of the three faces you can see,
// each landing a little differently. Drawn on a 60px tall pencil.
function Carved({ left, width }) {
	const a = 15;
	const b = a + width + 10;
	const start = `M${a + 3} 2Q${a - 7} 9 ${a + 1} 17.5Q${a - 12} 27 ${a - 1} 43.5Q${a - 5} 51 ${a + 6} 58`;
	const end = `${b - 1} 58Q${b + 8} 50 ${b + 1} 43.5Q${b + 11} 33 ${b - 1} 17.5Q${b + 4} 8 ${b - 5} 2`;
	return (
		<span className={styles.carved} data-carved="" style={{ left: left - 20, '--cut': `${b + 15}px` }}>
			<span style={{ clipPath: `path("${start}L${end}Z")` }}><i style={{ left: 20 - left }} /></span>
			<svg viewBox={`0 4 ${b + 15} 52`} width={b + 15} height="52" aria-hidden="true"><path d={start} /><path d={`M${end}`} /></svg>
		</span>
	);
}

// On a laptop this is one impossibly long pencil: the sections are printed on its side, and the
// one you are in is carved down to bare wood. Its other end is the edition switch.
// On a phone it is a bar at the thumb (PhoneBar), and this row keeps the date and the edition switch.
export default function SiteNav({ plate, home, mark, today, mastRef, onHome }) {
	const router = useRouter();
	const links = lists[plate];
	const first = links[0].id;
	const held = useRef(null);
	const pencil = useRef(null);
	const [spots, setSpots] = useState({});
	const [active, setActive] = useState('');
	const [stuck, setStuck] = useState(/^\/(404|projects\/.+(\]|long-version|technical))$/.test(router.pathname)); // these pages have no masthead above them
	const [story, setStory] = useState(false); // the front page's story has left its cover (lib/nameFlight.js)
	const small = stuck || story;
	const was = useRef(null);

	useEffect(() => {
		let frame;
		const update = () => {
			setStuck(mastRef.current.getBoundingClientRect().bottom <= 60);
			if (router.pathname !== home) return setActive(router.pathname.startsWith('/projects') ? 'projects' : '');
			const sections = links
				.filter((link) => link.href.startsWith(`${home}#`))
				.map((link) => document.getElementById(link.id))
				.filter(Boolean)
				.map((el) => ({ id: el.id, top: el.getBoundingClientRect().top }))
				.sort((a, b) => a.top - b.top);
			const line = window.innerHeight * 0.3;
			const max = document.documentElement.scrollHeight - window.innerHeight;
			let at = sections.findLastIndex((section) => section.top <= line);
			if (max > 0 && window.scrollY >= max - 2) at = sections.length - 1;
			const current = sections[at]?.id || first;
			// A pressed link stays circled while the page travels to it, so the pen
			// doesn't circle every section on the way.
			if (held.current && held.current.id !== current && performance.now() < held.current.until) return undefined;
			held.current = null;
			return setActive(current);
		};
		const soon = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update); };
		const letGo = () => { held.current = null; };
		const settle = () => { letGo(); soon(); };
		const events = [['wheel', letGo], ['touchmove', letGo], ['scrollend', settle], ['scroll', soon], ['resize', soon]];
		update();
		for (const [name, fn] of events) window.addEventListener(name, fn, { passive: true });
		return () => {
			cancelAnimationFrame(frame);
			for (const [name, fn] of events) window.removeEventListener(name, fn);
		};
	}, [router.pathname, home, links, first, mastRef]);

	// Where each word sits on the pencil. A word keeps room for its bold self, so this only changes with the window.
	useEffect(() => {
		const el = pencil.current;
		const measure = () => {
			const next = readSpots(el);
			was.current = [...el.querySelectorAll('li')].map((li) => leftOn(li, el));
			setSpots((old) => (JSON.stringify(old) === JSON.stringify(next) ? old : next));
		};
		const watch = new ResizeObserver(measure);
		watch.observe(el);
		watch.observe(el.querySelector('ul'));
		return () => watch.disconnect();
	}, []);

	useEffect(() => {
		const read = () => setStory('story' in document.documentElement.dataset);
		read();
		window.addEventListener('namechange', read);
		return () => window.removeEventListener('namechange', read);
	}, []);

	// The words share the whole pencil. When the name arrives they move over for it, and back when it leaves.
	useIsoLayoutEffect(() => {
		const el = pencil.current;
		const from = was.current;
		if (!from) return;
		const items = [...el.querySelectorAll('li')];
		was.current = items.map((li) => leftOn(li, el));
		setSpots(readSpots(el));
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		items.forEach((li, i) => {
			const by = from[i] - was.current[i];
			if (!by) return;
			const path = [{ transform: `translateX(${by}px)` }, { transform: 'none' }];
			li.animate(path, small ? MAKE_ROOM : CLOSE_UP);
			if (li.querySelector('[aria-current]')) el.querySelector('[data-carved]')?.animate(path, small ? MAKE_ROOM : CLOSE_UP);
		});
	}, [small]);

	const press = (link) => (event) => {
		if (link.href === home) onHome(event);
		if (router.pathname !== home || !link.id) return;
		held.current = { id: link.id, until: event.timeStamp + 2000 };
		setActive(link.id);
	};
	const here = (link) => Boolean(active) && link.id === active;

	return (
		<nav className={styles.nav} data-site-nav="" data-plate={plate} data-stuck={stuck} data-name={small ? 'small' : 'big'} aria-label="Sections">
			<div ref={pencil} className={styles.row}>
				<span className={styles.body} />
				{spots[active]?.[1] > 0 && <Carved key={active} left={spots[active][0]} width={spots[active][1]} />}
				<div className={styles.start}>
					<span className={styles.date}><span>{today.split(', ')[0]}, </span>{today.split(', ')[1]}</span>
					<Link href={home} className={styles.mark} data-mark="" onClick={onHome}>
						<Nameplate plate="name" size="small" alt={mark} />
					</Link>
				</div>
				<ul className={styles.links}>
					{links.map((link) => (
						<li key={link.name}>
							<Link href={link.href} aria-label={link.label} target={link.label && '_blank'} rel={link.label && 'noreferrer'} aria-current={here(link) ? 'location' : undefined} onClick={press(link)}><span className={styles.word} data-word={link.name} data-spot={link.id}>{link.name}</span></Link>
						</li>
					))}
				</ul>
				{/* On a phone the bar below has no room for it, and nobody should have to look for it. */}
				<a href={resumePdf} target="_blank" rel="noreferrer" aria-label="Resume, a PDF (opens in a new tab)" className={styles.resume} data-resume="">Resume</a>
				<EditionToggle short />
			</div>
			<PhoneBar links={links} reach={3} here={here} press={press} />
		</nav>
	);
}
