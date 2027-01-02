// The drawn me and the people around me, as paper cut-outs with a white edge. Reading on top of the pile. Run: node cutouts.js  Writes cut/*.png
// Borrows the pen, faces and poses of design/comic.js without its rooms.
const fs = require('fs'); const path = require('path'); const Module = require('module');
const file = path.join(__dirname, '../comic.js');
const src = fs.readFileSync(file, 'utf8').split('\n(async () => {')[0].replace("MADDER: '#cd6070'", "MADDER: '#d5493a'").replace("BLUE: '#7796cc'", "BLUE: '#233fba'") + `
const W = 300, H = 250;
const FIG = {
	read: () => { // sitting on the edge of the pile, feet hanging, a small blue book open in both hands
		for (const k of [-1, 1]) inside(k * 13, 0, 1, () => { ink('M-10 112Q-12 104 0 104Q12 104 10 114L8 168H-7Z', 'INK'); beads(0, 120, 0, 162); ink('M-8 168Q-16 173 -14 178H9V168Z', DYE.WOOD, { w: 5 }); }, k < 0 ? 1 : -1);
		shirt(); head(look(0.4, 3.6, 'soft')); arm([[-16, 66], [-36, 88], [-19, 101]], DYE.CLOTH); arm([[16, 66], [36, 88], [19, 101]], DYE.CLOTH);
		ink('M0 86Q-12 78 -27 82V107Q-12 103 0 111Q12 103 27 107V82Q12 78 0 86Z', DYE.BLUE, { w: 6 }); ink('M0 86V111', null, { w: 5 });
	},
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
