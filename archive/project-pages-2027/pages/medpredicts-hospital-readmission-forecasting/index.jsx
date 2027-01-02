import Link from 'next/link';
import { FiArrowLeft, FiArrowUpRight } from 'react-icons/fi';
import PagesMetaHead from '../../../components/PagesMetaHead';
import { WorkingBoard } from '../../../components/projects/CaseBrief';
import { caseProps } from '../../../lib/caseStudy';
import ReadingTime from '../../../components/reading/ReadingTime';
import { Fold, Part } from '../../../components/projects/CaseStory';
import { ByAge, CallList, FirstVersion, WhatWasWrong } from '../../../components/projects/ReturnStory';
import s from '../../../components/projects/CaseStory.module.css';
import w from '../../../components/projects/SouthwestStory.module.css';
import r from '../../../components/projects/ReturnStory.module.css';

const models = [['The one I kept (LightGBM)', '0.652', '0.168', '71%', '12%'], ['Logistic regression', '0.643', '0.152', '74%', '12%'], ['A simple hospital-style score', '0.563', '0.106', '–', '–'], ['Guessing', '0.500', '0.090', '–', '–']];
const tiers = [['High', '1,394', '19.8%', '22%', 'Doctor’s call or home visit, 2 to 5 days'], ['Medium', '2,808', '12.1%', '27%', 'Nurse’s call, 7 to 14 days'], ['Low', '9,796', '6.6%', '51%', 'Text or email, 14 to 30 days']];

function Table({ head, rows }) {
	return (
		<div className="fh-table-wrap">
			<table className="fh-table">
				<thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
				<tbody>{rows.map(([name, ...rest]) => <tr key={name}><td>{name}</td>{rest.map((v, i) => <td key={i}>{v}</td>)}</tr>)}</tbody>
			</table>
		</div>
	);
}

