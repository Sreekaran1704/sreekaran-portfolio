import { useEffect, useId, useState } from 'react';
import data from '../../data/southwestMonthly.json';

// The simple monthly gap from the notebook: Southwest minus American, Delta and
// United on the same route in the same month, averaged over the shared routes.
const METRICS = {
	dep: { label: 'Departure delay', min: -8, max: 12, ticks: [-5, 0, 5, 10], averages: ['+1.5', '+3.4', '+7.0'] },
	gate: { label: 'Gate time beyond schedule', min: 0, max: 10, ticks: [0, 5, 10], averages: ['+5.1', '+6.0', '+7.0'] },
	sched: { label: 'Scheduled gate time', min: -30, max: 0, ticks: [-30, -20, -10, 0], averages: ['−23.5', '−22.4', '−22.1'] },
};

// Month indexes. May 2025 (16) is a part month and sits outside every period.
const PERIODS = [
	{ label: 'Before', from: 0, to: 15 },
	{ label: 'Bag fees', from: 17, to: 24 },
	{ label: 'Assigned seating', from: 25, to: 30 },
];
// Drawn at the date itself, between the month points on either side.
const EVENTS = [
	{ label: 'Bag fees', at: 16.4 },
	{ label: 'Assigned seating', short: 'Seating', at: 24.4 },
];

const NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const monthName = (value) => `${NAMES[Number(value.slice(5)) - 1]} ${value.slice(0, 4)}`;
const signed = (value, digits = 1) => `${value < 0 ? '−' : '+'}${Math.abs(value).toFixed(digits)}`;

const H = 340;
const LEFT = 44;
const RIGHT = 16;
const TOP = 34;
const BOTTOM = 34;

export default function SouthwestChart() {
	const id = useId();
	const [metric, setMetric] = useState('dep');
	const [active, setActive] = useState(null);
	const [phone, setPhone] = useState(false);

	// A phone gets a narrower drawing instead of a sideways scroll, which would
	// hide the months after seating changed.
	useEffect(() => {
		const query = window.matchMedia('(max-width: 640px)');
		const update = () => setPhone(query.matches);
		update();
		query.addEventListener('change', update);
		return () => query.removeEventListener('change', update);
	}, []);
	const W = phone ? 360 : 720;

	const { months } = data;
	const m = METRICS[metric];
	const step = (W - LEFT - RIGHT) / (months.length - 1);
	const x = (index) => LEFT + index * step;
	const y = (value) => TOP + ((m.max - value) / (m.max - m.min)) * (H - TOP - BOTTOM);
	const average = ({ from, to }) => {
		const slice = months.slice(from, to + 1);
		return slice.reduce((sum, row) => sum + row[metric], 0) / slice.length;
	};

	const pick = (event) => {
		const box = event.currentTarget.getBoundingClientRect();
		const at = ((event.clientX - box.left) / box.width) * W;
		setActive(Math.max(0, Math.min(months.length - 1, Math.round((at - LEFT) / step))));
	};

	const row = active === null ? null : months[active];

	return (
		<figure className="fh-interactive sw-chart">
			<figcaption>
				<strong>Southwest’s gap to its rivals, month by month</strong>
				<span>Southwest minus American, Delta and United · same routes, same months · minutes</span>
			</figcaption>

			<label htmlFor={id}>
				Show{' '}
				<select id={id} value={metric} onChange={(event) => setMetric(event.target.value)}>
					{Object.entries(METRICS).map(([key, item]) => (
						<option key={key} value={key}>{item.label}</option>
					))}
				</select>
			</label>

			<p className="sw-readout">
				{row
					? `${monthName(row.month)}: ${signed(row[metric])} min`
					: `Averages: ${m.averages[0]} before, ${m.averages[1]} with bag fees, ${m.averages[2]} with assigned seating`}
			</p>

			<div className="sw-plot">
				<svg
					viewBox={`0 0 ${W} ${H}`}
					role="img"
					aria-label={`${m.label}, Southwest minus rivals. Average ${m.averages[0]} minutes before the changes, ${m.averages[1]} in the bag-fee period and ${m.averages[2]} after assigned seating. Every month is in the table below.`}
					onPointerMove={pick}
					onPointerDown={pick}
					onPointerLeave={() => setActive(null)}
				>
					{m.ticks.map((tick) => (
						<g key={tick}>
							<line className={tick === 0 ? 'sw-zero' : 'sw-grid'} x1={LEFT} x2={W - RIGHT} y1={y(tick)} y2={y(tick)} />
							<text className="fh-chart-tick" x={LEFT - 8} y={y(tick) + 4} textAnchor="end">{tick < 0 ? `−${-tick}` : tick}</text>
						</g>
					))}

					{EVENTS.map((event) => (
						<g key={event.label}>
							<line className="sw-event" x1={x(event.at)} x2={x(event.at)} y1={TOP - 8} y2={H - BOTTOM} />
							<text className="fh-chart-label" x={x(event.at)} y={TOP - 15} textAnchor="middle">{(phone && event.short) || event.label}</text>
						</g>
					))}

					{PERIODS.map((period, i) => (
						<line key={period.label} className={`sw-average is-${i}`} x1={x(period.from)} x2={x(period.to)} y1={y(average(period))} y2={y(average(period))} />
					))}

					<polyline className="sw-line" points={months.map((item, index) => `${x(index)},${y(item[metric])}`).join(' ')} />

					{row && (
						<>
							<line className="sw-cursor" x1={x(active)} x2={x(active)} y1={TOP} y2={H - BOTTOM} />
							<circle className="sw-dot" cx={x(active)} cy={y(row[metric])} r="5" />
						</>
					)}

					{months.map((item, index) =>
						index % (phone ? 12 : 6) === 0 ? (
							<text key={item.month} className="fh-chart-tick" x={x(index)} y={H - 10} textAnchor={index === 0 ? 'start' : 'middle'}>
								{monthName(item.month)}
							</text>
						) : null
					)}
				</svg>
			</div>

			<p className="fh-chart-note">
				Thin line: each month. Thick lines: the average for each period. The dip in July 2024 is the CrowdStrike
				outage, which hit Delta hardest. In January 2026 American cancelled 8.9% of its flights. When a rival has a
				bad month, Southwest looks better by comparison.
			</p>

			<details className="sw-data">
				<summary>Every month as a table</summary>
				<div className="fh-chart-scroll">
					<table className="fh-chart-table">
						<thead>
							<tr>
								<th scope="col">Month</th>
								{Object.values(METRICS).map((item) => <th scope="col" key={item.label}>{item.label}</th>)}
							</tr>
						</thead>
						<tbody>
							{months.map((item) => (
								<tr key={item.month}>
									<th scope="row">{monthName(item.month)}</th>
									{Object.keys(METRICS).map((key) => <td key={key}>{signed(item[key], 2)}</td>)}
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</details>
		</figure>
	);
}
