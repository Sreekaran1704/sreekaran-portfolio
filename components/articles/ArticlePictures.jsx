import s from './Articles.module.css';

// One scene per article that does what the article explains, painted by
// design/comic.js. Keyed by the article's id in data/articlesData.js.
const SCENES = {
	1: { size: [366, 170], alt: '“Once upon a” and a gap. I hold up the biggest card, “time”. The cards for “midnight” and “mountain” are much smaller' },
	2: { size: [366, 170], alt: 'A girl turning over cards on a line. The letters of “magic” have numbers on their backs: 109, 97 and 103 so far, with “i” and “c” still to turn' },
	3: { size: [366, 170], alt: 'Me as a tailor, cutting the word “unbelievable” into three pieces of cloth: “un”, “believ” and “able”' },
	4: { size: [366, 170], alt: 'Two people at opposite ends of a long bench. She says “I need space.” He pictures a planet and stars' },
	5: { size: [366, 170], alt: 'A father reads to his little girl in bed. Above them, “The girl yawned, so she”, with a line linking “she” back to “girl”' },
	6: { size: [640, 330], alt: 'Me holding a long ruler against a chart of dots: the higher the credit limit, the fewer the missed payments. I ask, “Cause?”' },
	7: { size: [366, 170], alt: 'A training building. Someone with an invitation is walking away, while someone else climbs in through the window' },
};

export default function ArticlePicture({ id }) {
	const { size: [width, height], alt } = SCENES[id];
	// eslint-disable-next-line @next/next/no-img-element -- already sized and compressed by design/comic.js
	return <img className={s.scene} src={`/comic/article-${id}.webp`} width={width * 3} height={height * 3} alt={alt} loading="lazy" />;
}
