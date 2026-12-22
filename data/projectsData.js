export const projectsData = [
	{
		id: 13,
		title: 'Nothing X, Redesigned for One Hand',
		url: 'nothing-x-one-handed-redesign',
		category: 'UI/UX Design',
		type: 'Project',
		ui: true,
		ProjectHeader: {
			title: 'Nothing X, Redesigned for One Hand',
			publishDate: 'December 2026',
			tags: 'UI/UX Design / One-Handed Navigation / Interaction Design / Claude Design',
		},
		ProjectImages: [],
		// Shown above the story: the home screen, old and new, with a drag handle.
		ProjectMedia: {
			compare: [
				{ title: 'Home', before: '/images/nothing-x/before-home.webp', after: '/images/nothing-x/after-home.webp' },
			],
			note: 'Drag the red handle to wipe between the current Nothing X app and my redesign. Every comparison on this page works the same way.',
		},
		ProjectInfo: {
			ClientHeading: 'Project Type',
			CompanyInfo: [
				{ id: 1311, title: 'Role', details: 'Solo: idea, review research and the whole redesign' },
				{ id: 1312, title: 'What it is', details: 'An unofficial design concept. I am not affiliated with Nothing, and none of this is shipped' },
				{ id: 1313, title: 'How it was built', details: 'I took screenshots of every screen in the app on my own phone with my CMF Buds Pro 2, then redesigned them on a Claude Design canvas' },
				{ id: 1314, title: 'Scope', details: '12 existing screens redesigned, plus one new screen (the My devices tray)' },
			],
			ObjectivesHeading: 'Objective',
			ObjectivesDetails:
				'Nothing X is the app I open most, for my CMF Buds Pro 2, and almost every time I use it with one hand. The goal was to redesign it so that everything I reach for every day sits within reach of my thumb, without losing the look that makes it a Nothing app.',
			Technologies: [
				{
					title: 'Tools & Methods',
					techs: ['Claude Design', 'One-handed reach mapping', 'Play Store review analysis', 'Interaction design', 'Information architecture', 'Prototyping'],
				},
			],
			ProjectDetailsHeading: 'The story',
			ProjectDetails: [
				{
					title: 'It started with my bank app',
					details: `One morning, while brushing my teeth, I opened my bank app to pay my credit card bill. That is when I realised I had about 30 days of runway left before I would be broke.

Panic is a strange designer. It made me stop doing the thing that was not working, sending one more application into the void, and try something louder. Pick a company, study one of its products, and show what I would change. One company and one skill at a time, until someone hires me.

For the first one I picked the app I use the most: Nothing X, the companion app for my CMF Buds Pro 2. Designing for an app you already use every day has one big advantage. You do not have to imagine the frustrations. You have already felt every one of them.`,
				},
				{
					title: 'The first thing I noticed: my thumb',
					details: `As soon as I opened the app with my redesign hat on, one thing stood out. The app is not built for one hand.

I almost always open Nothing X with one hand, whether I am on a walk, on the bus or holding a coffee. That is not just me. Steven Hoober’s research on how people really hold their phones found that one-handed use is one of the most common grips, and when you hold a phone that way, your thumb can comfortably cover the bottom and middle of the screen, while the top corners become a stretch.

The current app puts the things I tap most often (the My devices title, the device switcher, the add button and my account) exactly in that stretch zone. Every time I reach for them, I either shuffle the phone in my hand or bring in my other hand. Each reach is small, but the brain keeps score. A small, repeated effort is what turns an app from something you enjoy into something you tolerate.

So I set myself one rule for the whole redesign. If I use it every day, my thumb should be able to reach it without moving my grip.

UI principle: Fitts’s law. The time it takes to hit a target depends on how far away it is and how big it is. On a phone held in one hand, “far away” means the top of the screen. Moving targets closer to the thumb makes every tap faster and calmer.`,
				},
				{
					title: 'Home: looking at the top, tapping at the bottom',
					compare: [{ title: 'Home', before: '/images/nothing-x/before-home.webp', after: '/images/nothing-x/after-home.webp' }],
					details: `The biggest change is a navbar at the bottom of the screen. Everything that used to sit at the top (My devices, Add device and my account) moved into it, right where my thumb already rests.

I split the screen into two jobs. The top is for looking: the earbuds, their name and the battery levels. The bottom is for doing: everything I tap. Looking can happen anywhere on the screen, because my eyes do not get tired from reaching. Tapping should happen where my thumb lives.

The highlight on the active tab sits evenly around its icon and label, and the same navbar follows me onto every screen, so I never have to relearn where things are.

UI principle: Jakob’s law. People spend most of their time in other apps, so they expect yours to work the same way. A bottom navbar is how most of the apps on my phone already work, so it asks nothing new of anyone. Being familiar is a feature.`,
				},
				{
					title: 'Two buttons that were really one',
					compare: [
						{ title: 'Settings', before: '/images/nothing-x/before-settings.webp', after: '/images/nothing-x/after-settings.webp' },
						{ title: 'About', before: '/images/nothing-x/before-about.webp', after: '/images/nothing-x/after-about.webp' },
					],
					details: `In the current app, if I scroll all the way down the home screen, the list ends with two tiles: Device Settings and About. Both are about the device, both are things I open rarely, and both make me scroll to the very bottom to find them.

When two things answer the same question in my head (“something about my earbuds that is not sound”), keeping them apart makes me stop and choose. So I clubbed them into one and gave it a permanent place in the navbar: Settings.

Inside it, I moved Firmware update to the very top, because it is the one row in there that changes over time and might actually need me. About became a single row near the bottom, with the info icon people already associate with it, and I removed the duplicate firmware card from the About page so each thing lives in exactly one place.

UI principle: Hick’s law. The more choices I see at once, the longer it takes me to decide. Turning two similar destinations into one removes a decision before I even have to make it.

UI principle: Gestalt grouping. Things that belong together should look and sit together. Settings and About belong to the same family, so now they share one home.`,
				},
				{
					title: 'Controls: Back where the thumb is, Reset where it is not',
					compare: [{ title: 'Controls', before: '/images/nothing-x/before-controls.webp', after: '/images/nothing-x/after-controls.webp' }],
					details: `Controls was the clearest example of a two-handed screen. The Back arrow sat in the top-left corner, which is the furthest point on the screen from a right thumb. Going back is the action I repeat most on any screen, so it should be the easiest one to reach.

First, I made it one-handed by moving Back into the navbar. Then I centred the Controls title, so the page reads like a calm, finished page instead of a list hanging off a corner.

Reset is the one thing I deliberately left at the top. It wipes every gesture I have customised. Good design is not only about making the right things easy; it is also about making the dangerous things slightly hard. Out of easy reach is exactly where a destructive button belongs, so that a stray thumb can never undo ten minutes of setup.

UI principle: Error prevention. One of Jakob Nielsen’s usability heuristics says it is better to prevent a mistake than to write a good error message after it. Distance is the simplest guard rail there is.`,
				},
				{
					title: 'My devices: recognise, do not remember',
					compare: [{ title: 'My devices tray', after: '/images/nothing-x/new-tray.webp', caption: 'A new screen: the My devices tray, opened from the navbar.' }],
					details: `Switching between devices used to mean reaching for the little earbud icon at the top of the screen. In the redesign, My devices lives in the navbar and does two jobs.

Tap it once, and a tray slides up just above the navbar with every device I own. Each one shows its real product photo and name, so I can pick it at a glance instead of reading through a list. Past five devices, the tray scrolls sideways.

Double tap it, and the app jumps straight to my next device without opening anything. The first time you learn that, it feels like a secret handshake with the app. After that, it becomes muscle memory.

UI principle: Recognition over recall. It is easier for the brain to recognise something it can see than to remember a name. A row of product photos lets me spot my headphones the same way I would spot them on my desk.

UI principle: Shortcuts for frequent users. Nielsen calls this flexibility and efficiency of use. The single tap is for everyone; the double tap is an accelerator for people who switch devices every day. Neither gets in the other’s way.`,
				},
				{
					title: 'Add device: less to look at, faster to find',
					compare: [
						{ title: 'Add device', before: '/images/nothing-x/before-add.webp', after: '/images/nothing-x/after-add.webp' },
						{ title: 'Pairing guide', before: '/images/nothing-x/before-pair.webp', after: '/images/nothing-x/after-pair.webp' },
					],
					details: `Adding a device opens a guide with one long wall of product pictures. To find mine, I had to scroll and compare photos that look very alike. That is a lot of visual work for what should be a three-second task.

I wanted my eyes to have less to process. So I grouped the products by type (earbuds, headphones and so on) into sections that collapse, kept the Nothing and CMF tabs at the top, and added a small search button at the bottom, inside thumb reach, for anyone who already knows the name of their device.

UI principle: Chunking. Our working memory handles a few groups far more easily than one long, flat list. Sorting products by type turns one big scan into a couple of small ones.

UI principle: Progressive disclosure. Show people what they need now, and keep the rest one tap away. Collapsed sections keep the screen calm until I ask for more.`,
				},
				{
					title: 'The equaliser: the redesign people asked for most',
					compare: [
						{ title: 'Equaliser', before: '/images/nothing-x/before-eq.webp', after: '/images/nothing-x/after-eq.webp' },
						{ title: 'Presets', before: '/images/nothing-x/before-presets.webp', after: '/images/nothing-x/after-presets.webp' },
					],
					details: `Before redesigning anything else, I went through the Nothing X reviews on the Play Store. One request kept coming back: people want a better equaliser.

The current one is a round dial with a few preset buttons. It looks calm, but it hides what is actually happening to the sound. When people cannot see the result of what they change, they stop trusting the control, and eventually they stop touching it at all.

I redesigned it in a style that feels both vintage and futuristic, taking some inspiration from Teenage Engineering. Every band is a slider that looks like a physical fader, so it tells you how to use it before you touch it: you drag it up or down with one thumb. A frequency display above the sliders shows the curve change as I move, so I can see what I am hearing. The presets sit in a row under the sliders, and Save preset is the one red button on the page.

UI principle: Affordances. Don Norman’s idea that an object should show you how it wants to be used. A fader looks draggable, so nobody needs a tutorial.

UI principle: Visibility of system status. When something changes, show it. The live curve turns an invisible change in sound into something I can see.`,
				},
				{
					title: 'Ultra Bass: making tech fun again',
					compare: [{ title: 'Ultra Bass', before: '/images/nothing-x/before-ub.webp', after: '/images/nothing-x/after-ub.webp' }],
					details: `The Ultra Bass window was already one-handed, so it did not need fixing. Instead, I asked a different question: why not make turning up the bass feel like something?

I gave it five levels as big keys within thumb reach, and an animation of the earbuds that pulses harder at each level, so I can see the bass go up. I designed it to pair with a haptic tick on every level change, so I can feel it as well. Apply level is red, like every main action in the redesign.

This is the part of the redesign that is not about efficiency at all. It is about emotion. Nothing as a brand is built on making technology feel playful again, and I wanted at least one screen in the app to make people smile.

UI principle: Multisensory feedback. When what I see, what I feel and what I hear all agree, the brain trusts the action more and the interaction feels more real.

UI principle: The aesthetic-usability effect. People perceive products that delight them as easier to use, and they forgive small flaws in them. Delight is not decoration; it is part of usability.`,
				},
				{
					title: 'The small rules I kept everywhere',
					details: `One red: red means selected, or the one main action on the page (Apply, Save preset). Because nothing else is red, the eye goes there first. This is the Von Restorff effect, also called the isolation effect: the item that stands out is the one people notice and remember.

One place to go back: Back lives in the navbar on every full-screen page, never in a top corner. Consistency means the thumb learns it once and never has to think about it again.

Full pages, not pop-ups: pages that used to open as half sheets now open full screen with the navbar under them, so every screen behaves the same way and nothing hides the navigation.

Nothing look, kept: the dot-matrix numbers, the serif titles and the dark cards stay. The goal was to make the app easier to hold, not to make it look like someone else’s app. Respecting a brand’s visual language is part of the job.`,
				},
				{
					title: 'Every other screen, side by side',
					compare: [
						{ title: 'Audio', before: '/images/nothing-x/before-audio.webp', after: '/images/nothing-x/after-audio.webp' },
						{ title: 'Device', before: '/images/nothing-x/before-device.webp', after: '/images/nothing-x/after-device.webp' },
						{ title: 'My page', before: '/images/nothing-x/before-profile.webp', after: '/images/nothing-x/after-profile.webp' },
					],
					details: `The rest of the app follows the same rules, with the navbar at the bottom, Back inside it, the active tab highlighted, and nothing I tap every day left at the top of the screen.`,
				},
				{
					title: 'What I would do next',
					details: `This is a concept built from screenshots, not a shipped app, and I have not tested it with other people yet. Good design ideas are still only hypotheses until real people use them.

With the real app in hand, the first thing I would do is watch a few people use both versions one-handed, and count how often they have to shift their grip to finish a task. That number is the one this whole redesign is trying to bring down.`,
				},
				{
					title: 'Why I made this',
					details: `I made this because I genuinely use this app every day, and because I want to work on products like it.

If anyone at Nothing thinks I could add something to one of your teams, a referral or a conversation would mean a lot. I promise to give it my complete effort.`,
				},
			],
		},
	},
	{
		id: 12,
		title: 'LookBack: A Leather Diary That Writes Back a Year Later',
		url: 'lookback-daily-memory-journal',
		githubUrl: 'https://github.com/Sreekaran1704/LookBack',
		// Public on Google Play since 10 December 2026.
		liveUrl: 'https://play.google.com/store/apps/details?id=com.yearbook.app',
		downloadsNote: 'Live on Google Play · Android, free · The older v1.2 APK (previous design) is on GitHub releases',
		category: 'Mobile App',
		type: 'Project',
		ui: true,
		// Link-preview card, rendered from design/og-project.html?p=lookback.
		ogImage: '/og/lookback-2.png', // a new name, so apps that cached the old preview (the bunny) fetch this one
		ogImageAlt: 'LookBack: a leather-bound Android diary. One small thing a day (words, a photo or your voice) comes back on the same date a year later as a letter from your past self, and you can write back.',
		ProjectHeader: {
			title: 'LookBack: A Leather Diary That Writes Back a Year Later',
			publishDate: '2026',
			tags: 'Product Design / React Native / Expo / Local-First / WebRTC + End-to-End Encryption / Skia / 120 Hz Performance',
		},
		ProjectImages: [],
		// Shown on the project page: the launch video, a working prototype of the app, then the Play Store screenshots.
		ProjectMedia: {
			video: {
				youtubeUrl: 'https://youtu.be/cGzIGfsKQNk',
				poster: '/images/lookback/video-poster.jpg',
				duration: 45,
				wide: true,
				title: 'LookBack in 45 seconds',
				label: 'Launch video',
			},
			demo: 'lookback',
			shotsLayout: 'phones',
			images: [
				{ title: 'A letter from last year', img: '/images/lookback/rewind/1.webp' },
				{ title: 'Save a moment', img: '/images/lookback/rewind/2.webp' },
				{ title: 'Replay your voice', img: '/images/lookback/rewind/3.webp' },
				{ title: 'A diary every year', img: '/images/lookback/rewind/4.webp' },
				{ title: 'Flip through memories', img: '/images/lookback/rewind/5.webp' },
				{ title: 'Your year in gold', img: '/images/lookback/rewind/6.webp' },
				{ title: 'Monthly keepsakes', img: '/images/lookback/rewind/7.webp' },
				{ title: 'Make it yours', img: '/images/lookback/rewind/8.webp' },
			],
			note: 'The eight Google Play images form one continuous illustration. Select a panel to see it in detail.',
		},
		ProjectInfo: {
			ClientHeading: 'Project Type',
			CompanyInfo: [
				{
					id: 1211,
					title: 'Role',
					details: 'Solo: idea, product, design, engineering, testing and release',
				},
				{
					id: 1212,
					title: 'Platform',
					details: 'Android, live on Google Play since 10 December 2026. The iPhone version is written but not released yet',
				},
				{
					id: 1213,
					title: 'How it was built',
					details: 'I designed the whole UI/UX from user research: interviews and regular feedback rounds with users and testers. Built with an AI coding assistant (Claude Code); I set the priorities, tested every build on a real phone, and made the privacy, security and release calls',
				},
				{
					id: 1214,
					title: 'Privacy',
					details: 'Local-first, with no ads and no tracking. Backup goes to your own Google Drive; shared pages go phone to phone, sealed end to end',
				},
			],
			ObjectivesHeading: 'Objective',
			ObjectivesDetails:
				'Journaling apps ask for too much and give little back. LookBack asks for one small thing a day, a few words, a photo or a few seconds of your voice, and on the same date a year later it comes back as a sealed letter from your past self, so you can see how it feels now, and write back. The goal was to ship that loop as a complete, private Android app that feels like a leather-bound diary and runs smoothly at 120 Hz on a mid-range phone.',
			Technologies: [
				{
					title: 'Tools & Methods',
					techs: [
						'React Native',
						'Expo',
						'TypeScript',
						'SQLite',
						'Reanimated',
						'Gesture Handler',
						'Skia',
						'expo-router',
						'expo-audio',
						'expo-notifications',
						'WebRTC',
						'Ed25519',
						'Supabase',
						'Firebase Cloud Messaging',
						'Google Drive API',
						'Android widget',
						'Expo config plugins',
						'Perfetto',
						'Jest',
					],
				},
			],
			ProjectDetailsHeading: 'Project Details',
			ProjectDetails: [
				{
					title: 'The problem',
					details:
						'Journaling apps ask for a lot (long entries, daily prompts, streak pressure), and what they give back is a list of old text you rarely reread.\n\nLookBack turns that around. It asks for one small thing a day and pays it back a year later, on the same day, which is the moment a memory means the most: “one year ago today…”. You write down what weighed on you, or what made you smile; a year later it returns and you see how it feels now. The reward is emotional, not points: a letter from your past self, and the chance to answer it.',
				},
				{
					title: 'Write back to your past self',
					details:
						'A returned memory offers “Write back to your past self”. Your reply is kept in sepia ink under the original, so the page holds both voices, a year apart.\n\nI deliberately left out a “how heavy was it” rating that came up along the way: the app shouldn’t grade feelings. The reply is the reflection.',
				},
				{
					title: 'Scoping the core loop',
					details:
						'One entry per day: editable all day, which keeps the habit light and the data model simple. The rule lives in the data layer, not the database, so backup merges stay simple.\n\nOn this day: same month and day, any earlier year. I decided the leap-day edge case on purpose: a 29 February memory comes back on 28 February in non-leap years.\n\nThe right day: dates are stored as your local calendar date, never one derived from UTC, which avoids the classic bug where a late-night entry lands on the wrong day.',
				},
				{
					title: 'A redesign: from scrapbook to leather diary',
					details:
						'The first three releases looked like a cutesy paper scrapbook with a bunny mascot. Living with it, I decided that look didn’t fit what the app is for, which is sitting with what weighed on you a year ago. So for 1.3 I redesigned the whole app.\n\nThree directions first: I compared Letterpress, 70s Analog and Leather as mockups before building anything, and chose leather.\n\nThe result: bottle-green leather with stitching and gold tooling, cream ruled pages, Cormorant Garamond and IM Fell English type, and only your own words in handwriting (Caveat). Seven paper colours, each by day or by lamplight at night (a deep shade of the same paper, not black).\n\nBuilt in phases, checking day and night tones on the phone after each, and kept one-handed: every page’s buttons sit in a labelled bar at the foot of the screen, where the thumb is.',
				},
				{
					title: 'Voice on tape, years on a shelf',
					details:
						'Voice memories: record up to a minute. Your voice goes on a little cassette, and a leather-cased tape recorder plays it back, reels turning and a needle following your voice. The level meter is sampled while recording and saved as waveform bars with the memory, so drawing never has to decode audio. Voice files back up to Drive like photos.\n\nYears: each year is its own book standing on a shelf. Open one and it becomes a volume of loose pages, every memory of that year.\n\nFilm portraits: you draw your own portrait as one frame of 35mm film, with 12 skin tones, 20 hair styles (including afro, coils, locs, braids and cornrows), head coverings (including hijab and turban) and four film stocks. Every option is open to everyone, with no gender presets. It is your seal wherever you appear.',
				},
				{
					title: 'Giving a page, without trusting a server',
					details:
						'I wanted to give a page to someone the way you hand over a letter, while keeping the promise that memories never sit in a cloud.\n\nPhone to phone: a page goes directly between the two phones over a WebRTC data channel, encrypted with DTLS, on the same Wi-Fi or across networks. There is no relay server: I accepted that a few mobile networks which block direct connections will fail (and retry) rather than route pages through a third party.\n\nSupabase only introduces phones: Google sign-in, nearby tokens over Bluetooth, a private Realtime inbox per account for short signalling notes, and push alerts through Firebase Cloud Messaging when the app is closed. Notes go through a database function (send_note) that stamps the real sender, and clients can’t write to the Realtime tables directly.\n\nSigned handshakes: each phone has an Ed25519 key kept in secure storage. Each side signs its connection offer, which contains the encryption fingerprint, and the other side checks it against the key saved for that person, from their QR code or first contact (trust on first use). A mismatch drops the connection, so even a compromised server can’t read or redirect a page in transit.\n\nA sealed mailbox for when phones can’t meet (1.3.2, built for long-distance couples): if the other phone doesn’t answer in 4 seconds, the page is sealed for that phone only (X25519 derived from its Ed25519 key, HKDF, XChaCha20-Poly1305), signed with yours, and left in a mailbox. It is picked up the next time they open the app and deleted once kept; after 7 days it goes back to the giver. The server only ever holds sealed bytes, and it runs on the existing free Supabase project, with no paid relay.\n\nBugs only real phones showed: signalling notes sometimes arrived twice and made two connections that broke each other (every note is now handled once, and the handshake is single-flight); and Android’s first WebRTC connection in a fresh run found no network addresses (a throwaway warm-up connection fixes it).',
				},
				{
					title: 'After the redesign: friends, chat and things to come back for',
					details:
						'Tester feedback drove 1.3.3 (“sharing is slow”, “making the portrait is tiring”). Friends work like Snapchat: both people add each other with a QR code. Once a page has passed between two friends, a chat opens with text, voice messages, reactions, delivery and seen ticks, and delete for everyone until it’s seen. Every message is sealed end to end, the same way as a page. Shared pages and chats back up to each person’s own Google Drive.\n\n1.4 added a charm for each day written, a little diary per month that you wear on your portrait. It also added search across the diary, letters to your future self that stay sealed until a chosen day, a bound year in review, and songs in chat: search a song, pick 5 to 30 seconds, add a line.\n\n1.5 added one keepsake a month, built a piece for every day you write: a gilt diary’s studs, a mantel clock’s hour marks, a portrait frame’s pearls. When the month ends it is placed where it belongs, finished or half made. A calendar shows written days gold-stamped and chained in runs. In a chat, Memories crumbles the conversation to dust (one Skia runtime shader) and the shared pages fall into place. You can swipe back on every page.\n\n1.5.1 made the cassettes finer: one SVG drawing serves the app, the widget and all 24 launcher icons, with wound tape, moulded hubs, countersunk screws and engraved lettering. It also has a new opening: the tape winds on, draws out onto the first ruled line of today’s page, and the dark sheet parts along it.\n\n1.5.3 (10 December) redesigned the two home-screen widgets in the diary’s leather and paper, and was the first public release on Google Play. 1.6.1 (11 December) made the ivory cassette the app icon and the default tape, made the moment after saving calmer (today’s piece of the keepsake lands first, then the words), and cut the first-run pages down to one short line each.',
				},
				{
					title: 'Retention without nagging',
					details:
						'Reminders: they fire only on days that actually have a memory from an earlier year, never as a generic daily nag, and they read like a letter: “💌 A little letter from 2025 — One year ago today: …”. They are scheduled in a rolling 30-day window, rebuilt on every app open and every save.\n\nAn app icon that misses you: the launcher icon changes the longer today’s page stays empty, and never before someone has started. Behind it is a small, pure, tested state machine.\n\nHome-screen widget: add today’s memory in one tap. It shows “💌 2 letters!” when past years match, or your streak.',
				},
				{
					title: 'Privacy as a product feature',
					details:
						'The diary lives on the phone, in SQLite and files. There are no ads and no tracking.\n\nBackup is optional and goes to your own Google Drive, using the narrowest permission, drive.file, so the app can only see files it created, in a visible LookBack folder you can open yourself. Sync is two-way with explicit merge rules: the latest edit wins per entry, one entry per day, photos move only when missing, photos upload before the manifest, and deletions travel as tombstones so a deleted memory never comes back from another copy.\n\nI turned off Android’s automatic app backup after finding that it restored a stale copy of the data on reinstall. One clear, user-controlled backup path beats two competing ones.',
				},
				{
					title: 'Engineering: the 120 Hz pass',
					details:
						'All numbers were measured on a real phone (OnePlus Nord 5) with Android’s own frame-timing tools and Perfetto traces.\n\nRefresh rate: the app ran at the phone’s default 90 Hz. A native config plugin now requests the fastest display mode, capped at 120 Hz.\n\nScrolling a year of 73 memories: janky frames fell from 19% to 1.8%, and GPU time per frame from 11–12 ms to 6 ms, inside the 8.3 ms budget at 120 Hz.\n\nHome and Settings: janky frames while scrolling Home fell from 9.2% to 0–0.3%, and idle GPU time from 12 ms to about 5 ms per frame. Settings went from 16.6 ms to 5.5 ms per frame.\n\nOpening things: the slowest frame when opening a memory went from about 1 s to about 20 ms; opening a diary, from 150 ms to 44 ms.\n\nSwiping between the main pages: a hand-built JavaScript slider never felt attached to the finger, so I replaced it with Android’s native pager: 0.3% janky frames, 9 ms median.\n\nDownload size: the release APK went from 179 MB to 58 MB with an arm64-only build.\n\nLater passes, the same way: Chat → Memories, slowest frame 46 ms → under 9.3 ms during the motion, by keeping both lists built. The opening animation: no frame over 8.4 ms from the cassette’s arrival to Home. Its clock only starts once frames arrive on time, and nothing in React changes while it runs. Opening the Look page: about a second of building, then a 167 ms frame, became one ~30 ms frame before the slide. Each cassette went from about 150 native views to one Skia view painted once into a picture, about 20 ms → 3 ms each.',
				},
				{
					title: 'How the frames were won',
					details:
						'Profile before fixing: per-frame breakdowns showed whether time went to the main thread, layout or the GPU. The biggest wins came from finding that the GPU, not JavaScript, was the bottleneck.\n\nCache still things as textures: static, shadow-heavy objects are cached as GPU textures while they are still, so a frame repaints a picture instead of redrawing blurred shadows and vector shapes. In long lists, items within one screen of the viewport become textures at on-screen size (about 1 MB each, around 14 MB in all); far ones stay plain drawings to cap memory.\n\nFinding a one-second stutter: a Perfetto trace showed the page-slide animation redrawing the page behind in software, on the CPU. A plain slide, building the memory only after the slide finishes, and moving large SVG gradients (about 40 ms each on the CPU) to native GPU gradients fixed it.\n\nProgressive rendering: pages build their heavy parts after the slide-in and keep building ahead in idle time, so scrolling never has to build views mid-scroll. Hidden pages pause their animations, and all entries load into memory during the splash screen, so screens have their data in the first frame.',
				},
				{
					title: 'Architecture and quality',
					details:
						'Repository pattern: all data access goes through repositories, so Drive backup and sharing plugged in without touching any screen.\n\nVersioned SQLite migrations: 17 schema versions tracked with PRAGMA user_version, and a shipped migration is never edited.\n\nTested core logic: dates and leap years, on-this-day matching, notification planning, backup merging, the sharing protocol, signed identity, portraits, polaroid text layout, voice rules, year layout, the icon’s mood and paper themes are pure modules with no React Native imports, as are the sealed mailbox, chat, mentions and keepsakes. They are covered by 345 unit tests in 39 suites.\n\nNative config without hand-edited native code: Expo config plugins for 120 Hz, release signing and optional hardware features (so Play doesn’t hide the app from tablets and Chromebooks). Scripts (Skia / CanvasKit) draw the icons, splash and Play feature graphic, and the eight Play screenshots are rendered from an HTML panorama with headless Chrome, from sample data so no real diary content is published.',
				},
				{
					title: 'Shipping, and shipping again',
					details:
						'Signed releases: a release signing key kept outside the repo; every APK’s signer and SHA-256 checked and published on GitHub. Before going public I ran a secrets audit, and later answered GitHub secret-scanning alerts by restricting the (public-by-design) Firebase key to the app’s package and signing key.\n\nOne key for GitHub and Play: I uploaded the same key to Play App Signing, so a GitHub install updates cleanly from Play and nobody loses their memories.\n\nA release-process lesson: in 1.2, Gradle reused a cached developer build, so the release briefly shipped a hidden developer panel. Clean rebuilds are now a required release step.\n\nGoogle Play: content rating, Data safety form, privacy policy and account-deletion page, store listing and graphics are all done. New personal developer accounts need 12+ testers for 14 days before production, so LookBack ran a closed test from 23 November (1.3.0 to 1.5.1), and went public on Google Play on 10 December 2026 with 1.5.3.\n\nI built LookBack with an AI coding assistant, acting as product owner and tech lead: setting the direction, reviewing every build on a real device, and deciding what to measure, what to cut and what to ship.',
				},
			],
			SocialSharingHeading: '',
		},
	},
	{
		id: 14,
		title: 'Did Assigned Seating Slow Southwest Down?',
		url: 'southwest-assigned-seating',
		githubUrl: 'https://github.com/Sreekaran1704/Southwest-Casestudy',
		category: 'Causal Inference',
		type: 'Case Study',
		ProjectHeader: {
			title: 'Did Assigned Seating Slow Southwest Down?',
			publishDate: 'December 2026',
			tags: 'Difference-in-Differences / Event Study / DuckDB / SQL',
		},
		ProjectImages: [],
		// The write-up is its own page: pages/projects/southwest-assigned-seating.
		ProjectInfo: {
			ObjectivesDetails:
				'Compare Southwest with American, Delta and United on 324 shared routes, month by month, to see whether its departures slowed after paid bags (May 2025) and assigned seating (January 2026).',
			Technologies: [
				{
					title: 'Tools & Methods',
					techs: ['SQL', 'DuckDB', 'Python', 'Difference-in-Differences', 'pyfixest', 'Event Study', 'Placebo Tests'],
				},
			],
		},
	},
	{
		id: 11,
		title: 'Connect Head: A Faster Companion App for Sony ULT WEAR Headphones',
		url: 'connect-head-sony-ult-wear',
		githubUrl: 'https://github.com/Sreekaran1704/Connect-Head',
		liveUrl: 'https://github.com/Sreekaran1704/Connect-Head/releases/tag/v1.0.0',
		// The project page offers each app's file instead of the release page.
		downloads: [
			{ label: 'Download for Mac', href: 'https://github.com/Sreekaran1704/Connect-Head/releases/download/v1.0.0/ConnectHead-1.0.0-mac.zip' },
			{ label: 'Download for Android', href: 'https://github.com/Sreekaran1704/Connect-Head/releases/download/v1.0.0/ConnectHead-1.0.0-android.apk' },
		],
		downloadsNote: 'v1.0.0 · Mac: macOS 14+, Apple silicon and Intel · Android: 10+ · Free and open source',
		category: 'Hardware Hacking',
		type: 'Project',
		ui: true,
		// Link-preview card, rendered from design/og-project.html?p=connecthead.
		ogImage: '/og/connect-head.png',
		ogImageAlt: 'Connect Head: an unofficial Mac and Android app for Sony ULT WEAR headphones, where the phone sends commands through the Mac instead of fighting it for the one Bluetooth connection.',
		ProjectHeader: {
			title: 'Connect Head: A Faster Companion App for Sony ULT WEAR Headphones',
			publishDate: '2026',
			tags: 'Reverse Engineering / Swift / Kotlin / macOS + Android / Listening Analytics',
		},
		ProjectImages: [],
		// Shown on the project page: a working prototype of the app's window.
		ProjectMedia: {
			demo: 'connect-head',
		},
		ProjectInfo: {
			ClientHeading: 'Project Type',
			CompanyInfo: [
				{
					id: 1111,
					title: 'Association',
					details: 'Independent side project; unofficial and not affiliated with Sony. Open source under AGPL-3.0',
				},
				{
					id: 1112,
					title: 'Platform',
					details: 'macOS 14+ (Apple silicon and Intel) and Android 10+, for the Sony ULT WEAR (WH-ULT900N)',
				},
				{
					id: 1113,
					title: 'How it was built',
					details: 'I designed the app; I built it with Claude (Claude Code) from those designs, over 2 to 3 November 2026',
				},
				{
					id: 1114,
					title: 'Privacy',
					details: 'Listening history stays on the device and is kept for 120 days',
				},
			],
			ObjectivesHeading: 'Objective',
			ObjectivesDetails:
				'Replace Sony’s slow, clunky companion app for my ULT WEAR headphones with one that connects fast and looks the way I wished it did, on both my Mac and my phone. Sony does not publish the headphones’ protocol, so the apps speak it from open-source reverse engineering, and they had to learn to share a headset that accepts only one controlling connection at a time.',
			Technologies: [
				{
					title: 'Tools & Methods',
					techs: [
						'Swift',
						'SwiftUI',
						'IOBluetooth (RFCOMM)',
						'CoreAudio',
						'AppleScript',
						'Network framework (Bonjour)',
						'Kotlin',
						'Jetpack Compose',
						'MediaSessionManager',
						'NsdManager',
						'R8',
					],
				},
			],
			ProjectDetailsHeading: 'Project Details',
			ProjectDetails: [
				{
					title: 'Why I built it',
					details:
						'I got a rejection after going through every interview round. To cool off, I put on my headphones, played some rock, and opened Sony’s app to turn up the bass. It was slow to connect and clunky to use, and I got annoyed all over again.\n\nSo I gave the frustration a job. I redesigned the app the way I wished it looked, then built it with Claude from my designs. It follows DialHack, where I sniffed what the CMF Buds case dial sends over Bluetooth and turned it into a Mac input device.',
				},
				{
					title: 'The app',
					details:
						'The home page shows the battery as a watch-style tick dial around a drawing of the headphones, traced from Sony’s product photo. Sound modes cover noise cancelling, ambient sound (with its level and focus on voice) or off, and which of those the NC/AMB button cycles through. The equalizer has every preset, Clear Bass and five bands: drag the curve on the home page (press and hold first, so scrolling never changes it), or use the faders.\n\nNow Playing shows artwork and controls for Apple Music, Spotify and YouTube in Safari or Chromium browsers on the Mac, through AppleScript, and for any media app on Android, through MediaSessionManager. You can connect, disconnect and switch between paired devices, and change DSEE, the LDAC preference, multipoint, voice guidance, the voice assistant, auto power off and pause-when-taken-off. The Mac app adds a menu-bar battery, low-battery notifications at 20% and 10%, launch at login, and a global shortcut (⌃⌥N) to cycle sound modes.',
				},
				{
					title: 'An undocumented protocol',
					details:
						'Sony does not publish how its app talks to the headphones. I built on the open-source Gadgetbridge project’s reverse engineering: an RFCOMM channel carrying framed messages, with start and end bytes, escaping and a checksum, and requests sent one at a time, each waiting for an acknowledgement. The ULT WEAR has its own quirks, such as an extra byte in equalizer messages, which the apps detect. The same protocol logic exists in Swift and in Kotlin, with unit tests on Android.',
				},
				{
					title: 'Two apps, one seat',
					details:
						'It looked simple. It wasn’t. The headphones accept only one controlling connection, so the Mac and phone apps kept knocking each other off.\n\nThe fix was to stop fighting over the seat. The Mac app shares the headphones’ state on the local network, advertised over Bonjour as _connecthead._tcp and served over HTTP. When the phone finds the Mac, it reads the state from it and sends commands through it instead of taking the connection. The Mac is the friend already holding the headphones; the phone just tells the friend what to do. When the Mac is not around, the phone connects directly, and hands the link back when you leave. Every request must carry the headphones’ Bluetooth address, so only devices paired with them can use it.',
				},
				{
					title: 'The edge cases',
					details:
						'Sharing the seat brought its own bugs. On launch, the phone sometimes grabbed the link before it had found the Mac, and the two passed the connection back and forth. The fix was for the phone to wait briefly for the Mac before connecting, and to give the Mac time to reconnect after a handback.',
				},
				{
					title: 'Listening analytics',
					details:
						'Because I’m a data person, I couldn’t skip the analytics. The apps record Now Playing history and volume, then show listening time by day and by hour, top artists and tracks, which app the music came from, the average volume, and time spent above 75% volume. Everything stays on the device and is kept for 120 days.',
				},
				{
					title: 'The design',
					details:
						'The apps borrow this site’s printed-newspaper look: warm paper and ink in light mode, black paper in dark mode, serif type inspired by The New York Times, hairline rules and hard offset shadows, with no glow, and a vermilion accent. The wordmark, CONNECT HEAD, nods to Sony’s silver logo in wide Clarendon capitals with a brushed-silver fill. On the phone, navigation follows this site’s mobile layout, a bottom tab bar with a More menu.',
				},
				{
					title: 'Build and credits',
					details:
						'The Mac app is built with plain swiftc as a universal binary for Apple silicon and Intel. The Android release APK is shrunk with R8 from 18.6 MB to 2 MB. The protocol comes from Gadgetbridge, and multipoint device management from mos9527/SonyHeadphonesClient. Connect Head is free, open source under AGPL-3.0, and not affiliated with Sony.',
				},
			],
			SocialSharingHeading: '',
		},
	},
	{
		id: 10,
		title: 'DialHack: Turning the CMF Buds Pro 2 Dial into a Mac Input Device',
		url: 'dialhack-cmf-buds-dial',
		githubUrl: 'https://github.com/Sreekaran1704/Dial-Hack',
		liveUrl: 'https://github.com/Sreekaran1704/Dial-Hack/releases/latest',
		category: 'Hardware Hacking',
		type: 'Project',
		// Link-preview card, rendered from design/og-project.html?p=dialhack.
		ogImage: '/og/dialhack.png',
		ogImageAlt: 'DialHack: each dial click is one 1/16 volume step, the dial reports at most about 3 steps per second, and the app has 5 dial modes.',
		ProjectHeader: {
			title: 'DialHack: Turning the CMF Buds Pro 2 Dial into a Mac Input Device',
			publishDate: '2026',
			tags: 'Reverse Engineering / Swift / macOS / Fidget Analytics / Local ML',
		},
		ProjectImages: [],
		// Shown on the project page: the launch video, then app screenshots.
		ProjectMedia: {
			video: {
				youtubeUrl: 'https://youtube.com/shorts/_twMtW1LKRM',
				poster: '/images/dialhack/video-poster.jpg',
				duration: 30,
				title: 'DialHack in 30 seconds',
				label: 'Launch video',
			},
			images: [
				{ img: '/images/dialhack/dial-light.jpg', title: 'Chapter 1, The Dial: the current mode, a live dial face, and a status report' },
				{ img: '/images/dialhack/focus-dark.jpg', title: 'Chapter 2, Focus Timer, in the dark-mode "night paper" theme' },
				{ img: '/images/dialhack/insights-light.jpg', title: 'Chapter 4, Insights: turns per minute by window, with unusually restless stretches marked in red' },
			],
			note: 'Screenshots use demo data.',
		},
		ProjectInfo: {
			ClientHeading: 'Project Type',
			CompanyInfo: [
				{
					id: 1011,
					title: 'Association',
					details: 'Independent side project; unofficial and not affiliated with Nothing or CMF',
				},
				{
					id: 1012,
					title: 'Platform',
					details: 'macOS 14+ on Apple Silicon, with CMF Buds Pro 2 as the audio output. An Android sniffer is built but not yet tested on a phone',
				},
				{
					id: 1013,
					title: 'Privacy',
					details: 'No network calls; events, labels, and settings stay on the Mac',
				},
			],
			ObjectivesHeading: 'Objective',
			ObjectivesDetails:
				'Turn the small Smart Dial on the CMF Buds Pro 2 charging case, normally just a volume knob, into a general-purpose Mac input device for scrolling, video scrubbing, macros, and a focus timer, and log every turn and press locally to study how I fidget. Before writing the app, I built sniffers to measure what the dial actually sends over Bluetooth, and designed around those measurements.',
			Technologies: [
				{
					title: 'Tools & Methods',
					techs: [
						'Swift',
						'SwiftUI',
						'CoreAudio',
						'MPRemoteCommandCenter',
						'Python',
						'DuckDB',
						'scikit-learn',
						'Streamlit',
					],
				},
			],
			ProjectDetailsHeading: 'Project Details',
			ProjectDetails: [
				{
					title: 'Measure first: what the dial really sends',
					details:
						'A guided macOS sniffer tried every capture path in parallel and recorded which fired for each gesture. One click is exactly one 1/16 volume step (20 of 20 slow clicks), and changes never arrived closer than about 300 ms apart, so fast spins drop clicks instead of merging into bigger steps: six 7-click spins came through as 4, 3, 1, 5, 7, and 6 steps. Single and double presses arrived 5 of 5 as play/pause and next track. Long presses never reached the Mac, previous track was never received, and a press-and-hold retest delivered it in 0 of 10 tries.',
				},
				{
					title: 'Designing around the limits',
					details:
						'Rotation is captured from CoreAudio volume changes, deduplicated by value, with direction taken from the sign of the change. Presses come through MPRemoteCommandCenter. Because only two press gestures exist, switching modes uses "double press, then turn" within a picker window. It started at 500 ms; real use showed the first turn arriving 0.8 to 1.2 seconds after the double press, so the default became 1200 ms (adjustable 300 to 2500 ms).\n\nPutting the volume back is a trade-off the sniffer exposed: restoring after every click during fast spins collapsed about 10 clicks into 1 or 2 steps. So it is a setting. "After every click" (the default) keeps the volume steady but very fast spins can lose clicks; "When the dial stops" waits until the dial is idle (1.5 s by default, or sooner near either end of the range), losing no clicks while the volume drifts audibly as you turn.',
				},
				{
					title: 'The app',
					details:
						'A menu-bar SwiftUI app with five dial modes: Scroll, Scrub (seek video, press to play/pause), Combo Lock, Macros (run a shortcut, open an app, or run a script), and Passthrough, where the dial goes back to being a volume knob. A Focus Timer lets you turn to set minutes, press to start, and double-press when you get distracted. The interface uses a comic-book look with a dark-mode "night paper" theme.',
				},
				{
					title: 'Fidget analytics',
					details:
						'A local Python pipeline ingests the event log into DuckDB and builds per-window features such as rotations per minute, reversal rate, bursts, and inter-event times. KMeans (k chosen by silhouette) groups kinds of fidgeting, IsolationForest flags unusually restless stretches, and a classifier trained on Focus Timer and dashboard labels is only shown as useful when it beats an always-guess-the-most-common-label baseline. Windows with two or fewer events are flagged as likely stray and left out of modeling by default.',
				},
				{
					title: 'Known limits',
					details:
						'While another app is playing media, presses go to that app instead of DialHack; rotation still works. Rotation tops out at about 3 steps per second. In Passthrough the dial cannot open the mode picker, because DialHack releases media controls so keyboard and dial presses reach your music again. The app is not notarized, and Intel Macs are not supported yet.',
				},
			],
			SocialSharingHeading: '',
		},
	},
	{
		id: 9,
		title: 'PhotoCull: Privacy-First Camera Roll Intelligence',
		url: 'photocull',
		githubUrl: 'https://github.com/Sreekaran1704/CameraAI',
		liveUrl: 'https://cameraai-sree.streamlit.app/',
		category: 'Computer Vision',
		type: 'Project',
		ProjectHeader: {
			title: 'PhotoCull: Privacy-First Camera Roll Intelligence',
			publishDate: '2026',
			tags: 'Computer Vision / Ranking / Clustering / Local ML',
		},
		ProjectImages: [],
		ProjectInfo: {
			ClientHeading: 'Project Type',
			CompanyInfo: [
				{
					id: 911,
					title: 'Association',
					details: 'Independent portfolio project',
				},
				{
					id: 912,
					title: 'Editions',
					details: 'Local Edition keeps photos on-device; the public Web Demo processes uploads temporarily for the session',
				},
				{
					id: 913,
					title: 'Evaluation',
					details: 'Near-duplicate metrics from a synthetic held-out benchmark; 155 automated tests',
				},
			],
			ObjectivesHeading: 'Objective',
			ObjectivesDetails:
				'A local-first computer-vision system for detecting redundant photos, organizing events, and building explainable photo shortlists without paid inference APIs.',
			Technologies: [
				{
					title: 'Tools & Methods',
					techs: [
						'Computer Vision',
						'Ranking',
						'Clustering',
						'Local ML',
						'Python',
						'Streamlit',
						'OpenCV',
						'SQLite',
					],
				},
			],
			ProjectDetailsHeading: 'Project Details',
			ProjectDetails: [
				{
					title: 'Evaluation',
					details:
						'On a synthetic held-out benchmark, near-duplicate detection reached 98.36% precision, 71.43% recall, and 82.76% F1. These are not real-world accuracy figures.\n\nEmbedding hybrids improved recall on standard pairs but introduced more hard-negative false positives, so the conservative hash-based system remained the production default.',
				},
			],
			SocialSharingHeading: '',
		},
	},
	{
		id: 8,
		title: 'The Forecast That Was Too Good To Be True',
		url: 'loan-default-forecasting',
		githubUrl: 'https://github.com/Sreekaran1704/Loan-Default',
		category: 'Time-Series Forecasting',
		type: 'Case Study',
		ProjectHeader: {
			title: 'The Forecast That Was Too Good To Be True',
			publishDate: '2026',
			tags: 'ARIMA / XGBoost / LightGBM / Walk-Forward Backtesting',
		},
		ProjectImages: [
			{
				id: 801,
				title: 'Loan Delinquency Rate by Category, 1991–2026',
				img: '/images/loan-forecast-1.jpg',
			},
			{
				id: 802,
				title: 'Walk-Forward Backtest with 95% Prediction Interval: ARIMA vs. XGBoost',
				img: '/images/loan-forecast-3.jpg',
			},
		],
		ProjectInfo: {
			ClientHeading: 'Project Type',
			CompanyInfo: [
				{
					id: 811,
					title: 'Association',
					details: 'Independent portfolio project',
				},
				{
					id: 812,
					title: 'Role',
					details: 'Data Analyst / Time-Series &amp; Applied ML',
				},
				{
					id: 813,
					title: 'Focus',
					details:
						'Whether machine learning (XGBoost/LightGBM) can out-forecast a classical ARIMA baseline on real quarterly loan delinquency data, tested honestly, not assumed',
				},
				{
					id: 814,
					title: 'Data',
					details: 'FRED, five U.S. loan-delinquency categories, quarterly, 1991–2026 (142 observations each)',
				},
				{
					id: 815,
					title: 'Read the full write-up',
					details: 'A narrative walkthrough above; full methodology, code, and results in the linked repository',
				},
			],
			ObjectivesHeading: 'Objective',
			ObjectivesDetails:
				'Forecast five FRED loan-delinquency series (All Loans, Credit Card, Business, Mortgage, CRE) four quarters ahead, using an identical walk-forward backtest (min_train_size=80, h=4, 59 graded folds per series) to fairly compare a classical ARIMA baseline against XGBoost and LightGBM. A data-leakage bug in the first ML implementation was caught (via a suspiciously good tuning result) and fixed before any result was trusted. Post-fix, ARIMA beat both ML models on every one of the five series, with reported p<0.05 in 27 of 40 Diebold-Mariano comparisons. No adjustment across the 40 tests is documented in this portfolio. SHAP attributed the largest share of importance to the most recent lag in the tree models; it does not establish why ARIMA performed better.',
			Technologies: [
				{
					title: 'Tools & Technologies',
					techs: [
						'Python',
						'statsmodels (ARIMA)',
						'XGBoost',
						'LightGBM',
						'Optuna',
						'SHAP',
						'Walk-Forward Backtesting',
						'Diebold-Mariano Testing',
						'Conformal Prediction',
					],
				},
			],
			ProjectDetailsHeading: 'Project Details',
			ProjectDetails: [
				{
					title: 'Problem and Project Goal',
					details:
						'Problem: it\'s tempting to assume a modern ML model automatically beats a decades-old classical method. Goal: actually test that assumption, honestly, on quarterly FRED loan-delinquency data, with the same walk-forward evaluation for every model, real significance testing, and no result trusted until it survived scrutiny.',
				},
				{
					title: 'Phase 1–2: EDA and the ARIMA Baseline',
					details:
						'ADF/KPSS stationarity testing and ACF/PACF analysis per series informed a per-series AIC/BIC ARIMA order search (best orders ranged from (1,1,0) for CRE to (2,1,0) for Business/Credit Card/Mortgage, (2,0,0) for All Loans). Walk-forward backtested (min_train_size=80, h=4), every series passed Ljung-Box comfortably with reported seasonal-naive-scaled scores below 1 for all five series, ranging from 0.135 (CRE) to 0.348 (Mortgage). The simple-naive-scaled scores were below 1 only for Business (0.866) and CRE (0.524); All Loans (1.022), Credit Card (1.001), and Mortgage (1.148) were above 1. The table does not support claiming that ARIMA beat both benchmarks on every series.',
				},
				{
					title: 'Phase 3: The ML Pipeline and a Caught Leakage Bug',
					details:
						'XGBoost and LightGBM were built as direct per-horizon models (one model per forecast step, not recursive), using only lagged/rolling features of each series itself, no exogenous data, for a fair like-for-like comparison with ARIMA. The first implementation had a real bug: rows near each walk-forward fold\'s cutoff had targets landing inside that same fold\'s own test window, leaking the answer into training. It was caught because an early tuning result was implausibly good (MASE 0.18 → 0.025 after 5 trials), traced to the exact off-by-boundary error, and fixed with an explicit guard, verified with a dedicated regression test.',
				},
				{
					title: 'Honest Results, Post-Fix',
					details:
						'ARIMA beat XGBoost and LightGBM on every one of the five series. A Diebold-Mariano significance test (Harvey-Leybourne-Newbold corrected) reported p<0.05 favoring ARIMA in 27 of 40 series/model/horizon comparisons, including all ten at one quarter ahead, with fewer below that threshold at longer horizons. No multiple-comparison adjustment across these 40 tests is documented in this portfolio; do not interpret the count as a family-wide error guarantee. Pooling all five series into one global model helped the ML side but didn\'t close the gap; a nested Optuna hyperparameter search helped in only 4 of 10 cases.',
				},
				{
					title: 'SHAP Attribution and Prediction Intervals',
					details:
						'SHAP analysis on the final models showed the single most-recent lag carrying 47–59% of reported aggregate SHAP importance across ten tree-model/series combinations. These are model attributions, not causal effects or an explanation of the accuracy gap with ARIMA. A second honest finding: ARIMA\'s native 95% prediction intervals achieved 98–100% empirical coverage, while the ML models\' conformal intervals under-covered at 75–83%, a real limitation worth naming, not hiding, especially for a use case (loan-loss provisioning) where interval reliability matters as much as the point forecast.',
				},
				{
					title: 'Final Verdict and Recommendation',
					details:
						'For this problem (univariate, ~140-quarter macro series, direct-horizon forecasting), classical ARIMA is the stronger model, and the gap is statistically real on the majority of series. The takeaway isn\'t "machine learning is bad," it\'s that model complexity has to match data size: a low-order ARIMA model can be estimated reliably on 140 rows where a tree ensemble needs more to find structure ARIMA doesn\'t already capture. The one lever that could plausibly change this result is genuinely new information (an exogenous macro regressor), not further feature engineering on the same short series.',
				},
			],
			SocialSharingHeading: '',
		},
	},
{
  "id": 7,
  "title": "FanHouse: More Product Value, But More Payments?",
  "url": "fanhouse-membership-analysis",
  "githubUrl": "https://github.com/Sreekaran1704/fanhouse-casestudy-membership-",
  "liveUrl": "https://sreekaran1704.github.io/fanhouse-casestudy-membership-/",
  "category": "Causal Inference",
  "type": "Case Study",
  "ProjectHeader": {
    "title": "FanHouse Membership Impact Study",
    "publishDate": "2026",
    "tags": "Propensity Matching / Difference-in-Differences / Simulation Validation"
  },
  "ProjectImages": [
    {
      "id": 701,
      "title": "FanHouse: product value versus net payments",
      "img": "/images/fanhouse-card-cover.svg"
    }
  ],
  "ProjectInfo": {
    "ClientHeading": "Project Type",
    "CompanyInfo": [
      {
        "id": 711,
        "title": "Association",
        "details": "Independent portfolio project; synthetic data"
      },
      {
        "id": 712,
        "title": "Role",
        "details": "Causal inference and decision analysis"
      },
      {
        "id": 714,
        "title": "Data",
        "details": "40,000 synthetic customers, 573,352 transactions, 12,153 matched pairs"
      }
    ],
    "ObjectivesHeading": "Question and finding",
    "ObjectivesDetails": "Members spent 22.3% more after launch, but eventual members already spent 40.6% more beforehand. A matched difference-in-differences analysis estimated +$0.1367/day in pre-discount product value and −$0.0103/day in net product payments (95% CI −$0.0232 to +$0.0027). The contrast is consistent with purchasing responses being offset by discounts and redeemed rewards. Profit is not estimated.",
    "Technologies": [
      {
        "title": "Tools & Methods",
        "techs": [
          "Python",
          "pandas",
          "NumPy",
          "scikit-learn",
          "Difference-in-Differences",
          "Event Study",
          "Simulation Validation"
        ]
      }
    ],
    "ProjectDetailsHeading": "Study design and evidence",
    "ProjectDetails": [
      {
        "title": "Population, timing, and causal target",
        "details": "The synthetic panel contains 40,000 customers and 573,352 transactions from January 1, 2024 through December 31, 2025. Program launch is October 1, 2024: 274 pre-period days and 457 post-period days. There are 12,408 adopters and 27,592 non-adopters.\n\nThe matched analysis retains 12,153 adopter-control pairs, about 97.94% of adopters. Its target is the full post-launch-window contrast for retained adopters under their observed adoption timing. It is not a randomized offer ITT or a uniform duration-since-adoption effect."
      },
      {
        "title": "Outcome accounting",
        "details": "The primary outcome is net product payments per customer per day, after discounts and redeemed reward coins. Membership fees are tracked separately. The secondary outcome is product value at modeled pre-discount prices.\n\nNeither is contribution profit. Issued but unredeemed rewards, costs, and fee revenue recognition need separate accounting before a financial rollout decision. Physical units and willingness to pay are not measured by pre-discount product value."
      },
      {
        "title": "Matching and estimation",
        "details": "A logistic propensity model uses pre-program covariates. Greedy one-to-one matching without replacement uses a default caliper of 0.03. Difference-in-differences is then computed within the matched pairs: (member post − member pre) − (control post − control pre).\n\nThe pre-spend standardized mean difference falls from 0.3961 to 0.00134. The largest absolute matched model-covariate SMD is approximately 0.0152. These are observed-balance diagnostics, not proof of exchangeability.\n\nThe net-payment estimate is −$0.0102538/day, paired SE $0.0066222, p = 0.1216, 95% CI [−$0.0232345, +$0.0027268]. The pre-discount estimate is +$0.1367276/day, 95% CI [+$0.1225555, +$0.1508997]."
      },
      {
        "title": "Event study and identification limits",
        "details": "Monthly specifications use pair-clustered covariance. Only 49.5% of adopters join in the launch month. Launch-aligned paths therefore mix cohorts and exposure durations; they should not be read as cohort-specific treatment dynamics.\n\nThe overall joint pretrend diagnostic has raw p = 0.0165 and Holm-adjusted p = 0.1154 across seven diagnostics. Report both: adjusted non-rejection does not establish parallel trends or practical equivalence.\n\nIdentification still requires assumptions about parallel counterfactual trends, selection, anticipation, and interference. Matching cannot remove unobserved confounding by itself."
      },
      {
        "title": "Sensitivity and channel findings",
        "details": "At caliper 0.10 the net-payment estimate becomes nominally significant (p = 0.0467), compared with p = 0.1216 at the default. Statistical significance is therefore not stable across all matching specifications.\n\nThe in-store net-payment contrast is −$0.01210/day (nominal p = 0.0131); online is +$0.00184/day (p = 0.7123). These channel results do not establish a profitable overall program. The interactive dashboard includes four monthly outcomes and an additive trend-violation sensitivity control."
      },
      {
        "title": "Validation against known simulated outcomes",
        "details": "The shared generator constructs coupled factual and no-benefit worlds and verifies the factual reconstruction before producing counterfactual output. The known full-window net-payment ATT is −$0.0112774/day. The estimate differs by about +$0.0010236/day and contains that truth in its interval.\n\nAll six outcome/channel comparisons contain their coupled truth, but they are correlated outcomes in one world, not a coverage study.\n\nA separate Monte Carlo exercise uses 20 configured-benefit and 20 zero-benefit worlds, each with 4,000 customers and matching refitted. Both scenarios cover truth in 20/20 intervals; each Wilson 95% interval is approximately 83.9% to 100%. Zero of 20 null worlds rejects at 5%. This is too small to establish precise coverage or Type I error, and it is not full-sample validation."
      },
      {
        "title": "Reproducibility and decision",
        "details": "The pipeline regenerates data, runs 14 regression tests, executes the analysis and assumption audit, builds the dashboard and preview, and validates artifact consistency. The manifest records completion, package versions, source/data hashes, and phase logs. Separate JavaScript checks exercise dashboard bindings and sensitivity updates.\n\nThe implementation checks support this simulation. They do not establish real-world identification. The next organizational study should randomize an appropriate offer or rollout and measure contribution profit before a launch recommendation."
      }
    ],
    "SocialSharingHeading": ""
  }
},

	{
		id: 6,
		title: 'Market Pulse: Live Job Market Intelligence Platform',
		url: 'market-pulse-job-market-intelligence',
		githubUrl: 'https://github.com/Sreekaran1704/market-pulse',
		liveUrl: 'https://market-pulse-tp0p.onrender.com/',
		category: 'Data Analytics',
		type: 'Project',
		ProjectHeader: {
			title: 'Market Pulse: Live Job Market Intelligence Platform',
			publishDate: '2026 - Present',
			tags: 'Data Pipelines / MCP Server / SQL / Market Analytics / Live Deployment',
		},
		ProjectImages: [
			{
				id: 601,
				title: 'Market Pulse Dashboard',
				img: '/images/web-project-1.jpg',
			},
			{
				id: 602,
				title: 'Salary and Skill Demand Trends',
				img: '/images/web-project-2.jpg',
			},
			{
				id: 603,
				title: 'Automated Ingestion Pipeline',
				img: '/images/ui-project-1.jpg',
			},
		],
		ProjectInfo: {
			ClientHeading: 'Project Type',
			CompanyInfo: [
				{
					id: 611,
					title: 'Association',
					details: 'Independent portfolio project',
				},
				{
					id: 612,
					title: 'Role',
					details: 'Data Analyst / Data Engineer',
				},
				{
					id: 613,
					title: 'Focus',
					details:
						'Tracking trends in daily job postings for Data Analyst, BI Developer, Analytics Engineer, and Applied AI roles',
				},
				{
					id: 614,
					title: 'Data Sources',
					details: 'Adzuna and RemoteOK job listing APIs, refreshed daily',
				},
				{
					id: 615,
					title: 'Status',
					details: 'Fully built and live-deployed, running on a daily automated schedule',
				},
			],
			ObjectivesHeading: 'Objective',
			ObjectivesDetails:
				'Built and deployed a live job market intelligence platform that combines a scheduled daily data pipeline with a dual-transport MCP server layer. The pipeline classifies daily job postings from the Adzuna and RemoteOK APIs by role, seniority, and skills into a PostgreSQL and SQLAlchemy schema, running unattended via GitHub Actions and Docker on Render. On top of that foundation, a FastMCP-based MCP server exposes five job-market analytics tools over local stdio and remote streamable HTTP, secured with bearer-token authentication and per-IP rate limiting, with a Groq-powered LLM layered on top to translate the computed statistics into a plain-English market summary based on those statistics. Generated summaries can contain errors and should be checked against the underlying results.',
			Technologies: [
				{
					title: 'Tools & Technologies',
					techs: [
						'Python',
						'FastAPI',
						'PostgreSQL',
						'Docker',
						'FastMCP',
						'Groq API',
					],
				},
			],
			ProjectDetailsHeading: 'Project Details',
			ProjectDetails: [
				{
					title: 'Data Pipeline & Schema Design',
					details:
						'Engineered a PostgreSQL and SQLAlchemy schema to classify daily job postings from the Adzuna and RemoteOK APIs by role, seniority, and skills, turning scattered real hiring data into a structured, queryable foundation.',
				},
				{
					title: 'Data Coverage & Interpretation',
					details:
						'The analysis describes postings collected from Adzuna and RemoteOK, not a representative census of the hiring market. Counts refer to listings, not confirmed hires or necessarily distinct vacancies. Source coverage, duplicate listings, missing salary fields, and collection timing can affect comparisons. Salary and skill summaries should be interpreted within the collected sample and its time window.',
				},
				{
					title: 'Automation & Deployment',
					details:
						'Automated the ingestion-to-aggregation cycle with GitHub Actions and containerized the service with Docker, deploying it on Render to run continuously without manual intervention.',
				},
				{
					title: 'Dual-Transport MCP Server',
					details:
						'Refactored shared query logic into a standalone module and built a dual-transport MCP server on top of it using FastMCP, exposing five job-market analytics tools over local stdio and remote streamable HTTP mounted on the existing FastAPI app.',
				},
				{
					title: 'Security & AI-Powered Summaries',
					details:
						'Secured the remote HTTP transport with bearer-token authentication and a per-IP rate limiter, and layered a Groq-powered LLM summary on top of the computed statistics to translate raw hiring trends into a plain-English narrative based on those statistics. Generated summaries can contain errors and should be checked against the underlying results.',
				},
			],
			SocialSharingHeading: '',
		},
	},

	{
		id: 1,
		title: 'Genre-Controlled Story Generation using QLoRA',
		url: 'genre-controlled-story-generation-qlora',
		githubUrl:
			'https://github.com/Sreekaran1704/Genre-Controlled-Story-Generation-using-LoRA-Gemma-Fine-Tuning-',
		category: 'Applied AI',
		type: 'Project',
		ProjectHeader: {
			title: 'Genre-Controlled Story Generation using QLoRA',
			publishDate: 'Feb 2026 - May 2026',
			tags: 'LLM Fine-Tuning / QLoRA / Streamlit',
		},
		ProjectImages: [
			{
				id: 101,
				title: 'Genre-Controlled Story Generation',
				img: '/images/web-project-1.jpg',
			},
			{
				id: 102,
				title: 'Gemma Fine-Tuning Pipeline',
				img: '/images/web-project-2.jpg',
			},
			{
				id: 103,
				title: 'Interactive Story Generation App',
				img: '/images/ui-project-1.jpg',
			},
		],
		ProjectInfo: {
			ClientHeading: 'Project Type',
			CompanyInfo: [
				{
					id: 111,
					title: 'Association',
					details: 'University of Missouri-Kansas City',
				},
				{
					id: 112,
					title: 'Role',
					details: 'Applied AI Developer focused on LLM fine-tuning and controlled generation',
				},
				{
					id: 113,
					title: 'Focus',
					details: 'Reducing generic LLM storytelling by improving genre alignment, tone consistency, and narrative control',
				},
				{
					id: 114,
					title: 'Interface',
					details: 'Interactive Streamlit app for selecting story genres and generating genre-aligned narratives',
				},
			],
			ObjectivesHeading: 'Objective',
			ObjectivesDetails:
				'Built an end-to-end genre-controlled short story generation system using google/gemma-3-1b-it and QLoRA adaptation. I created a manually annotated fantasy, romance, and science-fiction subset from the WritingPrompts dataset, cleaned and preprocessed 709 prompt-story examples, fine-tuned the pretrained model with 4-bit QLoRA, compared the adapted model against the base model using validation loss, perplexity, and LLM-as-judge evaluation, and deployed the workflow through a Streamlit demo for interactive story generation.',
			Technologies: [
				{
					title: 'Tools & Technologies',
					techs: [
						'Python',
						'PyTorch',
						'Hugging Face',
						'PEFT',
						'QLoRA',
						'Gemma 3-1B',
						'LLM-as-Judge',
						'Streamlit',
					],
				},
			],
			ProjectDetailsHeading: 'Project Details',
			ProjectDetails: [
				{
					title: 'Problem and Project Goal',
					details:
						'Problem: General-purpose pretrained LLMs can generate fluent short stories, but they often struggle with controlled creative generation. When a user asks for a fantasy, romance, or science-fiction story, the model may produce readable text while still drifting away from the requested genre, losing tone consistency, repeating ideas, or failing to preserve a clean narrative ending.\n\nGoal: This project tests whether QLoRA-based parameter-efficient fine-tuning can improve genre-conditioned short story generation under limited compute resources.',
				},
				{
					title: 'Dataset Collection and Genre Annotation',
					details:
						'Source: I used a processed subset of the WritingPrompts dataset, originally collected from a Reddit creative writing community and accessed through Kaggle. The full dataset contains approximately 272K prompt-story pairs.\n\nGenre Scope: For this project, I focused only on fantasy, romance, and science fiction because these genres have distinct narrative patterns, tone, vocabulary, and structure.\n\nManual Annotation: Since the raw dataset was not directly structured for this task, I manually annotated and organized examples into the target genres. Each final example contained a genre label, a story prompt, and a target story.\n\nFinal Dataset Size: The final processed dataset contained 709 examples: 567 training examples, 70 validation examples, and 72 test examples.',
				},
				{
					title: 'Data Preprocessing Pipeline',
					details:
						'Text Cleaning: I normalized Unicode text using NFKC, replaced <newline> markers with real line breaks, standardized carriage returns, cleaned whitespace, and preserved paragraph structure where needed.\n\nQuality Filtering: I removed deleted, removed, empty, noisy, or incomplete stories. I also removed prompt artifacts and meta-writing language that could weaken the story-generation task.\n\nLength Filtering: I filtered stories shorter than 180 words or longer than 450 words so the model could focus on short-story generation rather than extremely short fragments or long-form stories.\n\nNarrative Quality Checks: I checked that stories ended with a clean final sentence and removed examples with repeated full sentences to reduce repetition issues during fine-tuning.',
				},
				{
					title: 'Training Format and Task Design',
					details:
						'Instruction Format: Each cleaned example was converted into a supervised fine-tuning format with an explicit genre, prompt, and story structure.\n\nInput Structure: The formatted examples followed this pattern: <GENRE>, followed by the selected genre, then <PROMPT>, followed by the story prompt, and finally <STORY>, followed by the target story.\n\nWhy This Format: This structure helped the model learn that story generation should be conditioned on both the user prompt and the selected genre, instead of only continuing generic text.',
				},
				{
					title: 'Base Model and Tokenization',
					details:
						'Base Model: I used google/gemma-3-1b-it as the pretrained base model.\n\nTokenizer: I loaded the tokenizer using AutoTokenizer from the same google/gemma-3-1b-it checkpoint to keep tokenization consistent between the base and adapted systems.\n\nTask Setup: The project was framed as causal language modeling for genre-controlled short story generation.\n\nSequence Length: I used a maximum sequence length of 1024 tokens for supervised fine-tuning and generated outputs with approximately 300 new tokens.',
				},
				{
					title: 'QLoRA Fine-Tuning Approach',
					details:
						'Adaptation Method: I used QLoRA to adapt the pretrained model efficiently instead of training the full model from scratch.\n\nWhy QLoRA: QLoRA makes fine-tuning more practical under limited compute by using 4-bit quantization and training lightweight LoRA adapter parameters while keeping the original base model weights frozen.\n\nTrainable Parameters: Only the LoRA adapter weights were updated during training. The base Gemma model weights remained frozen.\n\nTarget Modules: I applied LoRA to self_attn.q_proj and self_attn.v_proj so the model could adapt attention behavior for genre-conditioned generation.',
				},
				{
					title: 'Training Configuration',
					details:
						'Quantization Setup: The adapted model used 4-bit NF4 quantization with double quantization and bfloat16 compute.\n\nLoRA Setup: The LoRA rank was 16, LoRA alpha was 16, and LoRA dropout was 0.10.\n\nOptimization Setup: I used paged_adamw_32bit as the optimizer, a learning rate of 5e-5, batch size 1, and gradient accumulation steps of 4.\n\nTraining Constraint: This setup allowed the model to adapt to fantasy, romance, and science-fiction writing patterns while keeping memory usage manageable.',
				},
				{
					title: 'Baseline Comparison Design',
					details:
						'Systems Compared: I compared two systems: the original pretrained google/gemma-3-1b-it model without adaptation and the same model after QLoRA fine-tuning.\n\nFair Comparison Setup: Both systems used the same task definition, same held-out evaluation set, same prompt format, same tokenizer, same generation settings, same quantitative metrics, and same qualitative review process.\n\nPurpose: The comparison was designed to test whether QLoRA adaptation improved genre-conditioned story generation compared with the base pretrained model.',
				},
				{
					title: 'Quantitative Evaluation Results',
					details:
						'Metrics Used: I evaluated both systems using validation loss and perplexity on the same held-out evaluation set.\n\nBase Model Result: The base Gemma-3-1B-it model achieved a validation loss of 3.8268 and perplexity of 45.9134.\n\nQLoRA Model Result: The QLoRA-adapted model achieved a validation loss of 3.3188 and perplexity of 27.6261.\n\nImprovement: QLoRA adaptation reduced perplexity by approximately 39.8%, showing stronger token-level modeling performance on the genre-controlled evaluation set.',
				},
				{
					title: 'Qualitative Evaluation and LLM-as-Judge',
					details:
						'Review Criteria: I evaluated generated stories using genre fidelity, prompt relevance, coherence, ending quality, repetition, style quality, format following, and overall quality.\n\nJudge Model: I used llama-3.1-8b-instant through the Groq API as an LLM-as-judge evaluator for sample outputs.\n\nImportant Limitation: I treated the LLM judge as a supporting evaluation tool, not as the only source of judgment, because creative writing quality is subjective and sample-level judging can vary.',
				},
				{
					title: 'LLM-as-Judge Findings',
					details:
						'Base Model Score: On the small judged sample, the base model achieved an overall score of 3.767.\n\nQLoRA Model Score: The QLoRA-adapted model achieved an overall score of 3.000 on the same judged sample.\n\nInterpretation: These results showed that although QLoRA improved validation loss and perplexity, it did not consistently improve perceived creative-writing quality in the small qualitative sample. This highlighted an important lesson: lower token-level error does not automatically guarantee better narrative quality, style, or reader preference.',
				},
				{
					title: 'Streamlit Demo Application',
					details:
						'Interface Goal: I built a Streamlit application to make the model workflow usable and interactive instead of leaving it only as a notebook experiment.\n\nUser Flow: The app allows users to select a genre, enter a story prompt, generate a short story, inspect model outputs, and view the end-to-end workflow interactively.\n\nDemo Value: This turned the fine-tuned model into a practical prototype for controlled creative text generation.',
				},
				{
					title: 'Final Outcome and Learning',
					details:
						'Outcome: The project produced an end-to-end genre-controlled short story generation system using Gemma-3-1B-it, QLoRA adaptation, structured preprocessing, quantitative evaluation, qualitative review, and Streamlit deployment.\n\nMain Result: QLoRA improved validation loss from 3.8268 to 3.3188 and reduced perplexity from 45.9134 to 27.6261.\n\nKey Learning: The project showed that parameter-efficient fine-tuning can improve token-level performance under limited compute, but creative generation still requires careful qualitative evaluation because better perplexity does not always mean better perceived story quality.',
				},
			],
			SocialSharingHeading: '',
		},
	},
	{
		id: 2,
		title: 'MedPredicts: Context-Aware Hospital Readmission Forecasting',
		url: 'medpredicts-hospital-readmission-forecasting',
		githubUrl: 'https://github.com/Sreekaran1704/PDS_Final_Project',
		category: 'Data Science',
		type: 'Project',
		ProjectHeader: {
			title: 'MedPredicts: Hospital Readmission Forecasting',
			publishDate: 'Oct 2025 - Nov 2025',
			tags: 'Healthcare Analytics / Forecasting / RAG',
		},
		ProjectImages: [
			{
				id: 201,
				title: 'Hospital Readmission Analytics',
				img: '/images/web-project-2.jpg',
			},
			{
				id: 202,
				title: 'Clinical Reasoning Workflow',
				img: '/images/ui-project-2.jpg',
			},
			{
				id: 203,
				title: 'Healthcare Forecasting Dashboard',
				img: '/images/mobile-project-2.jpg',
			},
		],
		ProjectInfo: {
			ClientHeading: 'Project Type',
			CompanyInfo: [
				{
					id: 211,
					title: 'Association',
					details: 'University of Missouri-Kansas City',
				},
				{
					id: 215,
					title: 'Status',
					details: 'Academic prototype; clinical validation and real-world use are not documented in this portfolio',
				},
				{
					id: 212,
					title: 'Role',
					details: 'Data Scientist / Healthcare ML Developer',
				},
				{
					id: 213,
					title: 'Dataset',
					details: '100K+ diabetic hospital encounter records enriched with weather, PM2.5 air quality, and holiday context',
				},
				{
					id: 214,
					title: 'Problem Focus',
					details: 'Predicting 30-day readmission risk and translating risk scores into actionable follow-up plans',
				},
				{
					title: 'System Layer',
					details: 'XGBoost risk prediction with RAG-powered clinical reasoning using SentenceTransformer, FAISS, and Qwen-32B',
				},
			],
			ObjectivesHeading: 'Objective',
			ObjectivesDetails:
				'Built an academic prototype for context-aware 30-day hospital readmission prediction. The system enriches 100K+ diabetic hospital encounter records with weather, PM2.5 air quality, and holiday context, predicts patient readmission risk using XGBoost, assigns follow-up actions by risk tier, and uses a RAG-powered LLM reasoning layer to explain why each patient may be at risk. The project focuses on making readmission prediction more actionable, interpretable, and useful for care coordination and operational planning.',
			Technologies: [
				{
					title: 'Tools & Technologies',
					techs: [
						'Python',
						'Pandas',
						'XGBoost',
						'Data Cleaning',
						'Exploratory Analysis',
						'RAG',
						'Forecasting',
						'Clinical Reasoning',
					],
				},
			],
			ProjectDetailsHeading: 'Project Details',
			ProjectDetails: [
				{
					title: 'Problem and Project Goal',
					details:
						'Problem: Hospital readmission prediction is not only a classification problem. A patient may be flagged as high risk, but hospitals still need to understand why the patient is at risk and what type of follow-up action should happen next. Traditional predictive systems can identify risk, but they often miss the surrounding context that affects recovery, such as poor air quality, severe weather, holidays, delayed follow-ups, or care-access barriers.\n\nGoal: This project built a context-aware clinical decision-support system that predicts 30-day hospital readmission risk, explains the risk drivers behind each prediction, and converts model outputs into actionable follow-up recommendations for care teams.',
				},
				{
					title: 'Dataset and Contextual Enrichment',
					details:
						'Clinical Dataset: I used the Diabetes 130-US Hospitals dataset, which contains 100K+ diabetic patient hospital encounter records with demographic, admission, diagnosis, medication, lab, and utilization-related fields.\n\nContextual Data: To make the system more realistic, I enriched the clinical dataset with external context such as weather, PM2.5 air quality, and holiday indicators. These features were added because recovery and follow-up access can be affected by real-world conditions outside the hospital.\n\nPurpose: This enrichment helped the project move beyond purely clinical prediction and include environmental and operational signals that may influence readmission risk.',
				},
				{
					title: 'Data Cleaning and Filtering',
					details:
						'Clinical Filtering: I removed unrealistic or misleading cases, including expired or hospice-related patients marked as readmitted, because those records do not represent normal post-discharge readmission behavior.\n\nMissing and Unknown Values: I reviewed missing, unknown, and inconsistent categorical values across medical specialty, admission details, diagnosis information, and medication-related fields.\n\nInterpretability Focus: Categorical fields were encoded in a clinically interpretable way so the downstream model and explanation layer could support meaningful reasoning rather than only numerical prediction.',
				},
				{
					title: 'Feature Engineering',
					details:
						'Clinical Features: I used patient encounter information, medical specialty, admission details, discharge indicators, diagnosis-related fields, and medication variables to capture clinical risk patterns.\n\nUtilization Features: I included prior healthcare utilization signals such as emergency, outpatient, and inpatient visit history because these features can indicate patients with recurring care needs.\n\nDiabetes Stability Features: I numerically encoded max_glu_serum and A1Cresult and combined them into a stronger indicator of diabetic instability and readmission risk.\n\nContext Features: I added weather, PM2.5 air quality, holiday, and week-based signals to capture external conditions that may affect recovery, follow-up timing, and readmission probability.',
				},
				{
					title: 'Class Imbalance Handling',
					details:
						'Imbalance Problem: The dataset showed imbalance between readmitted and non-readmitted patients, which could make a model over-focus on the majority class.\n\nSMOTE Strategy: I applied SMOTE only on the training data to generate realistic minority-class samples and improve the model’s ability to learn readmission-risk patterns.\n\nEvaluation Integrity: The test set was kept separate from the oversampling process so model performance would be evaluated on untouched data rather than synthetic test examples.',
				},
				{
					title: 'Model Selection and Testing',
					details:
						'Models Compared: I tested multiple supervised classification models, including LDA, Logistic Regression, Decision Trees, Random Forest-style tree models, CatBoost, and XGBoost.\n\nSelection Criteria: I compared the models based on their ability to balance predictive performance, precision, recall, and practical usefulness for readmission-risk forecasting.\n\nFinal Model: XGBoost was selected because it provided the best practical balance between precision and recall, helping the system identify high-risk patients while controlling unnecessary false positives.',
				},
				{
					title: 'Risk Scoring and Patient Tiering',
					details:
						'Risk Probability: After training, the XGBoost model generated a readmission probability for each patient encounter.\n\nRisk Tiers: I converted model probabilities into actionable risk categories. Patients with probability greater than or equal to 0.6 were classified as High Risk, patients with probability greater than or equal to 0.3 were classified as Moderate Risk, and patients below 0.3 were classified as Low Risk.\n\nOperational Value: This made the model output easier for care teams to use because each risk score was translated into a clear intervention level instead of remaining as a raw probability.',
				},
				{
					title: 'Follow-Up Recommendation Logic',
					details:
						'High-Risk Patients: High-risk patients were assigned faster follow-up, typically within 2–5 days, with Doctor call or Home visit recommendations.\n\nModerate-Risk Patients: Moderate-risk patients were assigned Nurse call follow-up so care teams could check recovery status and reduce potential readmission triggers.\n\nLow-Risk Patients: Low-risk patients were assigned automated SMS or email follow-up within a longer window, allowing staff effort to be prioritized toward patients with greater risk.\n\nPurpose: This connected machine learning prediction with staffing and care coordination decisions.',
				},
				{
					title: 'RAG-Powered Reasoning Layer',
					details:
						'Why RAG: A readmission-risk score alone does not explain why a patient may be at risk. To make predictions more interpretable, I added a RAG-powered explanation layer.\n\nRetrieval System: The system used SentenceTransformer embeddings and FAISS to retrieve relevant clinical and contextual knowledge from a curated knowledge base, including clinical rules and environmental risk factors.\n\nLLM Reasoning: Retrieved context was passed to Qwen-32B, which generated a short human-readable explanation describing why the patient may be at risk.\n\nOutcome: This transformed the system from a black-box predictor into a more explainable clinical reasoning workflow.',
				},
				{
					title: 'System Architecture',
					details:
						'Pipeline Flow: The system starts with clinical and contextual feature preparation, passes the processed data into the XGBoost readmission-risk model, converts predicted probabilities into risk tiers, assigns follow-up methods, retrieves relevant evidence using RAG, and generates an explanation using an LLM.\n\nMain Components: The architecture combines structured clinical ML, contextual feature enrichment, risk-tier logic, FAISS-based retrieval, SentenceTransformer embeddings, and Qwen-32B reasoning.\n\nDesign Goal: The goal was to create a pipeline that supports prediction, explanation, and action rather than only returning a binary readmission label.',
				},
				{
					title: 'Evaluation and Model Interpretation',
					details:
						'Predictive Evaluation: The model was evaluated by comparing multiple classifiers and selecting the model that balanced prediction accuracy with precision and recall.\n\nOperational Evaluation: I also evaluated whether the outputs could be translated into useful follow-up actions, such as doctor calls, nurse calls, home visits, or automated messages.\n\nExplainability Evaluation: The RAG layer was assessed based on whether it could produce concise, understandable explanations connected to clinical and contextual risk factors.',
				},
				{
					title: 'Final Outcome',
					details:
						'Outcome: The final system predicts 30-day hospital readmission risk, classifies patients into high, moderate, and low risk tiers, recommends follow-up actions, and explains the reasoning behind each prediction.\n\nImpact: The project demonstrates how healthcare ML can become more useful when predictive modeling is combined with contextual intelligence, operational planning, and human-readable reasoning.\n\nKey Learning: A strong healthcare AI system should not stop at prediction. It should help users understand the risk, prioritize action, and make the output transparent enough for real decision-support workflows.',
				},
			],
			SocialSharingHeading: '',
		},
	},
	{
		id: 3,
		title: 'Vehicle Insurance Eligibility Prediction & MLOps Pipeline',
		url: 'vehicle-insurance-eligibility-mlops-pipeline',
		githubUrl: '#',
		category: 'MLOps',
		type: 'Project',
		ProjectHeader: {
			title: 'Vehicle Insurance Eligibility Prediction & MLOps Pipeline',
			publishDate: 'May 2025 - Jul 2025',
			tags: 'MLOps / FastAPI / AWS',
		},
		ProjectImages: [
			{
				id: 301,
				title: 'Vehicle Insurance Prediction',
				img: '/images/mobile-project-1.jpg',
			},
			{
				id: 302,
				title: 'MLOps Pipeline',
				img: '/images/web-project-1.jpg',
			},
			{
				id: 303,
				title: 'FastAPI Deployment',
				img: '/images/ui-project-1.jpg',
			},
		],
		ProjectInfo: {
			ClientHeading: 'Project Type',
			CompanyInfo: [
				{
					id: 311,
					title: 'Role',
					details: 'MLOps / Machine Learning Engineering',
				},
				{
					id: 312,
					title: 'Problem Focus',
					details: 'Predicting vehicle insurance eligibility using customer, vehicle, and claim-history data',
				},
				{
					id: 313,
					title: 'Deployment',
					details: 'FastAPI prediction service deployed on AWS EC2',
				},
				{
					id: 314,
					title: 'Workflow',
					details: 'End-to-end ML pipeline with DVC, model versioning, experiment tracking, and CI/CD automation',
				},
			],
			ObjectivesHeading: 'Objective',
			ObjectivesDetails:
				'Built an end-to-end MLOps pipeline to predict whether a client should be offered vehicle insurance based on personal details, vehicle attributes, and historical claim data. The project focused on turning a machine learning model into a reproducible production-style system by building data validation, preprocessing, model training, version control, API deployment, and CI/CD workflows. The final pipeline uses FastAPI for real-time predictions, DVC for data and model versioning, and AWS EC2 for cloud deployment.',
			Technologies: [
				{
					title: 'Tools & Technologies',
					techs: [
						'Python',
						'Pandas',
						'NumPy',
						'MongoDB',
						'DVC',
						'FastAPI',
						'AWS EC2',
						'AWS S3',
						'GitHub Actions',
					],
				},
			],
			ProjectDetailsHeading: 'Project Details',
			ProjectDetails: [
				{
					title: 'Problem and Project Goal',
					details:
						'Problem: Insurance eligibility decisions depend on multiple customer and vehicle risk signals, including demographic details, vehicle attributes, prior insurance behavior, and historical claim patterns. If these inputs are handled manually or inconsistently, eligibility decisions can become slow, difficult to reproduce, and hard to deploy as a reliable prediction service.\n\nGoal: This project built an end-to-end MLOps pipeline that predicts whether a client should be offered vehicle insurance and packages the model into a reproducible, deployable, and version-controlled machine learning system.',
				},
				{
					title: 'Dataset and Business Context',
					details:
						'Data Scope: The project used structured insurance-related data containing customer attributes, vehicle details, and historical claim information.\n\nBusiness Use Case: The model was designed to support insurance eligibility screening by estimating whether a client is likely to be eligible for a vehicle insurance offer.\n\nDecision Context: Instead of only building a notebook model, the project focused on creating a repeatable ML workflow that could support real-time prediction through an API.',
				},
				{
					title: 'Data Validation and Cleaning',
					details:
						'Validation: I added checks to verify input data quality before model training and prediction. This included reviewing missing values, incorrect data types, invalid categories, and inconsistent records.\n\nCleaning: I cleaned and standardized customer, vehicle, and claim-related fields so the downstream model could learn from consistent structured inputs.\n\nPurpose: This step ensured the pipeline was not dependent on manually cleaned files and could support a more reliable production-style workflow.',
				},
				{
					title: 'Feature Engineering and Preprocessing',
					details:
						'Feature Preparation: I transformed raw customer, vehicle, and claim-history fields into model-ready features.\n\nCategorical Handling: Categorical variables were encoded so the model could process fields such as vehicle type, customer category, or insurance-related attributes.\n\nNumerical Processing: Numerical fields were cleaned and prepared for training, including handling missing values and scaling or transformation where required.\n\nPipeline Design: The preprocessing logic was structured as part of the ML pipeline so the same transformations could be reused during both training and inference.',
				},
				{
					title: 'Model Training',
					details:
						'Training Task: The project was framed as a supervised classification problem where the model predicts whether a client should be offered vehicle insurance.\n\nModeling Workflow: I trained machine learning models using the prepared feature set and evaluated their performance on held-out data.\n\nSelection Focus: The goal was not only to build a model with strong predictive performance, but also to create a model artifact that could be versioned, loaded, and served through an API.',
				},
				{
					title: 'DVC and Model Versioning',
					details:
						'Why DVC: I used DVC to bring version control discipline to the machine learning workflow. This helped track data files, model artifacts, and pipeline outputs separately from regular source code.\n\nReproducibility: DVC made the workflow easier to reproduce by maintaining links between datasets, preprocessing outputs, trained models, and pipeline stages.\n\nMLOps Value: This ensured that model development was not just experimental, but organized in a way that supports repeatable training and controlled model updates.',
				},
				{
					title: 'API Development with FastAPI',
					details:
						'Prediction Service: I built a FastAPI application to serve the trained model as a real-time prediction API.\n\nInference Flow: The API accepts client and vehicle information, applies the required preprocessing steps, loads the trained model, and returns an insurance eligibility prediction.\n\nProduction Focus: This converted the project from a local ML experiment into a service-oriented application that can receive requests and return predictions programmatically.',
				},
				{
					title: 'Deployment on AWS EC2',
					details:
						'Cloud Deployment: I deployed the FastAPI application on an AWS EC2 instance so the model could be accessed as a running service.\n\nServer Setup: The deployment involved preparing the cloud environment, moving the application code and model artifacts, configuring runtime dependencies, and running the API service on the instance.\n\nOutcome: This demonstrated the end-to-end path from training a model locally to serving predictions through a cloud-hosted API.',
				},
				{
					title: 'CI/CD Workflow',
					details:
						'Automation Goal: I added CI/CD workflow practices to make the project easier to update, test, and redeploy.\n\nPipeline Focus: The workflow supported version-controlled code changes, model pipeline updates, and deployment automation steps.\n\nEngineering Value: This made the project closer to a real MLOps system where code, data, models, and deployment artifacts can be managed in a controlled lifecycle.',
				},
				{
					title: 'Final Outcome',
					details:
						'Outcome: The final project delivered a complete MLOps workflow for vehicle insurance eligibility prediction, including data preprocessing, model training, DVC-based versioning, FastAPI inference, and AWS EC2 deployment.\n\nKey Learning: The project demonstrated how machine learning work becomes more valuable when it is reproducible, deployable, and maintainable rather than limited to notebook-based experimentation.\n\nPractical Value: The system shows how insurance eligibility screening can be supported through a production-style ML pipeline that connects model development with real-time prediction infrastructure.',
				},
			],
			SocialSharingHeading: '',
		},
	},
	{
		id: 4,
		title: 'RecommenderX: Cloud-Based Movie Rating and Recommendation SaaS',
		url: 'recommenderx-cloud-movie-recommendation-saas',
		githubUrl: 'https://github.com/Sreekaran1704/recommenderx',
		category: 'Cloud Application',
		type: 'Project',
		ProjectHeader: {
			title: 'RecommenderX: Cloud-Based Movie Rating and Recommendation SaaS',
			publishDate: 'Mar 2025 - May 2025',
			tags: 'Django / Cloud / AI Recommendations',
		},
		ProjectImages: [
			{
				id: 401,
				title: 'RecommenderX Movie Platform',
				img: '/images/ui-project-2.jpg',
			},
			{
				id: 402,
				title: 'Movie Reviews and Ratings',
				img: '/images/web-project-2.jpg',
			},
			{
				id: 403,
				title: 'Cloud Movie SaaS',
				img: '/images/mobile-project-2.jpg',
			},
		],
		ProjectInfo: {
			ClientHeading: 'Project Type',
			CompanyInfo: [
				{
					id: 411,
					title: 'Association',
					details: 'University of Missouri-Kansas City',
				},
				{
					id: 412,
					title: 'Role',
					details: 'Full-Stack Data Product Developer / Cloud Application Developer',
				},
				{
					id: 413,
					title: 'Problem Focus',
					details: 'Personalized movie discovery using user ratings, watchlists, reviews, and AI-generated summaries',
				},
				{
					id: 414,
					title: 'Platform',
					details: 'Cloud-based SaaS movie recommendation system built with Django, PostgreSQL, Google Cloud, Railway, and Groq LLaMA',
				},
				{
					id: 415,
					title: 'Core Workflow',
					details: 'User authentication, movie browsing, ratings, reviews, watchlists, collaborative filtering recommendations, and AI-powered review summaries',
				},
			],
			ObjectivesHeading: 'Objective',
			ObjectivesDetails:
				'Built RecommenderX, a cloud-based movie recommendation SaaS that helps users discover relevant movies through personalized recommendations, watchlists, ratings, reviews, and AI-generated review summaries. The project combines Django, PostgreSQL, Google Cloud SQL, Google Cloud Storage, Clerk authentication, collaborative filtering, and Groq-hosted LLaMA 3 to deliver an end-to-end recommendation platform with user interaction, cloud persistence, and AI-assisted movie insights.',
			Technologies: [
				{
					title: 'Tools & Technologies',
					techs: [
						'Python',
						'Django',
						'PostgreSQL',
						'Cloud Deployment',
						'Authentication',
						'Google Cloud Storage',
						'Groq API',
						'LLaMA',
					],
				},
			],
			ProjectDetailsHeading: 'Project Details',
			ProjectDetails: [
				{
					title: 'Problem and Project Goal',
					details:
						'Problem: Movie platforms often contain large catalogs, but users still struggle to quickly find movies that match their interests. Browsing by title or genre alone does not fully capture user preferences, prior ratings, watchlist behavior, or review context.\n\nGoal: This project built a cloud-based movie recommendation SaaS that helps users browse movies, save watchlists, rate and review titles, receive personalized recommendations, and view concise AI-generated review summaries.',
				},
				{
					title: 'Platform Overview',
					details:
						'Application: RecommenderX is a Django-based SaaS platform for movie discovery and recommendation.\n\nPublic Access: Users can browse available movies without logging in, view posters, titles, genres, cast details, and movie metadata.\n\nAuthenticated Access: Logged-in users can rate movies, write reviews, manage personal watchlists, and receive personalized recommendations based on rating behavior.',
				},
				{
					title: 'Frontend and User Experience',
					details:
						'UI Layer: I built the interface using Django templates with a modern movie-platform style layout.\n\nMovie Browsing: The public-facing pages allow users to explore movie posters, titles, genres, and cast information.\n\nUser Interaction: Authenticated users can submit 1–5 star ratings, write text reviews, and add or remove movies from a personal watchlist.',
				},
				{
					title: 'Backend Architecture',
					details:
						'Framework: The backend was built with Django and Django REST Framework to support movie data management, user interaction workflows, recommendation logic, and API-style backend operations.\n\nCore Entities: The application manages movies, ratings, reviews, watchlist entries, users, and recommendation outputs.\n\nPurpose: The backend connects movie metadata, user behavior, and recommendation logic into a single reusable application workflow.',
				},
				{
					title: 'Authentication and User Management',
					details:
						'Authentication: I integrated Clerk.dev for user authentication so the application could support secure logged-in user workflows.\n\nAccess Control: Public users can browse movies, while authenticated users can perform personalized actions such as ratings, reviews, watchlist management, and recommendation viewing.\n\nUser Personalization: Authentication allowed user-specific activity to be stored and reused for personalized movie recommendations.',
				},
				{
					title: 'Database and Cloud Storage',
					details:
						'Database: I used Google Cloud SQL with PostgreSQL to store movie data, user ratings, reviews, watchlists, and application records.\n\nPoster Storage: I used Google Cloud Storage to store and serve movie poster assets.\n\nCloud Value: This separated structured application data from media assets and made the platform closer to a real cloud-hosted SaaS architecture.',
				},
				{
					title: 'Data Loading and Movie Catalog Setup',
					details:
						'Movie Data Pipeline: I created a workflow to load movie data from CSV into the PostgreSQL database using a Django management command.\n\nSetup Flow: After environment configuration and database migration, the movie catalog can be populated through the load_movies_csv command.\n\nReproducibility: This made the project easier to set up, rerun, and deploy across local and hosted environments.',
				},
				{
					title: 'Recommendation Logic',
					details:
						'Collaborative Filtering: I implemented personalized recommendations using a user-item rating matrix derived from user rating behavior.\n\nRecommendation Goal: The system recommends movies based on patterns in user ratings rather than only static genre filters.\n\nPersonalization: As users rate more movies, the recommendation layer can better reflect user preferences and improve the discovery experience.',
				},
				{
					title: 'AI-Powered Review Summaries',
					details:
						'AI Integration: I integrated Groq Cloud API with Meta LLaMA 3 to generate concise AI-powered review summaries for movie detail pages.\n\nInput Context: The AI review workflow uses movie metadata and available review context to produce a short, readable summary.\n\nUser Value: This gives users a faster way to understand the overall impression of a movie without reading multiple long reviews manually.',
				},
				{
					title: 'Deployment and Hosting',
					details:
						'Hosting: I deployed the application using Railway.\n\nEnvironment Management: The deployment uses environment variables for Clerk authentication keys, database connection settings, and Groq API access.\n\nCloud Architecture: The deployed system connects Django, Cloud SQL PostgreSQL, Google Cloud Storage, Clerk authentication, and Groq AI services into a working cloud application.',
				},
				{
					title: 'Reproducible Project Setup',
					details:
						'Local Setup: The project can be run locally by cloning the repository, creating a Python virtual environment, installing dependencies, applying Django migrations, loading the movie CSV data, and starting the Django development server.\n\nEnvironment Variables: The project uses environment variables such as CLERK_PUBLISHABLE_KEY, CLERK_SECRET_KEY, DATABASE_URL, and GROQ_API_KEY.\n\nPurpose: This setup makes the application reproducible across local development and cloud deployment environments.',
				},
				{
					title: 'Final Outcome',
					details:
						'Outcome: RecommenderX delivered an end-to-end cloud-based movie recommendation platform with public browsing, authenticated user interactions, watchlists, ratings, reviews, personalized recommendations, and AI-generated review summaries.\n\nPractical Value: The project demonstrates how recommendation systems become more useful when combined with user interaction data, cloud persistence, authentication, and AI-assisted content summarization.\n\nFuture Scope: Future improvements include trailer integration, OTT platform links, hybrid recommendation models, deep learning-based recommendations, and sentiment-aware feedback signals.',
				},
			],
			SocialSharingHeading: '',
		},
	},
	{
		id: 5,
		title: 'Student Success Prediction',
		url: 'student-success-prediction',
		githubUrl: 'https://github.com/Sreekaran1704/Student_Success_prediction',
		category: 'Data Analytics',
		type: 'Project',
		ProjectHeader: {
			title: 'Student Success Prediction',
			publishDate: 'Nov 2024 - Dec 2024',
			tags: 'Predictive Analytics / Feature Engineering',
		},
		ProjectImages: [
			{
				id: 501,
				title: 'Student Success Prediction',
				img: '/images/mobile-project-2.jpg',
			},
			{
				id: 502,
				title: 'Academic Performance Analysis',
				img: '/images/web-project-1.jpg',
			},
			{
				id: 503,
				title: 'Student Outcome Modeling',
				img: '/images/ui-project-1.jpg',
			},
		],
		ProjectInfo: {
			ClientHeading: 'Project Type',
			CompanyInfo: [
				{
					id: 511,
					title: 'Association',
					details: 'University of Missouri-Kansas City',
				},
				{
					id: 512,
					title: 'Role',
					details: 'Data Analyst / Machine Learning Developer',
				},
				{
					id: 513,
					title: 'Problem Focus',
					details: 'Predicting whether a student is likely to drop out, remain enrolled, or graduate',
				},
				{
					id: 514,
					title: 'Dataset',
					details: '4,424 student records reduced to 3,501 cleaned samples after preprocessing, feature engineering, and outlier handling',
				},
				{
					id: 515,
					title: 'Modeling Task',
					details: 'Multiclass classification using student demographic, academic, financial, and enrollment-related features',
				},
			],
			ObjectivesHeading: 'Objective',
			ObjectivesDetails:
				'Built a supervised machine learning project to predict student academic outcomes across dropout, enrolled, and graduate categories. The project focused on transforming raw student records into a clean modeling dataset by handling missing values, removing outliers, engineering categorical features, analyzing academic and financial risk patterns, and comparing multiple classification models. Logistic Regression was selected as the best-performing model based on testing accuracy and F1-score, while LDA and pruned Decision Tree models were also analyzed for interpretability and comparison.',
			Technologies: [
				{
					title: 'Tools & Technologies',
					techs: [
						'Python',
						'Data Analysis',
						'Feature Engineering',
						'Exploratory Data Analysis',
						'Predictive Modeling',
						'Model Evaluation',
					],
				},
			],
			ProjectDetailsHeading: 'Project Details',
			ProjectDetails: [
				{
					title: 'Problem and Project Goal',
					details:
						'Problem: Educational institutions need to identify students who may be at risk of dropping out before the outcome becomes final. Student success is influenced by academic background, course selection, tuition status, debt, scholarship status, demographic factors, parental background, and semester-level performance.\n\nGoal: This project built a supervised learning workflow to predict whether a student would drop out, remain enrolled, or graduate, helping demonstrate how academic and administrative data can support early student-risk identification.',
				},
				{
					title: 'Dataset Overview',
					details:
						'Initial Dataset: The original dataset contained 4,424 student records with 37 features.\n\nFinal Modeling Dataset: After data cleaning, feature engineering, null handling, and outlier treatment, the final dataset used for model building contained 3,501 samples and 26 features.\n\nTarget Variable: The classification target was the student outcome category: dropout, enrolled, or graduate.',
				},
				{
					title: 'Missing Value Handling',
					details:
						'Null Value Review: I identified missing values across columns such as Application order, Course, Day_class, Previous qualification, Previous qualification grade, Nationality, parental qualification, parental occupation, Admission grade, Displaced, Educational special needs, Debtor, Tuition fees up to date, Gender, Scholarship holder, and Target.\n\nHandling Strategy: Since the total number of missing values was small compared with the overall dataset size, I dropped rows with null values. For continuous variables such as Previous qualification grade and Admission grade, I reviewed their importance before final cleaning because they could contribute to student outcome prediction.',
				},
				{
					title: 'Outlier Detection and Treatment',
					details:
						'Outlier Analysis: I used box plots and value-count analysis to inspect unusual distributions and detect outliers across selected numerical and categorical features.\n\nIQR Method: I removed outliers using the Interquartile Range method where appropriate, reducing noise and improving the quality of the modeling dataset.\n\nResult: This preprocessing helped reduce the dataset from 4,424 records to 3,501 cleaner modeling samples.',
				},
				{
					title: 'Exploratory Data Analysis',
					details:
						'Course Patterns: I observed that many students were enrolled in Health and Social courses such as nursing-related programs, while students in Basic Education-related courses showed a higher tendency to drop out.\n\nFinancial Indicators: Students without debt and students with tuition fees up to date were more likely to complete and graduate. Scholarship-holder patterns were also reviewed because scholarship status showed differences in dropout behavior compared with other groups.\n\nGender and Outcome Patterns: I analyzed dropout and graduation distributions across gender to understand whether outcome rates differed between male and female students.',
				},
				{
					title: 'Correlation and Relationship Analysis',
					details:
						'Academic Progress Signals: There was a strong positive correlation between credited and approved curricular units in both semesters. The first-semester correlation was approximately 0.76, while the second-semester correlation increased to approximately 0.85, indicating that students credited for course units were highly likely to receive approval for those units.\n\nDemographic Patterns: Age showed a negative relationship with day-class enrollment, suggesting that older students were more likely to take evening classes and may also have different displacement patterns.\n\nFamily Background: Parental education levels showed a positive correlation of approximately 0.57, and parental occupations showed a positive correlation around 0.49, suggesting partial alignment in family education and occupational background.',
				},
				{
					title: 'Feature Engineering and Encoding',
					details:
						'Categorical Transformation: I converted categorical features such as Nationality, Application mode, Course, and other grouped variables into model-ready encoded features.\n\nOne-Hot Encoding: One-hot encoding was used to improve model compatibility and help categorical variables contribute more effectively to classification.\n\nFeature Reduction: After cleaning, grouping, encoding, and feature restructuring, the dataset was reduced from 37 original features to 26 final modeling features.',
				},
				{
					title: 'Model Development',
					details:
						'Models Tested: I trained and compared Linear Discriminant Analysis, Logistic Regression, K-Nearest Neighbors, Decision Tree, and pruned Decision Tree models.\n\nLDA Setup: I used the LSQR solver for LDA because it is numerically stable and suitable for high-dimensional data created through one-hot encoding.\n\nLogistic Regression Setup: I set max_iter to 1000 to give the model enough iterations to converge on the transformed dataset.\n\nKNN Setup: I selected the K value based on the value that produced the highest testing accuracy during model tuning.\n\nDecision Tree Setup: I used the Gini criterion because it is computationally efficient and suitable for larger structured datasets.',
				},
				{
					title: 'Performance Evaluation',
					details:
						'Training Accuracy: The Decision Tree model achieved the highest training accuracy, followed by Logistic Regression and the pruned Decision Tree model.\n\nTesting Accuracy: Logistic Regression achieved the highest testing accuracy, followed by LDA.\n\nF1-Score: Logistic Regression also achieved the highest F1-score, showing the best balance between precision and recall across the student outcome classes.',
				},
				{
					title: 'Model Interpretation',
					details:
						'Best Model Selection: Logistic Regression was selected as the best model because it achieved the highest testing accuracy, strongest F1-score, and relatively strong training performance.\n\nLDA Insights: LDA also performed well, and confusion matrix analysis showed that it produced a high number of correct predictions compared with other interpretable models such as the pruned Decision Tree.\n\nImportant Features: One-hot encoded features from Nationality, Application mode, and Course contributed strongly to LDA performance, showing that categorical restructuring helped improve class separability.',
				},
				{
					title: 'Final Outcome',
					details:
						'Outcome: The project successfully developed a supervised learning workflow to classify students into dropout, enrolled, or graduate categories.\n\nModel Result: Logistic Regression was selected as the best-performing model based on test accuracy and F1-score.\n\nPractical Value: The project shows how student demographic, academic, financial, and enrollment data can be transformed into a predictive workflow that supports early identification of students who may need additional academic or financial support.',
				},
			],
			SocialSharingHeading: '',
		},
	},
];
