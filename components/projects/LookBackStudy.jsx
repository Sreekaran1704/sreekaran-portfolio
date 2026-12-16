import Link from 'next/link';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import PagesMetaHead from '../PagesMetaHead';
import { ReadingSection, StoryContents } from '../reading/ReadingKit';
import ProjectVideo from './ProjectVideo';
import Frames from './LookBackFrames';
import { CompetitiveReview, Strategy } from './LookBackStrategy';
import s from './LookBackStudy.module.css';
import { PERSONA_ART } from './LookBackPersonaArt';

// Every fact and number on this page comes from private/LookBack-project-context.md
// in the LookBack repo. The only usage number is the Play Console return count the user gave.

const folder = '/images/lookback/study/';
const screens = {
	home: 'Home opens on today’s diary.',
	write: 'The keyboard opens with the page.',
	paper: 'One prompt on a dated sheet.',
	add: 'Add a photo, scan, spoken text, voice or a friend.',
	years: 'Each year becomes a book.',
	find: 'Search by month or format.',
	search: 'Search for a word or a name.',
	lower: 'Future me sits below the streak.',
	future: 'A letter for a date you choose.',
	letters: 'Compose a letter with an attachment.',
	look: 'Choose the paper and lighting.',
	choices: 'Choose one of six cassettes.',
	settings: 'Voice, reminders and backup controls.',
	early: 'Early scrapbook with test text.',
	portrait: 'Portrait editor prototype.',
};

// The five milestones in the Android app's charmCollection for a 31-day month.
// The shell and label assets are exports from cassetteArtwork and charmArtwork.
const milestones = [
	[1, 'Paper strip', 'The first page earns the cassette a plain paper label.'],
	[7, 'Ruled label', 'Two fine rules frame the title after seven days of writing.'],
	[14, 'Sunset print', 'The paper turns coral and a sun appears on the left.'],
	[21, 'Mountain range', 'Hills frame the title. Stop here and this is the label you keep.'],
	[31, 'Night sky', 'With a page for every day this month, stars appear above the title.'],
];

function CassetteStudy() {
	const [index, select] = useState(3);
	const [days, name, change] = milestones[index];
	return <figure className={s.tapeStudy}>
		<div className={s.tapeArt}>
			<div className={s.shell}>
				<Image src={folder + 'retro.webp'} unoptimized width={1200} height={756} alt="LookBack’s cream cassette with a red and ochre stripe" />
				<Image className={s.tapeLabel} src={folder + 'label-' + days + '.svg'} unoptimized width={334} height={45} alt={name + ' label, Songs I kept'} />
			</div>
		</div>
		<figcaption>
			<h3>What if you miss a day?</h3>
			<p>A streak resets. I wanted something in the diary that you could keep. Each day you write adds a dot to this cassette label, even if the previous entry was weeks ago.</p>
			<div className={s.days} role="group" aria-label="Preview a 31-day month">
				<span>Days written this month</span>
				<div>
					{milestones.map(([count], i) => <button key={count} type="button" aria-pressed={index === i}
						aria-label={count + (count === 1 ? ' day written' : ' days written')} onClick={() => select(i)}>{count}</button>)}
				</div>
			</div>
			<div className={s.stage} aria-live="polite" aria-atomic="true">
				<b>{name}</b> {change}
			</div>
		</figcaption>
	</figure>;
}

function Gallery({ names, media, label }) {
	const [index, setIndex] = useState(0);
	const dialog = useRef(null);
	const items = media || names.split(' ').map(name => ({ img: folder + name + '.webp', title: screens[name] }));
	const move = step => setIndex(i => (i + step + items.length) % items.length);
	return <>
		<div className={s.gallery} role="group" aria-label={label}>
			{items.map(({ img, title }, i) => <button type="button" key={img} onClick={() => {
				setIndex(i);
				dialog.current.showModal();
			}}>
				<Image unoptimized src={img} width={600} height={1215} alt="" />
				<span>{title}</span>
			</button>)}
		</div>
		<dialog className={s.zoom} ref={dialog} aria-label={label} onKeyDown={e => {
			if (e.key === 'ArrowRight') move(1);
			if (e.key === 'ArrowLeft') move(-1);
		}}>
			<div>
				<button type="button" onClick={() => move(-1)}>← Prev</button>
				<span>{index + 1} / {items.length}</span>
				<button type="button" onClick={() => move(1)}>Next →</button>
				<button type="button" onClick={() => dialog.current.close()}>Close ×</button>
			</div>
			<Image unoptimized src={items[index].img} width={800} height={1620} alt={items[index].title} />
			<p aria-live="polite">{items[index].title}</p>
		</dialog>
	</>;
}

