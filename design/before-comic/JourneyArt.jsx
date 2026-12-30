import { Kid, Me } from './ReportCartoons';
import { C, F, Hat, L, Laptop, T, box, dot, each } from './Buildings';
import WarangalGate from '../shared/WarangalGate';
import s from './Journey.module.css';

// The pictures of the journey strip. Each is drawn 800 wide and 270 tall, with
// what matters between x 225 and 575: a panel crops to its middle, so nothing
// is lost on a phone and lettering never shrinks. Classes from s move once.

const Back = ({ c }) => <path d="M0 0h800v270H0z" fill={c} />;
const Floor = ({ c = '#d9b98f' }) => <path d="M-10 236h820v60H-10z" fill={c} className={s.ink} />;
const FACE = 'M-24 2 Q-25 -30 0 -31 Q25 -30 24 2 Q24 30 13 40 Q0 48 -13 40 Q-24 30 -24 2Z';
const HAIR = 'M-27 6 Q-34 -6 -28 -19 Q-32 -34 -17 -39 Q-11 -51 3 -46 Q17 -53 25 -41 Q37 -36 33 -22 Q37 -9 28 3 Q27 -8 21 -14 Q18 -6 10 -9 Q8 -16 2 -15 Q-2 -8 -9 -11 Q-12 -18 -17 -13 Q-22 -7 -27 6Z';
const Clock = ({ x, y, r = 24 }) => <><F d={dot(x, y, r)} /><L d={`M${x} ${y}V${y - r * 0.55}M${x} ${y}V${y - r * 0.75}`} /></>;

const Script = () => (
	<>
		<Back c="#33466b" /><Floor c="#5d4a4a" />
		<F d={box(40, 30, 120, 130)} c="blue" /><F d={dot(118, 68, 20)} c="yellow" /><L d="M100 30v130M40 95h120" />
		<Clock x={400} y={52} />
		{/* Asleep, blanket to the chin */}
		<F d={box(222, 120, 12, 120)} c="wood" /><F d={box(228, 200, 206, 34)} c="wood" />
		<F d="M236 176q-2-26 34-26t38 28v22h-72z" />
		<g transform="translate(276 150) rotate(-14) scale(.92)"><path className="cs-skin-me cs-line" d={FACE} /><path className="ct-hair cs-line" d={HAIR} /><path className="cs-line" d="M-16 2q6 5 11 0M5 2q6 5 11 0M-6 22q6 5 12 0" fill="none" /></g>
		<F d="M250 206q2-30 44-28 70 2 134 6 10 0 10 22v14H250z" c="blue" /><L d="M330 184l-8 34M386 186l-6 32" thin />
		<g className={s.zzz}><T x={330} y={132} size={20} light>z</T><T x={346} y={112} size={26} light>z</T><T x={368} y={88} size={32} light>z</T></g>
		{/* The laptop does the staying up */}
		<F d={box(452, 186, 126, 9)} c="wood" /><L d="M462 195v41M568 195v41" />
		<F d={box(466, 104, 98, 70)} c="steel" /><F d={box(473, 111, 84, 56)} c="ink" thin />
		<g className={s.pop}><T x={515} y={136} size={17} light>12:00</T><T x={515} y={156} size={14} light>Sent ✓</T></g>
		<F d="M456 178h118v8H456z" c="steel" />
		<F d={box(620, 90, 90, 10)} c="wood" />{[630, 646, 664, 680].map((x, i) => <F key={x} d={box(x, 46 + (i % 2) * 8, 13, 44 - (i % 2) * 8)} c={['yellow', 'brick', 'green', 'rose'][i]} />)}
	</>
);

const School = () => (
	<>
		<Back c="#f8edd2" /><Floor />
		<F d={box(362, 20, 216, 116)} c="board" /><F d={box(354, 134, 232, 8)} c="wood" />
		<T x={470} y={44} size={15} light>WHEN YOUR CODE</T><T x={470} y={128} size={15} light>RUNS FIRST TRY</T>
		<g transform="translate(470 80)"><F d="M-24 -6l-4-20 14 9q14-6 28 0l14-9-4 20q4 30-24 30t-24-30z" c="yellow" /><path d="M-15-4h13v8h-13zM2-4h13v8H2z" fill={C.ink} /><path d="M-15-2h30M-6 13q6 6 12 0" className="cs-line" fill="none" /></g>
		<Me x={296} y={76} s={0.98} look={2} />
		<g className={s.hop}><Kid x={394} y={172} s={0.82} hair="plaits" /></g><g className={`${s.hop} ${s.later}`}><Kid x={470} y={172} s={0.82} /></g><g className={s.hop}><Kid x={546} y={172} s={0.82} flip hair="plaits" /></g>
		{[366, 442, 518].map((x) => <F key={x} d={box(x, 224, 58, 50)} c="wood" />)}
		<F d={box(80, 30, 100, 90)} c="sky" /><L d="M130 30v90M80 75h100" /><F d={box(630, 60, 80, 176)} c="brick" /><F d={dot(642, 150, 4)} c="yellow" />
	</>
);

