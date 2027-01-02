import { Tries } from './CaseStory';
import c from './ConnectStory.module.css';

/* ---------- Two apps, one seat ---------- */

const Mac = ({ gone }) => (
	<g className={gone ? c.gone : undefined}>
		<rect x="30" y="214" width="150" height="92" rx="7" className={c.body} /><rect x="39" y="223" width="132" height="74" className={c.screen} />
		<path d="M14 306h182l-9 12H23z" className={c.body} />
		<text x="105" y="266" textAnchor="middle" className={c.name}>Mac</text>
	</g>
);
const Phone = () => (
	<g>
		<rect x="372" y="200" width="70" height="118" rx="11" className={c.body} /><rect x="379" y="210" width="56" height="98" rx="3" className={c.screen} />
		<text x="407" y="264" textAnchor="middle" className={c.name}>Phone</text>
	</g>
);
const Headphones = () => <image href="/images/connect-head/headphones.png" x="196" y="4" width="104" height="110" />;
// A working link is a solid ink line, with the command traveling along it.
const Link = ({ d }) => <><path d={d} className={c.link} /><circle r="7" className={c.dot} style={{ offsetPath: `path("${d}")` }} /></>;
const Say = ({ x, y, bad, children }) => <text x={x} y={y} textAnchor="middle" className={bad ? c.bad : c.say}>{children}</text>;

const toHead = 'M105 206C105 130 130 76 190 66';
const fromPhone = 'M407 192C407 130 372 78 306 66';
const viaMac = 'M364 262H204';

const PICTURES = [
	['The phone holds the headphones. The Mac’s link is broken', () => <><path d={toHead} className={c.cut} /><path d="m102 118 24 24m0-24-24 24" className={c.cross} /><Say x="62" y="122" bad>Kicked off</Say><Mac /><Link d={fromPhone} /><Phone /></>],
	['The phone sends its command to the Mac, and the Mac sends it to the headphones', () => <><Link d={toHead} /><Link d={viaMac} /><Say x="284" y="244">“More bass, please”</Say><Mac /><Phone /></>],
	['The Mac is away, so the phone links to the headphones directly', () => <><Mac gone /><Say x="105" y="200">Not around</Say><Link d={fromPhone} /><Phone /></>],
	['The phone waits up to two and a half seconds, looking for the Mac', () => <><path d={toHead} className={c.link} /><path d={viaMac} className={c.wait} /><Say x="284" y="244">Anyone home?</Say><Say x="284" y="292">2.5 seconds, at most</Say><Mac /><Phone /></>],
];

export function OneSeat() {
	return (
		<div className={c.seat}>
			<Tries
				title="Two apps, one seat"
				label="How the two apps learned to share the headphones"
				noun="Step"
				steps={[
					['Open one app, and the other got kicked off.', 'The headphones take orders from one app at a time. I could have told people to use only one. I wanted both.'],
					['So the phone asks the Mac.', 'The Mac is the friend already holding the headphones. The phone just tells the friend what to do.'],
					['No Mac around? The phone does it itself.', 'You’re not always at your desk. When you leave the app, it hands the headphones back.'],
					['It looks for the Mac before it grabs.', 'It used to grab first. Then the two passed the headphones back and forth, and the screen kept resetting.'],
				]}
				picture={(at) => (
					<svg key={at} className={c.picture} viewBox="0 0 496 326" role="img" aria-label={PICTURES[at][0]}><Headphones />{PICTURES[at][1]()}</svg>
				)}
			/>
		</div>
	);
}