const groups = [
	['Write', 'write paper add letters'],
	['Revisit', 'lower years find search'],
	['Your diary', 'future look choices settings'],
];

function ScreenLibrary() {
	const [group, setGroup] = useState(0);
	return <div className={s.collection}>
		<div className={s.switches} role="group" aria-label="Browse Android captures">
			{groups.map(([label], i) => <button type="button" key={label} aria-pressed={i === group} onClick={() => setGroup(i)}>{label}</button>)}
		</div>
		<Gallery key={group} names={groups[group][1]} label="LookBack 2.0 Android captures" />
	</div>;
}

// A three-column "what / what changed / why" table that folds to cards on phones.
function Ledger({ heads, rows }) {
	return <div className={s.ledger}>
		<div className={s.colheads} aria-hidden="true">{heads.map(h => <span key={h}>{h}</span>)}</div>
		{rows.map(([a, b, c]) => <div className={s.row} key={a}>
			<strong>{a}</strong>
			<span><i className={s.cellLabel}>{heads[1]}</i>{b}</span>
			<span><i className={s.cellLabel}>{heads[2]}</i>{c}</span>
		</div>)}
	</div>;
}

const methods = [
	['Alpha tester interviews', 'Ongoing WhatsApp conversations with all 23 people who signed up for the alpha, from the closed test on 23 November until 15 December.', 'Reshaped sharing and the portrait maker, and confirmed the chat. Part 6.'],
	['Desk research', 'Read Zhang and colleagues’ study of rediscovering ordinary moments.', 'Made the ordinary day, not the milestone, the unit of the diary.'],
	['Competitive review', 'Five products, one scenario: if I save something tonight, how will I find it again?', 'One page a day, with the reply kept beside the original.'],
	['SWOT', 'Weighed what a year-long promise does well and where it can hurt.', 'Control over returning letters came first.'],
	['UI reviews on the phone', 'Four structured reviews (5, 12, 14 and 15 December), each finding ranked, fixed and re-checked on the device.', 'Every finding fixed, from misleading copy to a bug that erased a draft. Part 6.'],
	['Performance traces', 'Perfetto and dumpsys gfxinfo on a OnePlus Nord 5 at 120 Hz.', 'Found what made the bookshelf stutter. Part 7.'],
];

const trust = [
	['A scan reads your handwriting wrong', 'Nothing goes onto the page until you’ve reviewed it: the scanned page, then the words to correct, then a choice of photo, text or both. A spelling repair that knows your own words and friends’ names runs first.', 'A diary that quietly rewrites you can’t be trusted with anything else.'],
	['A 510 MB download nobody asked for', 'Voice to text stays off until you turn it on. Tapping Voice offers it; after two “Not now”s it stops asking. Search by meaning downloads only on Wi-Fi.', 'The person pays for the download in data and storage, so the person decides.'],
	['Search answers nonsense with confidence', 'Every page scored 0.25 to 0.45 against any query, so a fixed cut-off failed. A page now has to stand out from the rest, and those results are marked “feels like it”.', 'A guess should look like a guess, and sit below the exact matches.'],
	['The model invents words', 'A 3-second “hello” came back as “hello” 62 times. Repeats, stock phrases and impossible speech rates are trimmed, and you can correct the words for 24 hours.', 'The transcript is yours to fix while you still remember what you said.'],
];

const reviews = [
	['“Sealed until” on a saved page', 'It now says the date the page “comes back on”. Only letters to future you, which really are locked, say “sealed”.', 'The page could be read any time. The word told people it couldn’t.'],
	['Opening a year stuttered: 55 of 345 frames janky', 'I built the book in stages and hid the next page under the flight. About 12% janky after.', 'I later cut the flight back to the shelf. It never ran smoothly, so it went.'],
	['“The app feels cluttered”', 'I cut subtitles that state the obvious, explaining captions and stats lines. Settings rows became just labels.', 'A calm screen is part of the feeling a diary should have.'],
	['Expanding the quick writer erased your words', 'Both editors now share one draft per day, covered by tests.', 'It was that review’s top bug. Losing words is the one thing a diary can’t do.'],
	['Typing 75 minutes was read as “:07”', 'The box turns red with “0 to 59” and the button reads “Fix the time”.', 'Asking is better than guessing silently.'],
];

const numbers = [
	['Scrolling a 73-memory year', '19%', '1.8%', 'slow frames'],
	['Home at rest, GPU time per frame', '12 ms', '5–6 ms', ''],
	['Switching day and night', '1–1.5 s', '~0.35 s', ''],
	['Opening a memory, slowest frame', '~1 s', '~20 ms', ''],
];

