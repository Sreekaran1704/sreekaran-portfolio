import { Fold, LongStory, Part, Pictures, Quote, Row, Shot, Table } from '../../../components/projects/LightStory';
import s from '../../../components/projects/LightStory.module.css';
import Wireframe from '../../../components/projects/LettersplusWireframes';
import { storyProps } from '../../../lib/lightStory';

const screen = (name, alt, caption) => [`/images/lettersplus/screen-${name}.webp`, alt, caption, 900, 1864];
const shelf = (n, alt, caption) => [`/images/lettersplus/flashback-${n}.webp`, alt, caption, 1000, 1250];
const old = (name, alt, caption, height = 1620) => [`/images/lookback/study/${name}.webp`, alt, caption, 800, height];

// The full UX case study, in the usual order. The facts come from the older study in archive/lettersplus-story.
export default function LettersplusCaseStudy({ story }) {
	return (
		<>
			<LongStory story={story} title="Lettersplus: The Full UX Case Study" description="A diary for people too tired to keep one. The research with 23 testers, competitor review, personas, sketches, wireframes, testing, final design and results." intro="The full UX case study: how Lettersplus went from a question a friend asked me to an app on Google Play. About five minutes to read." opening={<Pictures across={3} sizes="(max-width: 760px) 90vw, 24vw" list={[
						['/images/lettersplus/first-version.webp', 'A green scrapbook page with a cartoon bunny, pink envelopes and handwritten headings.', 'First: a scrapbook with bunnies. Cut. I imagined opening a hard memory inside it, and the cheerfulness felt wrong.', 900, 1980],
						old('home', 'A dark leather diary with a gold writing streak.', 'Second: a leather diary. Changed. I kept decorating, and testers said it looked like AI.'),
						screen('flashback', 'A window with the 2026 book standing on its sill.', 'Third: paper, ink and a window. Kept. I went back to a pen, wrote rules first, and rebuilt every screen.'),
					]} />}>
				<Part title="Overview">
					<Row across={3}>
						<div><h3>The problem</h3><p>Diaries ask for time and energy at the end of the day, which is when people have the least of both. So the ordinary days get lost.</p></div>
						<div><h3>The solution</h3><p>An Android app that asks for one short letter a day. You seal it, and a year later, on the same date, it comes back. You read it, and you can write back to the person you were.</p></div>
						<div><h3>The result</h3><p>It went from first commit to Google Play in a month. 23 people are using it now. Slow frames while scrolling fell from 19% to 1.8%. Whether it’s useful every day is still open.</p></div>
					</Row>
				</Part>

				<Part title="The problem">
					<p>I had sent 6,500 job applications, and I couldn’t tell you what I did yesterday. Wake up. Apply. Wait. Eat. Sleep. Repeat.</p>
					<p>A friend told me to start journaling. I laughed. Then came a question I couldn’t shake.</p>
					<Quote>“Would you still feel the same about today, a year from now?”</Quote>
					<h3>The design question</h3>
					<p>How might a tired person save today in under a minute, with one hand, and be glad they did a year later?</p>
					<Fold title="My role and timeline">
						<p>I was product owner and tech lead, working with an AI coding assistant, Claude Code. The direction, the design rules, the reviews on a real phone and the decisions on what to ship were mine.</p>
						<Table head={['2026', 'What happened']} rows={[
							['9 November', 'First commit'],
							['11 November', 'Version 1.0'],
							['23 November', 'Closed test on Google Play, with 23 testers'],
							['10 December', 'Public on Google Play'],
							['16 December', 'Version 2.0, with AI that runs on the phone'],
							['26 December', 'Version 2.2, renamed from LookBack to Lettersplus'],
						]} />
					</Fold>
				</Part>

				<Part title="Research">
					<p>What makes an ordinary day worth saving, and what gets in the way of writing it down? I talked with all 23 testers and compared five other products. Three things stood out.</p>
					<Row across={3}>
						<div><h3>Ordinary days matter more than we expect</h3><p>People underestimate how much they’ll enjoy going back to them.</p></div>
						<div><h3>Writing is the first hurdle</h3><p>It has to work with one hand, at the end of a tiring day.</p></div>
						<div><h3>A year is a long wait</h3><p>People need a reason to come back before then.</p></div>
					</Row>
					<Fold title="The six methods I used">
						<Table head={['Method', 'What I did', 'What it changed']} rows={[
							['Talking with testers', 'Ongoing WhatsApp conversations with all 23 people in the closed test, from 23 November to 15 December.', 'Reshaped the writing page, sharing and the portrait maker.'],
							['Reading the science', 'A study of rediscovery by Zhang and colleagues. People underestimate how much they’ll enjoy going back to ordinary moments.', 'The ordinary day became the unit of the diary, not the milestone.'],
							['Competitor review', 'Five products, one scenario: if I save something tonight, how will I find it again?', 'One page a day, with the reply kept beside the original.'],
							['Strengths and risks', 'Weighed what a year-long promise does well, and where it can hurt.', 'Control over returning letters came first.'],
							['Reviews on the phone', 'Four structured reviews in December. Each finding was ranked, fixed and checked again.', 'Every finding was fixed, including a bug that erased a draft.'],
							['Speed measurements', 'Traces on a OnePlus Nord 5 at 120 Hz.', 'Found what made the bookshelf stutter.'],
						]} />
						<p className={s.note}>The study is <a href="https://pubmed.ncbi.nlm.nih.gov/25172482/" target="_blank" rel="noopener noreferrer">on PubMed</a>.</p>
					</Fold>
					<Fold title="Five other products, compared">
						<p>I looked at five products through the same evening. If I save something tonight, how will it come back to me, and what can I do when it does?</p>
						<Table head={['Product', 'How a memory returns', 'What I chose instead']} rows={[
							['Day One', 'On This Day gathers entries from the same date across years.', 'I wanted to answer the person I was. The reply sits right beside the original.'],
							['Apple Journal', 'You browse and search your saved entries.', 'One prompt on a dated page. It’s quicker to start, but gives less help on a blank day.'],
							['1 Second Everyday', 'Snippets join into one film across many days.', 'I liked the small daily commitment. But each page should stand on its own, even with weeks between.'],
							['FutureMe', 'A letter arrives by email on the date you chose.', 'Everyday letters get a fixed anniversary. Choosing a date has its own place, called Later.'],
							['Google Photos', 'Old photos resurface by themselves, and you can hide dates.', 'I can already find an old picture. I wanted to hear the voice behind the camera too.'],
						]} />
						<h3>The gap</h3>
						<p>All five bring the past back. I wanted the answer to sit beside it. If I could hear myself on the day I moved out, I know what I’d do next: tell that version of me how things turned out.</p>
					</Fold>
				</Part>

				<Part title="Who I designed for">
					<p>Three patterns kept coming up in the conversations, so I turned each into a made-up person.</p>
					<p className={s.note}>The names, ages, jobs and quotes are made up. The needs come from testers and the first public review.</p>
					<Row across={3} swipe>
						<div>
							<h3>Priya, the tired keeper</h3>
							<p className={s.note}>26, job hunting</p>
							<Quote>“I want to keep today. I just don’t have the energy to write an essay at midnight.”</Quote>
							<ul>
								<li><b>Wants</b> to save the day in a minute, usually at night with one hand free.</li>
								<li><b>Gets stuck</b> when the writing space is small, or a button is out of the thumb’s reach.</li>
								<li><b>So I made</b> a writing sheet that lifts over Home, buttons under the thumb, and voice to text.</li>
							</ul>
						</div>
						<div>
							<h3>Ananya, the connector</h3>
							<p className={s.note}>23, final-year student</p>
							<Quote>“Half my best memories are in my chats. I want to keep them, not scroll past them.”</Quote>
							<ul>
								<li><b>Wants</b> to share the day with close friends and keep the conversations that matter.</li>
								<li><b>Gets stuck</b> when chat is clunky, or the best part of it stays hidden.</li>
								<li><b>So I made</b> a rebuilt chat, with Save chat in its own bar.</li>
							</ul>
						</div>
						<div>
							<h3>Rahul, the drifter</h3>
							<p className={s.note}>29, software engineer</p>
							<Quote>“I love the idea. But on a normal Tuesday, why would I open it?”</Quote>
							<ul>
								<li><b>Wants</b> a reason to open the app long before any letter comes back.</li>
								<li><b>Gets stuck</b> when features are hard to find, or nothing new happens today.</li>
								<li><b>So I made</b> a short first tour, a streak, and a keepsake that grows each day you write. This one is still the open problem.</li>
							</ul>
						</div>
					</Row>
					<Fold title="What I decided to solve first">
						<p>A year is a long promise. So I wrote down what it’s good at, and what could go wrong.</p>
						<Table head={['Part', 'What I saw']} rows={[
							['Strength', 'A small commitment with a clear return. One sentence is enough, and the date is automatic.'],
							['Weakness', 'The promise takes time to prove. A new diary has no letters coming back yet.'],
							['Opportunity', 'The story behind a photo: what was happening just outside the frame.'],
							['Threat', 'People already have Day One and Google Photos. And one unwanted memory could make someone distrust the rest.'],
						]} />
						<h3>That gave me three priorities</h3>
						<ol>
							<li><b>Give the reader a choice.</b> I can pick the anniversary, but I can’t know if someone is ready for that day. So a letter arrives sealed. I also prototyped a way to skip one. It isn’t released yet.</li>
							<li><b>Make the first week count.</b> Your first page comes back after a week, so a new diary isn’t empty for a year.</li>
							<li><b>Keep progress after a gap.</b> A streak resets. So each month also counts every day you wrote, however far apart.</li>
						</ol>
					</Fold>
				</Part>

				<Part title="How it works">
					<p>One letter, one year. This is the whole journey.</p>
					<ol>
						<li><b>Write.</b> Open the app on today’s page. A line is enough. You can add a photo, a scan or your voice.</li>
						<li><b>Seal.</b> The letter goes away. It already knows its date: the same day, next year.</li>
						<li><b>A week later.</b> Your first page comes back early, so a new diary isn’t empty.</li>
						<li><b>A year later.</b> A sealed envelope waits at the top of Home. Open it, or leave it closed.</li>
						<li><b>Answer.</b> Write back to the person you were. Your reply stays beside the original.</li>
					</ol>
					<Fold title="Four screens, from wireframe to app">
						<p>Four screens carry the whole idea. The shaded part is what needs attention first.</p>
						<p className={s.note}>I redrew these wireframes from the finished app. The screens are from earlier versions, when it was called LookBack.</p>
						<Row across={2} swipe>{[
							['Start: lead with the open page', 'The open diary sits above the streak. Write stays within reach, even after the page scrolls away.', old('home', 'LookBack’s Home screen, with an open diary above the writing streak.', 'Version 2.0')],
							['Write: keep the first line clear', 'The microphone options are tucked into Add. Speak puts words on the page. Voice keeps the recording.', old('add', 'Today’s page with Photo, Scan, Speak, Voice and With at the bottom.', 'Version 2.0')],
							['Return: change the order on Home', 'On the day a letter arrives, it moves to the top. You can still write below it, and leave the envelope sealed.', ['/images/lookback/study/sample1.webp', 'Home with a stack of sealed envelopes on top and the words One year ago today.', 'Version 1.5, sample letters', 640, 1282]],
							['Answer: keep the original in view', 'The photo and the recording stay together. The reply gets its own space beneath them.', ['/images/lookback/study/sample2.webp', 'An opened letter with a picnic photo and a cassette player, and room for a reply.', 'Version 1.5, sample letter', 640, 1282]],
						].map(([title, text, picture], step) => (
								<div key={title}>
								<div className={s.beside}>
									<figure><Wireframe step={step} className={s.wire} /><figcaption>Wireframe</figcaption></figure>
									<Shot src={picture[0]} alt={picture[1]} caption={picture[2]} width={picture[3]} height={picture[4]} across={4} />
								</div>
								<h3>{title}</h3>
								<p>{text}</p>
							</div>
						))}</Row>
					</Fold>
					<Fold title="The cases that could break it">
						<Table head={['Case', 'What happens', 'What I chose']} rows={[
							['Empty diary', 'No history and no streak yet.', 'The open diary comes first. The streak appears after the first entry.'],
							['Several years match', 'Three letters share one date.', 'The envelopes stack into a deck you can swipe through.'],
							['Leap day', 'There’s no 29 February next year.', 'It comes back on 28 February.'],
						]} />
					</Fold>
				</Part>

				<Part title="Design iterations">
					<p>I got the look wrong twice before I found it. The three are at the top of this page: a scrapbook with bunnies, a leather diary, then paper, ink and a window.</p>
					<Fold title="How a bookshelf became a window, in eight tries">
						<p>The shelf where your years are kept took eight tries. The fourth one changed the idea: if the shelf is a window, there has to be something outside.</p>
						<Pictures across={4} list={[
							shelf(2, 'A pen sketch of a shelf with a bunny, beside the pink screen it became.', '1. A bunny peeking over a wall. Sweet, but wrong.'),
							shelf(3, 'A dark wooden shelf of leather books.', '2. Dark wood and leather. Better, still flat.'),
							shelf(4, 'Pen sketches of arches, glass and vines.', '3. Back to pen and paper. Only the frame changed.'),
							shelf(5, 'A pen sketch of a window with a sun behind the shelf.', '4. I took out the back of the shelf and drew a sun.'),
							shelf(6, 'One bare tree, and the same tree in four seasons.', '5. One tree, 391 branches, four seasons.'),
							shelf(7, 'Nine views of the sun and the moon.', '6. The sun and moon follow the real sky.'),
							shelf(8, 'Four windows with different weather and seasons.', '7. When it rains outside, it rains on the glass.'),
							shelf(9, 'The finished Flashback screen, a window with one book on the sill.', '8. Your years, with today behind them.'),
						]} />
					</Fold>
					<Fold title="A new name and a torn letter">
						<p>The name LookBack turned out to be taken, so the logo had to go too. I filled a notebook page: a bird in an envelope, two t’s, an l in one stroke with a comma in its loop, as in “Dear you,”.</p>
						<p>My sister said the clean l didn’t feel like the app. Then, walking near my home, I saw a film poster flying down the road. That gave me the idea. So I tore the l.</p>
						<Pictures list={[
							['/images/lettersplus/pen-logo.webp', 'My notebook page of logo ideas in blue pen.', 'My notebook page', 1000, 1333],
							['/images/lettersplus/logo-story.webp', 'Each pen sketch beside the logo it became, ending with the torn paper l and the Lettersplus name.', 'Each sketch, and what it became', 1200, 1938],
						]} />
					</Fold>
					<Fold title="My seven design rules">
						<p>I used to jump straight into building screens, and it showed. This time I wrote the rules first and checked every screen against them. Many now run as automatic tests.</p>
						<ol>
							<li><b>Emphasis is a budget.</b> One thing stands out on a page. To make something louder, make something else quieter.</li>
							<li><b>Words decide, they don’t describe.</b> If a line could sit in any other app, I rewrite it.</li>
							<li><b>Motion shows where things live.</b> Where something came from, and where it goes back to.</li>
							<li><b>Think in systems, not screens.</b> Design the empty and failed states along with the happy one.</li>
							<li><b>Nothing is fixed.</b> Sizes follow the content, the screen and the person’s text size.</li>
							<li><b>Type has a job.</b> Size says what matters. Space says what belongs together.</li>
							<li><b>Every color has one job.</b> And color alone never carries a message.</li>
						</ol>
					</Fold>
				</Part>

				<Part title="Testing and changes">
					<p>I kept talking with the 23 testers while they used the app, and changed it after each round.</p>
					<Table head={['What testers found', 'What I changed']} rows={[
						['Writing on the small diary on Home was hard.', 'Today’s page now lifts into a full sheet that rides on the keyboard.'],
						['“Interesting features, but impossible to find.”', 'A short tour on first open, and a hint where each feature lives.'],
						['Years and Chat kept everything at the top, out of reach of one hand.', 'The bookshelf, search and Add friend moved to the bottom, under the thumb.'],
					]} />
					<Fold title="All seven findings">
						<Table head={['What testers found', 'What I changed', 'Status']} rows={[
							['Writing on the small diary on Home was hard.', 'Today’s page now lifts into a full sheet that rides on the keyboard.', 'Shipped'],
							['Years and Chat kept everything at the top, out of reach of one hand.', 'The bookshelf, search and Add friend moved to the bottom, under the thumb.', 'Shipped'],
							['“Interesting features, but impossible to find.”', 'A short tour on first open, and a hint where each feature lives.', 'Shipped'],
							['Chat felt broken: clunky sending, no emoji, no editing.', 'Rebuilt it, with editing, replies, reactions and a status under each message.', 'Shipped'],
							['One tester never noticed that a chat can be kept as a memory.', 'Save chat now sits in the chat’s own bar.', 'Shipped'],
							['Making a portrait felt like work.', 'Every option became a picture of your own face, with Surprise me to start.', 'Shipped'],
							['The text is too big. Let people choose.', 'A text size setting.', 'In progress'],
						]} />
						<p className={s.note}>Tester comments are paraphrased.</p>
						<Pictures list={[
							['/images/lookback/study/chat.jpg', 'A chat with Sam: a shared song, a wrapped gift, a sticker and a reply.', 'A chat with a made-up friend', 720, 1560],
							['/images/lookback/study/chat-kept.jpg', 'Today’s page with two of those chat messages kept on it.', 'The same chat, kept on today’s page', 720, 1560],
						]} />
					</Fold>
					<Fold title="What my own reviews caught">
						<p>I also ran four reviews on my phone, on 5, 12, 14 and 15 December.</p>
						<Table head={['What I found', 'What I changed', 'Why']} rows={[
							['“Sealed until” on a saved page', 'It now says the date the page “comes back on”.', 'You could read the page any time. The word told you that you couldn’t.'],
							['Expanding the quick writer erased your words', 'Both editors now share one draft per day, covered by tests.', 'Losing words is the one thing a diary can’t do.'],
							['The app felt cluttered', 'Cut the subtitles, captions and statistics that stated the obvious.', 'A calm screen is part of how a diary should feel.'],
							['Typing 75 minutes was read as “:07”', 'The box turns red and the button says “Fix the time”.', 'Asking is better than guessing silently.'],
						]} />
					</Fold>
					<Fold title="What I tried and dropped">
						<ul>
							<li><b>A slow, gentle ease on every motion.</b> It made every tap feel late.</li>
							<li><b>A letter reader with several steps.</b> Too slow. The envelope now opens where it lies.</li>
							<li><b>Rating how heavy a day was.</b> An app shouldn’t grade feelings. You can write back instead.</li>
							<li><b>Stickers chosen from the colors in your photo.</b> The AI worked, but it would have changed nothing you could see.</li>
						</ul>
					</Fold>
				</Part>

				<Part title="Final design">
					<p>Version 2.2, the app as it is on Google Play. Every letter and name shown is made up.</p>
					<Pictures across={2} list={[
						screen('today', 'Today’s letter, handwritten on ruled paper, with Close, Add and Seal at the bottom.', 'Today. One page a day, sealed when you’re done.'),
						screen('flashback', 'A window with the 2026 book standing on its sill.', 'Flashback. Your years, in front of the real sky.'),
					]} />
					<Pictures across={2} list={[
						screen('later', 'Two stacks of sealed letters, each with the date it opens.', 'Later. A letter for a day you choose.'),
						screen('year', 'A calendar of a whole year, with the days that have letters marked.', 'The year. Every letter keeps its day.'),
					]} />
					<Fold title="Three more screens">
						<Pictures across={3} list={[
							screen('bound', 'A black hardcover book marked 2026.', 'Bound. At the end, the year becomes a book.'),
							screen('chatter', 'A chat list with two made-up friends, with Search and Add friend at the bottom.', 'Chatter. Friends who write back.'),
							screen('look', 'The Look screen, with papers, cassettes, and a switch for day and night.', 'Look. Five papers, by day or by lamplight.'),
						]} />
					</Fold>
				</Part>

				<Part title="Privacy and speed">
					<p>A diary has to earn your trust. What you write stays on your phone, unless you back it up or share it. The AI that reads handwriting, writes down speech and searches by meaning runs on the phone itself.</p>
					<p>A letter to a friend goes from phone to phone. If the phones can’t meet, a sealed copy waits for a week at most. The server can’t read it.</p>
					<p>It also has to feel quick. Slow frames while scrolling a year of letters fell from 19% to 1.8%.</p>
					<Fold title="Designing for when the AI is wrong">
						<Table head={['What can go wrong', 'What I designed', 'Why']} rows={[
							['It reads your handwriting wrong', 'Nothing reaches the page until you’ve checked the words.', 'A diary that quietly rewrites you can’t be trusted with anything else.'],
							['A 510 MB download nobody asked for', 'Voice to text stays off until you turn it on. After two “Not now”s, it stops asking.', 'You pay for it in data and space, so you decide.'],
							['Search answers nonsense with confidence', 'Weak matches are left out, and guesses are marked “feels like it”.', 'A guess should look like a guess.'],
							['It invents words you didn’t say', 'Repeats and impossible speech are trimmed. You can correct the words for 24 hours.', 'You still remember what you said. It’s yours to fix.'],
						]} />
					</Fold>
					<Fold title="How I made it fast, and how it’s built">
						<p>Scrolling through a year of 73 memories, one frame in five came late. I measured before fixing anything. The slow part was usually drawing the pictures, not running the code. So still pictures are now kept ready, and heavy work waits for a quiet moment.</p>
						<Table head={['What I measured', 'Before', 'After']} rows={[
							['Slow frames while scrolling a year', '19%', '1.8%'],
							['Switching between day and night', '1 to 1.5 seconds', 'About 0.35 seconds'],
							['Slowest frame when opening a memory', 'About 1 second', 'About 0.02 seconds'],
						]} />
						<p className={s.note}>Measured on one phone, a OnePlus Nord 5, across versions 1.2 to 2.0.</p>
						<h3>How it’s built</h3>
						<p>React Native and TypeScript, with Kotlin for the parts that touch Android directly. 993 automatic tests passed on 28 December 2026.</p>
					</Fold>
				</Part>

				<Part title="Results and what’s next">
					<p>Lettersplus has been public on Google Play since 10 December 2026. 23 people are using it now.</p>
					<p>Two days after launch came the first review from a stranger: three stars out of five.</p>
					<Quote from="Google Play, 12 December 2026">“The idea is interesting, but I feel there’s room for more practical features that would make me want to use it regularly.”</Quote>
					<p>They’re right. A letter that returns in a year is no reason to open the app on an ordinary Tuesday.</p>
					<p>So that’s what I’m working on now: a good reason to open the app on a normal Tuesday.</p>
					<Fold title="What I can’t say yet">
						<ul>
							<li>That it’s useful every day. 23 people is a small number, and the app has only been out since December.</li>
							<li>That the year-long return works. Nobody has had a real letter come back after a year yet.</li>
							<li>That it’s fast on every phone. I measured only one.</li>
						</ul>
					</Fold>
					<Fold title="What I learned">
						<ul>
							<li><b>Build for the person you were.</b> Every “make it smaller” decision came from remembering how tired I was.</li>
							<li><b>Words are part of the design.</b> Changing “Sealed until” fixed what no layout could.</li>
							<li><b>Cutting is design too.</b> I dropped an AI feature that worked, because nobody would have noticed it.</li>
						</ul>
					</Fold>
					<Fold title="The next study, with five people">
						<p>I haven’t run it yet. Each person will get the same five tasks:</p>
						<ol>
							<li>Keep a sentence you’d be happy to read a year from now.</li>
							<li>Add a photo or a short recording. Leave, and come back to it.</li>
							<li>Find that page on the bookshelf and open it.</li>
							<li>A page from a year ago has arrived. Show what you can do with it.</li>
							<li>Explain when a page comes back, and who can see it.</li>
						</ol>
					</Fold>
					<p>A year from now, my own letter comes back. I really hope that when I open it, I smile.</p>
				</Part>
			</LongStory>
		</>
	);
}

export const getStaticProps = storyProps('lookback-daily-memory-journal');
