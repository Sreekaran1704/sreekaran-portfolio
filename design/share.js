// Makes the pictures shown when a link is shared (LinkedIn, WhatsApp, iMessage, X):
// public/og-image.png for the site and public/og/<name>.png for a project, 1200 x 630. One headline and one picture, big enough to read on a phone.
// The fonts and pictures come from the running site, so the two always match.
// Run: npx next build && npx next start -p 3111   then: node design/share.js http://localhost:3111 public/og [name]
// After changing a picture, raise SHARE_VERSION in components/PagesMetaHead.jsx: apps remember the old one by its address.
const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const sharp = require('sharp');

const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const [site, out, only] = process.argv.slice(2);

const T = (x, y, size, text, more = '') => `<text x="${x}" y="${y}" font-size="${size}" ${more}>${text}</text>`;
const HEAD = 'class="hd"';
const QUIET = '#bfb5a9', BLUE = '#1a5aa6', GREEN = '#1b5e4b', RUST = '#a03c00';

// Data analyst listings by skill, 30 days to 28 December 2026, from the Market Pulse page.
const skills = () => `<svg viewBox="0 0 500 400">${[['Power BI', 308], ['Tableau', 296], ['SQL', 87], ['Python', 19]].map(([n, v], i) =>
	`${T(0, 24 + i * 100, 24, n, 'font-weight="600"')}<rect x="0" y="${36 + i * 100}" width="${v * 1.36}" height="38" fill="${i ? QUIET : BLUE}"/>${T(v * 1.36 + 12, 67 + i * 100, 34, v, HEAD)}`).join('')}</svg>`;

// Test score and judge's score, before and after training, from the story generation page.
const scores = () => `<svg viewBox="0 0 500 400">${[['The test score', 'Lower is better', 45.9, 27.6, 8.2, GREEN, 0], ['The stories', 'Higher is better', 3.8, 3.0, 99, RUST, 215]].map(([n, how, a, b, k, c, y]) =>
	`${T(0, y + 26, 30, n, HEAD)}${T(500, y + 24, 21, how, 'text-anchor="end" fill="#4f545b"')}${[['Before', a, QUIET], ['After', b, c]].map(([w, v, f], i) =>
		`${T(0, y + 78 + i * 54, 22, w, 'font-weight="600"')}<rect x="82" y="${y + 50 + i * 54}" width="${v * k * 0.88}" height="42" fill="${f}"/>${T(82 + v * k * 0.88 + 12, y + 83 + i * 54, 32, v.toFixed(1), HEAD)}`).join('')}`).join('')}</svg>`;

// Of every 100 patients who came back, the first model caught 7.
const patients = () => `<svg viewBox="0 0 500 430">${Array.from({ length: 100 }, (_, i) =>
	`<g transform="translate(${(i % 10) * 50 + 4} ${Math.floor(i / 10) * 38})" fill="${i < 7 ? BLUE : QUIET}"><circle cx="21" cy="8" r="7.5"/><path d="M4 33 Q4 17 21 17 T38 33Z"/></g>`).join('')}${T(0, 421, 25, 'It caught 7 of the 100 who came back', 'font-weight="600"')}</svg>`;

