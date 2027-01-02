import PagesMetaHead from '../../../components/PagesMetaHead';
import { Links, Part, Report, Screens, Table } from '../../../components/projects/Report';
import { caseStudies } from '../../../data/caseStudies';

const story = '/projects/nothing-x-one-handed-redesign';
const pair = (key, title, line) => ({
	title,
	line,
	shots: [['Their app', `/images/nothing-x/before-${key}.webp`, `${title} in the current Nothing X app`], ['My redesign', `/images/nothing-x/after-${key}.webp`, `${title} in my redesign`]],
});
const verdicts = { kept: 'Kept', changed: 'Changed', cut: 'Cut' };

// Everything behind the short story, on one plain page.
export default function AllScreens() {
	return (
		<>
			<PagesMetaHead
				title="All 12 Screens, and How I Made Them | Nothing X, Redesigned"
				description="Every screen of my Nothing X redesign beside the current app, with the reason for each change, how I made it, and what I can’t say yet. An unofficial concept."
				keywords="UX design, one-handed use, interaction design, mobile navigation, Nothing X, redesign concept"
				image="/og/nothing-x.png"
				imageAlt="Nothing X, redesigned for one hand. The home screen before and after, with the buttons moved to the bottom."
			/>

			<Report
				title="Nothing X, redesigned for one thumb"
				intro="My own concept, December 2026. I don’t work for Nothing, and this isn’t in their app. About 5 minutes to read."
				back={story}
			>
				<Part title="Summary">
					<p><b>Problem.</b> Nothing X runs my earbuds. I use it with one hand almost every time, and the buttons I tap most sat in the top corners.</p>
					<p><b>What I did.</b> I set one rule: if I use it every day, my thumb reaches it without moving my grip. Then I reworked 12 screens around it, and added one new one.</p>
					<p><b>What I can’t say yet.</b> That it works for anyone else. Nobody else has tested it.</p>
				</Part>

				<Part title="1. Why I made this">
					<p>One morning, while brushing my teeth, I opened my bank app to pay my credit card bill, and saw I had about 30 days left before I’d be broke. Sending one more application into the void wasn’t working. So I tried something louder: pick a company, study one of its products, and show what I would change.</p>
					<p>I started with the app I use the most. You don’t have to imagine the frustrations when you’ve already felt every one of them.</p>
				</Part>

				<Part title="2. One rule for every screen">
					<ul>
						<li><b>The top is for looking.</b> Eyes don’t get tired from reaching. The earbuds and their battery can sit up there.</li>
						<li><b>The bottom is for tapping.</b> That’s where a thumb already rests, so nothing has to stretch.</li>
						<li><b>It still looks like Nothing.</b> I wanted it easier to hold, not to turn it into someone else’s app. The dots, the dark cards and the serif titles stayed.</li>
					</ul>
				</Part>

				<Part title="3. All 12 screens">
					<p>Their app is on the left. Mine is on the right.</p>
					<Screens items={[
						pair('home', 'Home', 'My devices, Add device and Account came down from the top corners into one bar.'),
						pair('audio', 'Home, scrolled', 'The bar stays at the bottom as the page moves.'),
						pair('device', 'Home, at the end', 'The Device Settings and About tiles are gone. Both answer the same question, so they became one Settings tab in the bar.'),
						pair('settings', 'Settings', 'Firmware update was in two places. Now it’s only here, at the top, because it’s the row that changes.'),
						pair('about', 'About', 'It’s now a row inside Settings. Back came down to the bar.'),
						pair('controls', 'Controls', 'Back came down. Reset stayed in the top corner, on purpose.'),
						pair('add', 'Add device', 'Back and the two buttons moved within reach.'),
						pair('pair', 'Pairing guide', 'The products look alike, so finding mine took a lot of scrolling. Now they’re sorted by type, with search near the thumb.'),
						pair('eq', 'Equaliser', 'A better equaliser kept coming up in the Play Store reviews. A round dial hides what it’s doing. A slider looks like you can drag it, and the display shows the change.'),
						pair('presets', 'Presets', 'The ready-made sounds open as large keys near the thumb.'),
						pair('ub', 'Ultra Bass', 'This one already worked with one hand. I just wanted it to be fun, so it has five big keys, and the earbuds pulse harder at every level.'),
						pair('profile', 'My page', 'Back came down to the bar. The rest stayed the same.'),
						{
							title: 'My devices, a new screen',
							line: 'A photo is quicker to spot than a name. One tap shows their photos. Two taps jump to the next one.',
							shots: [['New', '/images/nothing-x/new-tray.webp', 'A tray of product photos above the bottom bar']],
						},
					]} />
				</Part>

				<Part title="4. The button I left out of reach">
					<p><b>Reset</b> wipes every gesture I’ve set up. A stray thumb shouldn’t be able to do that, so it stayed at the top.</p>
					<p><b>Back</b> is what I press more than anything else on a page. So it came all the way down.</p>
					<p>Good design makes the right things easy, and the risky things a little hard.</p>
				</Part>

				<Part title="5. How I made it">
					<ol>
						<li><b>Looked.</b> I took screenshots of every screen on my own phone, with my CMF Buds Pro 2.</li>
						<li><b>Listened.</b> I read the app’s Play Store reviews. A better equaliser was the request that kept coming back.</li>
						<li><b>Drew.</b> I redesigned the screens on a Claude Design canvas. The idea, the review reading and the redesign were all mine.</li>
					</ol>
				</Part>

				<Part title="6. Small rules I kept">
					<ul>
						<li><b>One red.</b> It marks what’s selected, or the one main action on a page.</li>
						<li><b>One place for Back.</b> Always at the bottom, never in a top corner.</li>
						<li><b>One home for each thing.</b> Nothing shows up in two places.</li>
					</ul>
				</Part>

				<Part title="7. The design ideas behind it">
					<Table stack head={['Idea', 'What it means', 'Where I used it']} rows={[
						['Fitts’s law', 'Closer and bigger targets are faster to hit', 'The buttons came down'],
						['Jakob’s law', 'People expect an app to work like the ones they already use', 'A bottom bar'],
						['Hick’s law', 'More choices take longer', 'Two buttons became one'],
						['Recognition over recall', 'Seeing is easier than remembering', 'The tray has photos'],
						['Chunking', 'A few groups beat one long list', 'Products are sorted by type'],
						['Affordance', 'A thing should show you how to use it', 'The equaliser has sliders'],
						['Error prevention', 'Stopping a mistake beats explaining it', 'Reset stayed up'],
					]} />
				</Part>

				<Part title="8. Ideas I kept, changed and cut">
					<Table stack head={['Idea', 'Why', 'What I did']} rows={caseStudies['nothing-x-one-handed-redesign'].board.map(({ idea, why, verdict }) => [idea, why, verdicts[verdict]])} />
				</Part>

				<Part title="9. Limits and what’s next">
					<ul>
						<li><b>Nobody else has tested it.</b> It fixes my own frustration. I don’t know yet if it fixes yours.</li>
						<li><b>It’s a concept, not an app.</b> I built it from screenshots of my own phone.</li>
						<li><b>Some tiles can still end up high.</b> Scroll to the end of the home screen, and Ultra Bass and Equaliser sit near the top. I’d fix that next.</li>
					</ul>
					<p>Then I’d watch a few people use both versions with one hand, and count how often they shift their grip. That’s the number this whole redesign is trying to bring down.</p>
				</Part>

				<Part title="Links" unlisted>
					<p>If anyone at Nothing thinks I could add something to one of your teams, a referral or a conversation would mean a lot.</p>
					<Links items={[['Try both versions', `${story}#try`], ['Talk to me about it', '/#contact']]} />
				</Part>
			</Report>
		</>
	);
}
