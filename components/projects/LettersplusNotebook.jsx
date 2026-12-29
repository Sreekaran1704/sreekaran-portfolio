import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { WorkingBoard } from './CaseBrief';
import Frames from './LookBackFrames';
import { CompetitiveReview, Strategy } from './LookBackStrategy';
import s from './LookBackStudy.module.css';
import { PERSONA_ART } from './LookBackPersonaArt';

// Everything behind the Lettersplus case study, folded away under its story:
// research, personas, wireframes, rules, findings and engineering. Every fact and
// number comes from the owner's project brief of 28 December 2026.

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
				<Image src={folder + 'retro.webp'} unoptimized width={1200} height={756} alt="The app’s cream cassette with a red and ochre stripe" />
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

function Gallery({ names, media, label, four = false }) {
	const [index, setIndex] = useState(0);
	const dialog = useRef(null);
	const items = media || names.split(' ').map(name => ({ img: folder + name + '.webp', title: screens[name] }));
	const move = step => setIndex(i => (i + step + items.length) % items.length);
	return <>
		<div className={s.gallery + (four ? ' ' + s.galleryFour : '')} role="group" aria-label={label}>
			{items.map(({ img, title, h = 1215 }, i) => <button type="button" key={img} onClick={() => {
				setIndex(i);
				dialog.current.showModal();
			}}>
				<Image unoptimized src={img} width={600} height={h} alt="" />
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
		<Gallery key={group} names={groups[group][1]} label="Android captures of version 2.0, when the app was called LookBack" />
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
	['Alpha tester interviews', 'Ongoing WhatsApp conversations with all 23 people who signed up for the alpha, from the closed test on 23 November until 15 December.', 'Reshaped sharing and the portrait maker, and confirmed the chat.'],
	['Desk research', 'Read Zhang and colleagues’ study of rediscovering ordinary moments.', 'Made the ordinary day, not the milestone, the unit of the diary.'],
	['Competitive review', 'Five products, one scenario: if I save something tonight, how will I find it again?', 'One page a day, with the reply kept beside the original.'],
	['SWOT', 'Weighed what a year-long promise does well and where it can hurt.', 'Control over returning letters came first.'],
	['UI reviews on the phone', 'Four structured reviews (5, 12, 14 and 15 December), each finding ranked, fixed and re-checked on the device.', 'Every finding fixed, from misleading copy to a bug that erased a draft.'],
	['Performance traces', 'Perfetto and dumpsys gfxinfo on a OnePlus Nord 5 at 120 Hz.', 'Found what made the bookshelf stutter.'],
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
	['16 Dec', '2.0, with on-device AI'],
	['26 Dec', '2.2, renamed Lettersplus'],
];

// A heavier layer of the story, folded away so the main read stays a story.
function More({ label, children }) {
	return <details className={s.more}>
		<summary><span>{label}</span><i aria-hidden="true">+</i></summary>
		<div className={s.moreBody}>{children}</div>
	</details>;
}

const logo = [
	['A cassette', 'LookBack’s logo. It left with the name.', 'Testers said it looked like a PNG cutout.'],
	['A bird in an envelope', 'Dropped.', 'At notification size, the detail became a smudge.'],
	['The two t’s of “letter”', 'Dropped.', 'It wasn’t memorable.'],
	['An l in one stroke', 'Kept, with a comma in its loop.', 'A comma as in “Dear you,”. It also reads as a person waving.'],
	['A torn l', 'The final logo.', 'My sister said the clean l didn’t feel like the app. The tear came from a Spider-Man: Far From Home poster I saw flying down the road near my home.'],
];

const rules = [
	['Emphasis is a budget.', 'One thing stands out on a page. To make something louder, make something else quieter.'],
	['Copy decides, it doesn’t describe.', 'If a line could sit in another app unnoticed, I rewrite it.'],
	['Motion is spatial logic.', 'It shows where a thing came from and where it goes back to.'],
	['Think in systems, not screens.', 'Design the failed and empty states along with the happy one.'],
	['Nothing is fixed.', 'Sizes follow the content, the screen and the person’s text size.'],
	['Typography has a job.', 'Size says what matters. Space says what belongs together.'],
	['Every colour has one job.', 'And colour alone never carries a message.'],
];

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

// The three personas as a fanned deck, made like the app's own What's new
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
		// Watches the deck itself, since it has no size until its fold is opened.
		const watch = new ResizeObserver(() => paint());
		watch.observe(stage.current);
		return () => {
			watch.disconnect();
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

export default function LettersplusNotebook({ project, study }) {
	return <div className={'reader ' + s.study}>
		<div className="rd-body">
			<More label="Three personas, and what each changed">
				<p>Almost everyone loved the design. Where they struggled fell into three patterns, so I turned the 23 conversations into three people.</p>
				<PersonaDeck />
				<p className={s.note}>Composite personas: each blends several alpha testers and the first public review.</p>
				{personas.map(p => <div key={p.id}>
					<h3>{p.name}</h3>
					<Ledger heads={['What testers found', 'What I changed', 'Status']} rows={p.findings} />
				</div>)}
			</More>
			<More label="Research: methods, competitors and a SWOT">
					<p>In <a href="https://pubmed.ncbi.nlm.nih.gov/25172482/">a study of rediscovery</a>, Zhang and colleagues found people underestimate how much they’ll enjoy revisiting ordinary moments. That made the ordinary day, not the milestone, the unit of the diary.</p>
					<Ledger heads={['Method', 'What I did', 'What it changed']} rows={methods} />
					<h3>Competitive review</h3>
					<CompetitiveReview />
					<h3>SWOT</h3>
					<Strategy />
			</More>
			<More label="Wireframes, the flow and the edge cases">
				<div className={s.flow}>
					<div><strong>Today</strong>Write a line, take a photo or record your voice.</div>
					<div><strong>After a week</strong>Your first page comes back early, so a new diary isn’t empty.</div>
					<div><strong>A year later</strong>Open the letter and reply beneath it.</div>
				</div>
				<p className={s.note}>These screens are from version 2.0, when the app had its old name.</p>
				<Frames />
					<Ledger heads={['Case', 'What happens', 'What I chose']} rows={[
						['Empty diary', 'No history and no streak yet.', 'The open diary comes first. The streak appears after the first entry.'],
						['Several years match', 'Three letters share a date.', 'The envelopes stack into a deck you can swipe through.'],
						['Leap day', 'No 29 February next year.', 'It comes back on 28 February. Dates are stored as local dates, never UTC.'],
					]} />
			</More>
			<More label="Ideas I kept, changed and cut">
				<WorkingBoard study={study} />
			</More>
			<More label="Seven design rules, and why the logo is torn">
				<p>I used to jump straight into the front end. It looked and felt horrible. So for Lettersplus I wrote the rules first, and rebuilt every screen against them. Many now run as automated tests.</p>
				<ol className={s.rules}>{rules.map(([rule, why]) => <li key={rule}><strong>{rule}</strong> {why}</li>)}</ol>
				<h3>The logo</h3>
				<Ledger heads={['I drew', 'What happened', 'Why']} rows={logo} />
			</More>
			<More label="Play with the cassette that grows as you write">
				<CassetteStudy />
			</More>
			<More label="Designing AI you can trust with a diary">
				<Ledger heads={['Risk', 'What I designed', 'Why']} rows={trust} />
			</More>
			<More label="More findings, things I dropped, and the next study">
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
			<More label="Decisions I’d defend, and what it taught me">
				<ol className={s.timeline}>{timeline.map(([date, what]) => <li key={date}><b>{date}</b><span>{what}</span></li>)}</ol>
				<h3>Three decisions I’d defend</h3>
				<ul className="fh-finding-list">
					<li><strong>AI that stays on the phone.</strong> It costs a large optional download, but nobody has to trust me with their diary.</li>
					<li><strong>A server that can’t read.</strong> Phones talk directly. When they can’t meet, a sealed envelope waits a week at most.</li>
					<li><strong>Cutting things.</strong> I dropped an AI feature I had already trialled, because it would have changed nothing you could see.</li>
				</ul>
				<h3>What it taught me</h3>
				<ul className="fh-finding-list">
					<li><strong>Build for the person you were.</strong> Every “make it smaller” decision came from there.</li>
					<li><strong>Words are interface.</strong> Changing “Sealed until” fixed what no layout could.</li>
					<li><strong>Own the decisions.</strong> I was product owner and tech lead, working with an AI coding assistant, Claude Code. The direction, the design rules, the reviews on a real phone and the release calls were mine.</li>
				</ul>
			</More>
			<More label="Browse the earlier version, 2.0">
				<ScreenLibrary />
			</More>
			<More label="Engineering notes and measurements">
					<table className={s.numbers}>
						<thead><tr><th scope="col">What I measured</th><th scope="col">Before</th><th scope="col">After</th></tr></thead>
						<tbody>{numbers.map(([what, before, after, unit]) => <tr key={what}>
							<th scope="row">{what}</th><td>{before}</td><td><b>{after}</b>{unit && <small> {unit}</small>}</td>
						</tr>)}</tbody>
					</table>
					{project.ProjectInfo.ProjectDetails.map(detail => <div key={detail.title}>
						<h3>{detail.title}</h3>{detail.details.split('\n\n').map(block => <p key={block}>{block}</p>)}
					</div>)}
			</More>
		</div>
	</div>;
}
