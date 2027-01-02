// A drawing, not the site: the light short version (one picture, one page of words, one ending) and its long version, laid over the running page.
window.LEAN = {
	photo: 'letter', ink: '#f6ecd8', wall: '#5a1030',
	title: 'A letter to yourself, opened a year later',
	line: 'Lettersplus, my Android diary app.',
	story: ['I had sent 6,500 job applications, and I couldn’t tell you what I did yesterday.', 'So I made a diary that asks for one short letter a day. You seal it. A year later, it comes back.', 'My first version had bunnies. Then I imagined opening a hard memory in it, and rebuilt it to feel like paper.'],
	credits: [['What it is', 'A free Android app'], ['What I did', 'Product owner and tech lead, working with an AI coding assistant'], ['Who tried it first', '23 testers. I talked with all of them.'], ['Out since', 'December 2026']],
	ask: 'Do people need it every day?', answer: 'Not yet.', after: '18 people were still opening it a week after installing. But the first public review saw no reason to open it often. That’s what I’m working on next.',
	links: ['Read the long version', 'Get the app'], next: 'Did assigned seats slow Southwest down?',
	long: [
		['In short', ['Diary apps ask for a lot and give little back. Lettersplus asks for one short letter a day, and sends it back to you a year later.', 'It’s on Google Play. 18 people were still opening it a week after installing. I can’t say yet that it’s useful every day.']],
		['The problem', ['After 6,500 job applications, every day felt the same. A friend told me to start a journal.', 'But a diary wants time and energy at the end of the day, and I had neither. I wanted one that takes a minute, and gives something back.']],
		['The idea', ['It works like a letter in the post that takes a year. You write a few lines and seal them. On the same day next year the letter opens, and you can answer the person who wrote it: you.']],
		['What changed my mind', ['The first version was a cheerful scrapbook. Then I imagined opening a hard memory from my job search inside it, and the cheerfulness felt wrong.', 'I talked with all 23 testers and changed the app after each round. I wrote design rules first, then rebuilt every screen to follow them.'], 1],
		['What I chose, and why', ['The smart parts run on the phone. It can read your handwriting and write down your voice without sending either one away. That makes for a large optional download, but nobody has to trust me with their diary.', 'What you write stays on your phone, unless you back it up or share it.']],
		['The hardest part', ['Scrolling through a year of 73 memories used to stutter. I measured it before changing anything, and the slow part was usually drawing the pictures. Keeping the still ones ready cut slow frames from 19% to 1.8%.']],
		['What I can’t say yet', ['18 people is a small number, and a week is a short time. The first public review liked the design, but saw no reason to come back often. Giving people that reason is my next job.']],
	],
	before: ['lp-early', 'The first version'], now: ['lp-years', 'The app now'],
};
window.drawLean = async (base, kind, H) => {
	const L = window.LEAN; const phone = innerWidth < 761; const a = (t) => `<a>${t}</a>`;
	const credits = `<dl>${L.credits.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
	const html = kind === 'short'
		? `<section class="cover"><img src="${base}/${L.photo}-${phone ? 'tall' : 'wide'}.webp" alt=""><div><h1>${L.title}</h1><p>${L.line}</p></div></section>
		<section class="story"><div>${L.story.map((t) => `<p>${t}</p>`).join('')}</div>${credits}</section>
		<section class="end"><p>${L.ask}</p><h2>${L.answer}</h2><p class="after">${L.after}</p><p class="links">${L.links.map(a).join('')}</p><p class="next">${a('Next project: ' + L.next)}</p></section>`
		: `<article><header><p>${a('Back to the short version')}</p><h1>${L.title}</h1></header><img class="still" src="${base}/${L.photo}-${phone ? 'tall' : 'wide'}.webp" alt="">${credits}
		${L.long.map(([h, ps, pics]) => `<section><h2>${h}</h2><div>${ps.map((t) => `<p>${t}</p>`).join('')}${pics ? `<div class="pair">${[L.before, L.now].map(([f, t]) => `<figure><img src="${base}/${f}.png" alt=""><figcaption>${t}</figcaption></figure>`).join('')}</div>` : ''}</div></section>`).join('')}
		<footer><p>${a('Get the app')}${a('Watch the 45-second film')}</p><p class="next">${a('Next project: ' + L.next)}</p></footer></article>`;
	const main = document.querySelector('main'); [...main.children].forEach((e) => { if (e.id !== 'draft') e.style.display = 'none'; });
	let s = document.getElementById('draft'); if (!s) { s = document.createElement('div'); s.id = 'draft'; main.append(s); }
	s.innerHTML = `<style>
	[class*=scrollToTop],button[aria-label*="top" i],footer[class]{display:none!important} body{min-height:0!important} .np-masthead{display:none!important}
	#draft{--H:${H}px;margin-top:-76px;background:#faf9f5;color:#17150f;font-family:var(--np-body);font-weight:400} #draft *{box-sizing:border-box}
	#draft :is(h1,h2,p,dl,dt,dd,figure,figcaption){margin:0;padding:0;border:0;background:none;color:inherit;font-family:inherit;font-weight:400;text-transform:none;letter-spacing:0}
	#draft img{display:block;max-width:none} #draft a{display:inline-block;padding:8px 0;margin-right:2.4vw;color:inherit;font-weight:400;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:6px} #draft .next a{color:#233fba}
	#draft :is(h1,.end h2){font-size:4.35vw;line-height:1.04;letter-spacing:-.03em;text-wrap:balance}
	#draft dl{font-size:max(15px,1.25vw);line-height:1.45} #draft dt{color:#6b675d} #draft dl div+div{margin-top:1.5vw}
	#draft .cover{position:relative;height:var(--H);overflow:hidden;color:${L.ink}} #draft .cover img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 100%} #draft .cover div{position:absolute;left:9.17vw;top:max(104px,10vw);width:35vw} #draft .cover p{margin-top:1.4vw;font-size:max(17px,1.5vw)}
	#draft .story{min-height:var(--H);padding:0 9.17vw;display:grid;grid-template-columns:44vw 22vw;justify-content:space-between;align-content:center;padding-top:60px} #draft .story p{font-size:2.5vw;line-height:1.28;letter-spacing:-.015em;text-wrap:pretty} #draft .story p+p{margin-top:2.2vw} #draft .story dl{padding-top:.5vw}
	#draft .end{position:relative;min-height:var(--H);padding:max(120px,13vw) 9.17vw 4vw} #draft .end p{font-size:max(18px,1.8vw);line-height:1.42} #draft .end h2{font-size:11vw;letter-spacing:-.045em;line-height:1;margin:.8vw 0 2.6vw -.6vw} #draft .after{max-width:46vw;text-wrap:pretty} #draft .links{margin-top:1.8vw!important} #draft .end .next{position:absolute;bottom:3.4vw}
	#draft article{padding:max(112px,10vw) 9.17vw 7vw} #draft header h1{width:62vw;font-size:5.6vw;margin-top:2vw} #draft header p{font-size:17px} #draft .still{width:100%;aspect-ratio:2.2;object-fit:cover;object-position:50% 88%;margin:4vw 0 2.4vw} #draft article>dl{display:grid;grid-template-columns:1fr 1.7fr 1.4fr 1fr;gap:3vw} #draft article>dl div{margin:0!important}
	#draft article section{display:grid;grid-template-columns:24vw minmax(0,640px);gap:4vw;margin-top:7.4vw} #draft article h2{font-size:max(22px,2.1vw);line-height:1.25;letter-spacing:-.015em} #draft article section p{font-size:max(19px,1.62vw);line-height:1.55;text-wrap:pretty} #draft article section p+p{margin-top:1em}
	#draft .pair{display:grid;grid-template-columns:1fr 1fr;gap:2.4vw;margin-top:3vw} #draft .pair img{width:100%;border-radius:7%/3.3%} #draft figcaption{margin-top:12px;font-size:16px;color:#6b675d} #draft article footer{margin-top:8vw;padding-left:28vw;font-size:max(18px,1.62vw)} #draft footer .next{margin-top:2vw}
	@media(max-width:760px){#draft{margin-top:-56px} #draft a{margin-right:6vw} #draft :is(h1,header h1){font-size:10vw!important;width:auto!important} #draft dl{font-size:16px} #draft dl div+div{margin-top:16px}
	#draft .cover img{object-position:50% 0} #draft .cover div{left:5.13vw;right:5.13vw;width:auto;top:15vw} #draft .cover p{margin-top:3vw;font-size:18px}
	#draft .story{display:block;min-height:0;padding:22vw 5.13vw 0} #draft .story p{font-size:25px;line-height:1.3} #draft .story p+p{margin-top:22px} #draft .story dl{margin-top:16vw;padding:0}
	#draft .end{padding:30vw 5.13vw 30vw;min-height:0} #draft .end p{font-size:19px} #draft .end h2{font-size:21vw;margin:2vw 0 6vw -1vw} #draft .after{max-width:none} #draft .links{margin-top:6vw!important} #draft .links a{display:table} #draft .end .next{position:static;margin-top:10vw}
	#draft article{padding:20vw 5.13vw 34vw} #draft header h1{margin-top:4vw} #draft .still{aspect-ratio:1;margin:8vw -5.13vw 8vw;width:100vw;object-position:50% 74%} #draft article>dl{display:block} #draft article>dl div+div{margin-top:16px!important} #draft article section{display:block;margin-top:16vw} #draft article h2{font-size:25px;margin-bottom:10px} #draft article section p{font-size:18px} #draft .pair{gap:4vw;margin-top:8vw} #draft article footer{padding:0;margin-top:14vw;font-size:18px} #draft article footer a{display:table} #draft footer .next{margin-top:5vw}}
	</style>${html}`;
	// On a phone the dark picture has the screen to itself, as on the other stories.
	if (phone) document.querySelectorAll('body *').forEach((e) => { const r = e.getBoundingClientRect(); if (!main.contains(e) && !e.contains(main) && r.height > 8 && r.top + scrollY < 60 && r.bottom + scrollY < 130) e.style.visibility = kind === 'short' ? 'hidden' : ''; });
	await Promise.all([...s.querySelectorAll('img')].map((i) => i.decode())); scrollTo(0, 0);
	return JSON.stringify({ h: Math.ceil(s.getBoundingClientRect().bottom + scrollY), side: document.documentElement.scrollWidth - innerWidth, parts: [...s.querySelectorAll('#draft>section')].map((e) => Math.round(e.getBoundingClientRect().height)) });
};
