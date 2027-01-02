import { Fold, Ideas, Lines, LongStory, Part, Pictures, Points, Quote, Table } from '../../../components/projects/LightStory';
import { storyProps } from '../../../lib/lightStory';

const shot = (name, alt, caption, width = 1000, height = 697) => [`/images/connect-head/${name}`, alt, caption, width, height];

// The standard order for a product design case study. Facts are from data/projectsData.js and the Connect-Head repo.
export default function ConnectLong({ story, board }) {
	return (
		<LongStory
			story={story}
			title="Connect Head: The Full Case Study"
			description="How I designed my own Mac and Android apps for my Sony headphones, and taught the two to share one connection."
			intro="The full case study: how a slow app and a bad day became two apps that share one pair of headphones. About four minutes to read."
			opening={<Pictures across={1} sizes="(max-width: 760px) 90vw, 64vw" list={[shot('mac-overview-light.jpg', 'Connect Head on the Mac: the headphones inside a ring of ticks that shows the battery, with sound controls beside them', 'The Mac app.', 1400, 1026)]} />}
		>
			<Part title="Overview">
				<Points list={[
					['The problem', 'Sony’s app for my headphones was slow to connect and clunky to use.'],
					['The solution', 'My own app, for Mac and Android, with what I check most on the first screen.'],
					['The result', 'Free and out for both. I use it every day. I don’t know how many others do.'],
				]} />
				<p><a href="#demo">Try both apps here, no headphones needed</a></p>
			</Part>

			<Part title="The problem">
				<p>I’d just been turned down for a job, after every round of interviews. To cool off, I put on some rock and opened Sony’s app to turn up the bass. I sat there waiting for it to connect, and got annoyed all over again.</p>
				<Quote>So I gave the frustration a job.</Quote>
				<Fold title="My role">
					<p>I designed the apps and made every call, then built them with an AI coding assistant, Claude Code, from those designs. The first one was ready in two days, November 2 to 3, 2026.</p>
				</Fold>
			</Part>

			<Part title="What stood in the way">
				<Points across={2} list={[
					['Nobody says how they talk', 'Sony doesn’t publish how its app speaks to the headphones. An open-source project, Gadgetbridge, had already worked it out. I built on that, and it saved weeks.'],
					['They take orders from one app', 'The headphones listen to one app at a time. So my Mac app and my phone app kept kicking each other off.'],
				]} />
				<Fold title="How it talks to the headphones">
					<Lines list={[
						['The channel:', 'Bluetooth RFCOMM, with a start byte, an end byte, escaping and a checksum on each message.'],
						['One at a time:', 'each request waits for the headphones to say they got it.'],
						['A quirk:', 'the ULT WEAR adds an extra byte to equalizer messages. The apps spot it.'],
					]} />
				</Fold>
			</Part>

			<Part title="Two apps, one seat">
				<p>I could have written “use one at a time” and moved on. I wanted both. So they stopped fighting for the seat and learned to share it.</p>
				<ol>
					<li><b>The phone asks the Mac.</b> The Mac is the friend already holding the headphones. The phone just tells the friend what to do.</li>
					<li><b>No Mac around? The phone does it itself,</b> and hands the headphones back when you leave.</li>
					<li><b>It looks before it grabs.</b> It used to connect first, and then the two passed the headphones back and forth. Now it waits up to two and a half seconds for the Mac.</li>
				</ol>
				<Fold title="Who’s allowed to ask">
					<p>A request through the Mac must carry the headphones’ Bluetooth address, which only devices paired with them know. The two find each other on your own network.</p>
				</Fold>
			</Part>

			<Part title="The design">
				<Pictures across={3} list={[
					shot('phone-battery.webp', 'Connect Head on Android: a ring of ticks around the headphones, and the battery at 45%', 'Battery comes first. It’s what you check most, so I cut three tiles to one.'),
					shot('phone-sound.webp', 'The sound page, with noise canceling, ambient sound and off', 'Only switches that work. A dead switch is worse than no switch.'),
					shot('phone-equalizer.webp', 'The equalizer page, with its presets', 'Hold, then drag. Twice, I’d changed my own sound just by scrolling past.'),
				]} />
				<Fold title="What I threw away">
					<Lines list={[
						['Four app icons.', 'One looked like clip art. One looked cheap. The fifth is my own headphones, with a silver edge.'],
						['The 3D headphones.', 'I tried twice, and both looked bad. I picked a drawing, because a photo would fight with a page made of type.'],
						['Everything that glowed.', 'The early screens looked like every other AI-made app. Paper and ink looked like mine.'],
					]} />
				</Fold>
				<Ideas board={board} />
			</Part>

			<Part title="What I listen to">
				<p>I’m a data person, so it also keeps count: when I listen, what I play and how loud. It’s kept on your device for 120 days and sent nowhere.</p>
				<Pictures across={1} list={[shot('mac-listening.webp', 'The Listening page on the Mac: listening time, the most played artist, the average volume and bars for each day', 'The Listening page, showing sample music.', 1035, 900)]} />
			</Part>

			<Part title="How it’s built">
				<p>I made the two separately, not from one shared kit. They need Bluetooth, the menu bar and media controls, and those are much easier to reach that way.</p>
				<Table head={['', 'Mac', 'Android']} rows={[
					['Written in', 'Swift and SwiftUI', 'Kotlin and Jetpack Compose'], ['Download', '2.2 MB', '2 MB, down from 18.6'], ['Needs', 'macOS 14 or later', 'Android 10 or later'],
				]} />
				<Fold title="Everything the apps do">
					<Lines list={[
						['Sound:', 'noise canceling, ambient sound with its level and focus on voice, or off.'],
						['Equalizer:', 'every preset, Clear Bass and five bands.'],
						['Now playing:', 'Apple Music, Spotify and YouTube on the Mac, and any media app on Android.'],
						['Devices:', 'see what’s paired, connect or disconnect it, and move the sound to another one.'],
						['Settings:', 'DSEE, LDAC, multipoint, voice guidance, auto power off, pause when taken off and more.'],
						['Only on the Mac:', 'battery in the menu bar, alerts at 20% and 10%, and open at login.'],
					]} />
				</Fold>
				<Fold title="Who I owe">
					<p><a href="https://codeberg.org/Freeyourgadget/Gadgetbridge" target="_blank" rel="noopener noreferrer">Gadgetbridge</a> worked out the headphones’ messages, and <a href="https://github.com/mos9527/sonyheadphonesclient" target="_blank" rel="noopener noreferrer">SonyHeadphonesClient</a> documented switching between devices. Connect Head is open source under AGPL-3.0. “Sony” and “ULT WEAR” are Sony’s trademarks.</p>
				</Fold>
			</Part>

			<Part title="Limits">
				<Lines list={[
					['It fits one pair of headphones.', 'I built it for the ULT WEAR. I haven’t tried other Sony models.'],
					['Your Mac will show a warning.', 'I haven’t paid for Apple’s developer account. Choose “Open Anyway” the first time, and it opens.'],
					['The phone app has a scrolling bug.', 'The first screen can stick right after it opens. I’ve fixed it, but that version isn’t out yet.'],
				]} />
				<p>Solving the shared seat is what made two apps feel like one.</p>
			</Part>
		</LongStory>
	);
}

export const getStaticProps = storyProps('connect-head-sony-ult-wear');
