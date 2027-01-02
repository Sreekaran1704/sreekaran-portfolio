import Link from 'next/link';
import Image from 'next/image';
import { FiArrowRight } from 'react-icons/fi';
import PagesMetaHead from '../PagesMetaHead';
import { WorkingBoard } from './CaseBrief';
import styles from './LookBackStudy.module.css';
import ProjectVideo from './ProjectVideo';
import {
	Research,
	Priorities,
	NextStudy,
	Reflections,
	CassetteLabels,
	Flow,
	DesignRules,
	Personas,
	Privacy,
	Findings,
	ReleaseTimeline,
	CassetteStudy,
	ScreenLibrary,
	Engineering,
} from './LettersplusNotebook';
import { useEffect, useState } from 'react';
import r from './LettersReader.module.css';
import s from './CaseStory.module.css';

const art = '/images/lettersplus/';

const moments = [
	[
		'store-1',
		'Today',
		'You write a few lines and seal them.',
		'Lettersplus with today’s letter, handwritten on ruled paper',
	],
	[
		'store-2',
		'All year',
		'It waits. Pick a special day, and it can’t be opened before then.',
		'Sealed letters in Lettersplus, each with the date it opens',
	],
	[
		'store-5',
		'Next year',
		'It comes back to you. And every year becomes a book by the window.',
		'The Flashback screen: a book for the year standing in a window',
	],
];

const looks = [
	[
		'/images/lookback/study/early.webp',
		'cut',
		'✕ Cut',
		'A scrapbook with bunnies',
		'Then I imagined opening a hard memory in it. The cheerfulness felt wrong.',
		'The first version: a green scrapbook page with a bunny and a pink envelope',
	],
	[
		'/images/lookback/study/home.webp',
		'changed',
		'↻ Changed',
		'A leather diary',
		'Better. But I kept decorating, and testers said it looked like AI.',
		'The second version: a dark leather diary with a gold writing streak',
	],
	[
		'/images/hook/letter.webp',
		'kept',
		'✓ Kept',
		'Paper, ink and a window',
		'I went back to a pen, wrote rules first, and rebuilt every screen.',
		'The version today: a letter on ruled paper',
	],
];

// What changed at each try, and the reason for it.
const tries = [
	[
		'The first shelf had a bunny peeking over a wall.',
		'It was sweet. Then I imagined opening a hard memory here, and the cheerfulness felt wrong.',
	],
	[
		'I swapped it for dark wood and leather books.',
		'A diary should have a cover you’d keep. It was better, but it still felt flat, and testers said the app looked like AI.',
	],
	[
		'I went back to pen and paper: an arch, a strip of glass, vines.',
		'The app kept growing decorated, so I stopped and drew. But all of this only changed the frame, not the idea.',
	],
	[
		'I took out the back of the shelf, and drew a sun.',
		'This one changed the idea. If the shelf is a window, there has to be something outside.',
	],
	[
		'I built one tree, with 391 branches.',
		'A window needs a view, and a view has seasons. It’s the same tree all year. Only what it wears changes.',
	],
	[
		'I made the sun and moon follow the real sky.',
		'The light on the books comes from that sky, so the shelf always belongs to the hour you open it.',
	],
	[
		'I let it rain on the glass when it rains outside.',
		'A real window isn’t always sunny. The app checks the weather only while you’re looking out.',
	],
	[
		'Now your years stand with today behind them.',
		'A shelf only held the past. With the window, you look back from where you are now.',
	],
];

const chapters = [
	['the-question', 'Problem and role'],
	['research', 'User research'],
	['insights', 'Key insights'],
	['flow', 'User flow'],
	['wrong-twice', 'Design iterations'],
	['testers', 'Testing and changes'],
	['screens', 'Product walkthrough'],
	['where-it-stands', 'Outcomes'],
	['lessons', 'Reflection'],
	['trust', 'Privacy and speed'],
	['engineering', 'Engineering'],
	['film', 'Launch film'],
];
function Contents() {
	const [current, setCurrent] = useState(chapters[0][0]);

	useEffect(() => {
		const sections = chapters.map(([id]) => document.getElementById(id));
		function update() {
			const active = sections.filter((el) => el && el.getBoundingClientRect().top <= window.innerHeight * 0.35).pop();
			setCurrent(active?.id || chapters[0][0]);
		}
		update();
		window.addEventListener('scroll', update, { passive: true });
		window.addEventListener('resize', update);
		return () => {
			window.removeEventListener('scroll', update);
			window.removeEventListener('resize', update);
		};
	}, []);
	const links = chapters.map(([id, label]) => (
		<a key={id} href={'#' + id} aria-current={current === id ? 'location' : undefined}>
			{label}
		</a>
	));
	return (
		<>
			<nav aria-label="Full case study" className={r.toc}>
				<strong>Full case study</strong>
				{links}
			</nav>

			<label className={r.mobile}>
				Jump to
				<select
					value={current}
					onChange={(event) => {
						window.location.hash = event.target.value;
					}}
				>
					{chapters.map(([id, label]) => (
						<option key={id} value={id}>
							{label}
						</option>
					))}
				</select>
			</label>
		</>
	);
}

