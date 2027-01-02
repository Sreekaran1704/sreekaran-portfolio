// A drawing, not the site: the new Writing section laid over the running page.
window.drawWriting = async (base, only) => {
	const phone = innerWidth < 761;
	const W = {
		ruler: `<h2>Writing</h2><h3>Hard ideas, told simply</h3><p>I write about cause and effect, and about how AI works.</p><div class="now"><p class="when">My most popular article, 4 min</p><h4>The Unreasonable Effectiveness of Linear Regression</h4><p>A bank’s data said higher credit limits “cause” fewer missed payments. It isn’t that simple, and an old, plain method shows why.</p><p class="l"><a>Read it on LinkedIn</a></p></div>`,
		pile: `<h3>Six more, before bed</h3><p class="hint">The thicker the book, the longer the read. Press one to open it.</p><div class="now"><p class="when">8 min</p><h4>The Space Between Words</h4><p>It starts with a misunderstanding between Arjun and Meera. One word, two meanings. So how would a machine know which one you meant?</p><p class="l"><a>Read it on LinkedIn</a><a>Next book</a></p></div>`,
	}[only];
	const s = document.getElementById('articles');
	s.innerHTML = `<style>
	.scrollToTop,[class*=scrollToTop],button[aria-label*="top" i]{display:none!important}
	#articles{position:fixed;inset:0;z-index:20;overflow:hidden;font-family:var(--np-body);font-weight:400;background:#faf9f5;color:#161412;margin:0;padding:0;max-width:none} #articles *{box-sizing:border-box}
	#articles img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
	#articles :is(h2,h3,h4,p,dl,dd,dt){margin:0;font-family:inherit;font-weight:400;color:inherit}
	#articles .w{position:absolute;top:7.2vw;left:9.17vw;width:31vw} #articles h2{font-size:1.39vw;font-weight:500;line-height:1.3;margin-bottom:5.2vw}
	#articles .pile{top:13.9vw} #articles h3{font-size:4.3vw;letter-spacing:-.03em;line-height:1.04;text-wrap:balance} #articles .w>p{margin-top:1.5vw;font-size:1.25vw;line-height:1.5;text-wrap:pretty;max-width:27vw}
	#articles .now{margin-top:3.6vw;width:25vw} #articles .when{font-size:1.11vw} #articles h4{margin-top:.4vw;font-size:2.15vw;letter-spacing:-.02em;line-height:1.15;color:#233fba} #articles .now p:not(.when){text-wrap:pretty;margin-top:.8vw;font-size:1.18vw;line-height:1.5}
	#articles a{display:inline-block;padding:8px 0;margin-right:2vw;font-weight:500;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:6px}
	#articles dl{display:grid;gap:1vw;margin-top:2.2vw;width:23vw} #articles dt{font-weight:500;font-size:1.05vw} #articles dd{font-size:1.05vw;line-height:1.45}
	#articles .n{position:absolute;transform:translate(-50%,-50%);font-size:1.02vw;font-weight:500;white-space:nowrap;padding:0;margin:0} #articles .n.on{color:#233fba;text-decoration:none} #articles .n.off{text-decoration:none;font-weight:400}
	@media(max-width:760px){#articles .w{top:7.2vw;left:5.13vw;width:89.7vw} #articles h2{font-size:1rem;margin-bottom:1vw} #articles h3{font-size:9.6vw} #articles .w>p{max-width:none;margin-top:3vw;font-size:1rem;line-height:1.45}
	#articles .pile h3,#articles .pile .hint{display:inline} #articles .pile h3{font-size:7.7vw} #articles .pile .hint{display:block;margin-top:1vw} #articles .now{width:auto;margin-top:3.6vw} #articles .when{font-size:.875rem} #articles h4{font-size:6.2vw;margin-top:.5vw} #articles .now p:not(.when){font-size:1rem;margin-top:1.5vw;line-height:1.45} #articles .now .l{margin-top:.5vw!important} #articles a{margin-right:24px;font-size:1.0625rem} #articles .n{font-size:.75rem;margin:0}
	#articles dl{display:none}}
	</style><img src="${base}/${only}-${phone ? 'tall' : 'wide'}.png"><div class="w ${only}">${W}</div>`;
	await Promise.all([...s.querySelectorAll('img')].map((i) => i.decode()));
	return [...s.querySelectorAll('.w,h3,.now')].map((e) => { const r = e.getBoundingClientRect(); return [r.left | 0, r.top | 0, r.right | 0, r.bottom | 0].join(); });
};