export default function MedPredictsProject({ study }) {
	return (
		<article className={s.story}>
			<PagesMetaHead
				title="MedPredicts: 87% Right, and Still Wrong"
				description="My first hospital model was right 87% of the time and caught 7 of every 100 patients who came back. Here are the five mistakes behind it, and the version I built instead."
				keywords="hospital readmission, healthcare machine learning, LightGBM, SHAP, RAG, model evaluation, data leakage"
				image="/og/medpredicts.png"
				imageAlt="87% right, and still wrong. Of 100 patients who came back, the first model caught 7."
			/>
			<div className={s.wrap}>
				<header className={s.hero}>
					<Link href="/#projects" className={s.back}><FiArrowLeft aria-hidden="true" /> All projects</Link>
					<h1>MedPredicts: 87% right, and <em>still wrong</em></h1>
					<div>
						<p className={s.lede}>Some patients with diabetes are back in hospital within 30 days. I wanted to spot them before they went home.</p>
						<p className={w.answer}>My first version looked great because it was broken. So I rebuilt it.</p>
						<p className={s.role}>Class project, University of Missouri–Kansas City, fall 2025. Rebuilt December 2026<ReadingTime url="medpredicts-hospital-readmission-forecasting" /></p>
						<p className={s.buttons}>
							<a className="np-btn" href="#wrong">See what went wrong</a>
							<a className="np-btn is-get" href="https://github.com/Sreekaran1704/PDS_Final_Project" target="_blank" rel="noopener noreferrer">See the code <FiArrowUpRight aria-hidden="true" /></a>
						</p>
					</div>
				</header>

				<FirstVersion />

				<Part no="1" id="wrong" title="What went wrong">
					<WhatWasWrong />
				</Part>

				<Part no="2" id="call" title="Who should get a call first?">
					<CallList />
					<ul className={w.choices}>
						<li>
							<h3>Highest risk: a doctor</h3>
							<p><strong>Why</strong> About 1 in 5 of them came back. They’d get a call or a home visit in 2 to 5 days.</p>
						</li>
						<li>
							<h3>Medium risk: a nurse</h3>
							<p><strong>Why</strong> About 1 in 8 came back. A nurse’s call in 7 to 14 days takes less of a doctor’s time.</p>
						</li>
						<li>
							<h3>Low risk: a message</h3>
							<p><strong>Why</strong> About 1 in 15 came back. A text or an email still leaves the door open for them.</p>
						</li>
					</ul>
				</Part>

				<Part no="3" id="reasons" title="A number isn’t a reason">
					<h3>What the guess leans on most</h3>
					<ul className={r.looks}>
						<li>Where they went after hospital</li>
						<li>What they were treated for</li>
						<li>Earlier hospital stays</li>
						<li>Their age</li>
						<li>How long they stayed</li>
					</ul>
					<ul className={w.choices}>
						<li>
							<h3>Every reason names its source</h3>
							<p><strong>Why</strong> AI can sound sure and be wrong. The note has to point to the page it used, and a source that doesn’t exist gets flagged.</p>
						</li>
						<li>
							<h3>It shows 50 similar patients</h3>
							<p><strong>Why</strong> “People like this came back this often” is easier to question than a score on its own.</p>
						</li>
						<li>
							<h3>Weather only helps plan</h3>
							<p><strong>Why</strong> When I tested it, weather and holidays didn’t improve the guess. But a holiday can still move a call earlier.</p>
						</li>
					</ul>
				</Part>

				<Part no="4" id="weak" title="Where it’s still weak">
					<ByAge />
					<ul className={w.choices}>
						<li>
							<h3>Younger patients slip by</h3>
							<p><strong>Why</strong> Age is one of the things it leans on, so it looks harder at older people. It misses almost half of the under-40s who come back.</p>
						</li>
						<li>
							<h3>Most calls go to people who’d be fine</h3>
							<p><strong>Why</strong> To find 71 of every 100, it flags half of all patients. Only about 1 in 8 of those come back.</p>
						</li>
						<li>
							<h3>It never sees race or gender</h3>
							<p><strong>Why</strong> I didn’t want them deciding who gets a call. I checked the results by both, and they came out similar.</p>
						</li>
					</ul>
				</Part>

				<Part no="5" id="lesson" title="What I’d take from this">
					<div className={w.verdict}>
						<div className={s.text}>
							<p className={w.big}>If it looks too good, <em>look again.</em></p>
							<p>The honest score is lower, about what published studies on this kind of problem get. I’d rather show you that one.</p>
						</div>
						<ul className={w.cant}>
							<li><strong>It isn’t for real patients.</strong> No hospital has used it, and no doctor has tested it.</li>
							<li><strong>The follow-ups are examples.</strong> I wrote the hospital rules for this project. They aren’t medical advice.</li>
							<li><strong>The records are old.</strong> They’re from US hospitals between 1999 and 2008.</li>
						</ul>
					</div>
				</Part>

				<section className={s.notebook} aria-labelledby="notebook">
					<h2 id="notebook">The notebook</h2>
					<p>That was the story. Here’s all the work behind it, if you’d like a second look.</p>
					<Fold label="Every model I compared">
						<Table head={['Model', 'ROC-AUC', 'PR-AUC', 'Found', 'Right when it flags']} rows={models} />
						<p>All tested on the same 13,998 patients, kept aside until the end. ROC-AUC runs from 0.5, which is guessing, to 1. The first version scored 0.611 on its own, flawed test.</p>
					</Fold>
					<Fold label="The three risk groups">
						<Table head={['Risk', 'Patients', 'Came back', 'Share of all who came back', 'Example follow-up']} rows={tiers} />
					</Fold>
					<Fold label="The data">
						<ul className={r.list}>
							<li><strong>Where from:</strong> Diabetes 130-US Hospitals, a public dataset of 101,766 hospital stays.</li>
							<li><strong>Kept:</strong> the first stay of each of 69,990 patients, after leaving out death and hospice.</li>
							<li><strong>Came back within 30 days:</strong> 9% of them.</li>
							<li><strong>Split:</strong> 60% to learn from, 20% to tune, 20% to test.</li>
						</ul>
					</Fold>
					<Fold label="How the reasons get written">
						<ul className={r.list}>
							<li><strong>What pushed the score:</strong> SHAP values for that one patient.</li>
							<li><strong>Similar patients:</strong> the 50 closest, found with FAISS.</li>
							<li><strong>Sources:</strong> sample hospital rules and short study summaries, searched for each patient.</li>
							<li><strong>The words:</strong> a language model on Groq, or a fixed template when it isn’t available.</li>
							<li><strong>The check:</strong> each cited source is matched against the ones it was given. In 100 template notes, none was invalid. I haven’t run that check on 100 AI-written ones.</li>
						</ul>
					</Fold>
					<Fold label="Ideas I kept, changed and cut"><WorkingBoard study={study} /></Fold>
				</section>
				<p style={{ margin: '2.5rem 0 0' }}><Link href="/#projects" className={s.back}><FiArrowLeft aria-hidden="true" /> All projects</Link></p>
			</div>
		</article>
	);
}

export const getStaticProps = caseProps('medpredicts-hospital-readmission-forecasting');
