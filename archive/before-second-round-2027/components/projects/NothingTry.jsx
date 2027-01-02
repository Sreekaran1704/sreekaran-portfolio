import { useState } from 'react';
import Image from 'next/image';
import t from './NothingTry.module.css';

// Every picture is a real screen: the current app from my phone, or my redesign.
const src = (name) => `/images/nothing-x/${name}.webp`;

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

// Two apps made of pictures, with buttons laid on top, so a thumb can feel the difference.
export default function NothingTry() {
	const [app, setApp] = useState('before');
	const [at, setAt] = useState('home');
	const { screens } = APPS[app];
	const [picture, title, spots] = screens[at];
	return (
		<section className={t.try} id="try">
			<div className={t.words}>
				<h2>Now try it with your thumb.</h2>
				<p>Add a device, then come back. Try their app first, then mine.</p>
				<div className={t.switch} role="group" aria-label="Which app to try">
					{[['before', 'Their app'], ['after', 'My redesign']].map(([key, name]) => (
						<button key={key} type="button" aria-pressed={app === key} onClick={() => { setApp(key); setAt('home'); }}>{name}</button>
					))}
				</div>
				<p className={t.note}>These are pictures with buttons on top, not a working app. <span aria-live="polite">You’re on: {title}.</span></p>
			</div>
			<div className={t.phone} role="group" aria-label={`${APPS[app].name}, a phone you can press`}>
				<Image key={picture} src={src(picture)} alt={`${title}, in ${app === 'after' ? 'my redesign' : 'the current app'}`} width={780} height={1718} sizes="360px" />
				{spots.map(([to, label, left, top, width, height]) => (
					<button key={label} type="button" aria-label={label} data-far={(top < 15 && height < 9) || undefined} style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }} onClick={() => setAt(to)}>{label.startsWith('Scroll') && <span>{label} {label.endsWith('up') ? '↑' : '↓'}</span>}</button>
				))}
			</div>
		</section>
	);
}
