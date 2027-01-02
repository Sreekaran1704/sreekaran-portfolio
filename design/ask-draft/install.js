// Puts the room (renders/) and the character's layers (cut/) on the site, in public/ask. Run: node install.js
// The lamp's warm tint and the shadow under the paper are baked in, so the browser only moves pictures.
const path = require('path'); const fs = require('fs'); const sharp = require('sharp');
const cut = (n) => path.join(__dirname, 'cut', `${n}.png`); const to = path.join(__dirname, '../../public/ask'); fs.mkdirSync(to, { recursive: true });
const SEPIA = [[0.393, 0.769, 0.189], [0.349, 0.686, 0.168], [0.272, 0.534, 0.131]]; const WARM = SEPIA.map((r, i) => r.map((v, j) => (v * 0.14 + (i === j ? 0.86 : 0)) * 0.93));
const empty = { create: { width: 1800, height: 1500, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } };
const flat = (names) => sharp(empty).composite(names.map((n) => ({ input: cut(n) }))).png().toBuffer();
async function layer(name, names, shadow) {
	const all = await flat(names); const alpha = await sharp(all).extractChannel(3).toColourspace('b-w').raw().toBuffer();
	const warm = await sharp(await sharp(all).removeAlpha().png().toBuffer()).recomb(WARM).png().toBuffer();
	let art = await sharp(warm).joinChannel(alpha, { raw: { width: 1800, height: 1500, channels: 1 } }).png().toBuffer();
	if (shadow) {
		const a = await sharp(art).extractChannel(3).blur(22).linear(0.36, 0).toColourspace('b-w').raw().toBuffer();
		const dark = await sharp({ create: { width: 1800, height: 1500, channels: 3, background: '#000012' } }).joinChannel(a, { raw: { width: 1800, height: 1500, channels: 1 } }).png().toBuffer();
		art = await sharp(empty).composite([{ input: await sharp(dark).extract({ left: 0, top: 0, width: 1800, height: 1476 }).toBuffer(), left: 0, top: 24 }, { input: art }]).png().toBuffer();
	}
	await sharp(art).resize(900).webp({ quality: 88, alphaQuality: 95, effort: 6 }).toFile(path.join(to, `${name}.webp`));
}
Promise.all([
	...['back', 'front'].flatMap((n) => ['wide', 'tall'].map((k) => sharp(path.join(__dirname, 'renders', `${n}-${k}.png`)).webp({ quality: n === 'back' ? 90 : 86, alphaQuality: 95, effort: 6 }).toFile(path.join(to, `${n}-${k}.webp`)))),
	layer('body-edge', ['body-edge', 'left-edge'], true), layer('body', ['body', 'left']), layer('head-edge', ['head-edge'], true), layer('head', ['head']),
	...['right', 'ear', 'hand'].flatMap((n) => [layer(`${n}-edge`, [`${n}-edge`], true), layer(n, [n])]),
	...['front', 'down', 'up', 'shut'].map((n) => layer(`eyes-${n}`, [`eyes-${n}`])), ...['soft', 'hm', 'a', 'b', 'c', 'd'].map((n) => layer(`mouth-${n}`, [`mouth-${n}`])),
]).then(() => console.log('done'));
