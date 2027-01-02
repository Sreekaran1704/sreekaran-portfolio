// node design/small-fixes.js : makes two sets of pictures easier to read words on (January 2027). Reads the originals in
// archive/before-small-fixes-2027/, so it can run again.
//   seats-wide: the two left patches of window light are half as bright, because the cover's words cross them
//   the blue pencils: a deeper blue, so their white names pass contrast
const sharp = require('sharp');
const from = 'archive/before-small-fixes-2027';
const edit = async (src, out, change, quality) => {
	const { data, info } = await sharp(src).raw().toBuffer({ resolveWithObject: true });
	change(data, info);
	await sharp(data, { raw: { width: info.width, height: info.height, channels: info.channels } }).webp({ quality, smartSubsample: true }).toFile(out);
};
const dim = (d, { width: W, height: H, channels: c }) => {
	const marks = [0.03, 0.235, 0.425].map((x) => Math.round(x * W)); // bare wall beside the patches
	for (let y = Math.round(H * 0.04); y < H * 0.6; y++) {
		const wall = marks.map((m) => [0, 1, 2].map((k) => { let sum = 0; for (let x = m - 12; x < m + 12; x++) sum += d[(y * W + x) * c + k]; return sum / 24; }));
		for (let x = marks[0]; x < marks[2]; x++) {
			const n = x < marks[1] ? 0 : 1;
			const t = (x - marks[n]) / (marks[n + 1] - marks[n]);
			for (let k = 0; k < 3; k++) {
				const i = (y * W + x) * c + k;
				const base = wall[n][k] * (1 - t) + wall[n + 1][k] * t;
				d[i] = Math.round(base + (d[i] - base) * 0.5);
			}
		}
	}
};
const deepen = (d, { channels: c }) => {
	for (let i = 0; i < d.length; i += c) {
		if (d[i + 3] < 8) continue;
		const much = Math.min(1, Math.max(0, (d[i + 2] - Math.max(d[i], d[i + 1]) - 30) / 60));
		d[i] *= 1 - 0.12 * much; d[i + 1] *= 1 - 0.19 * much; d[i + 2] *= 1 - 0.14 * much;
	}
};
(async () => {
	for (const size of ['wide', 'wide-s']) await edit(`${from}/projects/seats-${size}.webp`, `public/projects/seats-${size}.webp`, dim, 88);
	for (const size of ['wide', 'tall']) for (let i = 0; i < 8; i++) await edit(`${from}/skills/${size}-${i}-blue.webp`, `public/skills/${size}-${i}-blue.webp`, deepen, 90);
})();
