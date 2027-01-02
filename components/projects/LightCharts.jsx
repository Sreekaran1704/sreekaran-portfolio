import { useState } from 'react';
import s from './LightCharts.module.css';

const Frame = ({ title, note, children }) => <figure className={s.chart}><figcaption>{title}{note && <small>{note}</small>}</figcaption>{children}</figure>;

// Bars from zero. rows: [label, value, what it says, is this the one to look at]. `most` is the length of a full bar; `mark` is one line across them all.
export function Bars({ title, note, rows, most = Math.max(...rows.map((row) => row[1])), mark }) {
	return (
		<Frame title={title} note={note}>
			<dl className={s.bars}>
				{rows.map(([label, value, says, main]) => (
					<div key={label} data-main={main || undefined}>
						<dt>{label}</dt>
						<dd><span className={s.track}><i style={{ width: `${(value / most) * 100}%` }} />{mark && <u style={{ left: `${(mark / most) * 100}%` }} />}</span><b>{says}</b></dd>
					</div>
				))}
			</dl>
		</Frame>
	);
}

// A result and its likely range on one line. rows: [label, value, what it says, low, high, main]; without low and high, only the dot. marks: [label, value] along the bottom.
export function Ranges({ title, note, rows, from, to, marks }) {
	const x = (value) => `${((value - from) / (to - from)) * 100}%`;
	return (
		<Frame title={title} note={note}>
			<dl className={s.ranges} style={{ '--zero': x(0) }}>
				{rows.map(([label, value, says, low, high, main]) => (
					<div key={label} data-main={main || undefined}>
						<dt>{label}</dt>
						<dd><span className={s.rail}>{low !== undefined && <i style={{ left: x(low), right: `calc(100% - ${x(high)})` }} />}<u style={{ left: x(value) }} /></span><b>{says}</b></dd>
					</div>
				))}
				<div aria-hidden="true" className={s.axis}><dt /><dd><span className={s.rail}>{marks.map(([label, value]) => <em key={label} style={{ left: x(value) }}>{label}</em>)}</span><b /></dd></div>
			</dl>
		</Frame>
	);
}

// One line over time. names: the label of every point. years and events: [label, index]. averages: [from, to, label]. Point at it, or use the arrow keys, to read one value.
export function Line({ title, note, label, values, names, say, from, to, years, events = [], averages = [] }) {
	const [at, setAt] = useState(null);
	const x = (i) => (i / (values.length - 1)) * 100;
	const y = (value) => ((to - value) / (to - from)) * 100;
	const pick = (e) => {
		const box = e.currentTarget.getBoundingClientRect();
		setAt(Math.max(0, Math.min(values.length - 1, Math.round(((e.clientX - box.left) / box.width) * (values.length - 1)))));
	};
	const key = (e) => {
		const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
		if (!step) return;
		e.preventDefault();
		setAt((was) => Math.max(0, Math.min(values.length - 1, (was ?? values.length - 1 - step) + step)));
	};
	// Without averages, the highest and the latest point carry their numbers.
	const peak = values.indexOf(Math.max(...values));
	const known = averages.length ? [] : [[peak, `${say(values[peak])}, ${names[peak]}`], [values.length - 1, `${say(values.at(-1))} now`]];
	const mean = (a, b) => values.slice(a, b + 1).reduce((sum, value) => sum + value, 0) / (b + 1 - a);
	return (
		<Frame title={title} note={note}>
			<p className={s.read} aria-live="polite">{at === null ? 'Point at the line, or touch it, to read a value.' : <><b>{say(values[at])}</b> {names[at]}</>}</p>
			<div className={s.plot} role="slider" tabIndex={0} aria-label={label} aria-valuemin={0} aria-valuemax={values.length - 1} aria-valuenow={at ?? values.length - 1} aria-valuetext={`${names[at ?? values.length - 1]}: ${say(values[at ?? values.length - 1])}`} onPointerMove={pick} onPointerDown={pick} onPointerLeave={() => setAt(null)} onKeyDown={key} onBlur={() => setAt(null)}>
				<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
					<path className={s.zero} d={`M0 ${y(0)}H100`} />
					{events.map(([name, i]) => <path key={name} className={s.event} d={`M${x(i)} 0V100`} />)}
					<path className={averages.length ? s.thin : s.line} d={`M${values.map((value, i) => `${x(i).toFixed(2)} ${y(value).toFixed(2)}`).join('L')}`} />
					{averages.map(([a, b]) => <path key={a} className={s.line} d={`M${x(a)} ${y(mean(a, b))}H${x(b)}`} />)}
				</svg>
				{events.map(([name, i], n) => <span key={name} className={s.when} data-before={n < events.length - 1 || undefined} style={{ left: `${x(i)}%` }}>{name}</span>)}
				{averages.map(([a, b, name]) => <span key={name} className={s.mean} style={{ left: `${x((a + b) / 2)}%`, top: `${y(mean(a, b))}%` }}>{name}</span>)}
				{known.map(([i, text], n) => <span key={i} className={s.known} data-last={n ? '' : undefined} style={{ left: `${x(i)}%`, top: `${y(values[i])}%` }}>{text}</span>)}
				{at !== null && <u style={{ left: `${x(at)}%`, top: `${y(values[at])}%` }} />}
			</div>
			<p className={s.years} aria-hidden="true">{years.map(([name, i]) => <span key={name} style={{ left: `${x(i)}%` }}>{name}</span>)}</p>
		</Frame>
	);
}

