// A moving drawing, not the site: one chair, and the drawn me in it. Everything is a function of the time `t`, so it can be filmed frame by frame.
window.drawAsk = async (base, cut, P) => {
	const phone = innerWidth < 761; document.getElementById('draw')?.remove(); const k = phone ? 'tall' : 'wide'; const { card: c, me: m } = P[k];
	const s = document.createElement('div'); s.id = 'draw'; document.getElementById('contact').parentNode.append(s);
	const links = (all) => `<p class="l">${all.map((q) => `<a>${q}</a>`).join('')}</p>`; const im = (n, cls) => `<img class="${cls}" src="${cut}/${n}.png">`;
	const Q = 'What do you like about designing?'; const A = 'I like designing things that make everyday interactions effortless: controls that sit within thumb reach, and colors that serve a purpose.'.split(' ');
	s.innerHTML = `<style>.scrollToTop,[class*=scrollToTop]{display:none!important}
	#draw{position:fixed;inset:0;z-index:20;overflow:hidden;background:#2a1d15;color:#fbf3e3;font-family:var(--np-body)} #draw *{box-sizing:border-box;margin:0} #draw :is(h3,p){font-family:inherit;font-weight:400;color:inherit;text-wrap:balance}
	#draw .set{position:absolute;left:50%;top:0;height:100%;aspect-ratio:${phone ? '1170/2532' : '3024/1440'};transform:translateX(-50%)} #draw .set>img{position:absolute;inset:0;width:100%;height:100%;max-width:none}
	#draw .him{position:absolute;left:${m[0]}%;top:${m[1]}%;width:${m[2] - m[0]}%;height:${m[3] - m[1]}%;filter:brightness(.93) sepia(.14) drop-shadow(0 6px 7px rgba(0,0,30,.35))} #draw .him img{position:absolute;inset:0;width:100%;height:100%;max-width:none}
	#draw .H{transform-origin:50% 54%} #draw .R{transform-origin:55.3% 60%} #draw .B{transform-origin:50% 92%}
	#draw .ask{position:absolute;left:${c[0]}%;top:${c[3]}%;width:${c[2] - c[0]}%;height:${c[1] - c[3]}%;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 1.5vw .9vw;color:#2a2018;font-size:1.45vw;line-height:1.2;white-space:nowrap} #draw .ask span{overflow:hidden;flex:1;display:flex} #draw .ask i{flex:none;font-style:normal} #draw .ask b{color:#233fba;font-weight:500;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:5px}
	#draw h3{position:absolute;top:7.6vw;left:9.17vw;width:22vw;font-size:4.3vw;letter-spacing:-.03em;line-height:1.04}
	#draw .note{position:absolute;left:9.17vw;top:18.4vw;width:20vw;font-size:1.11vw;line-height:1.5;text-wrap:pretty}
	#draw .sub{position:absolute;left:50%;top:76.5vh;width:62vw;transform:translateX(-50%);text-align:center}
	#draw .l{display:flex;flex-wrap:wrap;justify-content:center;gap:.9vw 2.6vw;margin-top:1.4vw;font-size:1.2vw} #draw a{font-weight:500;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:6px}
	#draw .or{font-size:1.2vw;opacity:.85} #draw .or+.l{margin-top:1vw} #draw .you{font-size:1.25vw;opacity:.85} #draw .say{margin-top:.4vw;font-size:1.65vw;line-height:1.36}
	@media(max-width:760px){#draw h3{top:24px;left:5.13vw;width:auto;font-size:9.4vw} #draw .note{top:auto;bottom:92px;left:5.13vw;right:5.13vw;width:auto;font-size:.875rem;line-height:1.4;text-align:center} #draw .sub{top:53.5vh;width:89.7vw} #draw .ask{padding:0 11px 6px;font-size:1rem;gap:9px} #draw .l{flex-direction:column;align-items:center;gap:11px;margin-top:16px;font-size:1rem} #draw .or{font-size:1rem} #draw .or+.l{margin-top:10px} #draw .you{font-size:1rem} #draw .say{margin-top:5px;font-size:1.1875rem;line-height:1.36}}
	</style><div class="set"><img src="${base}/back-${k}.png"><div class="him">
	${im('body-edge', 'B')}${im('left-edge', 'B')}${im('right-edge', 'R rest')}${im('ear-edge', 'R ear')}${im('hand-edge', 'R hand')}${im('head-edge', 'H')}
	${im('body', 'B')}${im('left', 'B')}${im('head', 'H')}${['front', 'down', 'up', 'shut'].map((n) => im('eyes-' + n, 'H eyes ' + n)).join('')}${['soft', 'hm', 'a', 'b', 'c', 'd'].map((n) => im('mouth-' + n, 'H mouth m' + n)).join('')}
	${im('right', 'R rest')}${im('ear', 'R ear')}${im('hand', 'R hand')}</div><img src="${base}/front-${k}.png"><p class="ask"><span><i></i></span><b>Ask</b></p></div>
	<h3>${phone ? 'Pull up<br>a chair' : 'Pull up a chair'}</h3><p class="note">Ask what you’d ask me in an interview. An AI answers for me, from my resume and projects. It can get details wrong, so the resume has the final word.</p>
	<div class="sub"></div>`;
	await Promise.all([...s.querySelectorAll('img')].map((i) => i.decode()));
	const $ = (q) => s.querySelectorAll(q); const show = (q, on) => $(q).forEach((e) => { e.style.visibility = on ? '' : 'hidden'; }); const ease = (x) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
	const T = { type: 1.4, ask: 4.2, say: 4.9, done: 11.2 }; const VIS = ['a', 'd', 'b', 'hm', 'c', 'a', 'b', 'd', 'soft', 'c', 'b', 'a', 'hm', 'd'];
	window.drawAt = (t) => {
		const now = t < T.type ? 'wait' : t < T.ask ? 'listen' : t < T.say ? 'think' : t < T.done ? 'say' : 'done';
		const ear = ease((t - T.type) / 0.38) * (1 - ease((t - T.ask) / 0.3)); const hand = ease((t - T.say) / 0.38) * (1 - ease((t - T.done) / 0.35));
		show('.ear', ear > 0.02); show('.hand', hand > 0.02); show('.rest', ear <= 0.02 && hand <= 0.02);
		$('.ear').forEach((e) => { e.style.transform = `rotate(${(1 - ear) * 62}deg)`; }); $('.hand').forEach((e) => { e.style.transform = `rotate(${(1 - hand) * 34 + hand * Math.sin(t * 3.1) * 5}deg)`; });
		const talk = now === 'say'; const nod = now === 'listen' ? Math.max(0, Math.sin((t - T.type) * 3.4)) * 0.9 : talk ? Math.sin(t * 5.2) * 0.45 : Math.sin(t * 1.6) * 0.18;
		const lean = ear * 5 + (now === 'think' ? -3 * ease((t - T.ask) / 0.3) : talk ? -3 * (1 - ease((t - T.say) / 0.4)) + Math.sin(t * 1.9) * 2 * ease((t - T.say) / 0.5) : 0);
		$('.H').forEach((e) => { e.style.transform = `translateY(${nod}%) rotate(${lean}deg)`; }); $('.B').forEach((e) => { e.style.transform = `scaleY(${1 + Math.sin(t * 1.6) * 0.004})`; });
		const blink = [0.8, 3.1, 6.3, 8.8, 12.1].some((b) => t > b && t < b + 0.13); const eyes = blink ? 'shut' : { wait: 'front', listen: 'down', think: 'up', say: 'front', done: 'front' }[now];
		for (const n of ['front', 'down', 'up', 'shut']) show('.eyes.' + n, n === eyes);
		const mouth = talk ? VIS[Math.floor((t - T.say) / 0.11) % VIS.length] : now === 'think' ? 'hm' : 'soft'; for (const n of ['soft', 'hm', 'a', 'b', 'c', 'd']) show('.mouth.m' + n, n === mouth);
		const box = s.querySelector('.ask i'); const n = Math.floor((t - T.type - 0.35) / 0.07); box.textContent = now === 'listen' && n > 0 ? Q.slice(0, n) + (t % 0.8 < 0.5 ? '|' : '\u2009') : phone ? 'Ask me anything' : 'Ask me about my work'; box.style.opacity = now === 'listen' && n > 0 ? 1 : 0.72;
		const w = s.querySelector('.ask span'); w.style.justifyContent = box.offsetWidth > w.clientWidth ? 'flex-end' : ''; s.querySelector('.ask b').style.opacity = t > T.ask - 0.12 && t < T.ask + 0.12 ? 0.45 : 1;
		const words = talk ? Math.ceil(((t - T.say) / (T.done - T.say - 0.3)) * A.length) : 99;
		const sub = now === 'wait' || now === 'listen' ? `<p class="or">Or press one of these</p>${links(['What do you like about designing?', 'What did you do at Sree Nirman?', 'Have you deployed models to production?', 'What kind of role are you looking for?'])}` : `<p class="you">${Q}</p>${now === 'think' ? '' : `<p class="say">${A.map((x, i) => `<span style="opacity:${i < words ? 1 : 0}">${x}</span>`).join(' ')}</p>`}${now === 'done' ? links(['Which screens did you change the most?', 'How would you test the redesign?']) : ''}`;
		const to = s.querySelector('.sub'); if (to.innerHTML !== sub) to.innerHTML = sub; if (phone) s.querySelector('.note').style.visibility = now === 'wait' || now === 'listen' ? '' : 'hidden';
	};
};
