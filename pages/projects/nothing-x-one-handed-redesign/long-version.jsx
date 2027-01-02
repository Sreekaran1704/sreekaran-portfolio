import Link from 'next/link';
import { Fold, Ideas, Lines, LongStory, Part, Pictures, Points, Quote, Table } from '../../../components/projects/LightStory';
import { storyProps } from '../../../lib/lightStory';

const shot = (name, alt, caption) => [`/images/nothing-x/${name}.webp`, alt, caption, 780, 1718];
const pair = (key, name) => [shot(`before-${key}`, `${name} in the current Nothing X app`, 'Their app'), shot(`after-${key}`, `${name} in my redesign`, 'My redesign')];
const Pair = ({ k, name, children }) => <><h3>{name}</h3><p>{children}</p><Pictures list={pair(k, name)} /></>;

// The standard order for a UX case study. Every picture is a real screen from my phone, or my redesign.
export default function NothingLong({ story, board }) {
	return (
		<LongStory
			story={story}
			title="Nothing X, Redesigned for One Thumb: The Full UX Case Study"
			description="Every screen of my Nothing X redesign beside the current app, with the reason for each change, how I made it, and what I can’t say yet. An unofficial concept."
			intro="The full UX case study: 12 screens, the rule behind them, and the reason for each change. I don’t work for Nothing, and this isn’t in their app. About three minutes to read."
			opening={<Pictures list={pair('home', 'Home')} sizes="(max-width: 760px) 45vw, 30vw" />}
		>
			<Part title="Overview">
				<Points list={[
					['The problem', 'I use the app that runs my earbuds with one hand. The buttons I tap most sit in the top corners.'],
					['The solution', 'One bar at the bottom, where a thumb already rests, and 12 screens reworked around it.'],
					['The result', 'A concept you can press. Nobody else has tested it yet, so I can’t say it works for anyone but me.'],
				]} />
			</Part>

			<Part title="The problem">
				<p>Nothing X is the app I open most. I’m usually holding something else, so it’s one hand almost every time. My devices, Add device and Account sit in the top corners, and every tap there means shuffling my grip.</p>
				<Quote>How might someone do everything they do daily in this app without moving their grip?</Quote>
				<Fold title="Why I made this">
					<p>One morning, while brushing my teeth, I opened my bank app and saw I had about 30 days left before I’d be broke. Sending one more application into the void wasn’t working. So I tried something louder: pick a company, study one of its products, and show what I’d change.</p>
					<p>I started with the app I use the most. You don’t have to imagine the frustrations when you’ve felt every one of them.</p>
				</Fold>
			</Part>

			<Part title="Research">
				<Points across={2} list={[
					['I looked', 'I took screenshots of every screen on my own phone, with my CMF Buds Pro 2, and marked what my thumb couldn’t reach.'],
					['I listened', 'I read the app’s Play Store reviews. A better equalizer was the request that kept coming back.'],
				]} />
				<p>It’s a small base: one phone, one hand, and public reviews. I didn’t interview anyone.</p>
			</Part>

			<Part title="One rule for every screen">
				<Quote>If I use it every day, my thumb reaches it without moving my grip.</Quote>
				<Points list={[
					['The top is for looking', 'Eyes don’t get tired from reaching. The earbuds and their battery can sit up there.'],
					['The bottom is for tapping', 'That’s where a thumb already rests, so nothing has to stretch.'],
					['It still looks like Nothing', 'The dots, the dark cards and the serif titles stayed. I wanted it easier to hold, not someone else’s app.'],
				]} />
				<Fold title="Three small rules I kept">
					<Lines list={[['One red.', 'It marks what’s selected, or the one main action on a page.'], ['One place for Back.', 'Always at the bottom, never in a top corner.'], ['One home for each thing.', 'Nothing shows up in two places.']]} />
				</Fold>
			</Part>

			<Part title="The redesign">
				<p>Four screens carry most of it. Press a picture to see it larger.</p>
				<Pictures across={2} list={[
					shot('after-home', 'Home in my redesign, with one bar at the bottom', 'Home. Three buttons came down into one bar.'),
					shot('after-eq', 'The equalizer in my redesign, with sliders', 'Equalizer. Sliders look like you can drag them.'),
					shot('after-pair', 'The pairing guide in my redesign, sorted by type', 'Pairing guide. Sorted by type, with search near the thumb.'),
					shot('new-tray', 'A tray of product photos above the bottom bar', 'My devices, new. A photo is quicker to spot than a name.'),
				]} />
				<Fold title="The home page, before and after">
					<Pair k="audio" name="Home, scrolled">The bar stays at the bottom as the page moves.</Pair>
					<Pair k="device" name="Home, at the end">The Device Settings and About tiles are gone. Both answer the same question, so they became one Settings tab.</Pair>
				</Fold>
				<Fold title="Settings and controls, before and after">
					<Pair k="settings" name="Settings">Firmware update was in two places. Now it’s only here, at the top, because it’s the row that changes.</Pair>
					<Pair k="about" name="About">It’s now a row inside Settings. Back came down to the bar.</Pair>
					<Pair k="controls" name="Controls">Back came down. Reset stayed in the top corner, on purpose.</Pair>
				</Fold>
				<Fold title="Sound, before and after">
					<Pair k="eq" name="Equalizer">A round dial hides what it’s doing. A slider shows the change as you make it.</Pair>
					<Pair k="presets" name="Presets">The ready-made sounds open as large keys near the thumb.</Pair>
					<Pair k="ub" name="Ultra Bass">This one already worked with one hand. I wanted it to be fun, so it has five big keys, and the earbuds pulse harder at every level.</Pair>
				</Fold>
				<Fold title="Adding a device and your page, before and after">
					<Pair k="add" name="Add device">Back and the two buttons moved within reach.</Pair>
					<Pair k="pair" name="Pairing guide">The products look alike, so finding mine took a lot of scrolling. Now they’re sorted.</Pair>
					<Pair k="profile" name="My page">Back came down to the bar. The rest stayed the same.</Pair>
				</Fold>
				<p><a href="#demo">Try both versions with your thumb</a></p>
			</Part>

			<Part title="The button I left out of reach">
				<p><b>Reset</b> wipes every gesture I’ve set up. A stray thumb shouldn’t be able to do that, so it stayed at the top. <b>Back</b> is what I press more than anything else on a page, so it came all the way down.</p>
				<p>Good design makes the right things easy, and the risky things a little hard.</p>
				<Fold title="The design ideas behind it">
					<Table head={['Idea', 'What it means', 'Where I used it']} rows={[
						['Fitts’s law', 'Closer and bigger targets are faster to hit', 'The buttons came down'],
						['Jakob’s law', 'People expect an app to work like the ones they already use', 'A bottom bar'],
						['Hick’s law', 'More choices take longer', 'Two buttons became one'],
						['Recognition over recall', 'Seeing is easier than remembering', 'The tray has photos'],
						['Chunking', 'A few groups beat one long list', 'Products are sorted by type'],
						['Affordance', 'A thing should show you how to use it', 'The equalizer has sliders'],
						['Error prevention', 'Stopping a mistake beats explaining it', 'Reset stayed up'],
					]} />
				</Fold>
				<Ideas board={board} />
			</Part>

			<Part title="Limits and what’s next">
				<Lines list={[
					['Nobody else has tested it.', 'It fixes my own frustration. I don’t know yet if it fixes yours.'],
					['It’s a concept, not an app.', 'I drew it on a Claude Design canvas, from screenshots of my own phone.'],
					['Some tiles can still end up high.', 'Scroll to the end of the home screen, and Ultra Bass and Equalizer sit near the top. I’d fix that first.'],
				]} />
				<p>Then I’d watch a few people use both versions with one hand, and count how often they shift their grip. That’s the number this redesign is trying to bring down.</p>
				<p>If anyone at Nothing thinks I could add something to one of your teams, <Link href="/#contact">I’d love to talk</Link>.</p>
			</Part>
		</LongStory>
	);
}

export const getStaticProps = storyProps('nothing-x-one-handed-redesign');
