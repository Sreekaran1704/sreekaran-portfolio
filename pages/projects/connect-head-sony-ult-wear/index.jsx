import Link from 'next/link';
import dynamic from 'next/dynamic';
import { FiArrowLeft, FiArrowUpRight, FiDownload } from 'react-icons/fi';
import PagesMetaHead from '../../../components/PagesMetaHead';
import { WorkingBoard } from '../../../components/projects/CaseBrief';
import { caseProps } from '../../../lib/caseStudy';
import ReadingTime from '../../../components/reading/ReadingTime';
import { Fold, Part } from '../../../components/projects/CaseStory';
import { OneSeat } from '../../../components/projects/ConnectStory';
import s from '../../../components/projects/CaseStory.module.css';
import w from '../../../components/projects/SouthwestStory.module.css';
import c from '../../../components/projects/ConnectStory.module.css';

const ConnectHeadDemo = dynamic(() => import('../../../components/projects/ConnectHeadDemo'));

const REPO = 'https://github.com/Sreekaran1704/Connect-Head';
const FILES = `${REPO}/releases/download/v1.0.0/ConnectHead-1.0.0-`;
const pic = (name) => `/images/connect-head/${name}.webp`;

const built = [
	['Written in', 'Swift and SwiftUI', 'Kotlin and Jetpack Compose'], ['Bluetooth', 'IOBluetooth, RFCOMM', 'BluetoothSocket, RFCOMM'],
	['Now Playing', 'AppleScript', 'MediaSessionManager'], ['Finding each other', 'Bonjour and NWListener', 'NsdManager and HTTP'],
	['Download', '2.2 MB', '2 MB, down from 18.6'], ['Needs', 'macOS 14 or later', 'Android 10 or later'],
];

