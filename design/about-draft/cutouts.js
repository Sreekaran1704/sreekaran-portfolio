// The drawn me and the people around me, as paper cut-outs with a white edge. Asleep, and leaning on the last paper cup. Run: node cutouts.js  Writes cut/*.png
// Borrows the pen, faces and poses of design/comic.js without its rooms.
const fs = require('fs'); const path = require('path'); const Module = require('module');
const file = path.join(__dirname, '../comic.js');
const src = fs.readFileSync(file, 'utf8').split('\n(async () => {')[0].replace("MADDER: '#cd6070'", "MADDER: '#d5493a'").replace("BLUE: '#7796cc'", "BLUE: '#233fba'") + `
const W = 300, H = 250;
const FIG = {
	sleep: () => { shirt(); head(CLOSED); },
	peek: () => { legs(); arm([[-15, 65], [-31, 88], [-25, 112]], DYE.CLOTH); shirt(); head(look(3.2, 2.6)); arm([[16, 66], [44, 78], [74, 70]], DYE.CLOTH); },
};
(async () => { for (const [name, draw] of Object.entries(FIG)) {
	pen.out = []; lit = true; at = [150, 62, 1, 1, 0]; draw();
	const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 750" width="1800" height="1500">' + pen.out.join('').replaceAll('"PAPER"', '"#ffffff"') + '</svg>';
	const art = await sharp(Buffer.from(svg)).png().toBuffer();
	const edge = await sharp(art).extractChannel(3).blur(9).threshold(14).blur(1.2).toColourspace('b-w').raw().toBuffer();
	const back = await sharp({ create: { width: 1800, height: 1500, channels: 3, background: '#fffdf8' } }).joinChannel(edge, { raw: { width: 1800, height: 1500, channels: 1 } }).png().toBuffer();
	await sharp(back).composite([{ input: art }]).png().toFile('${path.join(__dirname, 'cut')}/' + name + '.png');
} })();`;
const m = new Module(file); m.filename = file; m.paths = Module._nodeModulePaths(path.dirname(file)); m._compile(src, file);
