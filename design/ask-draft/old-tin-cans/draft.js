// A drawing, not the site: Ask Me laid over the running page, before (`asked` false) and after a question.
window.drawAsk = async (base, asked) => {
	const phone = innerWidth < 761; document.getElementById('draw')?.remove();
	const s = document.createElement('div'); s.id = 'draw'; document.getElementById('contact').parentNode.append(s);
	const list = (head, all) => `<p class="h">${head}</p>${all.map((q) => `<a>${q}</a>`).join('')}`;
	const note = 'There’s an AI on the other end. It answers from my resume, projects and experience. It can get details wrong, so the resume has the final word.';
	s.innerHTML = `<style>.scrollToTop,[class*=scrollToTop]{display:none!important}
	#draw{position:fixed;inset:0;z-index:20;overflow:hidden;background:#faf9f5;color:#161412;font-family:var(--np-body)} #draw *{box-sizing:border-box;margin:0} #draw :is(h3,p){font-family:inherit;font-weight:400;color:inherit;text-wrap:pretty}
	#draw img{position:absolute;left:50%;top:0;height:100%;max-width:none;transform:translateX(-50%)}
	#draw h3{position:absolute;top:7.4vw;left:9.17vw;font-size:4.3vw;letter-spacing:-.03em;line-height:1.04}
	#draw .q{position:absolute;left:31vw;bottom:calc(100% - 43.7vh);font-size:1.9vw;line-height:1.3;color:#233fba} #draw .q.wait{opacity:.8}
	#draw .go{position:absolute;right:calc(50% - 40vh);bottom:calc(100% - 43.7vh);margin-right:0;font-size:1.4vw;font-weight:500;color:${asked ? '#6b6862' : '#6b6862'}}
	#draw .note{position:absolute;left:9.17vw;top:70vh;width:23vw;font-size:1.11vw;line-height:1.5}
	#draw .out{position:absolute;left:39vw;top:52vh;width:35vw;font-size:1.3vw;line-height:1.55} #draw .h{margin-bottom:.3vw;color:#5c5953} #draw .out .a{margin-bottom:1.6vw}
	#draw a{display:block;width:fit-content;padding:.55vw 0;font-weight:500;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:6px}
	@media(max-width:760px){#draw h3{top:28px;left:5.13vw;font-size:9.4vw} #draw .note{top:114px;width:auto;right:5.13vw;left:5.13vw;font-size:1rem;line-height:1.42} #draw .q{left:29vw;bottom:calc(100% - 32.9vh);font-size:1rem;white-space:nowrap} #draw .go{right:5.13vw;bottom:auto;top:35vh;font-size:1.0625rem} #draw .out{top:53vh;left:5.13vw;width:66vw;font-size:1rem;line-height:1.42} #draw .out.long{top:61vh;width:auto;right:5.13vw} #draw a{padding:7px 0;white-space:nowrap} #draw .h{margin:0}}
	</style><img src="${base}/cans-${phone ? 'tall' : 'wide'}.png"><h3>Not ready to write?<br>Just ask.</h3><p class="note">${note}</p>
	<p class="q ${asked ? '' : 'wait'}">${asked ? 'What do you like about designing?' : phone ? 'Write your question here' : 'Write your question on the string'}</p>${asked ? '' : '<p class="go">Ask</p>'}
	<div class="out ${asked ? 'long' : ''}">${asked ? `<p class="a">I like designing things that make everyday interactions effortless: controls that sit within thumb reach, colors that serve a purpose, and visual language that stays consistent across an app.</p>${list('You could ask next', phone ? ['Which screens did you change the most?'] : ['Which screens did you change the most?', 'How would you test the redesign?'])}` : list('Or press one of these', ['What do you like about designing?', 'What did you do at Sree Nirman?', 'Have you deployed models to production?', 'What kind of role are you looking for?'])}</div>`;
	await s.querySelector('img').decode();
};
