// Turns the renders into the site's photos and samples the wall and floor around them for Experience.module.css.
//   node install.js            everything that has been rendered, into public/experience/
//   node install.js colours    print the wall and floor colours
const fs = require('fs'); const s = require('../../node_modules/sharp');
const from = `${__dirname}/renders/site`; const to = `${__dirname}/../../public/experience`; fs.mkdirSync(to, { recursive: true });
// A story's photo loses its top edge, where the walls' ends show. The lab is a shade darker than its render, so the white words on its wall read easily.
const graded = (img, name) => { if (name.endsWith('-close')) return img.extract({ left: 0, top: 24, width: 2400, height: 636 }); if (/^lab-.*(wide|tall)$/.test(name)) return img.ensureAlpha().linear([0.85, 0.85, 0.85, 1], [0, 0, 0, 0]); if (!name.startsWith('world')) return img; const k = 251 / (223 - 34); return img.removeAlpha().linear([k, k * 1.003, k * 1.004], [-34 * k, -34 * k, -34 * k]).modulate({ saturation: 1.06 }); };
const hex = (v) => `#${[...v].map((n) => n.toString(16).padStart(2, '0')).join('')}`;
(async () => {
	if (process.argv[2] === 'colours') {
		for (const n of ['world', 'school', 'site', 'lab']) for (const shape of ['wide', 'tall']) {
			const f = `${to}/${n === 'world' ? n : `${n}-0`}-${shape}.webp`; const { width, height } = await s(f).metadata();
			const row = async (top, k) => { const d = await s(f).extract({ left: 0, top, width, height: 6 }).resize(k, 1, { fit: 'fill' }).removeAlpha().raw().toBuffer(); return Array.from({ length: k }, (_, i) => hex(d.slice(i * 3, i * 3 + 3))); };
			console.log(n, shape, 'wall', `linear-gradient(90deg, ${(await row(0, 9)).join(', ')})`, 'floor', (await row(height - 6, 1))[0]);
		}
		return;
	}
	for (const f of fs.readdirSync(from).filter((n) => n.endsWith('.png'))) {
		const name = f.slice(0, -4); const out = `${to}/${name}.webp`; if (fs.existsSync(out) && fs.statSync(out).mtimeMs > fs.statSync(`${from}/${f}`).mtimeMs) continue;
		await graded(s(`${from}/${f}`), name).webp({ quality: 82, alphaQuality: 90, effort: 5 }).toFile(out);
		if (name.endsWith('-wide')) await graded(s(`${from}/${f}`), name).resize(1600).webp({ quality: 80, alphaQuality: 90, effort: 5 }).toFile(`${to}/${name}-s.webp`);
	}
})();