function DesignSequence() {
	return (
		<div className={r.sequence}>
			{tries.map(([line, why], index) => (
				<figure key={line}>
					<Image unoptimized src={art + 'flashback-' + (index + 2) + '.webp'} alt={line} width={1000} height={1250} />
					<figcaption>
						<strong>{line}</strong>
						{why}
					</figcaption>
				</figure>
			))}
		</div>
	);
}
export default function LookBackStudy({ project, study }) {
	return (
		<article className={r.reader} id="top">
			<PagesMetaHead
				title={project.title}
				description="Lettersplus is a private Android diary of letters to yourself. Seal one today, and it comes back on the same day next year. How I designed, built and shipped it."
				image={project.ogImage}
				imageAlt={project.ogImageAlt}
			/>

			<header className={r.header}>
				<Link href="/" className="np-nameplate">
					<Image unoptimized src="/nameplate/name-small.svg" alt="Sreekaran Reddy" width={195} height={32} />
				</Link>
				<Link href="/#projects">← All projects</Link>
			</header>
			<div className={r.intro}>
				<div>
					<small>Android diary app &nbsp; / &nbsp; December 2026</small>
					<h1>Lettersplus</h1>
					<p>Write a letter to yourself in under a minute. A year later, it comes back and you can reply.</p>

					<div className={r.links}>
						<a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
							Google Play ↗
						</a>
						<a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
							GitHub ↗
						</a>
						<a href="#film">Film ↓</a>
					</div>
				</div>
				<Image
					className={r.envelope}
					unoptimized
					preload
					src="/images/hook/envelope.webp"
					width={600}
					height={384}
					alt="A sealed letter to Meera, to open on December 26, 2026"
				/>
			</div>

			<section className={r.brief} aria-labelledby="brief">
				<div>
					<h2 id="brief">The short version</h2>
					<a href="#the-question">Read the case study ↓</a>
				</div>
				<div>
					<p>
						After 6,500 job applications, my days blurred together. I wanted a diary I could keep even on a tiring day.
					</p>
					<p>
						I led product and engineering and shipped Lettersplus on Google Play in a month. Feedback from 23 testers
						led me to redesign the writing screen for one hand.
					</p>
					<p>
						18 people were still opening the app a week after installing. I’m working on what brings them back before
						their first letter arrives.
					</p>
				</div>
			</section>
			<div className={r.layout}>
				<Contents />
				<div className={r.body + ' ' + styles.study}>
					<section id="the-question">
						<span className={r.kicker}>01 &nbsp; / &nbsp; Problem and role</span>
						<h2>How do you keep a diary when you’re exhausted?</h2>
						<p>
							I had sent 6,500 job applications, and I couldn’t tell you what I did yesterday. Wake up. Apply. Wait.
							Eat. Sleep. Repeat.
						</p>
						<p>A friend told me to start journaling. I laughed. Then came a question I couldn’t shake.</p>
						<blockquote>
							“Would you still feel the same about today, <em>a year from now?</em>”
						</blockquote>
						<p>
							Diaries want time and energy at the end of the day. I had neither. So I gave myself a limit:{' '}
							<strong>under a minute, with one hand, and not much to say.</strong>
						</p>

						<h3>Who I designed for</h3>
						<p>
							I designed for people who want to remember ordinary days but rarely have the energy to write at night. The
							first task was simple. Could someone save a thought with one hand, close the app and find it again a year
							later?
						</p>
						<h3>My role and timeline</h3>
						<p>
							I led product design and engineering from November to December 2026. I set the design rules, reviewed
							builds on my phone and decided what to ship. I used Claude Code as my coding assistant. The app was called
							LookBack until December 26.
						</p>
						<ReleaseTimeline />
						<figure className={r.strip}>
							<div tabIndex={0} role="group" aria-label="Seven Lettersplus screens, scroll sideways to see them all">
								<Image
									unoptimized
									src={`${art}strip.webp`}
									width={2400}
									height={610}
									alt="Seven Lettersplus screens standing in one landscape that runs from autumn to spring: today’s letter, a letter for later, the year’s letters, the bound year, the bookshelf window, chat, and the papers."
								/>
							</div>
							<figcaption>A year in one picture, autumn to spring. Every letter and name shown is made up.</figcaption>
						</figure>
					</section>
					<section id="research">
						<span className={r.kicker}>02 &nbsp; / &nbsp; User research</span>
						<h2>What makes an ordinary day worth saving?</h2>
						<p>
							I asked 23 alpha testers about the experience over WhatsApp. I compared five diary products to see how
							each helped people find something they’d saved.
						</p>
						<Research />
					</section>
					<section id="insights">
						<span className={r.kicker}>03 &nbsp; / &nbsp; Key insights</span>
						<h2>Writing was only the first hurdle</h2>
						<p>
							People needed room to write with one hand, a way to keep conversations they cared about and a reason to
							come back before a year had passed.
						</p>
						<Personas />
						<Priorities />
					</section>
					<section id="flow">
						<span className={r.kicker}>04 &nbsp; / &nbsp; User flow</span>
						<h2 id="three-moments">One letter, one year, three moments</h2>
						<ol className={s.moments}>
							{moments.map(([img, when, line, alt]) => (
								<li key={img}>
									<Image
										src={`${art}${img}.webp`}
										alt={alt}
										width={900}
										height={1600}
										sizes="(max-width: 719px) 78vw, 360px"
									/>
									<h3>{when}</h3>
									<p>{line}</p>
								</li>
							))}
						</ol>

						<h3>From sketch to screen</h3>
						<Flow />
					</section>
					<section id="wrong-twice">
						<span className={r.kicker}>05 &nbsp; / &nbsp; Design iterations</span>
						<h2>How a bookshelf became a window</h2>
						<ol className={s.looks}>
							{looks.map(([img, verdict, stamp, name, why, alt]) => (
								<li key={name}>
									<div className={s.look}>
										{verdict === 'kept' ? (
											<Image src="/images/hook/letter.webp" alt={alt} width={760} height={891} sizes="340px" />
										) : (
											<Image src={img} alt={alt} width={800} height={1620} sizes="340px" />
										)}
									</div>
									<span className={`${s.stamp} ${s[verdict]}`}>{stamp}</span>
									<h3>{name}</h3>
									<p>{why}</p>
								</li>
							))}
						</ol>

						<h3>Eight versions of the same shelf</h3>
						<DesignSequence />
						<div className={s.logo}>
							<div className={s.text}>
								<h3>Then the name was taken</h3>
								<p>
									So the logo had to go too. I filled a notebook page: a bird in an envelope, two t’s, an l in one
									stroke with a comma in its loop, as in “Dear you,”.
								</p>
								<p>My sister said the clean l didn’t feel like the app.</p>
								<p>
									Then, walking near my home, I saw a <cite>Spider-Man: Far From Home</cite> poster flying down the
									road. That gave me the idea. <strong>So I tore the l.</strong>
								</p>
								<p className={s.small}>
									I looked for that exact poster online and never found it. If I had, it would be right here.
								</p>
							</div>
							<Image
								src={`${art}pen-logo.webp`}
								alt="My notebook page of logo ideas in blue pen: a bird in an envelope, two t’s, a one-stroke l, and an l with a comma in its loop."
								width={1000}
								height={1333}
								sizes="(max-width: 719px) 45vw, 340px"
							/>
							<Image
								src={`${art}logo-story.webp`}
								alt="Each pen sketch beside the logo it became, ending with the torn paper l and the Lettersplus name."
								width={1200}
								height={1938}
								sizes="(max-width: 719px) 45vw, 340px"
							/>
						</div>

						<h3>Seven rules for the redesign</h3>
						<DesignRules />
						<div className={'reader ' + r.board}>
							<WorkingBoard study={study} />
						</div>
					</section>
					<section id="testers">
						<span className={r.kicker}>06 &nbsp; / &nbsp; Testing and changes</span>
						<h2>What changed after testing</h2>
						<p>
							During the alpha, I followed up on problems people described in chat. I also ran four reviews on my phone
							in December to catch issues in the interface.
						</p>
						<h3>Writing on the small Home page was hard.</h3>
						<p>Today’s page now lifts into a full sheet that rides on the keyboard.</p>
						<h3>Interesting features, but impossible to find.</h3>
						<p>A short tour when you first open it, and a hint where each feature lives.</p>
						<p>
							One tester’s favorite feature was keeping a chat as a memory. Another never noticed it. “Save chat” now
							sits in the chat’s own bar.
						</p>
						<figure className={s.chats}>
							<Image
								src="/images/lookback/study/chat.jpg"
								width={720}
								height={1560}
								sizes="230px"
								alt="A chat with Sam: a shared song, a wrapped gift counting down until it opens, a sticker and a reply."
							/>
							<FiArrowRight aria-hidden="true" />
							<Image
								src="/images/lookback/study/chat-kept.jpg"
								width={720}
								height={1560}
								sizes="230px"
								alt="Today’s page with two of those chat messages kept on it, coming back on 16 December 2027."
							/>
							<figcaption>
								A chat, and the same chat kept on today’s page. From version 2.0, with a made-up friend.
							</figcaption>
						</figure>

						<CassetteStudy />
						<CassetteLabels />
						<h3>What the phone reviews caught</h3>
						<Findings />
					</section>
					<section id="screens">
						<span className={r.kicker}>07 &nbsp; / &nbsp; Product walkthrough</span>
						<h2>Inside LookBack 2.0</h2>
						<p>These are the Android screens before I renamed the app. Select any image to see it at full size.</p>
						<ScreenLibrary />
					</section>
					<section id="where-it-stands">
						<span className={r.kicker}>08 &nbsp; / &nbsp; Outcomes</span>
						<h2>Do people need it every day?</h2>
						<p>
							I released the app on Google Play on December 10. On my test phone, the share of slow frames while
							scrolling a year of memories fell from 19% to 1.8%. Whether people wanted to keep writing was harder to
							measure.
						</p>
						<p>
							A week after installing, 18 people were still opening it. It’s the only usage number I have, and the one I
							most want to grow.
						</p>

						<figure className={s.review}>
							<p role="img" aria-label="3 out of 5 stars">
								★★★<span>☆☆</span>
							</p>
							<blockquote>
								It’s a good app with a nice concept and a clean design. However, I don’t find it particularly useful for
								my daily life. The idea is interesting, but I feel there’s room for more practical features that would
								make me want to use it regularly. Overall, it’s decent, but it just doesn’t quite fit my needs.
							</blockquote>
							<figcaption>The first review from a stranger, Google Play, 12 December 2026</figcaption>
						</figure>
						<p>
							They’re right. A letter that returns in a year is no reason to open the app on an ordinary Tuesday. That’s
							what I’m designing next.
						</p>
						<NextStudy />
					</section>
					<section id="lessons">
						<span className={r.kicker}>09 &nbsp; / &nbsp; Reflection</span>
						<h2>What I’d do again</h2>
						<Reflections />
						<p className={s.smile}>
							A year from now, my own letter comes back. I really hope that when I open it, <em>I smile.</em>
						</p>
					</section>
					<section id="trust">
						<span className={r.kicker}>10 &nbsp; / &nbsp; Privacy and speed</span>
						<h2>A diary has to earn your trust</h2>
						<h3>Three AI models run on your phone</h3>
						<p>
							They read handwriting, transcribe speech and search by meaning. What you write stays on your phone unless
							you back it up or share it.
						</p>
						<h3>The server can’t read your letters</h3>
						<p>
							Letters to friends go from phone to phone. If the phones can’t meet, a sealed copy waits for a week at
							most.
						</p>
						<Privacy />
						<h3>And it shouldn’t stutter</h3>
						<p>
							Scrolling a year of 73 memories, one frame in five came late. I measured before fixing anything. The slow
							part was usually drawing the picture, not running the code.
						</p>

						<figure className={r.chart}>
							{[
								['Before', 19],
								['After', 1.8],
							].map(([label, value]) => (
								<div key={label} className={r.bar}>
									<span>{label}</span>
									<i style={{ '--width': value * 5 + '%' }} />
									{value}%
								</div>
							))}
							<figcaption>Slow frames per 100, measured on a OnePlus Nord 5.</figcaption>
						</figure>
					</section>

					<section id="engineering">
						<span className={r.kicker}>11 &nbsp; / &nbsp; Engineering</span>
						<h2>How I built and measured it</h2>
						<h3>Tools and methods</h3>
						<p>{project.ProjectInfo.Technologies[0].techs.join(', ')}</p>
						<h3>Performance on a OnePlus Nord 5</h3>
						<Engineering project={project} />
						<p className={r.notes}>
							<strong>Honest notes.</strong> Performance was measured on one phone, a OnePlus Nord 5, across versions
							1.2 to 2.0. The 18 people come from Google Play Console on 16 December 2026. Tester comments are
							paraphrased; the Play review is quoted exactly. The AI models were picked from small trials on that phone,
							and thresholds were tuned on 14 of my own pages. The iPhone version is written but has never run on an
							iPhone. The five-person usability study hasn’t been run yet.
						</p>
					</section>
					<section id="film">
						<span className={r.kicker}>12 &nbsp; / &nbsp; Film</span>
						<h2>The launch film</h2>
						<p>45 seconds, from when the app had its old name.</p>
						<div className={r.video}>
							<ProjectVideo video={project.ProjectMedia.video} />
						</div>
					</section>
				</div>
			</div>
			<footer className={r.footer}>
				<a href="#top">Back to top ↑</a>
				<Link href="/projects/southwest-assigned-seating">Next project · Southwest →</Link>
			</footer>
		</article>
	);
}
