// Turns renders/*.png into the site's photos in public/writing/: graded to the page's paper, one size for phones, two for laptops.
const fs = require('fs'); const { execFileSync } = require('child_process'); const s = require('../../node_modules/sharp');
const to = `${__dirname}/../../public/writing`; fs.mkdirSync(to, { recursive: true });
(async () => {
	for (const f of fs.readdirSync(`${__dirname}/renders`).filter((n) => /-(wide|tall)\.png$/.test(n))) {
		const src = `${__dirname}/renders/${f}`; const out = `${to}/${f.replace('.png', '.webp')}`; if (fs.existsSync(out) && fs.statSync(out).mtimeMs > fs.statSync(src).mtimeMs) continue;
		const tmp = `${require('os').tmpdir()}/writing-${f}`; execFileSync('node', [`${__dirname}/grade.js`, src, tmp]);
		await s(tmp).webp({ quality: 84, effort: 5 }).toFile(out); if (f.includes('wide')) await s(tmp).resize(1600).webp({ quality: 82, effort: 5 }).toFile(out.replace('.webp', '-s.webp')); fs.unlinkSync(tmp);
	}
})();
