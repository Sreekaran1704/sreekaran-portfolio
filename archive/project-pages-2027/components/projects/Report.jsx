import Image from 'next/image';
import Link from 'next/link';
import { Children, useEffect, useRef, useState } from 'react';
import s from './Report.module.css';

const idOf = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^\d+-|-$/g, '');

// A plain business report: one column of words, simple tables and charts, and a list of its parts.
export function Report({ title, intro, back, children }) {
	const parts = Children.toArray(children).filter((child) => child.type === Part && !child.props.unlisted).map((child) => child.props.title);
	const body = useRef(null);
	const [now, setNow] = useState(0);

	// The part being read: the last heading above the middle of the screen.
	useEffect(() => {
		let frame;
		const look = () => {
			if (!body.current) return;
			const heads = [...body.current.querySelectorAll('h2:not([data-unlisted])')];
			const end = window.scrollY >= document.documentElement.scrollHeight - window.innerHeight - 2;
			setNow(end ? heads.length - 1 : Math.max(0, heads.findLastIndex((head) => head.getBoundingClientRect().top < window.innerHeight * 0.45)));
		};
		const onScroll = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(look); };
		look();
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll);
		return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
	}, []);

	const list = (place, marked) => (
		<nav className={place} aria-label="In this case study">
			<p>In this case study</p>
			{parts.map((part, i) => <a key={part} href={`#${idOf(part)}`} aria-current={marked && i === now ? 'true' : undefined}>{part}</a>)}
		</nav>
	);
	const [first, ...rest] = Children.toArray(children);

	return (
		<div className={s.report}>
			{list(s.side, true)}
			<article ref={body}>
				<Link href={back} className={s.back}>Back to the short story</Link>
				<h1>{title}</h1>
				<p className={s.intro}>{intro}</p>
				{first}
				{list(s.top)}
				{rest}
			</article>
		</div>
	);
}

// `unlisted`: kept out of the list of parts.
export function Part({ title, unlisted, children }) {
	return <section><h2 id={idOf(title)} data-unlisted={unlisted}>{title}</h2>{children}</section>;
}

// `stack`: on a phone each row becomes a small block, for tables with sentences in them.
export function Table({ head, rows, stack }) {
	return (
		<table className={`${s.table} ${stack ? s.stack : ''}`} data-cols={rows[0].length}>
			{head && <thead><tr>{head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>}
			<tbody>
				{rows.map((row, r) => (
					<tr key={r}>{row.map((cell, i) => (i ? <td key={i} data-label={head?.[i]}>{cell}</td> : <th key={i} scope="row">{cell}</th>))}</tr>
				))}
			</tbody>
		</table>
	);
}

// Bars from zero. groups: [{ name, rows: [[label, value, main]] }], in cents.
export function Bars({ title, note, groups }) {
	const most = Math.max(...groups.flatMap((group) => group.rows.map((row) => row[1])));
	return (
		<figure className={s.chart}>
			<figcaption>{title}<small>{note}</small></figcaption>
			{groups.map((group, g) => (
				<div key={g}>
					{group.name && <p className={s.group}>{group.name}</p>}
					<dl>
						{group.rows.map(([label, value, main]) => (
							<div key={label} className={s.row} data-main={main || undefined}>
								<dt>{label}</dt>
								<dd><i style={{ width: `${(value / most) * 84}%` }} /><span>{value.toFixed(1)}¢</span></dd>
							</div>
						))}
					</dl>
				</div>
			))}
		</figure>
	);
}

// A result and its likely range on one line. rows: [[label, value, low, high, main]], in cents.
export function Ranges({ title, note, rows, from = -4, to = 2, marks }) {
	const x = (value) => ((value - from) / (to - from)) * 100;
	const say = (value) => `${Math.abs(value).toFixed(1)}¢ ${value < 0 ? 'less' : 'more'}`;
	return (
		<figure className={s.chart} style={{ '--zero': `${x(0)}%` }}>
			<figcaption>{title}<small>{note}</small></figcaption>
			<dl>
				{rows.map(([label, value, low, high, main]) => (
					<div key={label} className={`${s.row} ${s.range}`} data-main={main || undefined}>
						<dt>{label}</dt>
						<dd><span className={s.unseen}>{`${say(value)}, likely between ${say(low)} and ${say(high)}`}</span><i style={{ left: `${x(low)}%`, width: `${x(high) - x(low)}%` }} /><b style={{ left: `${x(value)}%` }} /></dd>
					</div>
				))}
			</dl>
			<div className={`${s.row} ${s.axis}`} aria-hidden="true"><span /><p>{marks.map(([label, value]) => <span key={label} style={{ left: `${x(value)}%` }} data-end={value === to || undefined}>{label}</span>)}</p></div>
		</figure>
	);
}

// Phone screens side by side. items: [{ title, line, shots: [[name, src, alt]] }]
export function Screens({ items }) {
	return items.map(({ title, line, shots }) => (
		<figure key={title} className={s.screens}>
			<figcaption>{title}<small>{line}</small></figcaption>
			<div>{shots.map(([name, src, alt]) => <p key={src}><Image src={src} alt={alt} width={780} height={1718} sizes="(max-width: 900px) 44vw, 250px" /><span>{name}</span></p>)}</div>
		</figure>
	));
}

export function Links({ items }) {
	return (
		<p className={s.links}>
			{items.map(([label, href]) => href.startsWith('/') ? <Link key={href} href={href}>{label}</Link> : <a key={href} href={href} target="_blank" rel="noopener noreferrer">{label}</a>)}
			<button type="button" onClick={() => window.print()}>Print or save as PDF</button>
		</p>
	);
}
