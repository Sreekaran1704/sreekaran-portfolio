import readingTimes from '../../data/readingTimes.json';

// Minutes come from scripts/reading-times.mjs, which counts the words on each
// built page, leaving out folded extras and tables.
export default function ReadingTime({ url }) {
	return readingTimes[url] ? <> · {readingTimes[url]} min read</> : null;
}
