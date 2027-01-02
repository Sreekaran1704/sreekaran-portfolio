// A drawing, not the site: the new About section laid over the running page. `names` are the pieces' places in % (from about.py).
window.drawAbout = async (base, only, names) => {
	const phone = innerWidth < 761;
	const pieces = ['My first script', 'Memes in class', 'Employee no. 2', 'The flight here', 'Not real gold', 'My headphones', 'Lettersplus', 'Still empty'];
	const W = {
		bed: `<h2>About</h2><h3>It started with two chocolates</h3><p>As a kid, my friends and I had a contest. Whoever texted “Happy Birthday” first at midnight won two. Everyone else got one.</p><p>I didn’t want to stare at a clock, so I wrote a script that sent mine at exactly 12:00. It was my first real code.</p>`,
		box: `<h3>Seven pieces ${phone ? '' : '<br>'}so far</h3><p class="hint">Press one to hear about it.</p><div class="now"><p class="when">2022, Warangal</p><h4>I taught with memes</h4><p>My first job was at a school. I worked on its data, and twice a week I taught Python with memes and stories.</p><p class="l"><a>Next piece</a></p></div>`,
		cup: `<h3>The last one is still empty</h3><p>I trained in data, and I love to design. I’m looking for a team where I can do both, anywhere in the US.</p><p class="l"><a>Write to me</a><a>See my resume</a></p><dl><div><dt>Data roles</dt><dd>Data analyst, business analyst, data scientist, analytics engineer, applied AI</dd></div><div><dt>Design roles</dt><dd>Where knowing the data makes the design better</dd></div></dl>`,
	}[only];
	const s = document.getElementById('about');
	s.innerHTML = `<style>
	.scrollToTop,[class*=scrollToTop],button[aria-label*="top" i]{display:none!important}
	#about{position:fixed;inset:0;z-index:20;overflow:hidden;font-family:var(--np-body);font-weight:400;background:#faf9f5;color:#161412;margin:0;padding:0;max-width:none} #about *{box-sizing:border-box}
	#about img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
	#about :is(h2,h3,h4,p,dl,dd,dt){margin:0;font-family:inherit;font-weight:400;color:inherit}
	#about .w{position:absolute;top:7.2vw;left:9.17vw;width:31vw} #about h2{font-size:1.39vw;font-weight:500;line-height:1.3;margin-bottom:5.2vw}
	#about .box,#about .cup{top:13.9vw} #about h3{font-size:4.3vw;letter-spacing:-.03em;line-height:1.04;text-wrap:balance} #about .w>p{margin-top:1.5vw;font-size:1.25vw;line-height:1.5;text-wrap:pretty;max-width:27vw}
	#about .now{margin-top:3.6vw;width:25vw} #about .when{font-size:1.11vw} #about h4{margin-top:.4vw;font-size:2.15vw;letter-spacing:-.02em;line-height:1.15;color:#233fba} #about .now p:not(.when){margin-top:.8vw;font-size:1.18vw;line-height:1.5}
	#about a{display:inline-block;padding:8px 0;margin-right:2vw;font-weight:500;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:6px}
	#about dl{display:grid;gap:1vw;margin-top:2.2vw;width:23vw} #about dt{font-weight:500;font-size:1.05vw} #about dd{font-size:1.05vw;line-height:1.45}
	#about .n{position:absolute;transform:translate(-50%,-50%);font-size:1.02vw;font-weight:500;white-space:nowrap;padding:0;margin:0} #about .n.on{color:#233fba;text-decoration:none} #about .n.off{text-decoration:none;font-weight:400}
	@media(max-width:760px){#about .w{top:7.2vw;left:5.13vw;width:89.7vw} #about h2{font-size:1rem;margin-bottom:1vw} #about h3{font-size:9.6vw} #about .w>p{max-width:none;margin-top:3vw;font-size:1rem;line-height:1.45}
	#about .box h3,#about .box .hint{display:inline} #about .box h3{font-size:7.7vw} #about .box .hint{display:block;margin-top:1vw} #about .now{width:auto;margin-top:3.6vw} #about .when{font-size:.875rem} #about h4{font-size:6.2vw;margin-top:.5vw} #about .now p:not(.when){font-size:1rem;margin-top:1.5vw;line-height:1.45} #about .now .l{margin-top:.5vw!important} #about a{margin-right:24px;font-size:1.0625rem} #about .n{font-size:.75rem;margin:0}
	#about dl{display:none}}
	</style><img src="${base}/${only}-${phone ? 'tall' : 'wide'}.png"><div class="w ${only}">${W}</div>${only === 'box' ? pieces.map((t, i) => `<a class="n ${i === 1 ? 'on' : i === 7 ? 'off' : ''}" style="left:${names[i][0]}%;top:${names[i][1] - (phone ? 0.8 : 1.2)}%">${t}</a>`).join('') : ''}`;
	await Promise.all([...s.querySelectorAll('img')].map((i) => i.decode()));
	return [...s.querySelectorAll('.w,h3,.now')].map((e) => { const r = e.getBoundingClientRect(); return [r.left | 0, r.top | 0, r.right | 0, r.bottom | 0].join(); });
};
