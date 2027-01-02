import Image from 'next/image';
import r from './LettersReader.module.css';
import s from './LookBackStudy.module.css';

const steps = [
	[
		'Start',
		'home',
		'Lead with the open page',
		'I put the open diary above the streak. Write stays within reach even after the page scrolls away.',
	],
	[
		'Capture',
		'add',
		'Keep the first line clear',
		'I tucked the microphone options into Add. Speak puts words on the page. Voice keeps the recording.',
	],
	[
		'Return',
		'sample1',
		'Change the order on Home',
		'I moved the letter to the top on the day it arrives. You can still write below it and leave the envelope sealed.',
	],
	[
		'Reflect',
		'sample2',
		'Keep the original in view',
		'I kept the photo and recording together and gave the reply its own space beneath them.',
	],
];

function Sketch({ step }) {
	const home = step === 0 || step === 2;
	return (
		<svg
			viewBox="0 0 216 438"
			className={s.sketch}
			aria-hidden="true"
			stroke="currentColor"
			fill="#fffdf7"
			strokeWidth="1.4"
		>
			<rect x="2" y="2" width="212" height="434" rx="21" strokeWidth="2.4" />
			<path d="M87 13h42" strokeWidth="4" strokeLinecap="round" />
			<text x="16" y="46" fontSize="18" fontWeight="bold">
				{['16 December', 'Today’s page', '6 December', 'December 6'][step]}
			</text>
			{home && (
				<>
					<circle cx="181" cy="40" r="15" />
					<circle cx="181" cy="36" r="4" />
					<path d="M173 49q8-14 16 0" />
				</>
			)}
			<path d="M15 65H201" />
			{step === 0 && (
				<>
					<text x="16" y="89">
						TODAY’S PAGE
					</text>
					<path d="M16 110q47-9 92 0 45-9 92 0v136q-47-9-92 0-45-9-92 0zM108 110v136" />
					<text x="48" y="155" fontSize="24">
						16
					</text>
					<text x="37" y="180">
						+ Photo
					</text>
					<text x="37" y="201">
						+ Voice
					</text>
					<text x="119" y="134">
						Dear me,
					</text>
					<path d="M119 151h67m-67 17h67m-67 17h47" />
					<rect x="116" y="204" width="77" height="26" rx="4" fill="#cfdfd9" />
					<text x="124" y="221">
						Write now
					</text>
					<rect x="16" y="273" width="184" height="87" rx="7" />
					<text x="28" y="298">
						Writing streak
					</text>
					{[0, 1, 2, 3, 4, 5, 6].map((i) => (
						<circle key={i} cx={36 + i * 24} cy="331" r="8" fill={i < 4 ? '#d4d6d3' : 'white'} />
					))}
				</>
			)}
			{step === 1 && (
				<>
					<rect x="15" y="84" width="186" height="107" rx="4" />
					<text x="25" y="108">
						16 December 2026
					</text>
					<text x="25" y="137">
						What would you like
					</text>
					<text x="25" y="154">
						to remember?
					</text>
					<path d="M26 166h161" strokeDasharray="3 3" />
					<text x="108" y="218" textAnchor="middle" fontSize="11">
						Only you will read this.
					</text>
					<rect x="12" y="308" width="192" height="55" rx="6" fill="#cfdfd9" />
					<path d="M25 323h13v11H25zM65 323h10v11H65zM101 327v4m4-8v12m4-16v18m4-13v9M142 322v10q4 6 8 0v-10M146 334v5" />
					<circle cx="184" cy="325" r="4" />
					<path d="M177 336q7-12 14 0" />
					{['Photo', 'Scan', 'Speak', 'Voice', 'With'].map((x, i) => (
						<text x={32 + i * 38} y="351" key={x} textAnchor="middle" fontSize="10.5">
							{x}
						</text>
					))}
				</>
			)}
			{step === 2 && (
				<>
					<text x="16" y="89">
						FROM YOUR PAST SELF
					</text>
					<text x="108" y="134" textAnchor="middle">
						Tap a letter to open it
					</text>
					<rect x="21" y="169" width="173" height="108" transform="rotate(-7 108 223)" />
					<rect x="21" y="169" width="173" height="108" transform="rotate(6 108 223)" />
					<rect x="21" y="169" width="173" height="108" fill="#cfdfd9" />
					<path d="M21 169l87 58 86-58" fill="none" />
					<circle cx="108" cy="227" r="12" />
					<text x="34" y="260">
						6 Dec 2025
					</text>
					<text x="108" y="314" textAnchor="middle" fontSize="15">
						One year ago today
					</text>
					{[0, 1, 2, 3].map((i) => (
						<circle key={i} cx={84 + i * 16} cy="342" r="4" fill={i ? 'white' : 'currentColor'} />
					))}
				</>
			)}
			{step === 3 && (
				<>
					<text x="16" y="87">
						ONE YEAR AGO · 2025
					</text>
					<rect x="34" y="103" width="148" height="158" />
					<rect x="43" y="112" width="130" height="109" fill="#eaeae6" />
					<circle cx="130" cy="143" r="15" />
					<path d="M43 221l41-60 40 42 20-27 29 45Z" />
					<text x="46" y="245">
						Picnic in the park
					</text>
					<rect x="16" y="280" width="184" height="45" rx="4" />
					<path d="M30 292v20l16-10Z" fill="currentColor" />
					{[6, 12, 24, 14, 9, 18, 26, 16, 5, 18, 7, 14, 6, 20, 9, 12, 5, 9].map((h, i) => (
						<path key={i} d={'M' + (59 + i * 7.4) + ' ' + (302 - h / 2) + 'v' + h} strokeWidth="3" />
					))}
					<rect x="16" y="340" width="184" height="31" fill="#cfdfd9" rx="6" />
					<text x="108" y="360" textAnchor="middle">
						Reply to your past self
					</text>
				</>
			)}
			<path d="M12 384H204" />
			{(home
				? ['Home', 'Years', 'Write', 'Chat', 'You']
				: step === 1
					? ['Close', 'Add', 'Seal']
					: ['Back', 'Turn', 'Give', 'More']
			).map((label, i, all) => (
				<text
					key={label}
					x={10 + ((i + 0.5) * 196) / all.length}
					y="411"
					fontWeight={label === 'Write' || label === 'Add' ? 'bold' : 'normal'}
					textAnchor="middle"
					fontSize="11"
				>
					{label}
				</text>
			))}
		</svg>
	);
}

export default function Frames() {
	return (
		<>
			<p>I reconstructed these wireframes from the app. Yellow marks what needs attention first.</p>
			{steps.map(([name, file, title, body], i) => (
				<figure className={r.comparison} key={name}>
					<div>
						<Sketch step={i} />
						<Image unoptimized src={'/images/lookback/study/' + file + '.webp'} width={640} height={1298} alt={title} />
					</div>
					<figcaption>
						<strong>
							{name} · {title}
						</strong>
						{body}
					</figcaption>
				</figure>
			))}
			<p className={s.note}>
				Start and Capture show Android 2.0. Return and Reflect use earlier 1.5 sample screens. The reply control has
				since moved above the bottom bar.
			</p>
		</>
	);
}
