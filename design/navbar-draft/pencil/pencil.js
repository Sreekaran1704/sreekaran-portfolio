// A drawing, not the site: the laptop navbar as one impossibly long pencil, over the running page.
window.drawPencil = async (at, opts = {}) => {
	const ids = { Projects: 'projects', Experience: 'experience', About: 'about', Writing: 'articles', Skills: 'skills', Contact: 'contact' };
	const names = ['Home', ...Object.keys(ids), 'Resume'];
	if (opts.bw) document.documentElement.dataset.edition = 'bw';
	document.querySelector('#pn')?.remove();
	const el = document.createElement('div');
	el.id = 'pn'; el.className = at === 'Home' ? 'night' : '';
	const main = opts.bw ? 'black' : 'blue';
	const img = window.pencilImages;
	el.innerHTML = `<style>
	[data-site-nav],[data-site-nav] *{visibility:hidden!important} .scrollToTop{display:none!important}
	html:not([data-edition=bw]){--np-paper:#faf9f5;--np-ground:#faf9f5;--np-pulp:none}
	#pn{position:fixed;z-index:90;top:8px;left:50%;translate:-50% 0;width:min(1376px,100% - 24px);height:60px;font-family:var(--np-body);color:#f7e9c4}
	#pn.night{top:1px}
	#pn .body,#pn .wood{position:absolute;inset:0;border:0 solid transparent;border-width:0 272px 0 140px;border-image:var(--i) 0 544 0 280 fill / 0 272px 0 140px stretch}
	#pn .body{filter:drop-shadow(0 9px 7px rgba(20,16,10,.28)) drop-shadow(0 2px 2px rgba(20,16,10,.25))}
	#pn.night .body{filter:brightness(.82) drop-shadow(0 8px 8px rgba(0,0,0,.5))}
	#pn .in{position:absolute;inset:0 112px 0 126px;display:flex;align-items:center;justify-content:space-between}
	#pn .nm{width:132px;height:auto;filter:invert(1) sepia(.55) saturate(1.5) brightness(1.02)}
	#pn ul{display:flex;gap:clamp(13px,2.25vw,32px);margin:0;padding:0;list-style:none}
	#pn li{position:relative;font-size:17px;line-height:1;font-weight:500;white-space:nowrap;text-shadow:0 1px 1px rgba(0,0,20,.35)}
	#pn li.on{color:#1b1410;font-weight:700;text-shadow:0 1px 0 rgba(255,240,215,.6)}
	#pn .sw{width:150px;text-align:center;font-size:15px;font-weight:500;white-space:nowrap}
	@media(max-width:1239px){#pn .nm{width:96px}#pn li{font-size:15.5px}#pn ul{gap:16px}#pn .sw{font-size:14.5px}#pn .in{inset-inline:106px 112px}}
	</style><div class="body" style="--i:url(${img[main]})"></div><div class="wood" style="--i:url(${img.wood})"></div>
	<div class="in"><i></i><ul>${names.map((n) => `<li class="${n === at ? 'on' : ''}">${n}</li>`).join('')}</ul><span class="sw">${opts.bw ? 'Color' : 'Black &amp; white'}</span></div>`;
	document.body.append(el);
	const name = document.querySelector('[data-site-nav] img').cloneNode(); name.className = 'nm'; name.style.visibility = 'visible';
	el.querySelector('i').replaceWith(name);
	if (!ids[at]) scrollTo({ top: 0, behavior: 'instant' }); else document.getElementById(ids[at])?.scrollIntoView({ behavior: 'instant' });
	await new Promise((r) => setTimeout(r, 500));
	// the knife cut: bare wood shows only around the word you are at, with scalloped ends
	const box = el.getBoundingClientRect(), w = el.querySelector('li.on').getBoundingClientRect();
	const a = w.left - box.left - 5, b = w.right - box.left + 5;
	// one blade stroke a face, each landing a little differently, like the paint at the sharpened ends
	const left = `M${a + 3} 2Q${a - 7} 9 ${a + 1} 17.5Q${a - 12} 27 ${a - 1} 43.5Q${a - 5} 51 ${a + 6} 58`;
	const right = `${b - 1} 58Q${b + 8} 50 ${b + 1} 43.5Q${b + 11} 33 ${b - 1} 17.5Q${b + 4} 8 ${b - 5} 2`;
	el.querySelector('.wood').style.clipPath = `path("${left}L${right}Z")`;
	const edge = document.createElement('div');
	edge.innerHTML = `<svg style="position:absolute;inset:0;width:100%;height:60px"><g fill="none" stroke-width="1.5"><path d="${left}" stroke="rgba(8,8,30,.5)"/><path d="M${right}" stroke="rgba(255,236,205,.55)"/></g></svg>`;
	el.querySelector('.wood').after(edge);
	await new Promise((r) => setTimeout(r, 400));
	const k = [...el.querySelector('.in').children].map((e) => e.getBoundingClientRect());
	return { at, room: [Math.round(k[1].left - k[0].right), Math.round(k[2].left - k[1].right)] };
};
