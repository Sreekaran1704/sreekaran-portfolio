import { useMemo, useState } from 'react';
import s from './CaseStory.module.css';
import m from './MarketStory.module.css';

// Counts from the live site on 28 December 2026: listings first seen in the last
// 30 days that mention each skill. Excel, Scala and AWS are left out, because the
// matcher below overcounts them.
const ASKED = {
	'Data Analyst': [['Power BI', 308], ['Tableau', 296], ['SQL', 87], ['Python', 19]],
	'BI Developer': [['Power BI', 29], ['SQL', 10], ['Google Cloud', 8], ['Tableau', 7]],
	'Analytics Engineer': [['SQL', 20], ['dbt', 15], ['Power BI', 15], ['Python', 13]],
	'Applied AI': [['machine learning', 371], ['LLMs', 51], ['Python', 13], ['Azure', 12]],
};

function Pills({ label, options, value, onPick }) {
	return (
		<div className={m.pills} role="group" aria-label={label}>
			{options.map((name) => <button key={name} type="button" aria-pressed={value === name} onClick={() => onPick(name)}>{name}</button>)}
		</div>
	);
}

export function AskedFor() {
	const [role, setRole] = useState('Data Analyst');
	const rows = ASKED[role];
	const top = rows[0][1];
	return (
		<figure className={m.lead}>
			<figcaption>
				<h2>{role} jobs ask for <mark>{rows[0][0]}</mark> most</h2>
				<p>How many new listings mentioned each skill, in the 30 days to December 28, 2026.</p>
			</figcaption>
			<Pills label="Pick a job" options={Object.keys(ASKED)} value={role} onPick={setRole} />
			<dl className={m.bars} aria-live="polite">
				{rows.map(([skill, count], i) => (
					<div key={i} className={i ? undefined : m.top}>
						<dt>{skill === 'machine learning' ? 'Machine learning' : skill}</dt>
						<dd><i style={{ width: `${(count / top) * 100}%` }} aria-hidden="true" /><span>{count}</span></dd>
					</div>
				))}
			</dl>
			<p className={m.note}>Listings, not people hired. One company can post the same job many times.</p>
		</figure>
	);
}

/* ---------- The matcher, the same rules the real one uses ---------- */

const SKILLS = {
	SQL: ['sql', 'postgresql', 'mysql'], Python: ['python'], R: ['\\br\\b(?=.*(stat|data|analy))'], Java: ['java(?!script)'], Scala: ['scala'],
	Tableau: ['tableau'], 'Power BI': ['power ?bi'], Excel: ['excel', 'vlookup', 'pivot table'], Looker: ['looker'], dbt: ['\\bdbt\\b'], Airflow: ['airflow'], Git: ['\\bgit\\b', 'github', 'gitlab'],
	AWS: ['aws', 'amazon web services', 'redshift', 's3\\b'], Azure: ['azure'], GCP: ['gcp', 'google cloud', 'bigquery'], Snowflake: ['snowflake'], Databricks: ['databricks'],
	'Machine Learning': ['machine learning', '\\bml\\b'], 'A/B Testing': ['a/b testing', 'ab testing', 'experimentation'], ETL: ['\\betl\\b', 'elt\\b'], 'Data Warehousing': ['data warehous'], Statistics: ['statistic', 'regression', 'hypothesis testing'],
	'Deep Learning': ['deep learning', 'neural network'], 'LLM/GenAI': ['large language model', '\\bllm\\b', 'generative ai', 'genai', 'gpt', 'rag\\b'], Spark: ['spark'], PowerPoint: ['powerpoint', 'stakeholder present'],
};
const ROLES = [['Analytics Engineer', /analytics engineer/], ['BI Developer', /\bbi\b.*(developer|engineer)|business intelligence (developer|engineer)/], ['Applied AI', /applied ai|ai engineer|machine learning engineer|\bml engineer\b/], ['Data Scientist', /data scientist/], ['Data Engineer', /data engineer/], ['Business Analyst', /business analyst/], ['Data Analyst', /data analyst/]];
const LEVELS = [['Senior', /\bsenior\b|\bsr\.?\b|\blead\b|\bprincipal\b|\bstaff\b/], ['Entry', /\bjunior\b|\bjr\.?\b|\bentry.level\b|\bintern(ship)?\b|\bnew grad\b|\bassociate\b/]];
const first = (list, text, other) => (list.find(([, rule]) => rule.test(text)) || [other])[0];

