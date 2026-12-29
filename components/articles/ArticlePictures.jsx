import s from './Articles.module.css';

// One picture per article, made mostly of words, that does what the article
// explains. Keyed by the article's id in data/articlesData.js.

const Person = ({ x, y, k = 1, hollow }) => <g transform={`translate(${x} ${y}) scale(${k})`} className={hollow ? s.hollow : s.solid}><circle cy="-31" r="8" /><path d="M-12 0q0-20 12-20t12 20z" /></g>;

const Space = () => (
	<svg viewBox="0 0 640 330" role="img" aria-label="The words “I need space” twice. Above, they float among stars and a planet. Below, a wide gap separates the words, and two people.">
		<rect width="640" height="160" className={s.night} />
		{[[40, 34], [128, 22], [226, 46], [330, 20], [566, 28], [604, 132], [430, 140], [70, 134], [300, 138], [500, 120]].map(([x, y], i) => <circle key={x} cx={x} cy={y} r={i % 3 ? 2 : 3.5} className={s.star} />)}
		<g transform="translate(546 78) rotate(-18)"><circle r="33" className={s.planet} /><path d="M-32 6Q-62 20-52 24 0 34 52 4 60-6 32-6" className={s.orbit} /></g>
		<text x="60" y="98" className={`${s.huge} ${s.light}`}>I need space.</text>
		<rect x="1.5" y="161.5" width="637" height="167" className={s.frame} />
		<text x="60" y="262" className={s.huge}>I need</text>
		<text x="580" y="262" textAnchor="end" className={s.huge}>space.</text>
		<Person x={274} y={268} k={1.5} /><Person x={386} y={268} k={1.5} hollow />
		<path d="M300 246H360M308 239l-8 7 8 7M352 239l8 7-8 7" className={s.rule} />
	</svg>
);

const NextWord = () => (
	<svg viewBox="0 0 366 170" role="img" aria-label="“Once upon a”, then three guesses for the next word. “Time” is far ahead of “midnight” and “mountain”.">
		<text x="0" y="46" className={s.big}>Once upon a</text>
		<rect x="222" y="14" width="92" height="40" className={s.blank} />
		{[['time', 230, true], ['midnight', 48], ['mountain', 26]].map(([word, w, top], i) => (
			<g key={word} transform={`translate(0 ${78 + i * 31})`}><text y="15" className={top ? s.bold : s.small}>{word}</text><rect x="82" width={w} height="20" className={top ? s.blue : s.gray} /></g>
		))}
	</svg>
);

// These are the letters' real character codes.
const Numbers = () => (
	<svg viewBox="0 0 366 170" role="img" aria-label="The word “magic”, with each letter turning into its number: 109, 97, 103, 105 and 99.">
		{[['m', 109], ['a', 97], ['g', 103], ['i', 105], ['c', 99]].map(([letter, code], i) => (
			<g key={letter} transform={`translate(${36 + i * 73} 0)`}>
				<text y="58" textAnchor="middle" className={s.huge}>{letter}</text>
				<path d="M0 84V108M-6 101l6 8 6-8" className={s.rule} />
				<rect x="-29" y="120" width="58" height="36" className={s.blue} /><text y="145" textAnchor="middle" className={`${s.code} ${s.light}`}>{code}</text>
			</g>
		))}
	</svg>
);

const Pieces = () => (
	<svg viewBox="0 0 366 170" role="img" aria-label="The word “unbelievable”, cut with scissors into three pieces: “un”, “believ” and “able”.">
		{[['un', 0, 74, -4], ['believ', 96, 144, 3], ['able', 262, 104, -3]].map(([bit, x, w, turn]) => (
			<g key={bit} transform={`rotate(${turn} ${x + w / 2} 92)`}><rect x={x + 1} y="58" width={w - 2} height="66" className={s.slip} /><text x={x + w / 2} y="104" textAnchor="middle" className={s.big}>{bit}</text></g>
		))}
		<path d="M85 34V164M251 34V164" className={s.cut} />
		{[85, 251].map((x) => <g key={x} transform={`translate(${x} 20)`} className={s.scissors}><path d="M-5-8L6 16M5-8L-6 16" /><circle cx="-7" cy="-12" r="5" /><circle cx="7" cy="-12" r="5" /></g>)}
	</svg>
);

const LookBack = () => (
	<svg viewBox="0 0 366 170" role="img" aria-label="“The girl yawned, so she asked for one more story.” A line links “she” back to “girl”.">
		<path d="M294 72C288 6 88 6 82 66M73 57l9 11 9-10" className={s.link} />
		<rect x="56" y="80" width="52" height="38" className={s.mark} /><rect x="266" y="80" width="54" height="38" className={s.mark} />
		{[['The', 0, 46], ['girl', 61, 42], ['yawned,', 118, 98], ['so', 226, 30], ['she', 271, 44]].map(([word, x, w]) => <text key={word} x={x} y="109" textLength={w} lengthAdjust="spacingAndGlyphs" className={s.line}>{word}</text>)}
		<text x="0" y="154" className={s.line}>asked for one more story.</text>
	</svg>
);

const Trend = () => (
	<svg viewBox="0 0 640 330" role="img" aria-label="A drawn scatter of dots with a line sloping down: the higher the credit limit, the fewer the missed payments. Beside it, in big letters: “Cause?”">
		<path d="M12 40V286H632" className={s.rule} />
		{[[44, 62], [78, 104], [104, 58], [138, 122], [172, 90], [206, 148], [238, 112], [270, 166], [304, 134], [338, 190], [372, 156], [406, 212], [440, 176], [476, 232], [512, 200], [548, 252], [586, 226]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="9" className={s.grayDot} />)}
		<path d="M32 62L604 252" className={s.fit} />
		<text x="620" y="112" textAnchor="end" className={s.giant}>Cause?</text>
		<text x="4" y="24" className={s.axis}>Missed payments</text><text x="632" y="318" textAnchor="end" className={s.axis}>Credit limit →</text>
	</svg>
);

const Skipped = () => (
	<svg viewBox="0 0 366 170" role="img" aria-label="Two rows of managers. Of those invited to training, two skipped it. Of those not invited, two came anyway.">
		{[['Invited', [0, 0, 1, 0, 0, 1]], ['Not invited', [1, 0, 1, 1, 0, 1]]].map(([name, row], r) => (
			<g key={name} transform={`translate(0 ${r * 70})`}><text y="46" className={s.bold}>{name}</text>{row.map((out, i) => <Person key={i} x={118 + i * 46} y={58} k={1.25} hollow={out} />)}</g>
		))}
		<g transform="translate(118 160)"><circle r="5.5" cy="-4" className={s.solid} /><text x="12" className={s.small}>Came</text><circle cx="72" cy="-4" r="5.5" className={s.hollow} /><text x="84" className={s.small}>Didn’t</text></g>
	</svg>
);

export const PICTURES = { 1: NextWord, 2: Numbers, 3: Pieces, 4: Space, 5: LookBack, 6: Trend, 7: Skipped };
