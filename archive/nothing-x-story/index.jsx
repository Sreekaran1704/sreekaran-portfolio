import Link from 'next/link';
import { FiArrowDown, FiArrowLeft } from 'react-icons/fi';
import PagesMetaHead from '../../../components/PagesMetaHead';
import BeforeAfterGroup from '../../../components/projects/BeforeAfter';
import { WorkingBoard } from '../../../components/projects/CaseBrief';
import { caseProps } from '../../../lib/caseStudy';
import ReadingTime from '../../../components/reading/ReadingTime';
import { Fold, Part, Tries } from '../../../components/projects/CaseStory';
import { Changes, changes, Moved, Reset, TryIt } from '../../../components/projects/NothingStory';
import s from '../../../components/projects/CaseStory.module.css';
import w from '../../../components/projects/SouthwestStory.module.css';
import n from '../../../components/projects/NothingStory.module.css';

const screens = [
	['Home', 'home'], ['Home, scrolled', 'audio'], ['Home, at the end', 'device'], ['Settings', 'settings'], ['About', 'about'], ['Controls', 'controls'],
	['Add device', 'add'], ['Pairing guide', 'pair'], ['Equaliser', 'eq'], ['Presets', 'presets'], ['Ultra Bass', 'ub'], ['My page', 'profile'],
].map(([title, key]) => ({ title, caption: title, before: `/images/nothing-x/before-${key}.webp`, after: `/images/nothing-x/after-${key}.webp` }));

