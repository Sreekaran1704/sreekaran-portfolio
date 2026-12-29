import { useRef, useState } from 'react';
import Reveal from '../shared/Reveal';
import SectionHead from '../shared/SectionHead';
import SpecialReport from './SpecialReport';

// Newest first, the way a record of service reads.
const experienceItems = [
	{
		id: 1,
		category: 'Assistantship',
		role: 'Information Services Lab Assistant',
		company: 'University of Missouri-Kansas City',
		period: 'Aug 2025 – May 2026',
		type: 'Technical Support • Lab Operations • Student Data Support',
		tone: 'front',
		metrics: [
			{ value: '75+', label: 'tickets resolved per semester' },
			{ value: '20+', label: 'student projects coached' },
		],
		points: [
			'Kept the student computer labs running: <strong>75+ tickets</strong> a semester, from printers and logins to Python, SQL, R and notebooks that wouldn’t behave.',
			'Sat with students on <strong>20+ projects</strong> in Python and R, exploring their data, testing their results and checking their assumptions.',
		],
	},
	{
		id: 2,
		category: 'Internship → Full Time',
		role: 'Data and ML Intern → Data Scientist',
		company: 'Sree Nirman, Hyderabad, India',
		report: 'sree-nirman',
		period: 'May 2023 – Jun 2024',
		type: 'Construction Analytics • Machine Learning • Growth Analytics',
		tone: 'experience',
		metrics: [
			{ value: '50K+', label: 'records standardized' },
			{ value: '30%', label: 'lift in reporting reliability' },
			{ value: '15%', label: 'gain in operational efficiency' },
		],
		points: [
			'Cleaned up <strong>50K+ construction records</strong> with SQL and Pandas, which made reporting <strong>30%</strong> more reliable.',
			'Put a Tableau dashboard in front of the CEO and client board every two weeks, supporting a <strong>15% gain in operational efficiency</strong>.',
			'Worked with the engineers to put my pricing model inside the team’s bidding tool. Analyzing a bid now takes <strong>50%</strong> less time.',
			'Wrote the SQL (CTEs, window functions, CASE expressions) that made cost, labor and sales mean the same thing in every project zone.',
			'Built <strong>20+ predictors</strong> for bid pricing from material costs, labor, location and project duration.',
			'Tried Ridge and Lasso against a plain linear baseline on R², MSE and MAE before choosing the pricing model.',
			'Wrote the specs and user stories, with acceptance criteria, and kept them in a prioritized backlog the team could build from.',
			'Screened, interviewed and onboarded <strong>8 engineers and 2 interns</strong>.',
			'Grew the company’s YouTube channel from about <strong>100 to 60K+ subscribers</strong>. It brought in 12 construction deals and 80+ client consultations.',
		],
	},
	{
		id: 3,
		category: 'Internship',
		role: 'Data Science Intern',
		company: 'Avanthi High School, Warangal, India',
		report: 'avanthi',
		period: 'Apr 2022 – Jan 2023',
		type: 'Experimentation • Predictive Modeling • Financial Analytics',
		tone: 'projects',
		metrics: [
			{ value: '10%', label: 'more enquiries than control areas' },
			{ value: '0.8', label: 'MAE predicting final marks, on a 10-point scale' },
			{ value: '4 to 1', label: 'reviewers needed for scholarship decisions' },
		],
		points: [
			'Split <strong>30 PIN codes</strong> by chance to test a new message, the admission test and its deadline, in TV and print ads. Enquiries rose <strong>10%</strong> over the control areas.',
			'Trained XGBoost to predict final marks, testing it each time on a class it had never seen. It was off by <strong>0.8</strong> on a 10-point scale (MAE) and beat both simple baselines.',
			'Went through <strong>50K+</strong> dining, hostel and academic expense records in Tableau and found where <strong>10 to 15%</strong> could be saved.',
			'Read five years of admissions and retention with school management before designing a single experiment.',
			'Designed a stratified randomized test for the branding on the school buses, wrote a three-year plan for it and trained staff to run it.',
			'Turned monthly fee and expense spreadsheets into reporting tables the school could reuse, with Python and SQL.',
			'Reconciled <strong>12K+</strong> financial records: duplicates, missing fields and fees written in different formats.',
			'Built the Tableau dashboards leadership used to review fee collections, overdue balances and budget variance.',
			'Used quantile regression to show a range around each student’s predicted marks, at a nominal <strong>95%</strong>, instead of one overconfident number.',
			'Set merit-based scholarship tiers, with a second look for borderline cases. Decisions went from needing <strong>four reviewers to one</strong>.',
			'Fine-tuned GPT-2 to score scanned admission answers and ran it alongside the teachers’ own grading. It stayed a test.',
			'Walked the correspondent and principal through the new scholarship process, one user story at a time, until they approved it.',
			'Taught Python twice a week to about <strong>247 students</strong>, and wrote the exercises and graded checks.',
		],
	},
];

