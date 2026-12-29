import Link from 'next/link';
import { useEffect, useId, useRef } from 'react';
import { FiArrowRight, FiMail } from 'react-icons/fi';
import { journey } from '../../data/journeyData';
import { Pen } from './Buildings';
import { ART } from './JourneyArt';
import s from './Journey.module.css';

// A drawn panel. Its one small move plays the first time it is seen.
function Panel({ art, alt, open }) {
	const ref = useRef(null);
	const pen = useId();
	const Art = ART[art];
	useEffect(() => {
		const el = ref.current;
		if (!el || typeof IntersectionObserver === 'undefined') return undefined;
		const watch = new IntersectionObserver(([seen]) => { if (seen.isIntersecting) { el.setAttribute('data-play', ''); watch.disconnect(); } }, { threshold: 0.55 });
		watch.observe(el);
		return () => watch.disconnect();
	}, []);
	return (
		<div ref={ref} className={`${s.art} ${open ? s.open : ''}`}>
			<svg viewBox="0 0 800 270" preserveAspectRatio="xMidYMid slice" role="img" aria-label={alt}>
				<defs><Pen id={pen} /></defs>
				<g filter={`url(#${pen})`}><Art /></g>
			</svg>
		</div>
	);
}

export default function Journey() {
	return (
		<>
			<ol className={s.strip}>
				{journey.map(({ art, size, when, title, text, link, alt }) => (
					<li key={art} className={s[size]}>
						<Panel art={art} alt={alt} />
						<p className={s.when}>{when}</p>
						<h4>{title}</h4>
						<p className={s.text}>{text}</p>
						{link && <p className={s.link}><Link href={link[1]}>{link[0]} <FiArrowRight aria-hidden="true" /></Link></p>}
					</li>
				))}
			</ol>
			<div className={s.next}>
				<Panel art="next" open alt="Me next to four dashed outlines of people who aren’t drawn yet" />
				<div>
					<p className={s.when}>Next</p>
					<h4>This panel is still <em>empty</em></h4>
					<p className={s.text}>I trained in data, and I love to design. I’m looking for a team where I can do both: find what the numbers say, then make something people enjoy using.</p>
					<dl className={s.roles}>
						<div><dt>Data roles</dt><dd>Data analyst, business analyst, data scientist, analytics engineer, applied AI</dd></div>
						<div><dt>Design roles</dt><dd>Where knowing the data makes the design better</dd></div>
						<div><dt>Where</dt><dd>Anywhere in the US</dd></div>
					</dl>
					<p className={s.buttons}>
						<Link href="/#contact" className="np-btn">Write to me <FiMail aria-hidden="true" /></Link>
						<Link href="/resume" className="np-btn is-get">See my resume <FiArrowRight aria-hidden="true" /></Link>
					</p>
				</div>
			</div>
		</>
	);
}
