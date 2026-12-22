import { useEffect, useRef, useState } from 'react';
import { reports } from '../../data/reportsData';
import { PricingCartoon, AdmissionsCartoon } from './ReportCartoons';

// A special report in the manner of a newspaper's scroll-through features: the
// beats of one real case run down the left, and the exhibit on the right is
// pinned while it redraws for the beat being read. On a phone each beat
// carries its own copy of the exhibit, drawn at that beat, so nothing has to
// stay pinned on a small screen.

/* ---------- Sree Nirman: bid pricing ---------- */

const BIDS = [
	['B-041', 'Zone A', '240', '9 mo', '₹38.6L'],
	['B-057', 'Zone C', '180', '7 mo', '₹29.1L'],
	['B-063', 'Zone B', '300', '11 mo', '₹47.9L'],
	['B-078', 'Zone A', '150', '6 mo', '₹24.3L'],
	['B-092', 'Zone D', '220', '8 mo', '₹35.0L'],
];

const SYNTHETIC = [
	['S-001', 'Zone B', '210', '8 mo', '₹33.4L'],
	['S-002', 'Zone D', '260', '10 mo', '₹41.7L'],
	['S-003', 'Zone A', '170', '7 mo', '₹27.8L'],
];

function Ledger({ withSynthetic }) {
	const rows = withSynthetic ? [...BIDS.slice(0, 3), ...SYNTHETIC] : BIDS;
	return (
		<table className="sr-ledger">
			<thead>
				<tr>
					<th>Bid</th>
					<th>Zone</th>
					<th>Plot, sq yd</th>
					<th>Build</th>
					<th>Quoted</th>
				</tr>
			</thead>
			<tbody>
				{rows.map((row) => (
					<tr key={row[0]} className={row[0].startsWith('S') ? 'is-synthetic' : ''}>
						{row.map((cell, i) => (
							<td key={i}>{cell}</td>
						))}
					</tr>
				))}
			</tbody>
		</table>
	);
}

function TerrainChart() {
	// Two lines that cross: what last year's bids imply, and what the ground costs now.
	const past = 'M20,40 L90,52 L160,66 L230,80 L300,92';
	const now = 'M20,104 L90,92 L160,74 L230,52 L300,30';
	return (
		<svg className="sr-chart" viewBox="0 0 320 130" role="img" aria-label="Illustrative chart: prices implied by past bids fall while today's terrain cost rises, and the lines cross.">
			{[30, 65, 100].map((y) => (
				<line key={y} x1="20" x2="300" y1={y} y2={y} className="sr-grid" />
			))}
			<path d={past} className="sr-line is-past" />
			<path d={now} className="sr-line is-now" />
			<circle cx="176" cy="69" r="5" className="sr-cross" />
			<text x="24" y="32" className="sr-label">Past bids imply</text>
			<text x="300" y="22" className="sr-label is-end is-now">Terrain cost today</text>
			<text x="176" y="122" className="sr-label is-middle">The lines cross: history now misprices</text>
		</svg>
	);
}

function ModelBoard() {
	const models = ['Linear baseline', 'Ridge', 'Lasso'];
	return (
		<div className="sr-board">
			<div className="sr-board-row is-head">
				<span>Model</span>
				<span>R²</span>
				<span>MSE</span>
				<span>MAE</span>
			</div>
			{models.map((m) => (
				<div key={m} className="sr-board-row">
					<span>{m}</span>
					<i aria-label="scored" />
					<i aria-label="scored" />
					<i aria-label="scored" />
				</div>
			))}
			<p className="sr-board-foot">
				<b>MLflow</b> Every run logged; the selected version registered for reuse.
			</p>
		</div>
	);
}

function PriceBand() {
	const drivers = [
		['Material cost', 92],
		['Labor', 71],
		['Location', 54],
		['Project duration', 33],
	];
	return (
		<div className="sr-band">
			<p className="sr-band-title">Bid B-104 · estimated price</p>
			<div className="sr-band-scale" aria-label="Illustrative estimate: a price range with a lower and an upper bound">
				<span className="sr-band-range">
					<b>₹36.2L</b>
					<b>₹42.4L</b>
				</span>
			</div>
			<p className="sr-band-caption">A 10 to 20% range, not a single number</p>
			<ol className="sr-drivers">
				{drivers.map(([name, w], i) => (
					<li key={name}>
						<span>
							{i + 1}. {name}
						</span>
						<i style={{ width: `${w}%` }} />
					</li>
				))}
			</ol>
			<p className="sr-stamp">50% less time per bid</p>
		</div>
	);
}