const timeline = [
	['9 Nov', 'First commit'],
	['11 Nov', 'Version 1.0'],
	['23 Nov', 'Closed test on Google Play'],
	['10 Dec', 'Public on Google Play'],
	['16 Dec', '2.0, with on-device AI, live on Google Play'],
];

// A heavier layer of the story, folded away so the main read stays a story.
function More({ label, children }) {
	return <details className={s.more}>
		<summary><span>{label}</span><i aria-hidden="true">+</i></summary>
		<div className={s.moreBody}>{children}</div>
	</details>;
}

// One moment of the app: a big picture and a few lines about how it should feel.
function Moment({ img, kicker, title, children, landscape = false }) {
	return <figure className={s.moment + (landscape ? ' ' + s.momentWide : '')}>
		<div className={s.momentArt}>
			<Image unoptimized src={img} width={landscape ? 1050 : 1080} height={landscape ? 690 : 1920} alt="" />
		</div>
		<figcaption>
			<span className={s.momentKicker}>{kicker}</span>
			<h3>{title}</h3>
			{children}
		</figcaption>
	</figure>;
}

// Three composite personas, the usual way: each blends what several of the 23
// alpha testers said (and the first public review). The names, ages, jobs and
// quotes are made up to stand for those patterns; none is a real tester.
const personas = [
	{
		id: 'keeper', name: 'Priya', archetype: 'The tired keeper', about: '26 · Job hunting, long days', quote: 'I want to keep today. I just don’t have the energy to write an essay at midnight.', tag: 'Saves a day in a minute, with one hand',
		rows: [
			['Wants', 'To keep today without writing an essay, usually at night with one hand free.'],
			['Gets stuck when', 'The writing space is small, the text is too big, or a button is out of the thumb’s reach.'],
			['Heard from', 'Testers who found writing on Home hard, asked to choose the text size and asked for AI to make it quicker. And me, after 6,500 applications.'],
			['Designed for them', 'A writing sheet that lifts over Home, buttons under the thumb, and voice to text.'],
		],
		findings: [
			['Writing straight onto the small diary on Home was hard.', 'Tapping today’s page now lifts it into a full-width writing sheet over Home that rides on the keyboard, with Expand for the full writing page.', 'Shipped in 2.0'],
			['Years and Chat put everything at the top, out of reach of one hand.', 'The bookshelf stands at the foot of Years, and Chat’s search and Add friend sit at the bottom, under the thumb.', 'Shipped'],
			['“Make it more convenient with AI.”', 'Voice to text, handwriting scan and reminders that learn when you write, all on the phone.', 'Shipped in 2.0'],
			['The text is too big. Let people choose the size.', 'A text size setting.', 'In progress'],
		],
	},
	{
		id: 'connector', name: 'Ananya', archetype: 'The connector', about: '23 · Final-year student, close group of friends', quote: 'Half my best memories are in my chats. I want to keep them, not scroll past them.', tag: 'Keeps memories through friends',
		rows: [
			['Wants', 'To share the day with close friends and keep the conversations that matter.'],
			['Gets stuck when', 'The chat feels clunky, or the best part, keeping a chat as a memory, stays hidden.'],
			['Heard from', 'The tester who called chat-to-memory the best feature she had used, and the first testers who found the chat broken.'],
			['Designed for them', 'A rebuilt chat, Save chat in the chat’s own bar, and quicker portraits.'],
		],
		findings: [
			['The chat felt broken: sending was clunky, there were no emoji, long messages didn’t scroll and nothing could be edited.', 'Rebuilt the chat: messages you can edit, long messages that scroll, replies, Google’s emoji as reactions, stickers and GIFs from the keyboard, and Sent, Delivered or Opened under each message.', 'Shipped in 2.0'],
			['A tester hadn’t noticed that a chat can be kept as a memory until I pointed it out.', 'Save chat now sits in the chat’s own bar, and a first-time hint says to hold a message to react or keep it on today’s page.', 'Shipped'],
			['Making a portrait felt like work.', 'Every option became a picture of your own face, with Surprise me as a starting point.', 'Shipped'],
			['Name tags looked inconsistent while loading.', 'Fixed, so names appear the same way every time.', 'Shipped in 2.0'],
		],
	},
	{
		id: 'drifter', name: 'Rahul', archetype: 'The drifter', about: '29 · Software engineer, busy weeks', quote: 'I love the idea. But on a normal Tuesday, why would I open it?', tag: 'Likes the idea, needs a reason to return',
		rows: [
			['Wants', 'A reason to open the app on an ordinary day, long before any letter comes back.'],
			['Gets stuck when', 'Features are hard to find, or nothing new happens today.'],
			['Heard from', 'Testers who said the features were impossible to find, the tester I worked out the streak and charms with, and the first public review.'],
			['Designed for them', 'A first-run tour and hints, the streak, and a charm for every day written. Still the open problem.'],
		],
		findings: [
			['“Interesting features, but impossible to find.”', 'A short tour of what’s inside on first open, and hints where each feature lives.', 'Shipped'],
			['What would make someone come back every day? (Worked out together with one tester.)', 'A streak, and a charm for every day written that builds into a monthly keepsake and is kept even when you miss a day.', 'Shipped'],
		],
	},
];