// A whole word that only contains a skill's letters is a slip, like "excellent".
const SLIPS = { Excel: /excel[a-z]/, Scala: /scala[a-z]/, AWS: /[a-z]aws/ };

function sort(title, body) {
	const text = `${title} ${body}`.toLowerCase();
	const skills = Object.entries(SKILLS).filter(([, rules]) => rules.some((rule) => new RegExp(rule).test(text))).map(([name]) => {
		const slip = SLIPS[name];
		const clean = slip && !new RegExp(`(^|[^a-z])${name.toLowerCase()}([^a-z]|$)`).test(text);
		return [name, clean ? (text.match(new RegExp(`[a-z]*${slip.source}[a-z]*`)) || [])[0] : undefined];
	});
	return { role: first(ROLES, title.toLowerCase(), 'Other'), level: first(LEVELS, title.toLowerCase(), 'Mid'), skills };
}

const SAMPLES = {
	'An easy one': ['Senior Data Analyst', 'You’ll build Power BI dashboards, write SQL and explain what changed.'],
	'A tricky one': ['Junior BI Developer', 'We want excellent communication and scalable reports in Tableau.'],
};

export function SortOne() {
	const [[title, body], setJob] = useState(SAMPLES['An easy one']);
	const found = useMemo(() => sort(title, body), [title, body]);
	const picked = Object.keys(SAMPLES).find((k) => SAMPLES[k][0] === title && SAMPLES[k][1] === body);
	const slips = found.skills.filter(([, why]) => why);
	return (
		<div className={m.sort}>
			<div className={m.listing}>
				<Pills label="Pick a made-up listing" options={Object.keys(SAMPLES)} value={picked} onPick={(k) => setJob(SAMPLES[k])} />
				<label>Job title<input value={title} maxLength={120} onChange={(e) => setJob([e.target.value, body])} /></label>
				<label>What it says<textarea rows={5} value={body} maxLength={3000} onChange={(e) => setJob([title, e.target.value])} /></label>
				<p className={s.small}>Or paste a real one over it. It’s sorted here on this page and sent nowhere.</p>
			</div>
			<div className={m.found} aria-live="polite">
				<h3>What it sees</h3>
				<dl>
					<div><dt>Job</dt><dd>{found.role}</dd></div>
					<div><dt>Level</dt><dd>{found.level}</dd></div>
					<div><dt>Skills</dt><dd>{found.skills.length ? found.skills.map(([name, why]) => <span key={name} className={why ? m.slip : undefined}>{name}{why && <small>oops</small>}</span>) : 'None it knows'}</dd></div>
				</dl>
				{slips.map(([name, why]) => <p key={name} className={m.oops}>It saw “{why}” and counted <strong>{name}</strong>.</p>)}
			</div>
		</div>
	);
}

/* ---------- 75 percent ---------- */

export function Growth() {
	return (
		<div className={m.growth}>
			<p><strong>+75%</strong><span>What the weekly note said about data engineer jobs.</span></p>
			<div>
				<div className={m.cards} role="img" aria-label="Four listings became seven">
					{Array.from({ length: 7 }, (_, i) => <i key={i} className={i > 3 ? m.added : undefined} />)}
				</div>
				<p>What happened: 4 listings became 7.</p>
			</div>
		</div>
	);
}

/* ---------- Every day since July ---------- */

const DAYS = 160; // July 22 to December 28, 2026
const missed = (day) => (day >= 92 && day <= 133) || day === 141;

export function EveryDay() {
	return (
		<figure className={m.days}>
			<div role="img" aria-label="Each day from July 22 to December 28. It collected listings on 117 days, with one gap from October 22 to December 2.">
				{Array.from({ length: DAYS }, (_, i) => <i key={i} className={missed(i) ? m.missed : undefined} />)}
			</div>
			<p className={m.axis} aria-hidden="true"><span>July 22</span><span className={m.gap}>Six weeks of nothing</span><span>December 28</span></p>
			<figcaption>One line for each day. A tall line means it collected that day’s listings.</figcaption>
		</figure>
	);
}
