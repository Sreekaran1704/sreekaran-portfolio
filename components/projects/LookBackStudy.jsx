import Link from 'next/link';
import Image from 'next/image';
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import PagesMetaHead from '../PagesMetaHead';
import ReadingTime from '../reading/ReadingTime';
import ProjectVideo from './ProjectVideo';
import LettersplusNotebook from './LettersplusNotebook';
import { Part, Tries } from './CaseStory';
import s from './CaseStory.module.css';

// The case study of Lettersplus, called LookBack until 26 December 2026: one short
// story led by its pictures, with everything behind it folded into a notebook.
// Every fact and number comes from the owner's project brief of 28 December 2026.
// The only usage number is the Play Console return count.

const art = '/images/lettersplus/';

const facts = [
	['1 month', 'from first commit to Google Play'],
	['23', 'alpha testers I talked with'],
	['3', 'AI models, all running on the phone'],
	['18', 'people still opening it a week after installing'],
];

const moments = [
	['store-1', 'Today', 'You write a few lines and seal them.', 'Lettersplus with today’s letter, handwritten on ruled paper'],
	['store-2', 'All year', 'It waits. Pick a special day, and it can’t be opened before then.', 'Sealed letters in Lettersplus, each with the date it opens'],
	['store-5', 'Next year', 'It comes back to you. And every year becomes a book by the window.', 'The Flashback screen: a book for the year standing in a window'],
];

const looks = [
	['/images/lookback/study/early.webp', 'cut', '✕ Cut', 'A scrapbook with bunnies', 'Then I imagined opening a hard memory in it. The cheerfulness felt wrong.', 'The first version: a green scrapbook page with a bunny and a pink envelope'],
	['/images/lookback/study/home.webp', 'changed', '↻ Changed', 'A leather diary', 'Better. But I kept decorating, and testers said it looked like AI.', 'The second version: a dark leather diary with a gold writing streak'],
	['/images/hook/letter.webp', 'kept', '✓ Kept', 'Paper, ink and a window', 'I went back to a pen, wrote rules first, and rebuilt every screen.', 'The version today: a letter on ruled paper'],
];

// What changed at each try, and the reason for it.
const tries = [
	['The first shelf had a bunny peeking over a wall.', 'It was sweet. Then I imagined opening a hard memory here, and the cheerfulness felt wrong.'],
	['I swapped it for dark wood and leather books.', 'A diary should have a cover you’d keep. It was better, but it still felt flat, and testers said the app looked like AI.'],
	['I went back to pen and paper: an arch, a strip of glass, vines.', 'The app kept growing decorated, so I stopped and drew. But all of this only changed the frame, not the idea.'],
	['I took out the back of the shelf, and drew a sun.', 'This one changed the idea. If the shelf is a window, there has to be something outside.'],
	['I built one tree, with 391 branches.', 'A window needs a view, and a view has seasons. It’s the same tree all year. Only what it wears changes.'],
	['I made the sun and moon follow the real sky.', 'The light on the books comes from that sky, so the shelf always belongs to the hour you open it.'],
	['I let it rain on the glass when it rains outside.', 'A real window isn’t always sunny. The app checks the weather only while you’re looking out.'],
	['Now your years stand with today behind them.', 'A shelf only held the past. With the window, you look back from where you are now.'],
];

// The bookshelf that turned into a window, one drawing at a time.
const FlipBook = () => (
	<Tries title="How a bookshelf became a window" label="Eight tries at one screen" steps={tries} picture={(at) => (
		<div className={s.pages}>
			{tries.map(([line], i) => (
				<Image key={line} src={`${art}flashback-${i + 2}.webp`} alt={i === at ? line : ''} width={1000} height={1250} sizes="(max-width: 719px) 90vw, 520px" className={i === at ? s.up : undefined} aria-hidden={i !== at} />
			))}
		</div>
	)} />
);

// A hundred frames of scrolling, with the late ones filled in.
function Frames({ slow, label, children }) {
	return (
		<figure className={s.frames}>
			<svg viewBox="0 0 500 100" role="img" aria-label={`${label}: ${slow} of every 100 frames were slow`}>
				{Array.from({ length: 100 }, (_, i) => {
					const x = (i % 25) * 20 + 2;
					const y = Math.floor(i / 25) * 25 + 2;
					const late = Math.max(0, Math.min(1, slow - i));
					return <g key={i}><rect x={x} y={y} width="16" height="20" className={s.frame} />{late > 0 && <rect x={x} y={y} width={16 * late} height="20" className={s.late} />}</g>;
				})}
			</svg>
			<figcaption><strong>{slow}%</strong> {children}</figcaption>
		</figure>
	);
}