// How RecommenderX picks a film (src/recommenderx/recommendation.py): people who rated a film you rated, then the films they gave 4 or 5.
// The films are in the site's own list of 500. The people and their ratings are made up, and the note says so.
const FILMS = ['Inception', 'Gravity', 'Up', 'Titanic'];
const PEOPLE = [['You', 5], ['Ana', 4, 5, 2], ['Ben', 5, null, 4], ['Cara', null, null, null, 5]];
export const Ratings = () => (
	<Frame title="Ana and Ben rated Inception too. So you get what they loved." note="Example people and ratings, out of 5. The films are from the site’s own list.">
		<table className={s.ratings}>
			<thead><tr><td />{FILMS.map((film) => <th key={film} scope="col">{film}</th>)}</tr></thead>
			<tbody>
				{PEOPLE.map(([name, ...stars], row) => (
					<tr key={name} data-out={name === 'Cara' || undefined}>
						<th scope="row">{name}</th>
						{FILMS.map((film, i) => <td key={film} data-pick={(row > 0 && i > 0 && stars[0] && stars[i] >= 4) || undefined}>{stars[i] ? <span>{stars[i]}</span> : <><i aria-hidden="true" /><span className="sr-only">Not rated</span></>}</td>)}
					</tr>
				))}
			</tbody>
		</table>
		<p className={s.says}><b>It suggests Gravity and Up.</b> Cara loved Titanic, but you two haven’t rated the same film, so it stays out.</p>
	</Frame>
);

// Five models on the same students, from the notebook in the Student_Success_prediction repo (701 held-out students).
const MODELS = [['Logistic regression', 75, 75.3], ['LDA', 74.6, 74.3], ['Pruned decision tree', 78.4, 70], ['K-nearest neighbors', 69.5, 66], ['Decision tree', 100, 61.2]];
const right = (at, main) => MODELS.map((row) => [row[0], row[at], `${Math.round(row[at])}%`, row[0] === main]);
export const FiveModels = () => (
	<div className={s.pair}>
		<Bars title="Students it had practiced on" note="How often each model was right. The decision tree knew them all by heart." most={100} rows={right(1, 'Decision tree')} />
		<Bars title="701 students it had never seen" note="The line, at 59%, is what you’d get by guessing that everyone graduates." most={100} mark={58.9} rows={right(2, 'Logistic regression')} />
	</div>
);