function BidExhibit({ step }) {
	const titles = ['The record', 'Why history failed', 'Real bids, plus synthetic ones', 'The benchmark', 'What the tool returns'];
	return (
		<figure className="sr-exhibit-card">
			<figcaption className="sr-exhibit-head">
				<span>Exhibit A</span> {titles[step]}
			</figcaption>
			<div className="sr-exhibit-body" key={step}>
				{step === 0 && (
					<>
						<Ledger />
						<p className="sr-count">150–200 real bids on record</p>
					</>
				)}
				{step === 1 && <TerrainChart />}
				{step === 2 && (
					<>
						<Ledger withSynthetic />
						<ul className="sr-chips" aria-label="Feature groups">
							<li>Material cost</li>
							<li>Labor</li>
							<li>Location</li>
							<li>Duration</li>
							<li className="is-more">20+ features</li>
						</ul>
						<p className="sr-count">Checked against market rates, supplier pricing and procurement costs</p>
					</>
				)}
				{step === 3 && <ModelBoard />}
				{step === 4 && <PriceBand />}
			</div>
		</figure>
	);
}

/* ---------- Avanthi: the admission-message test ---------- */

function Routes() {
	return (
		<>
			<ul className="sr-routes" aria-label="How families arrived">
				<li>School representative</li>
				<li>Walk-in</li>
				<li>Phone or online</li>
			</ul>
			<p className="sr-count">Five years of admissions and retention, reviewed first</p>
		</>
	);
}

function TwoAreas() {
	return (
		<table className="sr-ledger">
			<thead>
				<tr>
					<th>Area</th>
					<th>Who goes to whom</th>
					<th>What to test</th>
				</tr>
			</thead>
			<tbody>
				<tr>
					<td>Established</td>
					<td>Families come to the school</td>
					<td>The message in the ads</td>
				</tr>
				<tr>
					<td>Newer</td>
					<td>The school goes to families</td>
					<td>The branding on the bus</td>
				</tr>
			</tbody>
		</table>
	);
}

// Thirty PIN codes, fifteen marked for treatment. The pattern is illustrative.
const TREATED = new Set([0, 3, 4, 7, 9, 10, 13, 14, 17, 18, 21, 22, 25, 26, 28]);

function PinCodes() {
	return (
		<>
			<div className="sr-pins" role="img" aria-label="Thirty PIN codes, fifteen assigned to control and fifteen to treatment at random">
				{Array.from({ length: 30 }, (_, i) => (
					<i key={i} className={TREATED.has(i) ? 'is-treated' : ''} />
				))}
			</div>
			<div className="sr-ads">
				<div>
					<b>Control · 15</b>
					<span>Our past results</span>
				</div>
				<div className="is-treated">
					<b>Treatment · 15</b>
					<span>Our past results</span>
					<span className="sr-ad-new">+ Admission test and last date to register</span>
				</div>
			</div>
		</>
	);
}

function EnquiryBars() {
	return (
		<div className="sr-enquiries">
			{[
				['Control areas', 100],
				['Treatment areas', 110],
			].map(([name, value]) => (
				<div key={name} className={value > 100 ? 'is-treated' : ''}>
					<span>{name}</span>
					<i style={{ width: `${(value / 120) * 100}%` }}>
						<b>{value > 100 ? 'about 110' : value}</b>
					</i>
				</div>
			))}
			<p className="sr-count">Enquiries to the school, control areas = 100</p>
			<p className="sr-stamp">About 10% more</p>
		</div>
	);
}

function Limits() {
	return (
		<table className="sr-ledger">
			<thead>
				<tr>
					<th>Question</th>
					<th>Answer</th>
				</tr>
			</thead>
			<tbody>
				<tr>
					<td>Sample</td>
					<td>30 PIN codes: small</td>
				</tr>
				<tr>
					<td>Formal significance test</td>
					<td>Not run</td>
				</tr>
				<tr>
					<td>Ads seen across areas</td>
					<td>Not measured</td>
				</tr>
				<tr>
					<td>Deadline or admission test?</td>
					<td>Not separated</td>
				</tr>
			</tbody>
		</table>
	);
}

function BusTest() {
	return (
		<>
			<svg className="sr-chart" viewBox="0 0 320 110" role="img" aria-label="Illustration: a school bus with the old branding and a school bus with the new, more eye-catching branding.">
				{[
					[10, 'Old branding', ''],
					[170, 'New branding', 'is-new'],
				].map(([x, label, tone]) => (
					<g key={label} className={`sr-bus ${tone}`} transform={`translate(${x} 8)`}>
						<path d="M4 8 H112 Q134 8 136 34 V62 H4Z" />
						{[14, 40, 66, 92].map((w) => (
							<rect key={w} x={w} y="17" width="18" height="15" className="sr-bus-window" />
						))}
						<path d="M4 42 H136 V52 H4Z" className="sr-bus-stripe" />
						<circle cx="32" cy="64" r="10" className="sr-bus-wheel" />
						<circle cx="108" cy="64" r="10" className="sr-bus-wheel" />
						<text x="70" y="94" className="sr-label is-middle">
							{label}
						</text>
					</g>
				))}
			</svg>
			<ul className="sr-chips" aria-label="Test design">
				<li>Three-year plan</li>
				<li>Randomized within area categories</li>
				<li>Documented</li>
				<li>Team trained</li>
			</ul>
			<p className="sr-count">Handed over before I left, so there is no result to report</p>
		</>
	);
}

