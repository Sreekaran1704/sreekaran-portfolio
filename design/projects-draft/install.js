// Puts finished room pictures on the site:  node install.js folder name...   (folder/hands-wide.png and hands-tall.png become public/projects/hands-*.webp)
// Prints the color of the wall along the top of the photo and of the floor, for --wall and --floor in Projects.module.css.
const sharp = require('../../node_modules/sharp'); const [, , from, ...names] = process.argv; const to = `${__dirname}/../../public/projects`;
const hex = (c) => `#${[...c].slice(0, 3).map((v) => v.toString(16).padStart(2, '0')).join('')}`;
(async () => { for (const n of names) {
	const wide = `${from}/${n}-wide.png`; const tall = `${from}/${n}-tall.png`; const q = { quality: 84, smartSubsample: true };
	await sharp(wide).removeAlpha().webp(q).toFile(`${to}/${n}-wide.webp`); await sharp(wide).removeAlpha().resize(1600).webp(q).toFile(`${to}/${n}-wide-s.webp`); await sharp(tall).removeAlpha().webp(q).toFile(`${to}/${n}-tall.webp`);
	const row = await sharp(wide).removeAlpha().extract({ left: 0, top: 0, width: 2880, height: 6 }).resize(17, 1, { fit: 'fill' }).raw().toBuffer(); const floor = await sharp(wide).removeAlpha().extract({ left: 0, top: 1794, width: 2880, height: 6 }).resize(1, 1, { fit: 'fill' }).raw().toBuffer();
	console.log(n, JSON.stringify(await sharp(tall).metadata().then((m) => [m.width, m.height])), `--wall: linear-gradient(90deg, ${[...Array(17)].map((_, i) => hex(row.subarray(i * 3))).join(', ')}); --floor: ${hex(floor)};`);
} })();
