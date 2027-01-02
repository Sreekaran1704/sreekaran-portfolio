import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import Pen from './Pen';
import styles from './PhoneBar.module.css';

const arrow = <svg className={styles.arrow} viewBox="0 0 10 7" aria-hidden="true"><path d="M1 5.5 5 1.5 9 5.5" /></svg>;

// The phone's navigation. More opens the rest just above the bar, and takes the name of the
// section you are in when it is one of those, so the circle always says where you are.
export default function PhoneBar({ links, reach, here, press }) {
	const router = useRouter();
	const bar = useRef(null);
	const more = useRef(null);
	const [open, setOpen] = useState(false);
	const rest = links.slice(reach);
	const inside = rest.find(here);

	useEffect(() => {
		if (!open) return undefined;
		const close = () => setOpen(false);
		const key = (event) => { if (event.key === 'Escape') { close(); more.current.focus(); } };
		// Moving on with the keyboard closes it too.
		const left = (event) => { if (event.relatedTarget && !bar.current.contains(event.relatedTarget)) close(); };
		const wide = window.matchMedia('(min-width: 1080px)');
		const el = bar.current;
		document.addEventListener('keydown', key);
		el.addEventListener('focusout', left);
		wide.addEventListener('change', close);
		router.events.on('routeChangeStart', close);
		return () => {
			document.removeEventListener('keydown', key);
			el.removeEventListener('focusout', left);
			wide.removeEventListener('change', close);
			router.events.off('routeChangeStart', close);
		};
	}, [open, router.events]);

	const item = (link) => (
		<li key={link.name}>
			<Link href={link.href} aria-label={link.label} target={link.label && '_blank'} rel={link.label && 'noreferrer'} aria-current={here(link) ? 'location' : undefined} onClick={(event) => { setOpen(false); press(link)(event); }}>
				<Pen on={here(link)}>{link.name}</Pen>
			</Link>
		</li>
	);

	return (
		<div ref={bar} className={styles.dock} data-more={open ? 'open' : undefined}>
			{open && <div className={styles.dim} onClick={() => setOpen(false)} />}
			<ul className={styles.bar} data-phone-bar="">
				{links.slice(0, reach).map(item)}
				<li>
					<button ref={more} type="button" aria-expanded={open} aria-controls="more-sections" aria-label={inside ? `${inside.name}, more sections` : 'More sections'} onClick={() => setOpen(!open)}>
						<Pen on={Boolean(inside)} sign={arrow}>{inside ? inside.name : 'More'}</Pen>
					</button>
				</li>
			</ul>
			<ul id="more-sections" className={styles.sheet} hidden={!open}>{rest.map(item)}</ul>
		</div>
	);
}
