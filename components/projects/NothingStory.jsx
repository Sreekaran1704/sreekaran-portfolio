import { useState } from 'react';
import Image from 'next/image';
import s from './CaseStory.module.css';
import n from './NothingStory.module.css';

// Every picture is a real screen: the current app from my phone, or my redesign.
const src = (name) => `/images/nothing-x/${name}.webp`;
const TALL = 1718 / 7.8;

// rings: [across %, down %, far from the thumb?], with a width and height if it's oval.
// tiles: [left %, top %, width %, height %], a plain outline.
function Screen({ name, alt, rings = [], tiles = [], sizes = '(max-width: 719px) 45vw, 280px' }) {
	return (
		<span className={n.screen}>
			<Image src={src(name)} alt={alt} width={780} height={1718} sizes={sizes} />
			{rings.length + tiles.length > 0 && (
				<svg viewBox={`0 0 100 ${TALL}`} aria-hidden="true">
					{rings.map(([x, y, far, rx = 6.4, ry = rx]) => (
						<ellipse key={`${x}${y}`} className={far ? n.far : n.near} cx={x} cy={(y / 100) * TALL} rx={rx} ry={ry} />
					))}
					{tiles.map(([x, y, wide, tall]) => <rect key={`${x}${y}`} x={x} y={(y / 100) * TALL} width={wide} height={(tall / 100) * TALL} rx="4" />)}
				</svg>
			)}
		</span>
	);
}

export function Moved() {
	return (
		<figure className={n.lead}>
			<figcaption>
				<h2>Three buttons, <mark>out of reach</mark></h2>
				<p>I hold my phone in one hand. These three sat in the top corners, so every tap meant shuffling my grip or using my other hand.</p>
			</figcaption>
			<div className={n.moved}>
				<div>
					<Screen name="before-home" alt="The current Nothing X home screen. The device, add and account buttons are in the top corners." rings={[[91.4, 8.8, true], [91.4, 15.9, true], [7.95, 15.9, true]]} />
					<p><strong className={n.bad}>Before</strong> Up in the corners, where a thumb has to stretch.</p>
				</div>
				<div>
					<Screen name="after-home" alt="My redesigned home screen. The same three buttons sit in a bar at the bottom." rings={[[15.4, 92.1], [41.4, 92.1], [86.6, 92.1]]} />
					<p><strong>After</strong> Down in one bar, where a thumb already rests.</p>
				</div>
			</div>
		</figure>
	);
}

/* ---------- The phone you can press ---------- */

// Where each button sits, in % of the screen: [goes to, label, left, top, width, height].
const bar = (tabs, here) => tabs.filter(([to]) => to !== here).map(([to, label, x]) => [to, label, x - 9, 88.3, 18, 9.4]);
const homeBar = (here) => bar([['home', 'My devices', 15.4], ['add', 'Add device', 41.4], ['settings', 'Settings', 64.8], ['profile', 'Account', 86.6]], here);
const pageBar = (here, back = 'home') => [[back, 'Back', 2, 88.3, 16.5, 9.4], ...bar([['home', 'My devices', 29.5], ['add', 'Add device', 50.6], ['settings', 'Settings', 70.6], ['profile', 'Account', 89]], here).map(([to, label, x, y, , h]) => [to, label, x, y, 18, h])];
const corner = (to) => [to, 'Back', 2, 4.4, 14, 7.4];
const topRow = [['profile', 'Account', 84.4, 5.6, 14, 6.6], ['add', 'Add device', 84.4, 12.7, 14, 6.6]];

const APPS = {
	after: {
		name: 'My redesign',
		screens: {
			home: ['after-home', 'Home', [['tray', 'My devices', 6.4, 88.3, 18, 9.4], ...homeBar('home'), ['tiles', 'Scroll down', 3.5, 70, 93.5, 17.5]]],
			tray: ['new-tray', 'My devices, in a tray', [['home', 'Close the tray', 6.4, 88.3, 18, 9.4], ...homeBar('home')]],
			tiles: ['after-device', 'Home, scrolled down', [['bass', 'Ultra Bass', 3, 9.8, 46.5, 17.2], ['eq', 'Equaliser', 50.5, 9.8, 46.5, 17.2], ['controls', 'Controls', 3, 27.7, 46.5, 17.2], ...homeBar()]],
			add: ['after-add', 'Add a device', [...pageBar('add'), ['guide', 'Pairing guide', 79.5, 76.2, 15.5, 8]]],
			guide: ['after-pair', 'Pairing guide', pageBar('', 'add')],
			settings: ['after-settings', 'Settings', [...pageBar('settings'), ['about', 'About device', 3, 71.9, 94, 6.3]]],
			about: ['after-about', 'About', pageBar('', 'settings')],
			profile: ['after-profile', 'My page', [['home', 'Back', 5, 88.3, 17, 9.4], ['tray', 'My devices', 28, 88.3, 19, 9.4], ['settings', 'Settings', 53, 88.3, 18, 9.4]]],
			controls: ['after-controls', 'Controls', [['tiles', 'Back', 5, 88.3, 17, 9.4], ['settings', 'Settings', 52, 88.3, 18, 9.4], ['profile', 'Account', 76, 88.3, 18, 9.4]]],
			eq: ['after-eq', 'Equaliser', [['tiles', 'Back', 4.5, 90.2, 15, 7.6]]],
			bass: ['after-ub', 'Ultra Bass', [['tiles', 'Back', 4.5, 90.2, 15, 7.6]]],
		},
	},
	before: {
		name: 'The current app',
		screens: {
			home: ['before-home', 'Home', [...topRow, ['tiles', 'Scroll down', 3, 69.8, 94, 22]]],
			tiles: ['before-device', 'Home, scrolled down', [...topRow, ['home', 'Scroll up', 3, 19.7, 94, 3.8], ['bass', 'Ultra Bass', 3, 23.9, 46.5, 17.2], ['eq', 'Equaliser', 50.5, 23.9, 46.5, 17.2], ['controls', 'Controls', 3, 42, 46.5, 17.2], ['settings', 'Device Settings', 50.5, 59.9, 46.5, 17.2], ['about', 'About', 3, 78, 46.5, 17.2]]],
			add: ['before-add', 'Add a device', [corner('home'), ['guide', 'Connection guide', 79, 82, 16, 8.4]]],
			guide: ['before-pair', 'Connection guide', [['add', 'Close', 85.5, 4.9, 14, 7]]],
			settings: ['before-settings', 'Device Settings', [corner('tiles')]],
			about: ['before-about', 'About', [corner('tiles')]],
			profile: ['before-profile', 'My page', [corner('home')]],
			controls: ['before-controls', 'Controls', [corner('tiles')]],
			eq: ['before-eq', 'Equaliser', [corner('tiles')]],
			bass: ['before-ub', 'Ultra Bass', [['tiles', 'Close', 84, 74.4, 14, 7]]],
		},
	},
};

