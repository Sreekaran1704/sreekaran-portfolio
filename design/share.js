// Makes the pictures shown when a link is shared (LinkedIn, WhatsApp, iMessage, X):
// public/og/home.jpg for the site and public/og/<name>.jpg for a project, 1200 x 630.
// A project's picture is its own room with its own headline (data/lightStories.js), so the link looks like the page it opens.
// Fonts and pictures come from the running site, so the two always match.
// Run: npx next build && npx next start -p 3111   then: node design/share.js http://localhost:3111 public/og [name]
// After changing a picture, raise SHARE_VERSION in components/PagesMetaHead.jsx: apps remember the old one by its address.
const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const sharp = require('sharp');

const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const [site, out, only] = process.argv.slice(2);

// How each room is framed: `size` of the headline, `wide` its width, `up` how much of the photo's spare height is cut from the top (0 to 1).
const FRAME = {
	lettersplus: { size: 76, wide: 450, up: 1 },
	southwest: { size: 78, wide: 540, up: 0.9 },
	fanhouse: { size: 80, wide: 560, up: 0.35 },
	'nothing-x': { size: 78, wide: 570, up: 0.75 },
	loan: { size: 82, wide: 530, up: 0.75 },
	dialhack: { size: 84, wide: 430, up: 1 },
	photocull: { size: 92, wide: 560, up: 1 },
	'connect-head': { size: 88, wide: 540, up: 0.9 },
	'market-pulse': { size: 92, wide: 540, up: 0.9 },
	stories: { size: 96, wide: 560, up: 1 },
	medpredicts: { size: 88, wide: 540, up: 1 },
	insurance: { size: 86, wide: 560, up: 0.85 },
	recommenderx: { size: 86, wide: 540, up: 1 },
	students: { size: 78, wide: 500, up: 0.5 },
};

const CSS = `
#share{position:fixed;inset:0;z-index:2147483647;overflow:hidden;background:#070b14;color:var(--ink,#161412)}
#share *{animation:none!important;transition:none!important}
#share img{position:absolute;display:block;max-width:none}
#share h1{position:absolute;left:56px;margin:0;color:inherit;font:400 80px/1.04 var(--np-headline);letter-spacing:-.03em;text-wrap:balance}
#share .room{left:0;width:1200px;height:750px}
#share .name{left:54px;bottom:42px;width:270px;height:auto}
#share.night .name{filter:invert(1) sepia(.12)}
/* The home picture: the night window from the front page, with the lettering across it. */
#share .sky{position:absolute;inset:0;background:radial-gradient(60% 80% at 52% 50%,#2a3f68 0,#14213d 42%,#080d19 100%)}
#share .moon{left:482px;top:178px;width:292px;height:auto;filter:drop-shadow(0 0 70px rgba(170,195,245,.45))}
#share .clouds{left:-120px;bottom:-20px;width:1560px;height:auto;opacity:.5;filter:brightness(.55)}
#share .plane{left:800px;top:212px;width:200px;height:auto;rotate:14deg;filter:brightness(.97) saturate(.35) drop-shadow(0 0 22px rgba(190,210,255,.35))}
#share .window{left:0;bottom:0;width:1200px;height:auto;filter:brightness(.82) contrast(1.08)}
#share .curtain{right:-34px;top:-14px;width:236px;height:660px;object-fit:cover;object-position:left top;filter:brightness(.8) drop-shadow(-14px 0 22px rgba(0,0,0,.6))}
#share .shade{position:absolute;inset:0;background:radial-gradient(56% 52% at 10% 100%,rgba(4,6,11,.92) 45%,transparent),linear-gradient(rgba(4,6,11,.86),transparent 38%,transparent 60%,rgba(4,6,11,.7))}
#share .plate{left:50px;top:42px;width:1100px;height:auto;filter:invert(1) sepia(.12)}
`;
const HOME = `<div class="sky"></div><img class="moon" src="/film/l/moon.webp"><img class="clouds" src="/night/clouds.webp"><img class="plane" src="/night/plane.webp"><img class="window" src="/night/window.webp"><img class="curtain" src="/night/curtain.webp"><div class="shade"></div><img class="plate" src="/nameplate/portfolio.svg"><h1 style="left:56px;bottom:38px;font-size:52px;width:600px">Data scientist by training, designer by habit</h1>`;

