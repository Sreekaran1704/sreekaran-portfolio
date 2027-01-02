import { Bars } from '../../../components/projects/LightCharts';
import { Fold, Ideas, Lines, LongStory, Part, Pictures, Points, Table } from '../../../components/projects/LightStory';
import { storyProps } from '../../../lib/lightStory';

const shot = (name, alt, caption) => [`/images/dialhack/${name}.jpg`, alt, caption, 1600, 1112];

// The standard order for a product case study. Facts are from data/projectsData.js and the Dial-Hack repo.
export default function DialLong({ story, board }) {
	return (
		<LongStory
			story={story}
			title="DialHack: The Full Case Study"
			description="How I measured what the dial on my earbuds case really sends, and designed a Mac app around its limits."
			intro="The full case study: how a volume dial on an earbuds case became a control for my Mac. About three minutes to read."
			opening={<Bars title="Spin it fast and it loses clicks" note="Six quick spins of 7 clicks. How many steps the Mac received." most={7} rows={[['First spin', 4, '4 of 7'], ['Second', 3, '3 of 7'], ['Third', 1, '1 of 7'], ['Fourth', 5, '5 of 7'], ['Fifth', 7, '7 of 7', true], ['Sixth', 6, '6 of 7']]} />}
		>
			<Part title="Overview">
				<Points list={[
					['The problem', 'My earbuds case has a dial that’s lovely to turn. All it does is change the volume.'],
					['The solution', 'A Mac app that listens to the dial and turns each click into something else.'],
					['The result', 'A free app with five jobs for the dial. It also keeps a private log of how I fidget.'],
				]} />
			</Part>

			<Part title="The problem">
				<p>I fidget. The Smart Dial on my CMF Buds Pro 2 case is perfect for it. But to a computer, it only knows two words: louder and quieter.</p>
				<p>Could the same small dial scroll a page, move through a video or run a shortcut?</p>
			</Part>

			<Part title="Measuring the dial">
				<p>Before I designed anything, I wrote a small tool to see what the dial really sends over Bluetooth. Three answers shaped the whole app.</p>
				<Table head={['I tried', 'What reached the Mac', 'So']} rows={[
					['Turning slowly, 20 clicks', 'All 20. One click is exactly one step of volume.', 'I can trust a slow turn'],
					['One press, and two presses', '5 of 5 each', 'I have two buttons'],
					['A long press', '0 of 10', 'I can’t use it at all'],
				]} />
				<p>Spin it fast and it loses clicks. In six quick spins of 7 clicks, only one arrived whole.</p>
				<p>Two changes never arrived less than about 300 milliseconds apart. That makes three steps a second the top speed.</p>
			</Part>

			<Part title="Designing around the limits">
				<Points across={2} list={[
					['Press twice, then turn', 'Two presses were all I had. Putting a turn after them makes a third control, and that’s how you change modes.'],
					['Give people time', 'I first allowed half a second to start turning. In real use it took 0.8 to 1.2 seconds, so now it waits 1.2.'],
				]} />
				<Fold title="Putting the volume back">
					<p>Every click still changes the volume, so the app has to put it back. If it does that after each click, a fast spin of about 10 clicks shrinks to 1 or 2. If it waits until the dial stops, no clicks are lost, but you hear the volume drift.</p>
					<p>There’s no right answer, so it’s a setting, and the app explains the trade-off.</p>
				</Fold>
				<Fold title="How it listens">
					<Lines list={[['Turning:', 'volume changes from CoreAudio. Louder is one way, quieter the other.'], ['Pressing:', 'the Mac’s media controls, through MPRemoteCommandCenter.'], ['Written in:', 'Swift and SwiftUI.']]} />
				</Fold>
			</Part>

			<Part title="The app">
				<p>It lives in the menu bar and looks like a page from a comic.</p>
				<Table head={['Mode', 'What the dial does']} rows={[
					['Scroll', 'Moves the page'], ['Scrub', 'Moves through a video. Press to play or pause.'], ['Combo Lock', 'Turns into a combination lock'], ['Macros', 'Runs a shortcut, opens an app or runs a script'], ['Passthrough', 'Goes back to being a volume dial'],
				]} />
				<Pictures across={3} list={[
					shot('dial-light', 'The Dial page: the current mode, a live dial face and a status report', 'The dial, live on screen.'),
					shot('focus-dark', 'The Focus Timer, in the dark theme', 'A focus timer you set by turning.'),
					shot('insights-light', 'The Insights page: turns per minute, with restless stretches marked in red', 'How restless I was, and when.'),
				]} />
				<p className="note">The screenshots use demo data.</p>
			</Part>

			<Part title="What my fidgeting says">
				<p>I’m a data person, so it logs every turn and press. Everything stays on the Mac, and the app makes no network calls.</p>
				<Fold title="How it reads the log">
					<Lines list={[
						['Store:', 'a local Python pipeline moves the log into DuckDB.'],
						['Measure:', 'turns per minute, how often I change direction, bursts and the time between them.'],
						['Sort:', 'KMeans groups the kinds of fidgeting, and IsolationForest flags unusually restless stretches.'],
						['Check itself:', 'its guess about my focus only appears when it beats always guessing the most common answer.'],
					]} />
				</Fold>
				<Ideas board={board} />
			</Part>

			<Part title="Limits">
				<Lines list={[
					['It isn’t fast.', 'About three steps a second is all the dial can send.'],
					['If another app is playing, it takes the presses.', 'Turning still works.'],
					['It needs a newer Mac.', 'macOS 14 or later, with Apple silicon. Not Intel.'],
					['Your Mac will show a warning.', 'The app isn’t notarized by Apple.'],
				]} />
			</Part>
		</LongStory>
	);
}

export const getStaticProps = storyProps('dialhack-cmf-buds-dial');