const Startup = () => (
	<>
		<Back c="#cde6f4" /><Floor c="#d8bd93" />
		{[0, 1, 2].map((i) => <F key={i} d={box(250 + i * 118, 34, 12, 202)} c="steel" />)}{[34, 120].map((y) => <F key={y} d={box(236, y, 276, 12)} c="steel" />)}
		<L d="M262 46L368 120M368 46L262 120M380 46l106 74M486 46L380 120" thin />
		<F d={box(110, 60, 14, 180)} c="yellow" /><F d={box(40, 48, 190, 12)} c="yellow" /><L d="M70 60v40" /><F d={box(54, 100, 32, 18)} c="brick" />
		{each(3, (r) => each(4 - r, (i) => <F key={`${r}${i}`} d={box(232 + r * 13 + i * 26, 222 - r * 13, 26, 13)} c="brick" thin />))}
		<Me x={392} y={74} pose="raise" look={2} />
		<g transform="translate(391 42) rotate(-5) scale(3.2)"><Hat x={0} y={0} c="yellow" /></g>
		<g transform="translate(442 72) rotate(-8)"><F d={box(-6, -28, 70, 46)} c="blue" /><path d="M6 8V-10l14-9 14 9V8zM34-2h18V8H34" className={s.chalk} /></g>
		<L d="M536 150l-20 86M536 150l20 86M536 150v86" /><F d={box(514, 108, 46, 38)} c="ink" /><F d="M514 116l-16-7v32l16-7z" c="steel" /><F d={dot(548, 100, 9)} c="steel" /><circle cx="552" cy="117" r="4" className={s.rec} />
	</>
);

const Move = () => (
	<>
		<Back c="#f8edd2" /><F d="M-10 236q410-34 820 0v60H-10z" c="green" />
		<path d="M264 78Q400-24 526 74" className={s.route} />
		{/* Warangal's stone gateway */}
		<g transform="translate(276 230) scale(.93)"><WarangalGate stone={C.sand} shade={C.wood} sky="#f8edd2" line={C.ink} width={2.2} /></g>
		{/* Kansas City */}
		<F d={box(492, 128, 28, 98)} c="steel" /><F d={box(520, 96, 30, 131)} c="blue" /><F d="M520 96l15-20 15 20z" c="blue" /><F d={box(550, 146, 26, 82)} c="brick" />
		{each(12, (i) => <F key={i} d={box((i % 2 ? 538 : 526), 106 + Math.floor(i / 2) * 18, 6, 9)} c="yellow" thin />)}
		<Me x={392} y={66} look={3} />
		<F d={box(438, 176, 50, 52)} c="brick" /><L d="M452 176v-20h22v20M450 176v52M476 176v52" /><F d={dot(446, 232, 4)} c="ink" thin /><F d={dot(480, 232, 4)} c="ink" thin />
		<F d="M60 70q8-18 26-10 12-14 28 0 20-2 18 16H58z" /><F d="M660 60q8-18 26-10 12-14 28 0 20-2 18 16h-74z" />
	</>
);

const Look = () => (
	<>
		<Back c="#f6e7ea" /><Floor />
		{[[250, 40, 'yellow'], [350, 24, 'blue'], [396, 58, 'rose'], [230, 90, 'green'], [560, 30, 'blue'], [180, 50, 'rose'], [640, 70, 'yellow']].map(([x, y, c]) => <F key={x} d={`M${x} ${y}l9 4-4 8-9-4z`} c={c} thin />)}
		<Me x={296} y={76} pose="raise" look={3} />
		<F d={dot(362, 72, 23)} c="sky" /><L d="M345 88l-6 5" />
		{/* What was there before */}
		<F d={box(388, 128, 100, 108)} /><T x={438} y={154} size={15}>Before it</T><T x={438} y={173} size={15}>existed</T><T x={438} y={208} size={24}>+40.6%</T>
		{/* The win, losing its air */}
		<L d="M526 160q-14 40 6 76" thin />
		<g className={s.sag}><F d="M526 162q-46-26-42-68 4-34 44-34t44 36q2 40-46 66z" c="yellow" /><F d="M520 162l6-3 7 3-4 9h-6z" c="yellow" thin /><T x={528} y={98} size={17}>22.3%</T><T x={528} y={118} size={14}>more!</T><L d="M500 134q10 6 20 4M556 78q4 10 0 20" thin /></g>
	</>
);

