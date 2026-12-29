// Makes the site's icons: the masthead's own S, solid, on one solid color.
// The same drawing at every size; only the tab's S is a touch larger and heavier.
// Run: node design/favicon.js public   (then raise ?v= in PagesMetaHead.jsx and site.webmanifest)
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const GROUND = '#a63428';
const LETTER = '#f8eedd';
// The S exported from design/nameplate.html (icon-s), without its engraved cut.
const BODY = 'M117.2-171.8C116.7-170.3 116.3-164.0 114.3-162.4C112.3-160.9 109.1-160.8 105.4-162.5C101.6-164.2 96.5-169.6 91.7-172.5C86.9-175.5 81.8-178.5 76.4-180.2C70.9-181.8 64.8-182.4 58.9-182.5C53.0-182.6 46.8-182.2 40.8-180.8C34.8-179.5 28.5-177.7 23.0-174.6C17.5-171.5 12.0-166.9 7.8-162.0C3.6-157.1 0.3-150.9-2.1-145.0C-4.6-139.2-6.2-133.2-7.1-126.9C-7.9-120.5-8.9-114.1-7.1-107.1C-5.3-100.1-1.3-90.6 3.7-84.9C8.7-79.3 17.1-75.9 23.0-73.0C28.9-70.1 33.9-69.5 39.0-67.6C44.0-65.7 48.4-63.7 53.2-61.5C57.9-59.3 63.2-56.8 67.4-54.4C71.7-52.0 76.5-48.9 78.8-47.1C81.1-45.2 80.7-45.2 81.5-43.1C82.3-41.0 82.7-38.2 83.4-34.5C84.1-30.8 85.2-25.1 85.8-20.9C86.4-16.7 87.5-12.6 86.9-9.3C86.2-6.1 85.0-3.2 82.0-1.3C79.1 0.5 73.9 1.4 69.3 1.7C64.6 2.0 59.3 1.2 54.3 0.4C49.2-0.4 44.0-1.8 39.1-3.0C34.3-4.2 29.5-5.9 25.2-6.8C20.9-7.8 16.8-7.5 13.2-8.5C9.5-9.5 4.8-10.1 3.2-13.0C1.6-15.9 2.6-21.5 3.7-25.8C4.8-30.2 8.6-36.4 9.8-39.3C11.0-42.1 10.7-42.2 10.9-42.8A13.24201488732631 13.24201488732631 0 0 0-14.9-49.2L-14.9-49.2C-15.0-48.5-15.7-48.7-15.6-44.9C-15.5-41.2-15.2-32.8-14.2-26.7C-13.2-20.5-12.0-14.3-9.5-8.0C-6.9-1.6-3.7 6.6 1.1 11.4C5.8 16.2 13.0 19.1 19.0 20.9C24.9 22.6 31.0 21.9 36.7 21.8C42.5 21.7 47.9 20.9 53.6 20.4C59.2 19.9 64.7 19.5 70.6 18.6C76.5 17.7 82.9 17.6 89.0 14.8C95.2 12.0 102.9 7.1 107.5 1.8C112.2-3.6 114.9-11.1 117.0-17.4C119.2-23.7 120.5-29.0 120.4-35.8C120.4-42.7 120.3-51.5 116.6-58.5C112.8-65.5 103.8-73.4 97.8-77.7C91.8-82.0 85.8-82.5 80.4-84.5C75.0-86.5 70.2-87.9 65.1-89.8C60.0-91.7 54.6-93.9 49.7-96.0C44.8-98.1 39.3-100.2 35.8-102.2C32.2-104.1 30.1-105.7 28.4-107.7C26.7-109.6 26.4-110.9 25.5-114.0C24.7-117.1 23.7-121.9 23.1-126.2C22.5-130.5 21.7-135.4 21.7-139.8C21.7-144.2 21.8-148.9 23.2-152.7C24.6-156.5 27.0-160.4 30.3-162.7C33.5-165.0 38.3-166.2 42.6-166.5C47.0-166.8 51.9-165.5 56.5-164.4C61.1-163.3 65.6-161.1 70.3-159.8C75.1-158.6 80.3-158.0 85.2-156.7C90.2-155.5 94.0-154.1 100.0-152.2C106.1-150.3 114.9-144.2 121.4-145.5C127.9-146.8 135.9-157.7 138.8-160.2A12.28264235951734 12.28264235951734 0 0 0 117.2-171.8Z';

// `fat` thickens the stroke so it survives in a handful of pixels.
const icon = (height, fat = 0) => {
	const k = height / 204;
	return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"><rect width="512" height="512" fill="${GROUND}"/><path transform="translate(256 256) scale(${k}) translate(-57.8 77.6)" d="${BODY}" fill="${LETTER}" stroke="${LETTER}" stroke-width="${(fat * 2) / k}" stroke-linejoin="round"/></svg>`);
};
const png = (svg, size) => sharp(svg).resize(size, size, { kernel: 'lanczos3' }).png({ compressionLevel: 9 }).toBuffer();

// An .ico that carries its own 16 and 32 pixel drawings.
const ico = (images) => {
	const head = Buffer.alloc(6 + images.length * 16);
	head.writeUInt16LE(1, 2);
	head.writeUInt16LE(images.length, 4);
	let at = head.length;
	images.forEach(([size, data], i) => {
		const o = 6 + i * 16;
		head.writeUInt8(size, o);
		head.writeUInt8(size, o + 1);
		head.writeUInt16LE(1, o + 4);
		head.writeUInt16LE(32, o + 6);
		head.writeUInt32LE(data.length, o + 8);
		head.writeUInt32LE(at, o + 12);
		at += data.length;
	});
	return Buffer.concat([head, ...images.map(([, data]) => data)]);
};

(async () => {
	const save = (name, data) => fs.writeFileSync(path.join(process.argv[2], name), data);
	const [t16, t32] = [await png(icon(400, 10), 16), await png(icon(400, 4), 32)];
	save('icon-16.png', t16);
	save('icon-32.png', t32);
	save('favicon.ico', ico([[16, t16], [32, t32]]));
	save('apple-touch-icon.png', await png(icon(330), 180));
	save('icon-192.png', await png(icon(330), 192));
	save('icon-512.png', await png(icon(330), 512));
})();