// Long records open on their first few highlights; the rest are a click away.
const PREVIEW_POINTS = 3;
// A phone opens on one fewer; mobile.css hides the last preview point.
const PHONE_PREVIEW_POINTS = 1;
const moreHighlights = (count) => `${count} more highlight${count === 1 ? '' : 's'}`;

// Each role is set like a story on a newspaper's record page: a dateline
// column on the left, and on the right a kicker, the role as the headline,
// the company as the deck, a "by the numbers" strip and the highlights.
function RecordItem({ item }) {
	const [expanded, setExpanded] = useState(false);
	const rootRef = useRef(null);
	const hidden = item.points.length - PREVIEW_POINTS;
	const phoneHidden = item.points.length - PHONE_PREVIEW_POINTS;
	const points = expanded ? item.points : item.points.slice(0, PREVIEW_POINTS);
	const listId = `record-points-${item.id}`;
	const focus = item.type.split('•').map((tag) => tag.trim());

	const toggle = () => {
		setExpanded((open) => !open);
		// Collapsing removes the text above the button; keep the reader on this role.
		if (expanded && rootRef.current?.getBoundingClientRect().top < 0) {
			rootRef.current.scrollIntoView({ block: 'start' });
		}
	};

	return (
		<li ref={rootRef} className={`np-rec np-tone-${item.tone}`}>
			<Reveal as="article" className="np-rec-grid">
				<aside className="np-rec-dateline">
					<p className="np-rec-period">{item.period}</p>
					<p className="np-rec-type">{item.category}</p>
				</aside>

				<div className="np-rec-story">
					<p className="np-rec-kicker">{focus.join(' · ')}</p>
					<h3 className="np-rec-role">{item.role}</h3>
					<p className="np-rec-company">{item.company}</p>

					<dl className="np-rec-numbers" aria-label="By the numbers">
						{item.metrics.map((metric) => (
							<div key={metric.label}>
								<dt>{metric.label}</dt>
								<dd>{metric.value}</dd>
							</div>
						))}
					</dl>

					<ul id={listId} className={`np-rec-points ${phoneHidden > 0 && !expanded ? 'is-phone-collapsed' : ''}`}>
						{points.map((point, i) => (
							<li key={i} dangerouslySetInnerHTML={{ __html: point }} />
						))}
					</ul>

					{phoneHidden > 0 && (
						<button
							type="button"
							className={`np-rec-more ${hidden > 0 ? '' : 'is-phone-only'}`}
							aria-label={expanded
								? `That’s the full record. Show fewer highlights for ${item.company}`
								: `More from this role. Read more highlights for ${item.company}`}
							aria-expanded={expanded}
							aria-controls={listId}
							onClick={toggle}
						>
							<span className="np-rec-more-label">
								{expanded ? 'That’s the full record' : 'More from this role'}
							</span>
							<span className="np-rec-more-title">
								{expanded ? 'Show fewer highlights' : (
									<>
										Read <span className="np-wide-only">{moreHighlights(hidden)}</span>
										<span className="np-phone-only">{moreHighlights(phoneHidden)}</span>
									</>
								)}{' '}
								<span className="np-rec-more-arrow" aria-hidden="true">{expanded ? '↑' : '↓'}</span>
							</span>
						</button>
					)}

					{item.report && (
						<button
							type="button"
							className="np-rec-report"
							onClick={() => window.dispatchEvent(new CustomEvent('sr-open', { detail: item.report }))}
						>
							Read the special report from this role <span aria-hidden="true">↓</span>
						</button>
					)}
				</div>
			</Reveal>
		</li>
	);
}

function Experience() {
	return (
		<div className="np-wrap np-section">
			<SectionHead
				section="Section C · The Record"
				page="Page C1"
				title="Experience"
				dek="You’ll want to know where I’ve done this for real. A school in Warangal, a startup where I was the second hire, and a lab where students brought me their code and their printers."
			/>

			<ol className="np-record-list">
				{experienceItems.map((item) => (
					<RecordItem key={item.id} item={item} />
				))}
			</ol>

			<SpecialReport />
		</div>
	);
}

export default Experience;
