// A drawing, not the site: the new Experience section laid over the running page.
window.drawExperience = async (base, only) => {
	const HW = 0.975; const ROOMS5 = [[0, 2], [-HW, 1], [HW, 1], [-HW, 0], [HW, 0]];
	const PLACES = {
		school: { name: 'Avanthi High School', role: 'Data Science Intern', when: 'April 2022 to January 2023, Warangal, India', wide: [8.3, 1.62, 2.45], tall: [4.75, 0, 2.6], at: ROOMS5, signs: ['Tested the school’s ads', 'Predicted marks', 'Found savings', 'Taught Python', 'Fixed fee records'],
			rooms: { 0: ['About 10% more enquiries from families', 'I split 30 PIN codes by chance. Half saw one extra line in the ad: the admission test and its last date. It was a small test, so I call it a good sign, not proof.'], 3: ['About 247 students, twice a week', 'I taught with the memes of the time and turned lessons into stories. My classes did the best in the subjects I taught.'] } },
		site: { name: 'Sree Nirman', role: 'Data Scientist, after starting as an intern', when: 'May 2023 to June 2024, Hyderabad, India', wide: [9.6, 1.62, 2.9], tall: [5.3, 0, 2.85], at: ROOMS5, signs: ['Built the bid-pricing tool', 'Cleaned the data', 'Briefed the CEO', 'Helped hire', 'Ran YouTube'],
			rooms: { 0: ['Checking a bid took half the time', 'This construction startup set prices on gut feel. I built a tool that gives a price range and shows what’s pushing it: materials, labor, location or time.'] } },
		lab: { name: 'University of Missouri–Kansas City', role: 'Information Services Lab Assistant', when: 'August 2025 to May 2026, during my master’s', wide: [7.15, 1.22, 1.42], tall: [4.75, 0, 2.6], at: [[-HW, 0], [HW, 0]], signs: ['Fixed the labs', 'Coached students'],
			rooms: { 0: ['75+ problems solved each semester', 'Printers, logins, and Python that wouldn’t run. If a student was stuck, I was the one they asked.'] } },
	};
	const phone = innerWidth < 761;
	const names = (p, open) => { const [w, cx, cz] = phone ? p.tall : p.wide; const q = innerWidth / w; return p.at.map(([x, f], i) => (i === open ? '' : `<a class="sign" style="left:${innerWidth / 2 + (cx + x - (i && p.at.length > 2 || p.at.length === 2 ? HW : 1.95)) * q + (phone ? 9 : 20)}px;top:${innerHeight / 2 - (0.09 + f * 1.1 + 1.03 - cz) * q + (phone ? 3 : 12)}px">${p.signs[i]}</a>`)).join(''); };
	const screen = (id, open, img, title) => { const p = PLACES[id]; const [head, line] = p.rooms[open]; return `<article class="pl ${id}"><img src="${base}/${phone ? `${id}-tall` : img || id}.png">${title ? '<h2>Experience</h2>' : ''}
		<div class="w"><h3>${p.name}</h3><p class="role">${p.role}<br>${p.when}</p><div class="now"><h4>${head}</h4><p>${line}</p><div class="l"><a>Read the story</a><a>Next room</a></div></div></div>${names(p, open)}</article>`; };
	const story = `<article class="st"><img src="${base}/story.png"><div class="in"><div><p class="role">Avanthi High School, 2022</p><h3>One extra line in an ad, thirty PIN codes</h3><div class="l"><a>Back to the school</a><a>Next room: Predicted marks</a></div></div><div class="pr">${[
		['The question', 'The school wanted more families to ask about admission. I started with five years of admissions, to see how families had been finding it.'],
		['What I did', 'We took 30 PIN codes where families already knew the school, and let chance put 15 in each group. Everyone saw ads with the school’s past results. Only half also saw the admission test and its last date.'],
		['What changed', 'The areas with the extra line sent about 10% more enquiries. Management read it as urgency: a last date gives people a reason to call today. That makes sense, but my test didn’t prove it.'],
		['What I can’t claim', 'Thirty PIN codes is small. I didn’t run a formal significance test, and families may have seen ads from other areas.']].map(([t, x]) => `<h4>${t}</h4><p>${x}</p>`).join('')}</div></div></article>`;
	// the first screen: one world, and a ballpoint arrow to each place. [label x, label y, tip x, tip y] in % of the picture
	const SPOTS = phone ? [['Avanthi High School', 'Warangal, 2022', 5, 17.6, 31, 29.8, 'school'], ['Sree Nirman', 'Hyderabad, 2023', 61, 35.4, 70, 48.2, 'site'], ['University of Missouri–Kansas City', '2025', 5, 65.6, 27, 77, 'lab']]
		: [['Avanthi High School', 'Warangal, 2022', 9.17, 30.5, 17.9, 45.6, 'school'], ['Sree Nirman', 'Hyderabad, 2023', 34.2, 27.5, 41.6, 43.6, 'site'], ['University of Missouri–Kansas City', 'Kansas City, 2025', 73, 44.5, 84.5, 67, 'lab']];
	const arrow = (x0, y0, x1, y1) => { const W = innerWidth / 100, H = innerHeight / 100; const a = [x0 * W, y0 * H], b = [x1 * W, y1 * H]; const k = phone ? 7 : 12; const bend = [a[0] - (b[0] - a[0]) * 0.1, a[1] + (b[1] - a[1]) * 0.78]; const t = Math.atan2(b[1] - bend[1], b[0] - bend[0]); const q = (d) => `${b[0] - Math.cos(t + d) * k * 1.3} ${b[1] - Math.sin(t + d) * k * 1.3}`; return `<path d="M${a}Q${bend} ${b}M${q(0.55)}L${b}L${q(-0.62)}"/>`; };
	const world = `<article class="pl wo"><img src="${base}/world${phone ? '-tall' : ''}-page.png"><h2>Experience</h2><h3>Three places I’ve worked</h3><p class="sub">Press one to go inside.</p>
		<svg>${SPOTS.map(([, , x, y, tx, ty]) => arrow(x + (phone ? 3 : 1.4), y + (phone ? 6.1 : 6.6), tx, ty)).join('')}</svg>${SPOTS.map(([n, w, x, y]) => `<a class="to" style="left:${x}%;top:${y}%"><b>${n}</b><span>${w}</span></a>`).join('')}</article>`;
	const s = document.getElementById('experience');
	s.innerHTML = `<style>
	.scrollToTop,[class*=scrollToTop],button[aria-label*="top" i]{display:none!important}
	#experience{position:fixed;inset:0;z-index:20;overflow:hidden;font-family:var(--np-body);font-weight:400;background:#faf9f5;color:#161412;margin:0;padding:0;max-width:none} #experience *{box-sizing:border-box}
	.pl,.st{position:relative;height:100vh;overflow:hidden} .pl img{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover}
	.pl h2{position:absolute;left:9.17vw;top:7.2vw;margin:0;font:500 1.39vw/1.3 var(--np-body)}
	.pl .w{position:absolute;left:9.17vw;top:11.2vw;width:25.5vw} h3{margin:0;font:400 3.95vw/1.04 var(--np-body);letter-spacing:-.03em;text-wrap:balance} .lab .w{width:46vw} .lab h3{width:38vw}
	.role{margin:1.1vw 0 0;font-size:1.11vw;line-height:1.5} .site .role,.school .role{white-space:nowrap}
	.now{margin-top:3.6vw;max-width:25.5vw} .lab .now{margin-top:2.6vw;max-width:23.5vw} h4{margin:0;font:400 2.15vw/1.15 var(--np-body);letter-spacing:-.02em;color:#233fba;text-wrap:balance} .now p{margin:.8vw 0 0;font-size:1.18vw;line-height:1.5;text-wrap:pretty}
	.l{display:flex;gap:2vw;margin-top:1.3vw;font-size:1.18vw} .l a,.sign{color:inherit;font-weight:500;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:6px;white-space:nowrap}
	.sign{position:absolute;font-size:.97vw;line-height:1.3;text-underline-offset:4px;color:#161412}
	.lab{color:#fff} .lab h4{color:#fff} .lab .sign{color:#fff}
	.st{padding-top:84px} .st img{display:block;width:100%;max-width:none} .st .in{display:grid;grid-template-columns:30vw 1fr;gap:6vw;padding:2.8vw 9.17vw} .st h3{font-size:3vw;margin-top:.8vw} .st .role{margin:0} .st .l{flex-direction:column;gap:.9vw;margin-top:2.2vw}
	.pr{columns:2;column-gap:3vw} .pr h4{font:500 1.18vw/1.4 var(--np-body);letter-spacing:0;color:#161412} .pr p{margin:.3vw 0 1.5vw;font-size:1.11vw;line-height:1.5;break-inside:avoid;text-wrap:pretty}
	.wo h3{position:absolute;left:9.17vw;top:10.2vw;font-size:3.95vw} .wo .sub{position:absolute;left:calc(9.17vw + 45vw);top:12.2vw;margin:0;font-size:1.32vw}
	.wo svg{position:absolute;inset:0;width:100%;height:100%;fill:none;stroke:#233fba;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
	.to{position:absolute;color:#161412} .to b{display:block;font-weight:500;font-size:1.39vw;line-height:1.3;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:5px;white-space:nowrap} .to span{display:block;margin-top:.35vw;font-size:1.04vw;line-height:1.3}
	@media(max-width:760px){
		.pl.wo h3{left:20px;top:52px;font-size:7.7vw} .to{padding:5px 10px 7px;margin-left:-4px;background:#faf9f5;border-radius:3px;box-shadow:0 1px 5px #16141226} .wo .sub{left:20px;top:94px;font-size:1rem} .wo svg{stroke-width:2.5} .to b{font-size:1rem} .to span{margin-top:2px;font-size:.8125rem}
		.pl h2{left:20px;top:28px;font-size:1rem} .pl .w,.lab .w{left:20px;right:20px;top:56px;width:auto} .lab .w{top:36px} .pl h3,.lab h3{width:auto;font-size:8.4vw;line-height:1.06} .role{margin-top:8px;font-size:.9375rem;line-height:1.45;white-space:normal!important}
		.now{position:fixed;left:20px;right:20px;top:668px;margin:0;max-width:none} .now h4{font-size:1.1875rem} .now p{display:none} .l{gap:24px;margin-top:10px;font-size:1.0625rem} .lab .now{position:static;margin-top:26px} .lab .now h4{font-size:1.5rem} .lab .now p{display:block;font-size:1rem;margin-top:8px}
		.sign{font-size:.8125rem;text-underline-offset:3px}
		.st .in{display:block;padding:20px} .st h3{font-size:8.4vw;margin-top:6px} .st .l{gap:8px;margin:12px 0 20px} .st{padding-top:0} .pr{columns:auto} .pr h4{font-size:1.0625rem} .pr p{margin:2px 0 14px;font-size:1rem}
	}
	</style>` + { school: screen('school', 0, '', true), python: screen('school', 3, 'school-3', true), site: screen('site', 0), lab: screen('lab', 0), story, world }[only];
	await Promise.all([...s.querySelectorAll('img')].map((i) => i.decode()));
	return only;
};