const Rock = () => (
	<>
		<Back c="#e4e0f0" /><Floor c="#a98a6d" />
		<F d={box(240, 24, 62, 84)} c="ink" /><F d="M276 38l8 3-11 28q12 8 4 20t-19 5-6-21q4-7 10-6z" c="brick" thin />
		<Me x={368} y={72} pose="raise" look={3} />
		<path d="M333 66Q328 6 366 5T405 63" className={s.band} /><F d="M324 56h14v34h-14q-6-17 0-34z" c="ink" /><F d="M399 53h14q6 17 0 34h-14z" c="ink" />
		<g transform="translate(416 70) rotate(8)"><F d={box(-13, -34, 28, 48)} c="ink" /><F d={box(-9, -29, 20, 37)} c="sky" thin /></g>
		<g className={s.notes}><L d="M300 60V34l16-4v24" /><F d={dot(295, 61, 5)} c="ink" /><F d={dot(311, 55, 5)} c="ink" /><L d="M452 40V16" /><F d={dot(447, 41, 5)} c="ink" /><L d="M452 16q10 2 10 12" /></g>
		<F d={box(452, 180, 124, 9)} c="wood" /><L d="M464 189v47M564 189v47" />
		<g transform="translate(486 180) scale(1.5)"><Laptop x={0} y={0} w={40} /></g><g className={s.pop}><F d={box(500, 156, 6, 12)} c="blue" thin /><F d={box(510, 150, 6, 18)} c="blue" thin /><F d={box(520, 160, 6, 8)} c="blue" thin /></g>
		{/* The no, crumpled */}
		<F d="M250 236l-6-16 12-14 18-3 16 10 2 16-10 9z" /><L d="M254 212l12 8 10-10M262 230l6-10 16 4" thin />
	</>
);

const Letter = () => (
	<>
		<Back c="#f8edd2" /><Floor />
		{/* The window with the real sky */}
		<F d={box(376, 16, 190, 150)} c="sky" /><F d="M376 116q50-24 96-6t94-8v64H376z" c="green" thin /><F d={dot(520, 62, 20)} c="yellow" /><L d="M471 16v150M376 90h190" /><F d={box(362, 166, 218, 12)} c="wood" />
		{/* Years as books on the sill */}
		{[['brick', 44], ['blue', 52], ['green', 40], ['yellow', 48]].map(([c, h], i) => <F key={c} d={box(484 + i * 17, 166 - h, 16, h)} c={c} />)}
		{/* Two chocolates, still */}
		{[376, 400].map((x) => <g key={x}><F d={box(x, 142, 18, 24)} c="dark" /><F d={box(x - 1, 152, 20, 14)} c="yellow" /></g>)}
		<Me x={302} y={76} pose="raise" look={3} />
		<g className={s.glide}><g transform="translate(404 62) rotate(-8)"><F d={box(-38, -25, 76, 50)} /><L d="M-38-25L0 6l38-31" /><T x={0} y={20} size={13}>Dear me</T></g></g>
		<Clock x={150} y={64} r={30} /><F d={box(110, 150, 86, 86)} c="wood" /><F d={dot(153, 128, 20)} c="green" /><F d={box(140, 134, 26, 18)} c="brick" />
		<F d={box(640, 40, 70, 90)} /><L d="M652 60h46M652 76h46M652 92h30" thin />
	</>
);

const Ghost = ({ x, y, k = 1 }) => <g transform={`translate(${x} ${y}) scale(${k})`}><path className={s.dash} d="M0 4a26 28 0 1 0 .1 0zM-38 156q-6-82 38-88 44 6 38 88z" /></g>;
const Next = () => (
	<>
		<path d="M0 236h800" className={s.dash} />
		<Me x={278} y={74} look={3} />
		<Ghost x={392} y={76} k={0.92} /><Ghost x={466} y={94} k={0.82} /><Ghost x={538} y={82} k={0.88} /><Ghost x={640} y={80} k={0.94} />
	</>
);

export const ART = { script: Script, school: School, startup: Startup, move: Move, look: Look, rock: Rock, letter: Letter, next: Next };
