// A drawing, not the site: the new Projects section laid over the running page.
window.drawProjects = async (base) => {
	const rooms = [
		['letter', '#f6ecd8', 'A letter to yourself, opened a year later', 'Lettersplus is my Android diary app. Seal a letter today, and it opens on the same day next year.', ['See how I made it', 'Get the app']],
		['seats', '#fff', 'Did assigned seats slow Southwest down?', 'I followed 33 months of flights on 324 shared routes. It fell further behind its rivals, but the timing alone isn’t proof.', ['See what I found']],
		['pipe', '#17150f', 'My loan forecast was too good to be true', 'A leak was showing my newer models the answers. I fixed it, and the classic one won. The pipe is the real line: late US bank loans, 1991 to 2026.', ['See how I did it']],
		['phone', '#17150f', 'I shouldn’t need a ladder to reach a button', 'The Nothing X app keeps the ones I tap most in its top corners. I redesigned 12 screens around my thumb. It’s a concept, not their app.', ['See the redesign']],
	];
	const more = [
		['FanHouse', 'Did membership make fans spend more? Synthetic data.'], ['DialHack', 'An earbuds case that controls my Mac'],
		['PhotoCull', 'Finds twin photos and suggests a keeper'], ['Connect Head', 'My own app for my Sony headphones'],
		['Market Pulse', 'What data and AI jobs ask for, counted daily'], ['Genre stories', 'A small model, taught to stay in genre'],
		['MedPredicts', 'Who might return to the hospital?'], ['Vehicle insurance', 'Should this customer get an offer?'],
		['RecommenderX', 'Picks movies by how you rate them'], ['Student success', 'Could records flag a dropout sooner?'],
	];
	const s = document.getElementById('projects');
	s.innerHTML = `<style>
	.scrollToTop,[class*=scrollToTop],button[aria-label*="top" i]{display:none!important}
	#projects{font-family:var(--np-body);font-weight:400;background:#faf9f5}
	#projects *{box-sizing:border-box}
	.rm{position:relative;height:100svh;min-height:600px;overflow:hidden}
	.rm img{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;object-position:70% 100%} .rm.pipe img{object-position:50% 20%}
	.rm .w{position:absolute;left:max(100px,50% - 588px);bottom:min(64px,7svh);width:min(540px,40vw)}
	.rm.letter .w{bottom:auto;top:min(168px,18svh);width:min(600px,42vw)}
	.rm h2{position:absolute;left:max(100px,50% - 588px);top:min(104px,11.5svh);margin:0;font:500 1.25rem/1.3 var(--np-body)}
	.rm h3{margin:0;font:400 min(4vw,7svh,4.25rem)/1.04 var(--np-body);letter-spacing:-.03em;text-wrap:balance}
	.rm p{margin:min(22px,2.4svh) 0 0;font:400 min(1.25rem,2.5svh)/1.5 var(--np-body);text-wrap:pretty;max-width:27em}
	.rm .l{display:flex;gap:30px;margin-top:min(14px,1.6svh);font-size:1.125rem} .rm.seats .w{width:min(470px,34vw)} .rm a{padding:10px 0;color:inherit;font-weight:500;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:6px}
	/* One picture and its words share one scale, so a name never leaves its object. */
	.more{position:relative;container-type:inline-size;aspect-ratio:16/10;overflow:hidden;color:#161412}
	.more img{position:absolute;inset:0;width:100%;height:100%;max-width:none}
	.more h3{position:absolute;left:0;right:0;top:10.4%;margin:0;text-align:center;font:400 4cqw/1.04 var(--np-body);letter-spacing:-.03em}
	.more ul{list-style:none;margin:0;padding:0} .more li{position:absolute;left:calc(9.17% + var(--c)*16.333%);top:calc(49.6% + var(--r)*36.9%);width:16.333%;padding:0 .8cqw;text-align:center}
	.more a{white-space:nowrap;color:inherit;font-size:max(1.125rem,1.53cqw);font-weight:500;line-height:1.3;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:5px} .more span{display:block;margin-top:.35cqw;color:#4d4a44;font-size:max(.875rem,1.11cqw);line-height:1.35;text-wrap:balance}
	@media(max-width:760px){
		.rm h2{left:20px;top:72px;font-size:1rem} .rm .w,.rm.letter .w,.rm.seats .w{inset:76px 20px auto;width:auto} .rm.letter .w{top:104px}
		.rm h3{font-size:min(8.6vw,2.25rem);line-height:1.06} .rm p{margin-top:10px;font-size:1rem;line-height:1.45} .rm .l{margin-top:2px;gap:24px;font-size:1.0625rem}
		.more{aspect-ratio:390/1500} .more h3{top:5.6%;font-size:9.2cqw}
		.more li{left:calc(5.13% + var(--mc)*44.87%);top:calc(21.7% + var(--mr)*16.667%);width:44.87%;padding:0 1.5cqw} .more a{font-size:4.7cqw} .more span{margin-top:.6cqw;font-size:max(.8125rem,3.7cqw);line-height:1.32}
	}
	</style>` + rooms.map(([id, ink, title, line, links], i) => `<article class="rm ${id}" style="color:${ink}"><picture><source media="(max-aspect-ratio:3/4)" srcset="${base}/${id}-tall.webp"><img src="${base}/${id}-wide.webp"></picture>${i ? '' : '<h2>Projects</h2>'}<div class="w"><h3>${title}</h3><p>${line}</p><div class="l">${links.map((l) => `<a href="#">${l}</a>`).join('')}</div></div></article>`).join('')
		+ `<div class="more"><picture><source media="(max-width:760px)" srcset="${base}/shelf-tall.webp"><img src="${base}/shelf-wide.webp"></picture><h3>And ten more</h3><ul>${more.map(([t, l], i) => `<li style="--c:${i % 5};--r:${i / 5 | 0};--mc:${i % 2};--mr:${i >> 1}"><a href="#">${t}</a><span>${l}</span></li>`).join('')}</ul></div>`;
	await Promise.all([...s.querySelectorAll('img')].map((i) => i.decode()));
	return s.offsetHeight;
};
