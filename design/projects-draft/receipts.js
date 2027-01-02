// Prints FanHouse's two receipts for rooms.py:  node receipts.js folder   (writes receipt-long.png and receipt-short.png)
// Their lengths are what a customer spent per day before the membership existed: future members 92.2 cents, everyone else 65.6.
const sharp = require('../../node_modules/sharp'); const W = 1600; const LONG = Math.round(W * 2.72);
const print = (name, who, money, items, H, when = 'before the membership') => {
	let y = 0; const out = []; const mid = (t, size, gap, weight = 400, font = 'Courier New', tone = '#1d1b18') => { y += gap; out.push(`<text x="800" y="${y}" text-anchor="middle" font-family="${font}" font-weight="${weight}" font-size="${size}" fill="${tone}">${t}</text>`); };
	const rule = (gap) => { y += gap; out.push(`<line x1="130" x2="1470" y1="${y}" y2="${y}" stroke="#1d1b18" stroke-width="7" stroke-dasharray="34 22"/>`); };
	mid('FanHouse', 290, 480, 400, 'Georgia'); mid('THE TEAM STORE', 104, 150, 700); rule(110);
	for (const [n, t] of items) { y += 188; out.push(`<text x="130" y="${y}" font-family="Courier New" font-weight="700" font-size="116" fill="#1d1b18">${n}</text><text x="330" y="${y}" font-family="Courier New" font-weight="700" font-size="116" fill="#1d1b18">${t}</text>`); }
	rule(110); mid(who, 150, 205, 700); mid(when, 92, 125, 700); mid(money, 500, 470, 400, 'Georgia', '#1f3ac0'); mid('a day, on average', 92, 190, 700);
	const top = y + 130; let x = 250; let seed = 7; while (x < 1350) { seed = (seed * 16807) % 2147483647; const w = 8 + (seed % 4) * 9; out.push(`<rect x="${x}" y="${top}" width="${w}" height="${Math.max(0, Math.min(230, H - top - 230))}" fill="#1d1b18"/>`); x += w + 9 + (seed % 3) * 8; }
	console.log(name, 'printed to', top + 230, 'of', H);
	return sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="100%" height="100%" fill="#fbf9f3"/>${out.join('')}</svg>`)).png().toFile(`${process.argv[2]}/receipt-${name}.png`);
};
print('long', 'FUTURE MEMBERS', '92¢', [[1, 'Jersey'], [1, 'Scarf'], [1, 'Cap'], [1, 'Flag'], [2, 'Mugs'], [1, 'Foam hand'], [1, 'Poster'], [3, 'Stickers']], LONG);
print('short', 'EVERYONE ELSE', '66¢', [[1, 'Cap'], [1, 'Mug']], Math.round((LONG * 65.6) / 92.2));
// The same two groups once the membership had opened: 96 cents and 78.5.
const B = [[1, 'Jersey'], [1, 'Scarf'], [1, 'Cap'], [1, 'Flag'], [2, 'Mugs'], [1, 'Foam hand'], [1, 'Poster'], [3, 'Stickers']];
print('after-long', 'MEMBERS', '96¢', B, Math.round((LONG * 96) / 92.2), 'after the membership');
print('after-short', 'EVERYONE ELSE', '79¢', [[1, 'Cap'], [1, 'Mug'], [1, 'Scarf'], [1, 'Poster']], Math.round((LONG * 78.5) / 92.2), 'after the membership');
// A member and a twin: both paid 87 cents before, then 93.1 and 94.03.
const pair = (name, who, after) => {
	const H = Math.round((W * 1.95 * after) / 94.03); const t = (s, y, size, font = 'Courier New', tone = '#1d1b18', weight = 700) => `<text x="800" y="${y}" text-anchor="middle" font-family="${font}" font-weight="${weight}" font-size="${size}" fill="${tone}">${s}</text>`; const rule = (y) => `<line x1="130" x2="1470" y1="${y}" y2="${y}" stroke="#1d1b18" stroke-width="7" stroke-dasharray="34 22"/>`;
	return sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="100%" height="100%" fill="#fbf9f3"/>${t('FanHouse', 470, 250, 'Georgia', '#1d1b18', 400)}${t(who, 660, 150)}${rule(780)}${t('before', 950, 120)}${t('87¢', 1290, 360, 'Georgia', '#1d1b18', 400)}${rule(1420)}${t('after', 1590, 120)}${t(`${Math.round(after)}¢`, 2110, 590, 'Georgia', '#1f3ac0', 400)}${t('a day, on average', 2310, 92)}</svg>`)).png().toFile(`${process.argv[2]}/receipt-${name}.png`);
};
pair('long-member', 'MEMBERS', 93.1); pair('twin', 'THEIR TWINS', 94.03);