// `from` borrows a project's own picture from the home page.
const CARDS = {
	home: { title: 'Data scientist by training, designer <em>by habit</em>', art: '<div class="phone"><img src="/images/design/shelf-4.webp"></div><img class="env" src="/images/hook/envelope.webp">' },
	lettersplus: { title: 'A letter to yourself, opened <em>a year later</em>', line: 'Lettersplus, my Android diary app', art: '<div class="phone"><img src="/images/design/shelf-4.webp"></div><img class="env" src="/images/hook/envelope.webp">' },
	southwest: { title: 'Did assigned seating slow <em>Southwest</em> down?', line: 'I followed 33 months of flights to find out', from: 'southwest-assigned-seating' },
	'nothing-x': { title: 'Nothing X, redesigned for <em>one hand</em>', line: 'An unofficial concept, 12 screens reworked', from: 'nothing-x-one-handed-redesign' },
	loan: { title: 'The loan forecast that was <em>too good to be true</em>', line: 'I found the leak, and ran it all again', from: 'loan-default-forecasting' },
	fanhouse: { title: 'Members spent more. Was it the <em>membership?</em>', line: 'FanHouse, a study on synthetic data', from: 'fanhouse-membership-analysis' },
	dialhack: { title: 'An earbuds case that <em>controls my Mac</em>', line: 'DialHack, my app for a dial I fidget with', from: 'dialhack-cmf-buds-dial' },
	photocull: { title: 'One good photo <em>out of nine</em>', line: 'PhotoCull suggests which to keep', from: 'photocull' },
	'connect-head': { title: 'My own app for my <em>Sony headphones</em>', line: 'Connect Head, unofficial, for Mac and Android', from: 'connect-head-sony-ult-wear' },
	'market-pulse': { title: 'What data analyst jobs <em>ask for</em>', line: 'Market Pulse, new listings in the 30 days to December 28, 2026', art: skills() },
	stories: { title: 'Better score, <em>worse stories</em>', line: 'I trained a small AI to write fiction', art: scores() },
	medpredicts: { title: '87% right, and <em>still wrong</em>', line: 'My first hospital model, and its rebuild', art: patients() },
	insurance: { title: 'Which customers should get an <em>insurance offer?</em>', line: 'A model, and the working service around it' },
	recommenderx: { title: 'Movies picked by how you <em>rate them</em>', line: 'RecommenderX, my movie recommender' },
	students: { title: 'Could records flag a <em>dropout</em> sooner?', line: 'Coursework: five models, compared' },
};

const CSS = `
#share{position:fixed;inset:0;z-index:99999;background:#e6dfd6;color:#161412;padding:44px 56px 0;overflow:hidden}
#share *{animation:none!important;transition:none!important}
#share .plate{display:block;height:84px;width:auto}
#share.home .plate{width:100%;height:auto}
/* The site's own front: the ikat behind the name, melting towards the top, and the pen's rule under it. */
#share .cloth{position:absolute;top:0;right:0;left:0;height:144px;background:url(/kalamkari/ikat.webp) center -64px/560px 220px repeat-x}
#share.home .cloth{height:180px;background-position:center -44px;background-size:616px 242px}
#share .plate{position:relative}
#share hr{position:relative;border:0;height:9px;background:#161412;margin:11px 0 0;-webkit-mask:url(/kalamkari/menu-rule.webp) 0 0/100% 100%}
/* Cards with words only have an empty right side, so the hook's lotus branch grows in that corner. */
#share .vine{position:absolute;right:32px;bottom:16px;width:528px;transform:scaleX(-1)}
#share .row{display:grid;grid-template-columns:minmax(0,1fr) 500px;gap:52px;height:462px;align-items:center}
#share.home .row{grid-template-columns:minmax(0,1fr) 440px;height:428px}
#share.words .row{grid-template-columns:minmax(0,1fr) 300px}
#share h1{margin:0;font:900 70px/1.03 'Merriweather Headline',serif;letter-spacing:-.018em;text-wrap:balance;color:inherit}
#share.home h1{font-size:76px}
#share.words h1{font-size:88px}
#share h1 em{font-style:italic;font-weight:400;background:linear-gradient(transparent 62%,rgba(242,183,5,.55) 62%,rgba(242,183,5,.55) 90%,transparent 90%)}
#share p{margin:20px 0 0;font:600 27px/1.35 'Merriweather Sans',sans-serif;color:#161412;text-wrap:balance}
#share .art{position:relative;height:400px;display:flex;align-items:center;justify-content:center}
#share .art>*{max-width:100%}
#share .art>svg{width:100%;height:100%;overflow:visible}
#share .art>svg text{font-family:'Merriweather Sans',sans-serif}
#share .art>svg .hd{font-family:'Merriweather Headline',serif;font-weight:900}
/* Borrowed pictures fill the space, with their labels big enough for a small preview. */
#share .art>div:not(.phone){width:100%;height:100%;display:flex;align-items:center}
#share .art>div>*{width:100%;height:100%;flex:none}
#share .art>div>svg text{font-size:17px!important}
#share.southwest .art>div>svg text{font-size:23px!important}
#share.fanhouse .art>div>svg text{font-size:18px!important}
#share.southwest .art>div>svg text[class*=big]{font-size:56px!important}
#share.southwest .art>div>svg text[class*=tag]{font-size:19.5px!important}
#share.loan .art>div>svg text{font-size:16px!important}
#share.nothing-x .art>div>*{justify-content:center;gap:28px}
#share.nothing-x figcaption{font-size:24px!important}
#share.nothing-x .art>div>* span{height:calc(100% - 40px)!important}
#share.nothing-x .art{height:404px}
#share.photocull .art>div>svg,#share.dialhack .art>div>*{height:auto}
#share.dialhack .art img{max-height:none;height:auto}
#share.connect-head .art>div>* > img{width:210px}
#share .art.tall{height:100%;align-self:stretch}
#share .phone{position:absolute;top:32px;right:0;width:270px;height:600px;border-radius:30px 30px 0 0;overflow:hidden}
#share .phone img{width:100%;height:auto;display:block}
/* The envelope stops short of the diary on the sill. */
#share .env{position:absolute;left:-34px;bottom:46px;width:296px;height:auto;clip-path:inset(1px round 8px);filter:drop-shadow(0 12px 16px rgba(40,30,18,.4))}
#share.home .phone{width:250px}
#share.home .env{width:256px}
`;

