// The drawn me and the people around me, as paper cut-outs with a white edge. Run: node cutouts.js  Writes cut/*.png
// Borrows the pen, faces and poses of design/comic.js without its rooms.
const fs = require('fs'); const path = require('path'); const Module = require('module');
const file = path.join(__dirname, '../comic.js');
const src = fs.readFileSync(file, 'utf8').split('\n(async () => {')[0].replace("MADDER: '#cd6070'", "MADDER: '#d5493a'").replace("BLUE: '#7796cc'", "BLUE: '#233fba'") + `
const W = 300, H = 250;
const FIG = {
	ads: () => { legs(); arm(ARMS.down, DYE.CLOTH); shirt(); head(look(3.2, 0.8, 'flat')); arm([[16, 66], [38, 88], [20, 106]], DYE.CLOTH); },
	marks: () => { sit(look(0.6, 3.4, 'flat')); rest([-14, 100], [18, 100]); inside(2, 84, 1, () => sheet(-17, -13, 34, 26, 3, DYE.GOLD)); },
	savings: () => { sit(look(3, 3)); arm([[-16, 66], [-36, 92], [-14, 104]], DYE.CLOTH); arm([[16, 66], [44, 80], [66, 96]], DYE.CLOTH); },
	python: () => { legs(); shirt(); arm([[-15, 66], [-44, 70], [-58, 40]], DYE.CLOTH); arm([[15, 66], [44, 74], [66, 46]], DYE.CLOTH); head(); },
	fees: () => { shirt(); ink('M-26 116Q-50 126 -46 140Q-30 150 0 143Q30 150 46 140Q50 126 26 116Z', 'INK'); head(look(0, 3.4, 'soft')); arm([[-16, 66], [-38, 88], [-22, 100]], DYE.CLOTH); arm([[16, 66], [38, 88], [22, 100]], DYE.CLOTH); sheet(-34, 78, 30, 21, 3, DYE.GOLD); sheet(4, 78, 30, 21, 3, DYE.GOLD); },
	desk: () => { sit(look(3.4, -0.6, 'flat')); rest([-12, 104], [22, 104]); },
	point: () => { sit(look(3.2, -0.8, 'flat')); arm([[-16, 66], [-36, 92], [-14, 104]], DYE.CLOTH); arm([[16, 66], [50, 70], [84, 44]], DYE.CLOTH); },
	pin: () => { arm([[-15, 65], [-29, 84], [-25, 112]], DYE.CLOTH); legs(); arm([[14, 68], [42, 48], [50, 6]], DYE.CLOTH); behind(); },
	hat: () => me([[14, 66], [44, 82], [76, 74]], () => inside(82, 72, 2.1, () => helmet(0, 0, DYE.GOLD)), null, look(3.2, 0.6)),
	edit: () => behind(headphones),
	jam: () => { sit(look(0.6, 3.6, 'flat')); rest([-22, 100], [22, 100]); },
	man: () => person('short', DYE.MADDER, false, [-2.4, 0.6]),
	woman: () => person('bun', DYE.CLOTH, false, [-2.4, 0.6]),
	manfull: () => { legs(); person('short', DYE.MADDER, false, [-2.4, 0.6]); },
	womanfull: () => { legs(); person('bun', DYE.CLOTH, false, [-2.4, 0.6]); },
	plaits: () => inside(0, 40, 1, () => seen(0, 0, 1, 'plaits', DYE.CLOTH)),
	boy: () => inside(0, 40, 1, () => seen(0, 0, 1, 'short', DYE.MADDER)),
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
