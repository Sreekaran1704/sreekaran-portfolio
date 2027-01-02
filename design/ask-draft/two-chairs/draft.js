// A drawing, not the site: Ask Me laid over the running page, before (`asked` false) and after a question.
window.drawAsk = async (base, asked) => {
	const phone = innerWidth < 761; document.getElementById('draw')?.remove();
	const s = document.createElement('div'); s.id = 'draw'; document.getElementById('contact').parentNode.append(s);
	const links = (all) => `<p class="l">${all.map((q) => `<a>${q}</a>`).join('')}</p>`;
	s.innerHTML = `<style>.scrollToTop,[class*=scrollToTop]{display:none!important}
	#draw{position:fixed;inset:0;z-index:20;overflow:hidden;background:#2a1d15;color:#fbf3e3;font-family:var(--np-body)} #draw *{box-sizing:border-box;margin:0} #draw :is(h3,p){font-family:inherit;font-weight:400;color:inherit;text-wrap:balance}
	#draw img{position:absolute;left:50%;top:0;height:100%;max-width:none;transform:translateX(-50%)}
	#draw h3{position:absolute;top:7.6vw;left:9.17vw;font-size:4.3vw;letter-spacing:-.03em;line-height:1.04}
	#draw .note{position:absolute;right:9.17vw;top:8vw;width:25vw;font-size:1.11vw;line-height:1.5;text-wrap:pretty}
	#draw .sub{position:absolute;left:50%;top:73vh;width:62vw;transform:translateX(-50%);text-align:center}
	#draw .ask{position:absolute;left:calc(50% + -23.31vh);top:30.77vh;width:46.43vh;height:9.11vh;display:flex;align-items:center;justify-content:space-between;padding:0 1.7vw;color:#2a2018;font-size:1.65vw;line-height:1.2} #draw .ask b{color:#233fba;font-size:1.35vw;font-weight:500;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:5px}
	#draw .l{display:flex;flex-wrap:wrap;justify-content:center;gap:.9vw 2.6vw;margin-top:1.9vw;font-size:1.2vw} #draw a{font-weight:500;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:6px}
	#draw .or{font-size:1.2vw;opacity:.82} #draw .or+.l{margin-top:1vw}
	#draw .you{font-size:1.3vw;opacity:.82} #draw .me{margin-top:.5vw;font-size:1.75vw;line-height:1.38}
	@media(max-width:760px){#draw h3{top:28px;left:5.13vw;font-size:9.4vw} #draw .note{top:auto;bottom:104px;left:5.13vw;right:5.13vw;width:auto;font-size:.875rem;line-height:1.42;text-align:center;opacity:.9} #draw .sub{top:50vh;width:89.7vw} #draw .ask{left:calc(50% + -11.18vh);top:25.31vh;width:22.27vh;height:4.37vh;padding:0 12px;font-size:1rem} #draw .ask b{font-size:1rem} #draw .l{flex-direction:column;align-items:center;gap:13px;margin-top:20px;font-size:1rem} #draw .or{font-size:1rem} #draw .or+.l{margin-top:12px} #draw .you{font-size:1rem} #draw .me{margin-top:6px;font-size:1.1875rem;line-height:1.38}}
	</style><img src="${base}/chairs-${phone ? 'tall' : 'wide'}.png"><h3>${phone ? 'Pull up<br>a chair' : 'Pull up a chair'}</h3>
	${asked && phone ? '' : '<p class="note">Ask what you’d ask me in an interview. An AI answers for me, from my resume and projects. It can get details wrong, so the resume has the final word.</p>'}
	<p class="ask"><span>${phone ? 'Ask me anything' : 'Ask me about my work'}</span><b>Ask</b></p>
	<div class="sub">${asked ? `<p class="you">What do you like about designing?</p><p class="me">I like designing things that make everyday interactions effortless: controls that sit within thumb reach, and colors that serve a purpose.</p>${links(['Which screens did you change the most?', 'How would you test the redesign?'])}` : `<p class="or">Or press one of these</p>${links(['What do you like about designing?', 'What did you do at Sree Nirman?', 'Have you deployed models to production?', 'What kind of role are you looking for?'])}`}</div>`;
	await s.querySelector('img').decode();
};
