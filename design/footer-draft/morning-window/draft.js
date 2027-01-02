// A drawing, not the site: the last screen, laid over the opening's own night window so both line up exactly.
// Run in the page at the top of the home page, then morning(1) is the ending and morning(0) the opening.
(() => {
	const night = document.querySelector('[data-night]'); const q = (n) => night.querySelector(`[data-open="${n}"]`);
	const phone = innerWidth < 720; const mix = (a, b, t) => a + (b - a) * t; const clamp = (v) => Math.max(0, Math.min(1, v));
	const css = document.createElement('style'); css.textContent = `
	[data-open]{transition:none!important} [data-open=curtain] img{animation:none!important}
	#day,#mist,#glow{position:absolute;inset:0;pointer-events:none} #sun{position:absolute;border-radius:50%}
	#day{background:radial-gradient(70% 75% at 41% 48%,#ffe2b4 0,rgba(255,226,180,0) 70%),linear-gradient(#a9c4de,#dfe3df 46%,#fbeedb 74%,#faf9f5)}
	#sun{background:radial-gradient(circle at 46% 42%,#fff3cf 0,#ffd07a 46%,#f79a3c 84%,#ef8430 100%);box-shadow:0 0 40px 6px rgba(255,186,98,.75),0 0 190px 60px rgba(255,196,120,.6)}
	#mist{background:linear-gradient(rgba(246,243,234,.9) ${phone ? '12%' : '17%'},rgba(246,243,234,0) ${phone ? '27%' : '37%'}),radial-gradient(${phone ? '150% 46% at 30% 100%' : '60% 52% at 10% 100%'},rgba(250,249,245,.98) 50%,rgba(250,249,245,0)),linear-gradient(transparent ${phone ? '54%' : '56%'},rgba(250,249,245,.9) ${phone ? '74%' : '92%'})}
	#glow{background:radial-gradient(50% 60% at 41% 48%,rgba(255,196,120,.34),transparent);mix-blend-mode:screen}
	#bye{position:absolute;z-index:3;color:#161412;font-family:var(--np-body)} #bye p{margin:0} #bye h2{margin:0;color:inherit;font-family:var(--np-headline);font-weight:400;letter-spacing:-.02em;line-height:1.08}
	#bye a{display:inline-block;padding:10px 0;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:6px} #bye span{display:block}`;
	document.head.append(css);
	const put = (id, before) => { const e = document.createElement('div'); e.id = id; before.parentNode.insertBefore(e, before); return e; };
	const day = put('day', q('moon')); const sun = put('sun', q('clouds')); const glow = put('glow', q('canvas')); const mist = put('mist', q('words'));
	const words = q('words').firstElementChild; const bye = document.createElement('div'); bye.id = 'bye'; night.append(bye);
	bye.innerHTML = `<p class="t">Thank you for reading this far.</p><h2>You stayed <span>until morning.</span></h2><p class="l"><a>Resume</a><a>LinkedIn</a><a>GitHub</a><a>Email</a></p>`;
	const box = words.getBoundingClientRect(); const h = words.querySelector('h2'); const size = (e) => getComputedStyle(e).fontSize;
	Object.assign(bye.style, { left: `${box.left}px`, width: `${phone ? box.width : 560}px`, top: `${box.top}px` }); bye.querySelector('h2').style.fontSize = size(h);
	bye.querySelector('.t').style.cssText = `font-size:${size(words.querySelector('p'))};line-height:1.5;margin-bottom:10px`; bye.querySelector('.l').style.cssText = `display:flex;flex-wrap:wrap;margin-top:12px;column-gap:${phone ? 22 : 28}px;font-size:${phone ? '1.0625rem' : size(words.querySelector('a'))}`;
	bye.style.top = `${box.bottom - bye.offsetHeight}px`;
	const r = q('moon').getBoundingClientRect(); Object.assign(sun.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
	const next = [...document.querySelectorAll('button,a')].find((e) => /^Next project$/.test(e.textContent.trim())); const label = [...next.querySelectorAll('*'), next].flatMap((e) => [...e.childNodes]).find((n) => n.nodeType === 3 && /Next project/.test(n.data));
	const plate = document.querySelector('.np-masthead .np-plate'); plate.style.transition = 'none'; const date = phone ? [...document.querySelectorAll('.np-masthead *, [data-site-nav] *')].filter((e) => !e.children.length && /day,/.test(e.textContent)) : [];
	// the menu as it is at the end of the page: Contact
	const end = document.getElementById('contact'); const real = end.getBoundingClientRect.bind(end);
	const menu = (last) => { end.getBoundingClientRect = last ? () => ({ top: 1, bottom: 2 }) : real; dispatchEvent(new Event('scroll')); }; let was = null;
	const edition = phone ? [...document.querySelectorAll('button')].find((e) => /Black & white/.test(e.textContent)) : null;
	const small = next.querySelector('img'); const going = small?.getAttribute('src');
	window.morning = (t) => {
		const up = clamp(t * 1.25); const ink = clamp((t - .35) / .4);
		day.style.opacity = up; glow.style.opacity = up; mist.style.opacity = clamp((t - .15) / .7); q('shade').style.opacity = 1 - clamp(t * 1.5); q('sky').style.opacity = 1;
		q('moon').style.opacity = 1 - clamp((t - .2) / .45); sun.style.opacity = clamp((t - .2) / .45);
		q('clouds').style.cssText = `opacity:${mix(.5, .95, t)};filter:brightness(${mix(.55, 1.55, t)}) sepia(${.28 * t}) saturate(${mix(1, .8, t)})`;
		q('window').style.filter = `brightness(${mix(.82, 1.22, t)}) contrast(1.08) sepia(${.35 * t}) saturate(${mix(1, 1.25, t)})`;
		// the curtain has been pulled open
		const open = t * t * (3 - 2 * t); q('curtain').style.transform = `translateX(${(phone ? 52 : 57) * open}%)`;
		q('curtain').firstElementChild.style.filter = `brightness(${mix(.8, 1.6, t)}) saturate(${mix(1, .95, t)}) drop-shadow(-14px 0 22px rgba(0,0,0,${mix(.6, .16, t)}))`;
		// the letter is on its way back, towards the sun
		q('plane').style.cssText = `transform:translate(${(phone ? 8 : 24) * open}%,${(phone ? (innerHeight < 720 ? -28 : 40) : 70) * open}%) rotate(${-74 * open}deg);filter:brightness(${mix(.92, 1.05, t)}) saturate(${mix(.35, .8, t)}) drop-shadow(0 ${6 * t}px ${mix(22, 10, t)}px rgba(${Math.round(mix(190, 120, t))},${Math.round(mix(210, 80, t))},${Math.round(mix(255, 40, t))},.35))`;
		q('words').style.opacity = 1 - clamp(t * 3); bye.style.opacity = clamp((t - .6) / .3); night.style.setProperty('--grain', mix(.3, .12, t));
		plate.style.filter = `invert(${1 - ink}) sepia(${.12 * (1 - ink)})`; const last = t > .5; for (const e of [...date, edition].filter(Boolean)) { e.style.color = ink > .5 ? '#161412' : ''; if (e === edition) e.style.borderColor = ink > .5 ? '#161412' : ''; }
		if (last !== was) { was = last; menu(last); label.data = last ? 'Take a second look' : 'Next project'; next.style.whiteSpace = 'nowrap'; if (small) { small.src = last ? '/film/plane-back.webp' : going; small.removeAttribute('srcset'); } }
		if (!phone) next.style.color = last ? '#161412' : ''; if (small) small.style.cssText = last && !phone ? 'animation:none;left:13px;transform:rotate(14deg)' : 'animation:none'; const line = next.querySelector('svg'); if (line) line.style.transform = last ? 'scaleX(-1)' : '';
	};
	window.morning(1); return 1;
})();