export default function ConnectHeadProject({ study }) {
	const downloads = (
		<>
			<a className="np-btn is-get" href={`${FILES}mac.zip`}>Get it for Mac <FiDownload aria-hidden="true" /></a>
			<a className="np-btn is-get" href={`${FILES}android.apk`}>Get it for Android <FiDownload aria-hidden="true" /></a>
		</>
	);
	return (
		<article className={s.story}>
			<PagesMetaHead
				title="Connect Head: My Own App for My Sony Headphones"
				description="I wanted more bass and sat waiting for the headphone app to connect. So I designed my own, for Mac and Android, and taught the two to share one pair of headphones."
				keywords="Sony ULT WEAR, headphone app, product design, Swift, Kotlin, Bluetooth, macOS, Android"
				image="/og/connect-head.png"
				imageAlt="Connect Head: an unofficial Mac and Android app for Sony ULT WEAR headphones, where the phone sends commands through the Mac instead of fighting it for the one Bluetooth connection."
			/>
			<div className={s.wrap}>
				<header className={s.hero}>
					<Link href="/#projects" className={s.back}><FiArrowLeft aria-hidden="true" /> All projects</Link>
					<h1>Connect Head: my own app for my <em>headphones</em></h1>
					<div>
						<p className={s.lede}>I’d just been turned down for a job, after every round of interviews. I put on some rock, wanted more bass, and sat waiting for Sony’s app to connect.</p>
						<p className={w.answer}>So I gave the frustration a job. Two days later, I had my own app.</p>
						<p className={s.role}>I designed it and made every call, and built it with an AI coding assistant. November 2026<ReadingTime url="connect-head-sony-ult-wear" /></p>
						<p className={s.buttons}><a className="np-btn" href="#live-prototype">Try it here</a>{downloads}</p>
						<p className={c.note}>Free, and for the Sony ULT WEAR only. It’s my own project, not Sony’s.</p>
					</div>
				</header>

				<section className={c.apps} aria-labelledby="try">
					<h2 id="try">Go on, press something</h2>
					<div className="reader"><ConnectHeadDemo /></div>
				</section>

				<Part no="1" id="seat" title="They kept fighting over the headphones">
					<OneSeat />
				</Part>

				<Part no="2" id="first" title="What you need is on the first screen">
					<ul className={s.moments}>
						<li>
							<img src={pic('phone-battery')} alt="Connect Head on Android: a ring of ticks around the headphones, and the battery at 45%." width="1000" height="697" loading="lazy" />
							<h3>Battery comes first</h3>
							<p className={s.why}><strong>Why</strong> It’s what you check most. I had three tiles up here and cut them to one, so nothing competes with it.</p>
						</li>
						<li>
							<img src={pic('phone-sound')} alt="The sound page, with noise cancelling, ambient sound and off." width="1000" height="697" loading="lazy" />
							<h3>Only switches that work</h3>
							<p className={s.why}><strong>Why</strong> The app asks the headphones what they can do, then shows only that. A dead switch is worse than no switch.</p>
						</li>
						<li>
							<img src={pic('phone-equalizer')} alt="The equalizer page, with its presets." width="1000" height="697" loading="lazy" />
							<h3>Hold, then drag the sound</h3>
							<p className={s.why}><strong>Why</strong> Twice, I changed my own sound just by scrolling past it. Now the curve waits for a short press before it moves.</p>
						</li>
					</ul>
				</Part>

				<Part no="3" id="threw" title="What I threw away">
					<div className={c.icon}>
						<img src={pic('icon')} alt="The app icon: my green headphones on black, with a thin silver edge." width="560" height="560" loading="lazy" />
						<ul className={c.reasons}>
							<li>
								<h3>Four app icons</h3>
								<p><strong>Why</strong> One looked like clip art. One looked cheap. The fifth is my own headphones, with a silver edge and a red you’re not quite sure you saw.</p>
							</li>
							<li>
								<h3>The 3D headphones</h3>
								<p><strong>Why</strong> I tried twice, and both looked bad. So I stopped and asked for other options. I picked a drawing over a photo, because a photo would fight with a page made of type.</p>
							</li>
							<li>
								<h3>Everything that glowed</h3>
								<p><strong>Why</strong> The early screens looked like every other AI-made app. Paper and ink looked like mine.</p>
							</li>
						</ul>
					</div>
				</Part>

				<Part no="4" id="listen" title="I had to count something">
					<div className={c.listen}>
						<figure>
							<img src={pic('mac-listening')} alt="The Listening page on the Mac: listening time, the most played artist, the average volume, and bars for each day." width="1035" height="900" loading="lazy" />
							<figcaption>The Mac app, showing sample music.</figcaption>
						</figure>
						<ul className={c.reasons}>
							<li>
								<h3>When, what and how loud</h3>
								<p><strong>Why</strong> I’m a data person. I wanted to know my own habits, including how loud I play it.</p>
							</li>
							<li>
								<h3>It stays with you</h3>
								<p><strong>Why</strong> What you listen to stays yours. It’s kept on your device for 120 days and sent nowhere.</p>
							</li>
						</ul>
					</div>
				</Part>

				<Part no="5" id="lesson" title="What I’d take from this">
					<div className={w.verdict}>
						<div className={s.text}>
							<p className={w.big}>No need to fight for the seat. <em>They can share it.</em></p>
							<p>I could have written “use one app at a time” and moved on. Solving it is what made two apps feel like one.</p>
							<p className={s.buttons}>{downloads}<a className="np-btn is-get" href={REPO} target="_blank" rel="noopener noreferrer">See the code <FiArrowUpRight aria-hidden="true" /></a></p>
						</div>
						<ul className={w.cant}>
							<li><strong>It fits one pair of headphones.</strong> I built it for the ULT WEAR. I haven’t tried other Sony models.</li>
							<li><strong>Your Mac will show a warning.</strong> That’s because I haven’t paid for Apple’s developer account. Choose “Open Anyway” the first time, and it opens.</li>
							<li><strong>The phone app has a scrolling bug.</strong> The first screen can stick right after it opens. I’ve fixed it, but that version isn’t out yet.</li>
							<li><strong>I don’t know how many people use it.</strong> I do, every day.</li>
						</ul>
					</div>
				</Part>

				<section className={s.notebook} aria-labelledby="notebook">
					<h2 id="notebook">The notebook</h2>
					<p>That was the story. Here’s all the work behind it, if you’d like a second look.</p>
					<Fold label="How it talks to the headphones">
						<p>Sony doesn’t publish how its app does this. I built on Gadgetbridge, an open-source project that had already worked it out. That saved weeks.</p>
						<ul className={c.list}>
							<li><strong>The channel:</strong> Bluetooth RFCOMM, with a start byte, an end byte, escaping and a checksum on each message.</li>
							<li><strong>One at a time:</strong> each request waits for the headphones to say they got it.</li>
							<li><strong>A quirk:</strong> the ULT WEAR adds an extra byte to equalizer messages. The apps spot it.</li>
							<li><strong>Who’s allowed:</strong> a request through the Mac must carry the headphones’ Bluetooth address, which devices paired with them know.</li>
						</ul>
					</Fold>
					<Fold label="Everything the apps do">
						<ul className={c.list}>
							<li><strong>Sound:</strong> noise cancelling, ambient sound with its level and focus on voice, or off.</li>
							<li><strong>Equalizer:</strong> every preset, Clear Bass and five bands.</li>
							<li><strong>Now Playing:</strong> Apple Music, Spotify and YouTube on the Mac, and any media app on Android.</li>
							<li><strong>Devices:</strong> see what’s paired, connect or disconnect it, and move the sound to another one.</li>
							<li><strong>Settings:</strong> DSEE, LDAC, multipoint, voice guidance, auto power off, pause when taken off and more.</li>
							<li><strong>Only on the Mac:</strong> battery in the menu bar, alerts at 20% and 10%, open at login, and ⌃⌥N to change the sound mode.</li>
						</ul>
					</Fold>
					<Fold label="How the two apps are built">
						<p>I made them separately for each system, not from one shared kit. They need Bluetooth, the menu bar and media controls that are much easier to reach that way.</p>
						<div className="fh-table-wrap">
							<table className="fh-table">
								<thead><tr>{['', 'Mac', 'Android'].map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
								<tbody>{built.map(([name, ...rest]) => <tr key={name}><td>{name}</td>{rest.map((v) => <td key={v}>{v}</td>)}</tr>)}</tbody>
							</table>
						</div>
					</Fold>
					<Fold label="Who I owe">
						<p><a href="https://codeberg.org/Freeyourgadget/Gadgetbridge" target="_blank" rel="noopener noreferrer">Gadgetbridge</a> worked out the headphones’ messages, and <a href="https://github.com/mos9527/sonyheadphonesclient" target="_blank" rel="noopener noreferrer">SonyHeadphonesClient</a> documented switching between devices. Connect Head is open source under AGPL-3.0, the same license as Gadgetbridge. “Sony” and “ULT WEAR” are Sony’s trademarks.</p>
					</Fold>
					<Fold label="Ideas I kept, changed and cut"><WorkingBoard study={study} /></Fold>
				</section>
				<p style={{ margin: '2.5rem 0 0' }}><Link href="/#projects" className={s.back}><FiArrowLeft aria-hidden="true" /> All projects</Link></p>
			</div>
		</article>
	);
}

export const getStaticProps = caseProps('connect-head-sony-ult-wear');
