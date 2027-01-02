// The drawn me, sitting cross-legged, in layers that can move: body, arms, head, eyes and mouths. Run: node cutouts.js  Writes cut/*.png
// Every layer is the same 900 x 750 picture, so they simply lie on top of each other; `-edge` is the paper's white edge, for under everything.
const fs = require('fs'); const path = require('path'); const Module = require('module');
const file = path.join(__dirname, '../comic.js');
const src = fs.readFileSync(file, 'utf8').split('\n(async () => {')[0].replace("MADDER: '#cd6070'", "MADDER: '#d5493a'").replace("BLUE: '#7796cc'", "BLUE: '#233fba'")
	// the face in three parts: without eyes and mouth, only the eyes, only the mouth
	.replace("function face(mood) {", "function face(mood) { const P = mood?.part; if (!P || P === 'face') {").replace("		if (mood?.eyes === 'closed') {", "		ink('M0 7Q-2 11.5 1 12.8', null, { w: 5 }); } if (P === 'face') return; if (P === 'mouth') { mood.draw(); return; } if (P === 'shut') { for (const x of [-10.6, 10.6]) ink(`M${x - 7} 0Q${x} 5 ${x + 7} 0`, null, { w: 9 }); } \n		if (mood?.eyes === 'closed') {")
	.replace("for (const x of [-10.6, 10.6]) { ink(`M${x - 8} 0.6Q", "if (P !== 'shut') for (const x of [-10.6, 10.6]) { ink(`M${x - 8} 0.6Q").replace("		if (mood) { ink(mood.mouth", "		if (P) return; if (mood) { ink(mood.mouth") + `
const part = (p, more = {}) => () => onHead(() => face({ part: p, ...more }));
const mouth = (draw) => part('mouth', { draw });
const open = (w, h, teeth) => mouth(() => { ink(\`M\${-w} 20Q0 \${20 - h * 0.25} \${w} 20Q\${w * 0.9} \${20 + h} 0 \${20 + h}Q\${-w * 0.9} \${20 + h} \${-w} 20Z\`, 'INK', { w: 6 }); if (teeth) ink(\`M\${-w * 0.72} 20.6Q0 \${20 - h * 0.1} \${w * 0.72} 20.6L\${w * 0.6} 23.4Q0 24.4 \${-w * 0.6} 23.4Z\`, WHITE, { line: false }); });
const LAYERS = {
	body: () => { shirt(); ink('M-26 114Q-54 122 -50 138Q-30 150 0 143Q30 150 50 138Q54 122 26 114Z', 'INK'); pale('M-34 126Q-4 124 22 141', 3); ink('M-50 138Q-58 142 -50 148Q-34 151 -24 145Z', DYE.WOOD, { w: 5 }); ink('M50 138Q58 142 50 148Q34 151 24 145Z', DYE.WOOD, { w: 5 }); },
	left: () => arm([[-16, 66], [-40, 88], [-30, 116]], DYE.CLOTH),
	right: () => arm([[16, 66], [40, 88], [30, 116]], DYE.CLOTH),
	ear: () => { arm([[16, 68], [56, 78], [41, 20]], DYE.CLOTH); ink('M33 20Q27 2 36 -5Q46 -9 49 6Q50 14 47 20Z', DYE.SKIN, { w: 6 }); ink('M33 14Q28 12 27 6', null, { w: 5 }); },
	hand: () => { arm([[16, 68], [44, 94], [68, 74]], DYE.CLOTH); ink('M63 72Q56 64 58 56Q62 51 65 58L68 62Q74 50 86 50Q94 53 89 62Q84 72 73 79Z', DYE.SKIN, { w: 6 }); },
	head: () => { ink('M-8 44V56Q0 60 8 56V44Z', DYE.SKIN, { w: 5 }); part('face')(); },
	'eyes-front': part('eyes', { eyes: [0, 0] }), 'eyes-down': part('eyes', { eyes: [0.2, 3] }), 'eyes-up': part('eyes', { eyes: [2.4, -2] }), 'eyes-shut': part('shut', { eyes: [0, 0] }),
	'mouth-soft': mouth(() => ink('M-8 21Q0 28 9 20', null, { w: 9 })), 'mouth-hm': mouth(() => ink('M-5 23Q1 21.6 6 22.6', null, { w: 9 })),
	'mouth-a': open(7, 7), 'mouth-b': open(10, 11, true), 'mouth-c': open(5, 9), 'mouth-d': open(9, 5, true),
};
(async () => { for (const [name, draw] of Object.entries(LAYERS)) {
	shake = 1; pen.out = []; lit = true; at = [150, 82, 1, 1, 0]; draw();
	const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 750" width="1800" height="1500">' + pen.out.join('').replaceAll('"PAPER"', '"#ffffff"') + '</svg>';
	const art = await sharp(Buffer.from(svg)).png().toBuffer(); const to = '${path.join(__dirname, 'cut')}/';
	await sharp(art).toFile(to + name + '.png');
	if (/eyes|mouth/.test(name)) continue;
	const wide = await sharp(art).extractChannel(3).blur(4).toColourspace('b-w').raw().toBuffer(); for (let i = 0; i < wide.length; i++) wide[i] = wide[i] > 14 ? 255 : 0;
	const edge = await sharp(wide, { raw: { width: 1800, height: 1500, channels: 1 } }).blur(1.2).toColourspace('b-w').raw().toBuffer();
	await sharp({ create: { width: 1800, height: 1500, channels: 3, background: '#fffdf8' } }).joinChannel(edge, { raw: { width: 1800, height: 1500, channels: 1 } }).png().toFile(to + name + '-edge.png');
} })();`;
const m = new Module(file); m.filename = file; m.paths = Module._nodeModulePaths(path.dirname(file)); m._compile(src, file);