const wait = (ms) => new Promise((r) => { setTimeout(r, ms); });

(async () => {
	const { stories } = await import(path.join(__dirname, '../data/lightStories.js'));
	const all = stories.map((story) => ({ ...story, name: path.basename(story.meta.image).replace(/\.\w+$/, '') }));
	const cards = [{ name: 'home', html: HOME, ink: '#f4f1e8', night: true }, ...all.map(({ name, title, photo, ink, tone }) => {
		const { size, wide, up, top = 54 } = FRAME[name];
		const night = tone === 'night';
		return { name, night, ink: ink || (night ? '#f6ecd8' : '#161412'), html: `<img class="room" style="top:${-120 * up}px" src="/projects/${photo}-wide.webp"><h1 style="top:${top}px;font-size:${size}px;width:${wide}px">${title}</h1><img class="name" src="/nameplate/name-small.svg">` };
	})];
	const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'share-'));
	const port = 9900 + Math.floor(Math.random() * 90);
	const chrome = spawn(CHROME, ['--headless=new', '--hide-scrollbars', `--user-data-dir=${profile}`, `--remote-debugging-port=${port}`, 'about:blank'], { stdio: 'ignore' });
	try {
		let page;
		for (let i = 0; i < 60 && !page; i++) {
			await wait(200);
			page = await fetch(`http://127.0.0.1:${port}/json`).then((r) => r.json()).then((tabs) => tabs.find((t) => t.type === 'page')).catch(() => null);
		}
		const ws = new WebSocket(page.webSocketDebuggerUrl);
		await new Promise((r) => { ws.onopen = r; });
		let id = 0;
		const open = new Map();
		ws.onmessage = (m) => { const d = JSON.parse(m.data); if (open.has(d.id)) { open.get(d.id)(d); open.delete(d.id); } };
		const send = (method, params = {}) => new Promise((r) => { open.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
		const run = async (expression) => {
			const { result } = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
			if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
			return result.result.value;
		};
		await send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 2, mobile: false });
		await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
		await send('Page.navigate', { url: `${site}/?edition=colour` });
		await wait(3500);
		await run(`document.head.insertAdjacentHTML('beforeend', ${JSON.stringify(`<style>${CSS}</style>`)})`);
		for (const card of cards) {
			if (only && only !== card.name) continue;
			const room = await run(`(async () => {
				const c = ${JSON.stringify(card)};
				document.getElementById('share')?.remove();
				const box = document.createElement('div');
				box.id = 'share';
				box.className = c.night ? 'night' : '';
				box.style.setProperty('--ink', c.ink);
				box.innerHTML = c.html;
				document.body.append(box);
				await document.fonts.ready;
				await Promise.all([...box.querySelectorAll('img')].map((i) => i.decode()));
				const range = document.createRange();
				range.selectNodeContents(box.querySelector('h1'));
				const h = range.getBoundingClientRect();
				const name = box.querySelector('.name')?.getBoundingClientRect();
				return 'words end at x ' + Math.round(h.right) + (name ? ', gap above the name ' + Math.round(name.top - h.bottom) : '');
			})()`);
			const shot = await send('Page.captureScreenshot', { format: 'png' });
			await sharp(Buffer.from(shot.result.data, 'base64')).resize(1200, 630).jpeg({ quality: 90, chromaSubsampling: '4:4:4', mozjpeg: true }).toFile(path.join(out, `${card.name}.jpg`));
			console.log(card.name, room);
		}
	} finally {
		chrome.kill();
		await wait(400);
		fs.rmSync(profile, { recursive: true, force: true });
	}
})().catch((e) => { console.error(e); process.exitCode = 1; });