const wait = (ms) => new Promise((r) => { setTimeout(r, ms); });

(async () => {
	const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'share-'));
	const port = 9900 + Math.floor(Math.random() * 90);
	const chrome = spawn(CHROME, ['--headless=new', '--hide-scrollbars', `--user-data-dir=${profile}`, `--remote-debugging-port=${port}`, 'about:blank'], { stdio: 'ignore' });
	try {
		let page;
		for (let i = 0; i < 60 && !page; i++) {
			await wait(200);
			page = await fetch(`http://127.0.0.1:${port}/json`).then((r) => r.json()).then((all) => all.find((t) => t.type === 'page')).catch(() => null);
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

		for (const [name, card] of Object.entries(CARDS)) {
			if (only && only !== name) continue;
			const spill = await run(`(async () => {
				const c = ${JSON.stringify(card)}, name = ${JSON.stringify(name)};
				document.getElementById('share')?.remove();
				const box = document.createElement('div');
				box.id = 'share';
				box.className = name + (c.art || c.from ? '' : ' words');
				const art = c.from ? document.querySelector('#projects a[aria-hidden][href="/projects/' + c.from + '"]').cloneNode(true).outerHTML.replace(/^<a/, '<div').replace(/a>$/, 'div>') : c.art;
				box.innerHTML = '<div class="cloth"></div>' + (art ? '' : '<img class="vine" src="/kalamkari/hook-branch.webp">') + '<img class="plate" src="/nameplate/portfolio.svg"><hr><div class="row"><div><h1>' + c.title + '</h1>' + (c.line ? '<p>' + c.line + '</p>' : '') + '</div>' + (art ? '<div class="art' + (c.art && c.art.includes('phone') ? ' tall' : '') + '">' + art + '</div>' : '') + '</div>';
				document.body.append(box);
				await document.fonts.ready;
				await Promise.all([...box.querySelectorAll('img')].map((i) => { i.loading = 'eager'; if (i.srcset) { i.removeAttribute('srcset'); i.src = decodeURIComponent((i.src.match(/url=([^&]+)/) || [0, i.src])[1]); } return i.decode(); }));
				const words = box.querySelector('.row > div');
				return Math.round(words.scrollHeight - box.querySelector('.row').clientHeight) + ' ' + (words.scrollWidth - words.clientWidth);
			})()`);
			const shot = await send('Page.captureScreenshot', { format: 'png' });
			await sharp(Buffer.from(shot.result.data, 'base64')).resize(1200, 630).png({ compressionLevel: 9, palette: true, quality: 95 }).toFile(path.join(out, name === 'home' ? '../og-image.png' : `${name}.png`));
			console.log(name, 'room left', spill);
		}
	} finally {
		chrome.kill();
		await wait(400);
		fs.rmSync(profile, { recursive: true, force: true });
	}
})().catch((e) => { console.error(e); process.exitCode = 1; });
