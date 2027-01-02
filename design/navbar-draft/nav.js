// A drawing, not the site: laid over the running page in a test browser to judge the new navbar.
window.drawNav = async (at, opts = {}) => {
	const names = ['Home', 'Projects', 'Experience', 'About', 'Writing', 'Skills', 'Contact', 'Resume'];
	const ids = { Projects: 'projects', Experience: 'experience', About: 'about', Writing: 'articles', Skills: 'skills', Contact: 'contact' };
	if (opts.bw) document.documentElement.dataset.edition = 'bw';
	const phone = innerWidth < 1080;
	const view = document.querySelector('.ed-window').cloneNode(true);
	document.querySelector('#nd')?.remove();
	const css = document.createElement('style');
	css.textContent = `
	[data-site-nav],[data-site-nav] *{visibility:hidden!important} .scrollToTop{display:none!important}
	html:not([data-edition=bw]){--np-paper:#faf9f5;--np-ground:#faf9f5;--np-pulp:none}
	#nd{--ink:#161412;--pen:#233fba;position:fixed;z-index:90;inset:0;pointer-events:none;font-family:var(--np-body);color:var(--ink)}
	html[data-edition=bw] #nd{--pen:#0d0d0d}
	#nd .slip{position:absolute;display:flex;align-items:center;background:#fffefb;box-shadow:0 0 0 1px rgba(22,20,18,.1),0 8px 28px rgba(22,20,18,.13);border-radius:16px}
	#nd ul{display:flex;margin:0;padding:0;list-style:none}
	#nd li{position:relative;flex:none;font-size:17px;line-height:1.3;font-weight:450;white-space:nowrap}
	#nd li svg{position:absolute;left:-13px;top:-9px;width:calc(100% + 26px);height:calc(100% + 18px);overflow:visible;fill:none;stroke:var(--pen);stroke-width:2.25;stroke-linecap:round}
	#nd li.on{font-weight:600}
	#nd .lap{left:50%;top:12px;width:min(1176px,100% - 32px);height:60px;padding:0 14px 0 24px;translate:-50% 0;justify-content:space-between;gap:24px}
	#nd .lap ul{gap:clamp(18px,2.1vw,32px)}
	#nd .lap .nm{width:148px;height:auto;flex:none}
	html[data-edition=bw] #nd .slip:not(.top,.pt){outline:1.5px solid #0d0d0d;background:#fff}
	#nd .lap.top{top:2px}
	#nd .top{background:none;box-shadow:none;color:#f6f3ea;--pen:#f6f3ea;padding:0}
	#nd .date{font-size:15px;white-space:nowrap}
	#nd .sw{display:flex;flex:none;align-items:center;gap:10px;height:40px;padding:0 14px 0 6px;border:1px solid currentColor;border-radius:10px;font-size:15px;font-weight:500;white-space:nowrap}
	#nd .sw .ed-window{width:46px!important;height:26px!important;border:0!important;outline:0!important;border-radius:5px}
	#nd .pt{left:0;right:0;top:0;height:60px;padding:0 20px;justify-content:space-between;background:none;box-shadow:none}
	#nd .pt .sw{height:38px;font-size:14px;padding-right:11px;gap:8px}
	#nd .dock{left:50%;translate:-50% 0;width:min(100% - 24px,520px);bottom:12px;height:60px;padding:0 22px}
	#nd .dock ul{width:100%;justify-content:space-between}
	#nd .dock li{font-size:16px}
	#nd .dock li svg.loop{left:-10px;width:calc(100% + 20px)}
	#nd .dock .up{position:static;display:inline-block;width:10px;height:7px;margin-left:5px;stroke:currentColor;stroke-width:1.75;vertical-align:2px}
	#nd .dim{position:absolute;inset:0;background:rgba(8,10,16,.42)}
	#nd .more{left:50%;translate:-50% 0;width:min(100% - 24px,520px);bottom:80px;padding:22px 24px 24px}
	#nd .more ul{display:grid;gap:16px;justify-items:start}
	#nd .more li{font:400 34px/1.15 var(--np-headline);letter-spacing:-.025em}
	#nd .more li.on{font-weight:400}
	#nd .more li svg{left:-14px;top:-7px;width:calc(100% + 28px);height:calc(100% + 14px)}
	`;
	const loop = '<svg class="loop" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M66 2.5C36-1.5 5 4 2 19 0 33 27 38.5 54 38 82 37.5 99 32 98.5 19 98 6 72 1 35 6"/></svg>';
	const list = `<ul>${names.map((n) => `<li class="${n === at ? 'on' : ''}">${n}${n === at ? loop : ''}</li>`).join('')}</ul>`;
	const sw = `<span class="sw"><i></i>${opts.bw ? 'Color' : 'Black &amp; white'}</span>`;
	const mark = '<img class="nm" src="/nameplate/name-small.svg" alt="">';
	const day = 'Friday, January 1';
	const el = document.createElement('div');
	el.id = 'nd';
	if (!phone) el.innerHTML = `<div class="slip lap ${at === 'Home' ? 'top' : ''}">${at === 'Home' ? `<span class="date">${day}</span>` : mark}${list}${sw}</div>`;
	else {
		const item = (n, on, label = n) => `<li class="${on ? 'on' : ''}">${label}${on ? loop : ''}</li>`;
		const rest = names.slice(3);
		const inMore = rest.includes(at);
		const up = `<svg class="up" viewBox="0 0 10 7"><path d="${opts.open ? 'M1 1.5 5 5.5 9 1.5' : 'M1 5.5 5 1.5 9 5.5'}"/></svg>`;
		el.innerHTML = `${at === 'Home' ? `<div class="slip pt" style="color:#f6f3ea"><span class="date">${day}</span>${sw}</div>` : ''}
			${opts.open ? `<div class="dim"></div><div class="slip more"><ul>${rest.map((n) => item(n, n === at)).join('')}</ul></div>` : ''}
			<div class="slip dock"><ul>${names.slice(0, 3).map((n) => item(n, n === at)).join('')}${item('More', inMore, (inMore ? at : 'More') + up)}</ul></div>`;
	}
	el.prepend(css);
	document.body.append(el);
	el.querySelectorAll('.sw i').forEach((i) => i.replaceWith(view.cloneNode(true)));
	if (!ids[at]) scrollTo({ top: 0, behavior: 'instant' });
	if (ids[at]) document.getElementById(ids[at]).scrollIntoView({ behavior: 'instant' });
	if (ids[at] && !phone) scrollBy({ top: -20, behavior: 'instant' });
	await new Promise((r) => { setTimeout(r, 900); });
	let over = 0;
	const p = el.querySelector(phone ? '.dock ul' : '.slip');
	over = Math.round(p.scrollWidth - p.clientWidth);
	const gaps = [...p.querySelectorAll('li')].slice(1).map((li) => Math.round(li.offsetLeft - li.previousElementSibling.offsetLeft - li.previousElementSibling.offsetWidth));
	over = [over, Math.min(...gaps)];
	return { at, over };
};
