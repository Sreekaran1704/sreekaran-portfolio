// The place names as outlines in the site's own typeface, for the standing letters. Writes cut/<name>.svg
const fs = require('fs'); const fk = require('../../node_modules/next/dist/compiled/@next/font/dist/fontkit');
const font = (fk.default || fk)(fs.readFileSync(__dirname + '/../../styles/fonts/sentient/Sentient-Variable.woff2'));
for (const [id, t] of [['warangal', 'Warangal'], ['hyderabad', 'Hyderabad'], ['kansas', 'Kansas City']]) {
	let x = 0; const run = font.layout(t); const d = run.glyphs.map((g, i) => { const p = `<path transform="translate(${x} 1000) scale(1 -1)" d="${g.path.toSVG()}"/>`; x += run.positions[i].xAdvance; return p; }).join('');
	fs.writeFileSync(`${__dirname}/cut/${id}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" width="${x}" height="1400" viewBox="0 0 ${x} 1400">${d}</svg>`); console.log(id, x, font.unitsPerEm);
}
