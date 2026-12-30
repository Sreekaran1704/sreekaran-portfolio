import b from './Buildings.module.css';

// Three buildings with the front wall off, painted by design/comic.js. The
// building is one picture with every room waiting as a pen drawing. Each room
// also has a painted picture, and the open room's one shows on top.
const wide = (y, h) => [8, y, 384, h];
const left = (y, h) => [8, y, 188, h];
const right = (y, h) => [204, y, 188, h];
const FIVE = [wide(74, 150), left(250, 126), right(250, 126), left(402, 126), right(402, 126)];

// `box` is the picture's frame and `plan` its rooms, in design/comic.js's units.
export const BUILDINGS = {
	avanthi: { plan: FIVE, box: [-10, -44, 420, 602] },
	'sree-nirman': { plan: FIVE, box: [-10, -44, 420, 602] },
	umkc: { plan: [left(92, 126), right(92, 126)], box: [-10, 54, 420, 194] },
};
export const SLAB = 26;

// Where a part of the drawing sits on the picture, as percentages.
export const placed = ([left0, top0, width, height], [x, y, w, h]) => ({ left: `${((x - left0) / width) * 100}%`, top: `${((y - top0) / height) * 100}%`, width: `${(w / width) * 100}%`, height: `${(h / height) * 100}%` });

/* eslint-disable @next/next/no-img-element -- already sized and compressed by design/comic.js */

// One room on its own, painted, for the top of its full story.
export function RoomPicture({ id, at }) {
	const [, , w, h] = BUILDINGS[id].plan[at];
	return <img className={b.room} src={`/comic/${id}-${at}.webp`} width={w * 3} height={h * 3} alt="" />;
}

export default function Building({ id, signs, at }) {
	const { plan, box } = BUILDINGS[id];
	const [, , width, height] = box;
	return (
		<div className={b.building} aria-hidden="true">
			<img className={b.whole} src={`/comic/${id}.webp`} width={width * 3} height={height * 3} alt="" loading="lazy" />
			{plan.map((room, i) => <img key={signs[i]} className={`${b.painted} ${at === i ? b.open : ''}`} style={placed(box, room)} src={`/comic/${id}-${i}.webp`} alt="" loading="lazy" />)}
			<svg viewBox={box.join(' ')}>
				{plan.map(([x, y, w, h], i) => (
					<g key={signs[i]}>
						{at === i && <><rect x={x} y={y} width={w} height={h} className={b.frame} /><rect x={x} y={y + h} width={w} height={SLAB} className={b.slab} /></>}
						<text x={x + w / 2} y={y + h + 18} textAnchor="middle" className={at === i ? b.signLit : b.sign}>{signs[i]}</text>
					</g>
				))}
			</svg>
		</div>
	);
}
