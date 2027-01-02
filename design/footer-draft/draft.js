// Three small footers to choose from, drawn over the running page's own. window.end('pencil' | 'name' | 'card')
window.end = (kind, stub) => {
	const f = document.querySelector('.np-footer,#end'); f.removeAttribute('class'); f.id = 'end'; f.dataset.k = kind;
	const ground = { pencil: '#faf9f5', name: getComputedStyle(document.documentElement).getPropertyValue('--x') || '#31201a', card: '#233fba' }[kind];
	const links = '<p class="l"><a>Resume</a><a>LinkedIn</a><a>GitHub</a><a>Email</a></p>';
	f.innerHTML = `<style>
	html,body,body>*{background-color:${ground}!important;background-image:none!important} .scrollToTop,[class*=scrollToTop]{display:none!important}
	#end{position:relative;background:${ground};color:${kind === 'pencil' ? '#161412' : '#f6f0e2'};font-family:var(--np-body);font-weight:400;padding:84px 9.17vw 48px;overflow:hidden}
	#end p{margin:0} #end a{display:inline-block;padding:10px 0;font-size:1.125rem;color:inherit;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:6px} #end .l{display:flex;flex-wrap:wrap;gap:0 28px}
	#end .t{font-family:var(--np-headline);letter-spacing:-.03em;line-height:1.05;font-size:clamp(2.1rem,4.3vw,4.2rem)} #end .row{display:flex;justify-content:space-between;align-items:baseline;gap:20px 40px;flex-wrap:wrap}
	#end .line{display:flex;align-items:center;margin:0 0 44px -9.17vw} #end .line svg{flex:1;min-width:0;height:14px;overflow:visible} #end .line img{width:min(25vw,310px);height:auto;margin-left:-2px;filter:drop-shadow(0 7px 5px rgba(60,45,25,.3))}
	#end[data-k=name]{padding-top:40px} #end .plate{display:block;width:100%;height:auto;margin:0 0 34px;filter:invert(1) sepia(.12)}
	#end[data-k=card]{padding:104px 9.17vw 84px;text-align:center} #end[data-k=card] .t{font-size:clamp(4.2rem,11vw,10.5rem);letter-spacing:-.045em;margin-bottom:30px} #end[data-k=card] .l{justify-content:center}
	@media(max-width:760px){#end{padding:52px 5.13vw 28px} #end[data-k=card]{padding:72px 5.13vw 44px} #end .l{gap:0 22px} #end a{font-size:1.0625rem} #end .line{margin:0 0 30px -5.13vw} #end .line img{width:40vw} #end .row{display:block} #end .row .l{margin-top:14px}}
	</style>${{
		pencil: `<div class="line"><svg viewBox="0 0 1000 14" preserveAspectRatio="none"><path d="M0 6C90 2 160 10 260 7S430 3 540 7 720 10 820 6 950 8 1000 7" fill="none" stroke="#233fba" stroke-width="3" vector-effect="non-scaling-stroke"/></svg><img src="${stub}" alt=""></div><div class="row"><p class="t">That’s the whole pencil.</p>${links}</div>`,
		name: `<img class="plate" src="/nameplate/portfolio${innerWidth < 720 ? '-small' : ''}.svg" alt=""><div class="row">${links}<a>Back to the top</a></div>`,
		card: `<p class="t">The end.</p>${links}`,
	}[kind]}`;
	if (kind === 'name') for (const e of document.querySelectorAll('[data-site-nav] .np-plate-name, [data-site-nav] img[alt="Sreekaran Reddy"]')) e.style.visibility = 'hidden';
};