export default function LookBackStudy({ project, study }) {
	const buttons = (
		<p className={s.buttons}>
			<a href={project.liveUrl} className="np-btn" target="_blank" rel="noopener noreferrer">Get it on Google Play <FiArrowUpRight aria-hidden="true" /></a>
			<a href={project.githubUrl} className="np-btn is-reach" target="_blank" rel="noopener noreferrer">GitHub <FiArrowUpRight aria-hidden="true" /></a>
		</p>
	);

	return (
		<article className={s.story}>
			<PagesMetaHead title={project.title} description="Lettersplus is a private Android diary of letters to yourself. Seal one today, and it comes back on the same day next year. How I designed, built and shipped it." image={project.ogImage} imageAlt={project.ogImageAlt} />

			<header className={`${s.wrap} ${s.hero}`}>
				<Link href="/#projects" className={s.back}><FiArrowLeft aria-hidden="true" /> All projects</Link>
				<h1>I built a diary that <em>writes back.</em></h1>
				<div className={s.heroSide}>
					<p className={s.lede}>Write a short letter today. On the same day next year it comes back, and you get to answer the person who wrote it: you.</p>
					<p className={s.role}>Lettersplus (formerly LookBack) is my Android app. I was product owner and tech lead, working with an AI coding assistant, from November to December 2026<ReadingTime url={project.url} /></p>
					{buttons}
				</div>
			</header>

			<figure className={s.strip}>
				<div tabIndex={0} role="group" aria-label="Seven Lettersplus screens, scroll sideways to see them all">
					<Image unoptimized preload src={`${art}strip.webp`} width={2400} height={610} alt="Seven Lettersplus screens standing in one landscape that runs from autumn to spring: today’s letter, a letter for later, the year’s letters, the bound year, the bookshelf window, chat, and the papers." />
				</div>
				<figcaption className={s.wrap}>A year in one picture, autumn to spring. Every letter and name shown is made up.</figcaption>
			</figure>

			<div className={s.wrap}>
				<dl className={s.facts}>
					{facts.map(([n, what]) => <div key={n}><dt>{what}</dt><dd>{n}</dd></div>)}
				</dl>

				<Part no="1" id="the-question" title="It started with a question">
					<div className={s.question}>
						<div className={s.text}>
							<p>I had sent 6,500 job applications, and I couldn’t tell you what I did yesterday. Wake up. Apply. Wait. Eat. Sleep. Repeat.</p>
							<p>A friend told me to start journaling. I laughed. Then came a question I couldn’t shake.</p>
							<p>Diaries want time and energy at the end of the day. I had neither. So I gave myself a limit: <strong>under a minute, with one hand, and not much to say.</strong></p>
						</div>
						<blockquote>“Would you still feel the same about today, <em>a year from now?</em>”</blockquote>
					</div>
				</Part>

				<Part no="2" id="three-moments" title="One letter, one year, three moments">
					<ol className={s.moments}>
						{moments.map(([img, when, line, alt]) => (
							<li key={img}>
								<Image src={`${art}${img}.webp`} alt={alt} width={900} height={1600} sizes="(max-width: 719px) 78vw, 360px" />
								<h3>{when}</h3>
								<p>{line}</p>
							</li>
						))}
					</ol>
				</Part>

				<Part no="3" id="wrong-twice" title="I got it wrong twice first">
					<ol className={s.looks}>
						{looks.map(([img, verdict, stamp, name, why, alt]) => (
							<li key={name}>
								<div className={s.look}>
									{verdict === 'kept'
										? <Image src="/images/hook/letter.webp" alt={alt} width={760} height={891} sizes="340px" />
										: <Image src={img} alt={alt} width={800} height={1620} sizes="340px" />}
								</div>
								<span className={`${s.stamp} ${s[verdict]}`}>{stamp}</span>
								<h3>{name}</h3>
								<p>{why}</p>
							</li>
						))}
					</ol>

					<FlipBook />

					<div className={s.logo}>
						<div className={s.text}>
							<h3>Then the name was taken</h3>
							<p>So the logo had to go too. I filled a notebook page: a bird in an envelope, two t’s, an l in one stroke with a comma in its loop, as in “Dear you,”.</p>
							<p>My sister said the clean l didn’t feel like the app.</p>
							<p>Then, walking near my home, I saw a <cite>Spider-Man: Far From Home</cite> poster flying down the road. That gave me the idea. <strong>So I tore the l.</strong></p>
							<p className={s.small}>I looked for that exact poster online and never found it. If I had, it would be right here.</p>
						</div>
						<Image src={`${art}pen-logo.webp`} alt="My notebook page of logo ideas in blue pen: a bird in an envelope, two t’s, a one-stroke l, and an l with a comma in its loop." width={1000} height={1333} sizes="(max-width: 719px) 45vw, 340px" />
						<Image src={`${art}logo-story.webp`} alt="Each pen sketch beside the logo it became, ending with the torn paper l and the Lettersplus name." width={1200} height={1938} sizes="(max-width: 719px) 45vw, 340px" />
					</div>
				</Part>

				<Part no="4" id="testers" title="23 people used it, and told me the truth">
					<div className={s.heard}>
						<div className={s.said}>
							<h3>Interesting features, but impossible to find.</h3>
							<p><strong>✓ What I changed</strong> A short tour when you first open it, and a hint where each feature lives.</p>
						</div>
						<div className={s.said}>
							<h3>Writing on the small Home page was hard.</h3>
							<p><strong>✓ What I changed</strong> Today’s page now lifts into a full sheet that rides on the keyboard.</p>
						</div>
						<div className={s.said}>
							<h3>One tester’s favorite feature was keeping a chat as a memory. Another never noticed it.</h3>
							<p><strong>✓ What I changed</strong> “Save chat” now sits in the chat’s own bar.</p>
						</div>
						<figure className={s.chats}>
							<Image src="/images/lookback/study/chat.jpg" width={720} height={1560} sizes="230px" alt="A chat with Sam: a shared song, a wrapped gift counting down until it opens, a sticker and a reply." />
							<FiArrowRight aria-hidden="true" />
							<Image src="/images/lookback/study/chat-kept.jpg" width={720} height={1560} sizes="230px" alt="Today’s page with two of those chat messages kept on it, coming back on 16 December 2027." />
							<figcaption>A chat, and the same chat kept on today’s page. From version 2.0, with a made-up friend.</figcaption>
						</figure>
					</div>
				</Part>

				<Part no="5" id="trust" title="A diary has to earn your trust">
					<div className={s.trust}>
						<div>
							<h3>The AI lives on your phone</h3>
							<p>It reads your handwriting, writes down your voice and searches by meaning. What you write stays on your phone unless you back it up or share it.</p>
						</div>
						<div>
							<h3>The server can’t read your letters</h3>
							<p>Letters to friends go from phone to phone. If the phones can’t meet, a sealed copy waits for a week at most.</p>
						</div>
					</div>
					<div className={s.smooth}>
						<div className={s.text}>
							<h3>And it shouldn’t stutter</h3>
							<p>Scrolling a year of 73 memories, one frame in five came late. I measured before fixing anything. The slow part was usually drawing the picture, not running the code.</p>
							<p className={s.small}>Slow frames per 100, measured on a OnePlus Nord 5.</p>
						</div>
						<Frames slow={19} label="Before">before</Frames>
						<Frames slow={1.8} label="After">after</Frames>
					</div>
				</Part>

				<Part no="6" id="where-it-stands" title="It isn’t finished, and I know what’s missing">
					<div className={s.stands}>
						<figure className={s.review}>
							<p role="img" aria-label="3 out of 5 stars">★★★<span>☆☆</span></p>
							<blockquote>It’s a good app with a nice concept and a clean design. However, I don’t find it particularly useful for my daily life. The idea is interesting, but I feel there’s room for more practical features that would make me want to use it regularly. Overall, it’s decent, but it just doesn’t quite fit my needs.</blockquote>
							<figcaption>The first review from a stranger, Google Play, 12 December 2026</figcaption>
						</figure>
						<div className={s.text}>
							<p>They’re right. A letter that returns in a year is no reason to open the app on an ordinary Tuesday. That’s what I’m designing next.</p>
							<p>A week after installing, 18 people were still opening it. It’s the only usage number I have, and the one I most want to grow.</p>
							<p className={s.smile}>A year from now, my own letter comes back. I really hope that when I open it, <em>I smile.</em></p>
							{buttons}
						</div>
					</div>
				</Part>

				<section className={s.film} aria-labelledby="film">
					<h2 id="film">The launch film</h2>
					<p>45 seconds, from when the app had its old name.</p>
					<div className="reader"><ProjectVideo video={project.ProjectMedia.video} /></div>
				</section>

				<section className={s.notebook} aria-labelledby="notebook">
					<h2 id="notebook">The notebook</h2>
					<p>That was the story. Here’s all the work behind it, if you’d like a second look.</p>
					<LettersplusNotebook project={project} study={study} />
					<p className={s.honest}><strong>Honest notes.</strong> Performance was measured on one phone, a OnePlus Nord 5, across versions 1.2 to 2.0. The 18 people come from Google Play Console on 16 December 2026. Tester comments are paraphrased; the Play review is quoted exactly. The AI models were picked from small trials on that phone, and thresholds were tuned on 14 of my own pages. The iPhone version is written but has never run on an iPhone. The five-person usability study hasn’t been run yet.</p>
				</section>

				<Link href="/#projects" className={s.back}><FiArrowLeft aria-hidden="true" /> All projects</Link>
			</div>
		</article>
	);
}