export function TryIt() {
	const [app, setApp] = useState('before');
	const [at, setAt] = useState('home');
	const { screens } = APPS[app];
	const [picture, title, spots] = screens[at];
	return (
		<div className={n.tryit} id="try">
			<div className={n.phone} role="group" aria-label={`${APPS[app].name}, a phone you can press`}>
				<span className={n.screen}>
					<Image key={picture} src={src(picture)} alt={`${title}, in ${app === 'after' ? 'my redesign' : 'the current app'}`} width={780} height={1718} sizes="340px" />
				</span>
				{spots.map(([to, label, left, top, width, height]) => (
					<button key={label} type="button" aria-label={label} className={top < 15 && height < 9 ? n.stretch : undefined} style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }} onClick={() => setAt(to)}>{label.startsWith('Scroll') && <span>{label} {label.endsWith('up') ? '↑' : '↓'}</span>}</button>
				))}
			</div>
			<div className={n.guide}>
				<h3>Add a device, then come back</h3>
				<p>Press the outlined spots. Do it in the current app first, then in mine. On a phone, use one hand.</p>
				<div className={n.switch} role="group" aria-label="Which app to try">
					{['before', 'after'].map((key) => (
						<button key={key} type="button" aria-pressed={app === key} onClick={() => { setApp(key); setAt('home'); }}>{APPS[key].name}</button>
					))}
				</div>
				<p className={n.here} aria-live="polite"><strong>You’re on</strong> {title}</p>
				<p className={s.small}>These are still pictures with buttons laid on top, not a working app. A dashed outline means the button sits in a top corner.</p>
			</div>
		</div>
	);
}

/* ---------- Five more changes ---------- */

export const changes = [
	['Two buttons became one.', 'Device Settings and About sat apart at the very bottom of the list. Both answer the same question, so now there’s one Settings tab, always in the bar.'],
	['My devices became a tray.', 'A photo is quicker to spot than a name. One tap shows their photos. Two taps jump to the next one.'],
	['One long wall became groups.', 'The products look alike, so finding mine took a lot of scrolling. Now they’re sorted by type, with search near the thumb.'],
	['The dial became faders.', 'A better equaliser kept coming up in the Play Store reviews. A round dial hides what it’s doing. A fader looks like you can drag it, and the display shows the change.'],
	['The bass got bigger keys.', 'This one already worked with one hand. I just wanted it to be fun, so the earbuds pulse harder at every level.'],
];

const PAIRS = [
	[['before-device', 'Settings and About as two tiles at the end of a long list', null, [[50.5, 59.9, 46.5, 17.2], [3, 78, 46.5, 17.2]]], ['after-settings', 'One Settings page, with About as a row inside it']],
	[['before-home', 'The device button in the top left corner', [[7.95, 15.9, true]]], ['new-tray', 'A tray of product photos above the bottom bar']],
	[['before-pair', 'One long grid of product photos'], ['after-pair', 'Products grouped into earbuds and headphones']],
	[['before-eq', 'The current round equaliser dial'], ['after-eq', 'Seven faders under a frequency display']],
	[['before-ub', 'The current Ultra Bass slider'], ['after-ub', 'Five large level keys under a pair of pulsing earbuds']],
];

export function Changes({ at }) {
	return (
		<div className={n.pairs}>
			{PAIRS.map((pair, i) => (
				<div key={pair[1][0]} className={i === at ? n.up : undefined} aria-hidden={i !== at}>
					{pair.map(([name, alt, rings, tiles], side) => (
						<div key={name}>
							<Screen name={name} alt={alt} rings={rings || []} tiles={tiles} />
							<p>{side ? 'After' : 'Before'}</p>
						</div>
					))}
				</div>
			))}
		</div>
	);
}

/* ---------- The one that stayed ---------- */

export function Reset() {
	return (
		<div className={n.reset}>
			<div className={n.crop}><Screen name="after-controls" alt="My Controls screen. Reset is alone in the top right corner, and Back is in the bar at the bottom." rings={[[89, 8.4, true, 9, 6], [13.6, 92.5]]} sizes="(max-width: 719px) 70vw, 300px" /></div>
			<div>
				<p className={n.point}><strong className={n.bad}>Reset</strong> It wipes every gesture I’ve set up. A stray thumb shouldn’t be able to do that, so it stayed at the top.</p>
				<p className={n.point}><strong>Back</strong> I press it more than anything else on a page. So it came all the way down.</p>
			</div>
		</div>
	);
}