export default function NothingXProject({ study }) {
	return (
		<article className={s.story}>
			<PagesMetaHead
				title="Nothing X, Redesigned for One Thumb"
				description="The buttons I tap most in the Nothing X app sat in the top corners, where my thumb has to stretch. So I reworked 12 screens to bring them down. Try both versions here."
				keywords="UX design, one-handed use, interaction design, mobile navigation, Nothing X, redesign concept"
				image="/og/nothing-x.png"
				imageAlt="Nothing X, redesigned for one hand. The home screen before and after, with the buttons moved to the bottom."
			/>

			<div className={s.wrap}>
				<header className={s.hero}>
					<Link href="/#projects" className={s.back}><FiArrowLeft aria-hidden="true" /> All projects</Link>
					<h1>Nothing X, redesigned for one <em>thumb</em></h1>
					<div>
						<p className={s.lede}>Nothing X runs my earbuds, and I open it more than any other app. Almost always with one hand.</p>
						<p className={w.answer}>My thumb couldn’t comfortably reach the buttons I tap most. So I moved the buttons, not my hand.</p>
						<p className={s.role}>My own concept, December 2026. 12 screens reworked and one new. I don’t work for Nothing, and this isn’t in the app<ReadingTime url="nothing-x-one-handed-redesign" /></p>
						<p className={s.buttons}><a className="np-btn" href="#try">Try both versions <FiArrowDown aria-hidden="true" /></a></p>
					</div>
				</header>

				<Moved />

				<Part no="1" id="the-rule" title="One rule for every screen">
					<p className={n.rule}>If I use it every day, my thumb reaches it <em>without moving my grip.</em></p>
					<ul className={w.choices}>
						<li>
							<h3>The top is for looking</h3>
							<p><strong>Why</strong> Eyes don’t get tired from reaching. The earbuds and their battery can sit up there.</p>
						</li>
						<li>
							<h3>The bottom is for tapping</h3>
							<p><strong>Why</strong> That’s where a thumb already rests, so nothing has to stretch.</p>
						</li>
						<li>
							<h3>It still looks like Nothing</h3>
							<p><strong>Why</strong> I wanted it easier to hold, not to turn it into someone else’s app. The dots, the dark cards and the serif titles stayed.</p>
						</li>
					</ul>
				</Part>

				<Part no="2" id="try-it" title="Now try it with your thumb">
					<TryIt />
				</Part>

				<Part no="3" id="changes" title="Five more changes, and why">
					<Tries title="What I changed" label="Five more changes" noun="Change" steps={changes} picture={(at) => <Changes at={at} />} />
				</Part>

				<Part no="4" id="reset" title="One button stayed out of reach, on purpose">
					<Reset />
				</Part>

				<Part no="5" id="lesson" title="What I’d take from this">
					<div className={w.verdict}>
						<div className={s.text}>
							<p className={w.big}>Good design makes the right things easy, and the risky things <em>a little hard.</em></p>
							<p>Next, I’d watch a few people use both versions with one hand, and count how often they shift their grip. That’s the number this whole redesign is trying to bring down.</p>
							<p className={s.buttons}><a className="np-btn" href="#try">Try both versions again</a><Link className="np-btn is-reach" href="/#contact">Talk to me about it</Link></p>
						</div>
						<ul className={w.cant}>
							<li><strong>Nobody else has tested it.</strong> It fixes my own frustration. I don’t know yet if it fixes yours.</li>
							<li><strong>It’s a concept, not an app.</strong> I built it from screenshots of my own phone.</li>
							<li><strong>Some tiles can still end up high.</strong> Scroll to the end of the home screen, and Ultra Bass and Equaliser sit near the top. I’d fix that next.</li>
						</ul>
					</div>
				</Part>

				<section className={s.notebook} aria-labelledby="notebook">
					<h2 id="notebook">The notebook</h2>
					<p>That was the story. Here’s all the work behind it, if you’d like a second look.</p>
					<Fold label="All 12 screens, before and after">
						<p>Drag the handle across a screen to wipe between the current app and mine.</p>
						<BeforeAfterGroup items={screens} />
					</Fold>
					<Fold label="Why I made this">
						<p>One morning, while brushing my teeth, I opened my bank app to pay my credit card bill, and saw I had about 30 days left before I’d be broke. Sending one more application into the void wasn’t working. So I tried something louder: pick a company, study one of its products, and show what I would change.</p>
						<p>I started with the app I use the most. You don’t have to imagine the frustrations when you’ve already felt every one of them.</p>
						<p>If anyone at Nothing thinks I could add something to one of your teams, a referral or a conversation would mean a lot.</p>
					</Fold>
					<Fold label="How I made it">
						<ul className={n.list}>
							<li><strong>Looked:</strong> I took screenshots of every screen on my own phone, with my CMF Buds Pro 2.</li>
							<li><strong>Listened:</strong> I read the app’s Play Store reviews. A better equaliser was the request that kept coming back.</li>
							<li><strong>Drew:</strong> I redesigned the screens on a Claude Design canvas. The idea, the review reading and the redesign were all mine.</li>
						</ul>
					</Fold>
					<Fold label="The small rules I kept">
						<ul className={n.list}>
							<li><strong>One red:</strong> it marks what’s selected, or the one main action on a page.</li>
							<li><strong>One place for Back:</strong> always at the bottom, never in a top corner.</li>
							<li><strong>One home for each thing:</strong> Firmware update was in two places. Now it’s only at the top of Settings, because it’s the row that changes.</li>
						</ul>
					</Fold>
					<Fold label="The design ideas behind it">
						<ul className={n.list}>
							<li><strong>Fitts’s law:</strong> closer and bigger targets are faster to hit. It’s why the buttons came down.</li>
							<li><strong>Jakob’s law:</strong> people expect your app to work like the ones they already use. It’s why it’s a bottom bar.</li>
							<li><strong>Hick’s law:</strong> more choices take longer. It’s why two buttons became one.</li>
							<li><strong>Recognition over recall:</strong> seeing is easier than remembering. It’s why the tray has photos.</li>
							<li><strong>Chunking:</strong> a few groups beat one long list. It’s why products are sorted by type.</li>
							<li><strong>Affordance:</strong> a thing should show you how to use it. It’s why the equaliser has faders.</li>
							<li><strong>Error prevention:</strong> stopping a mistake beats explaining it. It’s why Reset stayed up.</li>
						</ul>
					</Fold>
					<Fold label="Ideas I kept, changed and cut"><WorkingBoard study={study} /></Fold>
				</section>

				<p style={{ margin: '2.5rem 0 0' }}><Link href="/#projects" className={s.back}><FiArrowLeft aria-hidden="true" /> All projects</Link></p>
			</div>
		</article>
	);
}

export const getStaticProps = caseProps('nothing-x-one-handed-redesign');