function AdmissionsExhibit({ step }) {
	const titles = ['How families arrived', 'Two areas, two questions', 'Thirty PIN codes, split by chance', 'Enquiries, side by side', 'What the test leaves open', 'The bus test'];
	const views = [Routes, TwoAreas, PinCodes, EnquiryBars, Limits, BusTest];
	const View = views[step];
	return (
		<figure className="sr-exhibit-card">
			<figcaption className="sr-exhibit-head">
				<span>Exhibit B</span> {titles[step]}
			</figcaption>
			<div className="sr-exhibit-body" key={step}>
				<View />
			</div>
		</figure>
	);
}

/* ---------- The report ---------- */

const EXHIBITS = { 'sree-nirman': BidExhibit, avanthi: AdmissionsExhibit };
const CARTOONS = { 'sree-nirman': PricingCartoon, avanthi: AdmissionsCartoon };

function Report({ report }) {
	const [step, setStep] = useState(0);
	const beatRefs = useRef([]);
	const Exhibit = EXHIBITS[report.id];
	const Cartoon = CARTOONS[report.id];

	// The beat crossing the middle of the screen is the one being read.
	useEffect(() => {
		if (typeof IntersectionObserver === 'undefined') return undefined;
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) setStep(Number(entry.target.dataset.step));
				});
			},
			{ rootMargin: '-45% 0px -45% 0px' }
		);
		beatRefs.current.forEach((el) => el && observer.observe(el));
		return () => observer.disconnect();
	}, [report.id]);

	return (
		<article className={`sr-report np-tone-${report.tone}`} aria-labelledby={`sr-${report.id}-title`}>
			{/* The headline with the day's cartoon beside it, as on an editorial page. */}
			<div className="sr-top">
				<header className="sr-head">
					<p className="sr-kicker">{report.kicker}</p>
					<h3 id={`sr-${report.id}-title`} className="sr-headline">
						{report.headline}
					</h3>
					<p className="sr-dek">{report.dek}</p>
					<p className="sr-byline">
						By Sreekaran Reddy · {report.role} · <span>Scroll to follow the case</span>
					</p>
				</header>
				<Cartoon />
			</div>

			<div className="sr-body">
				<ol className="sr-beats">
					{report.beats.map((beat, i) => (
						<li
							key={beat.label}
							ref={(el) => {
								beatRefs.current[i] = el;
							}}
							data-step={i}
							className={`sr-beat ${step === i ? 'is-active' : ''}`}
						>
							<p className="sr-beat-no">{String(i + 1).padStart(2, '0')}</p>
							<h4 className="sr-beat-title">{beat.label}</h4>
							<p className="sr-beat-text">{beat.text}</p>
							{/* Phones: the exhibit as it stands at this beat. */}
							<div className="sr-inline-exhibit">
								<Exhibit step={i} />
							</div>
						</li>
					))}
				</ol>

				<div className="sr-exhibit" aria-live="polite">
					<div className="sr-exhibit-pin">
						<Exhibit step={step} />
						<ol className="sr-progress" aria-hidden="true">
							{report.beats.map((beat, i) => (
								<li key={beat.label} className={i <= step ? 'is-done' : ''} />
							))}
						</ol>
					</div>
				</div>
			</div>

			<p className="sr-note">{report.note}</p>
		</article>
	);
}

// Both reports, one at a time: a switch picks the role. A role card can open
// its report by dispatching 'sr-open' with the report's id.
function SpecialReport() {
	const [active, setActive] = useState(reports[0].id);
	const rootRef = useRef(null);

	useEffect(() => {
		const open = (event) => {
			setActive(event.detail);
			requestAnimationFrame(() => rootRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
		};
		window.addEventListener('sr-open', open);
		return () => window.removeEventListener('sr-open', open);
	}, []);

	const report = reports.find((r) => r.id === active);

	return (
		<section ref={rootRef} id="special-reports" className="sr" aria-label="Special reports">
			<div className="sr-banner">
				<p className="sr-banner-title">Special reports</p>
				<p className="sr-banner-dek">One case from each role, told the way it happened.</p>
				<div className="sr-tabs" role="tablist" aria-label="Choose a report">
					{reports.map((r) => (
						<button
							key={r.id}
							type="button"
							role="tab"
							aria-selected={active === r.id}
							className={active === r.id ? 'is-on' : ''}
							onClick={() => setActive(r.id)}
						>
							{r.tab}
						</button>
					))}
				</div>
			</div>
			<Report key={report.id} report={report} />
		</section>
	);
}

export default SpecialReport;