// The three personas as a fanned deck, made like LookBack's own What's new
// sheet: the persona you're on stands upright on top, the ones to come fan out
// to the right behind it and the ones you've read to the left, every card
// turning about a point at its foot. Next (or a swipe) pulls the top card out
// sideways, lifts it, and tucks it into the left of the fan while the next one
// swings up. Drawn every frame from one number, `pos`, exactly as the app does.
function PersonaDeck() {
	const n = personas.length;
	const stage = useRef(null);
	const cards = useRef([]);
	const dots = useRef([]);
	const pos = useRef(0);
	const target = useRef(0);
	const frame = useRef(0);
	const drag = useRef(null);
	const [at, setAt] = useState(0);
	// Reduce motion: the cards cross-fade in place, nothing turns.
	const still = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	const paint = useCallback(() => {
		const calm = still();
		const box = stage.current;
		const top = cards.current[0];
		if (!box || !top) return;
		const w = top.offsetWidth;
		const h = top.offsetHeight || 1;
		// The fan must stay inside the text column: the side room beside the top
		// card decides how far the cards behind may turn (the app's 8° a card is
		// the most), so it never runs off the page or gets cut at the edge.
		const room = Math.max(0, (box.clientWidth - w) / 2 - 6);
		const turn = Math.min(8, (Math.asin(Math.min(1, room / (h * 2))) * 180) / Math.PI);
		const nudge = Math.min(10, room / 3);
		cards.current.forEach((el, i) => {
			if (!el) return;
			const rel = i - pos.current;
			const far = Math.abs(rel);
			const face = Math.max(0, 1 - far * 2.2);
			el.style.setProperty('--face', face.toFixed(3));
			if (calm) {
				el.style.transform = 'none';
				el.style.opacity = String(Math.max(0, 1 - far * 1.6));
			} else {
				const spread = Math.min(far, 2) * Math.sign(rel);
				// The card in your hand: pulled out sideways (only as far as the room
				// allows), lifted and turned a little further, then tucked into the fan.
				const pull = rel < 0 && rel > -1 ? Math.sin(Math.PI * -rel) : 0;
				const x = spread * nudge - pull * room * 0.95;
				const y = -pull * 22;
				const r = spread * turn - pull * turn * 1.1;
				const sc = 1 - Math.min(far, 2) * 0.02 + pull * 0.02;
				el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${r.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
				el.style.opacity = String(Math.max(0, Math.min(1, 2.6 - far)));
			}
			el.style.zIndex = String(100 - Math.round(far * 10));
			el.style.pointerEvents = far < 0.5 ? 'auto' : 'none';
			el.setAttribute('aria-hidden', far < 0.5 ? 'false' : 'true');
		});
		dots.current.forEach((el, i) => {
			if (!el) return;
			const k = Math.min(1, Math.abs(pos.current - i));
			el.style.width = `${22 - k * 16}px`;
			el.style.opacity = String(1 - k * 0.6);
		});
		const nearest = Math.round(pos.current);
		setAt(a => (a === nearest ? a : nearest));
	}, []);

	// Arrive fast, settle softly: ease the deck toward its target every frame.
	const run = useCallback(() => {
		cancelAnimationFrame(frame.current);
		const step = () => {
			const gap = target.current - pos.current;
			if (Math.abs(gap) < 0.0015) {
				pos.current = target.current;
				paint();
				return;
			}
			pos.current += gap * (still() ? 1 : 0.16);
			paint();
			frame.current = requestAnimationFrame(step);
		};
		frame.current = requestAnimationFrame(step);
	}, [paint]);

	useEffect(() => {
		paint();
		const onResize = () => paint();
		window.addEventListener('resize', onResize);
		return () => {
			window.removeEventListener('resize', onResize);
			cancelAnimationFrame(frame.current);
		};
	}, [paint]);

	const go = (i) => {
		target.current = Math.max(0, Math.min(n - 1, i));
		run();
	};

	const onPointerDown = (e) => {
		if (e.button !== 0) return;
		cancelAnimationFrame(frame.current);
		drag.current = { x: e.clientX, y: e.clientY, from: pos.current, t: performance.now(), moved: false };
	};
	const onPointerMove = (e) => {
		const d = drag.current;
		if (!d) return;
		const dx = e.clientX - d.x;
		if (!d.moved) {
			if (Math.abs(dx) < 8) return;
			if (Math.abs(e.clientY - d.y) > Math.abs(dx)) { drag.current = null; return; }
			d.moved = true;
			e.currentTarget.setPointerCapture(e.pointerId);
		}
		const width = stage.current.clientWidth * 0.88;
		pos.current = Math.max(-0.35, Math.min(n - 0.65, d.from - dx / width));
		paint();
	};
	const onPointerUp = (e) => {
		const d = drag.current;
		drag.current = null;
		if (!d) return;
		if (!d.moved) { go(Math.round(pos.current)); return; }
		const width = stage.current.clientWidth * 0.88;
		const dx = e.clientX - d.x;
		const speed = dx / Math.max(1, performance.now() - d.t);
		let next = Math.round(pos.current);
		if (Math.abs(dx) > width * 0.18 || Math.abs(speed) > 0.5) next = dx < 0 ? Math.floor(d.from) + 1 : Math.ceil(d.from) - 1;
		go(next);
	};

	const last = at === n - 1;
	return <div className={s.deck} aria-roledescription="carousel" aria-label="Three personas"
		onKeyDown={e => {
			if (e.key === 'ArrowRight') { e.preventDefault(); go(at + 1); }
			if (e.key === 'ArrowLeft') { e.preventDefault(); go(at - 1); }
		}}>
		<div className={s.deckFrame}>
		<div className={s.deckStage} ref={stage} tabIndex={0}
			onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}>
			{personas.map((p, i) => <div key={p.id} className={s.deckCard} ref={el => { cards.current[i] = el; }}
				role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${n}: ${p.name}`}>
				<Persona persona={p} index={i} />
			</div>)}
		</div>
		<button type="button" className={`${s.deckArrow} ${s.deckPrev}`} onClick={() => go(at - 1)} disabled={at === 0} aria-label="Previous persona">
			<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
		</button>
		<button type="button" className={`${s.deckArrow} ${s.deckNextArrow}`} onClick={() => go(at + 1)} disabled={last} aria-label="Next persona">
			<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
		</button>
		</div>
		<div className={s.deckDots} aria-hidden="true">
			{personas.map((p, i) => <span key={p.id} ref={el => { dots.current[i] = el; }} />)}
		</div>
		<p className={s.srOnly} aria-live="polite">{personas[at].name}, {at + 1} of {n}</p>
	</div>;
}

// One persona: the portrait in the top left corner with who they are beside
// it, their words under that, then the four notes.
function Persona({ persona, index }) {
	const Art = PERSONA_ART[persona.id];
	return <div className={s.persona}>
		<div className={s.personaHead}>
			<Art />
			<div className={s.personaWho}>
				<span className={s.personaPage}>Persona {String(index + 1).padStart(2, '0')}</span>
				<b>{persona.name}</b>
				<small>{persona.about}</small>
				<span className={s.personaTag}>{persona.tag}</span>
			</div>
		</div>
		<p className={s.personaQuote}>“{persona.quote}”</p>
		<dl>{persona.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
	</div>;
}

export default function LookBackStudy({ project, links }) {
	const media = project.ProjectMedia;
	return <article className={'reader fh-page project-detail-page px-6 py-8 sm:px-10 lg:px-16 ' + s.study}>
		<PagesMetaHead title={project.title} description="After 6,500 job applications every day felt the same. LookBack is the diary I designed, built and shipped: one small piece of today, returned as a letter a year later." image={project.ogImage} imageAlt={project.ogImageAlt} />
		<div className="mx-auto max-w-4xl">
			<Link href="/#projects" className="project-detail-back-btn mt-8">← Back to projects</Link>

			<header className="fh-hero">
				<span className="fh-eyebrow">Product design case study · Android · Google Play</span>
				<h1 className="fh-hero-title">“Would you still feel the same about today, a year from now?”</h1>
				<p className="fh-hero-lede">A friend asked me that after 6,500 job applications had made every day feel the same. LookBack is my answer: a diary that gives today back to you, as a letter, a year from now.</p>
				<p className="fh-hero-byline">By Sreekaran · November to December 2026 · Solo, from research to release</p>
				{links}
			</header>

			<div className={s.film}>
				<ProjectVideo video={media.video} />
			</div>

			<aside className="fh-study-snapshot" aria-label="The project at a glance">
				<div className="fh-hero-stat">
					<strong className="fh-hero-stat-value">1 month</strong>
					<span className="fh-hero-stat-label">First commit to Google Play</span>
				</div>
				<div className="fh-hero-stat">
					<strong className="fh-hero-stat-value">23</strong>
					<span className="fh-hero-stat-label">Alpha testers I talked with</span>
				</div>
				<div className="fh-hero-stat">
					<strong className="fh-hero-stat-value">3</strong>
					<span className="fh-hero-stat-label">AI models, all on the phone</span>
				</div>
				<div className="fh-hero-stat">
					<strong className="fh-hero-stat-value">18</strong>
					<span className="fh-hero-stat-label">People still opening it a week after installing</span>
				</div>
			</aside>

			<StoryContents label="In this story" />

			<ReadingSection eyebrow="Part 1 · The story" title="Why I built LookBack">
				<p>I’ve applied to over 6,500 jobs. And somewhere between all those applications, I forgot what I did yesterday. Literally.</p>
				<p className={s.beat}>Wake up. Apply. Wait. Eat. Sleep. Repeat.</p>
				<p>Every day felt exactly like the previous one. If someone asked what I’d been doing for the past few months, I genuinely wouldn’t know what to tell them, apart from job hunting and learning causal inference.</p>
				<p>One day a friend told me, “Think positive, bro. Start journaling.” I laughed. After a whole day of writing cover letters, I was supposed to come home and write about writing cover letters.</p>
				<p>But something else he said stuck with me.</p>
				<aside className="fh-insight">
					<span className="fh-insight-tag">The question that started it</span>
					<p>“Would you still feel the same about today, a year from now?”</p>
				</aside>
				<p>What if, a year from today, when things are hopefully a little better, I could hear the voice of the person who was struggling to get there? What if I could remind myself how badly I once wanted the things I might one day take for granted?</p>
				<p>So I spent a month building it. Every day you leave behind a small piece of your life: a sentence, a photo or a voice note. Exactly a year later, it comes back to you as a letter from your past self.</p>
				<p className={s.beat}>Just because I’m waiting for life to happen doesn’t mean it isn’t already happening.</p>
			</ReadingSection>

			<ReadingSection eyebrow="Part 2 · The people" title="A diary for people with nothing left to write">
				<p>Journaling apps assume you have time and energy left at the end of the day. I didn’t. So I designed for the person I was: about a minute, one hand free, and not much to say.</p>
				<aside className="fh-insight">
					<span className="fh-insight-tag">How might we</span>
					<p>make saving a day take less than a minute, and make reading it a year later feel like a letter rather than a log?</p>
				</aside>
				<h3>What 23 alpha testers told me</h3>
				<p>I talked with every one of them on WhatsApp, from the first closed test on 23 November until 2.0. Each round went into the next build.</p>
				<div className={s.voiceRow}>
					<aside className={s.voice}>
						<p>The chat, and being able to keep a conversation as part of a memory, was the best feature she had seen and used.</p>
						<span>A 23-year-old alpha tester, paraphrased</span>
					</aside>
					<figure className={s.chatPair}>
						<div>
							<Image unoptimized src="/images/lookback/study/chat.jpg" width={720} height={1560} alt="A LookBack 2.0 chat with Sam: a shared song, a wrapped gift counting down until it opens, a sticker and a reply." />
							<span>A chat with a friend</span>
						</div>
						<i aria-hidden="true">→</i>
						<div>
							<Image unoptimized src="/images/lookback/study/chat-kept.jpg" width={720} height={1560} alt="Today’s page in LookBack with two chat messages kept on it, coming back on 16 December 2027." />
							<span>Kept on today’s page</span>
						</div>
						<figcaption>LookBack 2.0 with a sample friend, Sam, not a real tester.</figcaption>
					</figure>
				</div>
				<p>Almost everyone loved the design. Where they struggled fell into three patterns, so I turned the 23 conversations into three personas.</p>
				<h3>Three personas from the alpha</h3>
				<PersonaDeck />
				<p className={s.note}>Composite personas: each blends several alpha testers and the first public review.</p>
				<More label="The full research: methods, competitors and a SWOT">
					<p>In <a href="https://pubmed.ncbi.nlm.nih.gov/25172482/">a study of rediscovery</a>, Zhang and colleagues found people underestimate how much they’ll enjoy revisiting ordinary moments. That made the ordinary day, not the milestone, the unit of the diary.</p>
					<Ledger heads={['Method', 'What I did', 'What it changed']} rows={methods} />
					<h3>Competitive review</h3>
					<CompetitiveReview />
					<h3>SWOT</h3>
					<Strategy />
				</More>
			</ReadingSection>

			<ReadingSection eyebrow="Part 3 · The shape" title="One page today, a letter next year">
				<p>Saving a page had to be quicker than reading it a year later. The keyboard opens the moment you tap Write, but a returning letter stays sealed until you choose to open it.</p>
				<div className={s.flow}>
					<div><strong>Today</strong>Write a line, take a photo or record your voice.</div>
					<div><strong>After a week</strong>Your first page comes back early, so a new diary isn’t empty.</div>
					<div><strong>A year later</strong>Open the letter and reply beneath it.</div>
				</div>
				<Frames />
				<More label="Edge cases: an empty diary, three letters in a day, 29 February">
					<Ledger heads={['Case', 'What happens', 'What I chose']} rows={[
						['Empty diary', 'No history and no streak yet.', 'The open diary comes first. The streak appears after the first entry.'],
						['Several years match', 'Three letters share a date.', 'The envelopes stack into a deck you can swipe through.'],
						['Leap day', 'No 29 February next year.', 'It comes back on 28 February. Dates are stored as local dates, never UTC.'],
					]} />
				</More>
			</ReadingSection>

			<ReadingSection eyebrow="Part 4 · The look" title="From a cheerful scrapbook to a leather diary">
				<p>The first version was a scrapbook of bunnies, washi tape and bright stickers. Then I imagined opening a hard memory from my job search inside it, and the cheerfulness felt wrong.</p>
				<p>In version 1.3 I chose leather: a cover you’d keep, ruled paper, and a shelf for past years. One leather, one gilt, and the paper colour you choose.</p>
				<Gallery names="early home" label="Before and after the redesign" />
				<More label="Play with the cassette that wears with your streak">
					<CassetteStudy />
				</More>
			</ReadingSection>

			<ReadingSection eyebrow="Part 5 · The moments" title="The moments I designed for">
				<p>I didn’t design features so much as moments: the few seconds where the app should make you feel something.</p>
				<Moment img="/images/lookback/rewind/1.webp" kicker="One year later" title="A letter from last year">
					<p>Each earlier year arrives as a sealed envelope, addressed to you. You open it when you’re ready.</p>
				</Moment>
				<Moment img="/images/lookback/rewind/2.webp" kicker="Today, in a minute" title="Save a moment without writing">
					<p>Too tired to write? Take a picture. It becomes an old instant print, with your words on the back.</p>
				</Moment>
				<Moment img="/images/lookback/rewind/3.webp" kicker="Your own voice" title="Hear how the day sounded">
					<p>Sometimes the way you said it is the part worth keeping. Your voice lives on a cassette you can play back.</p>
				</Moment>
				<Moment img="/images/lookback/rewind/4.webp" kicker="Every year" title="A diary for every year">
					<p>Each year becomes a book on your shelf. Open one and walk back into that year.</p>
				</Moment>
				<Moment img="/images/lookback/rewind/7.webp" kicker="Even on hard weeks" title="Something to keep when you miss a day">
					<p>Streaks punish the weeks you can’t write. So each month also builds a keepsake, one part for every day you did.</p>
				</Moment>
				<h3>AI that never leaves the phone</h3>
				<p>Version 2.0 reads a handwritten page you scan, turns your voice into words and searches by meaning. All three models run on the phone, so nothing you write or record is sent anywhere.</p>
				<More label="How I designed the AI to be trusted with a diary">
					<Ledger heads={['Risk', 'What I designed', 'Why']} rows={trust} />
				</More>
				<More label="Browse every screen of LookBack 2.0">
					<ScreenLibrary />
				</More>
			</ReadingSection>

			<ReadingSection eyebrow="Part 6 · Iteration" title="Usability findings from the alpha">
				<p>For three weeks, 23 people used real builds in their own lives and told me on WhatsApp where they got stuck. This was alpha testing, not observed sessions, but much of what they found was about usability. Here it is, grouped by persona.</p>
				{personas.map(p => <div key={p.id}>
					<h3>{p.name}</h3>
					<Ledger heads={['What testers found', 'What I changed', 'Status']} rows={p.findings} />
				</div>)}
				<More label="More findings, things I tried and dropped, and the next usability study">
					<Ledger heads={['What I found', 'What I changed', 'Why']} rows={reviews} />
					<h3>Tried and dropped</h3>
					<ul className="fh-finding-list">
						<li><strong>A slow, gentle ease on every motion.</strong> It made every tap feel laggy.</li>
						<li><strong>A multi-step reader for letters.</strong> Too slow. The envelope now opens where it lies.</li>
						<li><strong>The book flying back to the shelf.</strong> It never ran smoothly, so it went.</li>
					</ul>
					<h3>Next: a five-person usability study</h3>
					<ol className={s.tasks}>
						<li>Keep a sentence you’d be happy to read a year from now.</li>
						<li>Add a photo or a short recording. Leave, and come back to it.</li>
						<li>Find the entry on the bookshelf, open it, turn the photo over.</li>
						<li>A page from a year ago has arrived. Show what you can do with it.</li>
						<li>Explain when a page comes back and who can see it.</li>
					</ol>
				</More>
			</ReadingSection>

			<ReadingSection eyebrow="Part 7 · Looking back" title="A year from now, I’ll open my own letter">
				<ol className={s.timeline}>{timeline.map(([date, what]) => <li key={date}><b>{date}</b><span>{what}</span></li>)}</ol>
				<p>A week after installing, 18 people were still opening it. That’s the only usage number I have, and the one I most want to grow.</p>
				<p>A shelf of memories should follow your finger. Scrolling a year of 73 memories, one frame in five stuttered. Two fixes later, it was under one in fifty.</p>
				<figure className={s.measure}>
					<figcaption className={s.measureHead}>Slow frames, scrolling the same 73-memory year</figcaption>
					<div>Before <span style={{ width: '95%' }} /> <b>19%</b></div>
					<div>After <span style={{ width: '9%' }} /> <b>1.8%</b></div>
				</figure>
				<h3>The first review from a stranger</h3>
				<p>My testers knew me. The first public review came from someone who didn’t.</p>
				<figure className={s.review}>
					<div className={s.reviewStars} aria-label="3 out of 5 stars">★★★<span>★★</span></div>
					<blockquote>It’s a good app with a nice concept and a clean design. However, I don’t find it particularly useful for my daily life. The idea is interesting, but I feel there’s room for more practical features that would make me want to use it regularly. Overall, it’s decent, but it just doesn’t quite fit my needs.</blockquote>
					<figcaption>Google Play review · 12 December 2026</figcaption>
				</figure>
				<p>The design landed again. What didn’t was a reason to open the app on an ordinary day, before any letter has come back. My testers raised it too, and the streak and charms were our first answer. The review says it isn’t enough yet, so it’s what I’m designing for next.</p>
				<h3>What it taught me</h3>
				<ul className="fh-finding-list">
					<li><strong>Build for the person you were.</strong> Every “make it smaller” decision came from there.</li>
					<li><strong>Words are interface.</strong> Changing “Sealed until” fixed what no layout could.</li>
					<li><strong>Own the decisions.</strong> Claude Code wrote code with me. The direction, the testers, the reviews and the release calls were mine.</li>
				</ul>
				<p>A year from now, I’ll be able to look back at this very moment. I don’t know where I’ll be working, or which city I’ll be living in, or how many people will be using this app.</p>
				<aside className="fh-insight">
					<span className="fh-insight-tag">For the life happening in between</span>
					<p>But I really hope that when I open that letter, I smile.</p>
				</aside>
				{links}
				<div className={s.honest}>
					<b>Honest notes</b>
					<p>Performance measured on a OnePlus Nord 5. The only usage number is the 18 people who came back after a week, from Google Play Console. The tester’s words are paraphrased; the Play review is quoted exactly. AI thresholds were tuned on 14 of my own pages. The iPhone version is written but not released.</p>
				</div>
				<More label="Engineering notes and other measurements">
					<table className={s.numbers}>
						<thead><tr><th scope="col">What I measured</th><th scope="col">Before</th><th scope="col">After</th></tr></thead>
						<tbody>{numbers.map(([what, before, after, unit]) => <tr key={what}>
							<th scope="row">{what}</th><td>{before}</td><td><b>{after}</b>{unit && <small> {unit}</small>}</td>
						</tr>)}</tbody>
					</table>
					{project.ProjectInfo.ProjectDetails.filter((_, i) => [2, 5, 8, 9, 10, 11, 12].includes(i)).map(detail => <div key={detail.title}>
						<h3>{detail.title}</h3>{detail.details.split('\n\n').map(block => <p key={block}>{block}</p>)}
					</div>)}
				</More>
			</ReadingSection>

			<Link href="/#projects" className="project-detail-back-btn mt-8">← All projects</Link>
		</div>
	</article>;
}
