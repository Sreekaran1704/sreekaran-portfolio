// A drawing, not the site: a simple footer, laid over the running page's own.
(() => {
	const f = document.querySelector('.np-footer'); f.removeAttribute('class'); f.id = 'end';
	f.innerHTML = `<style>html,body,body>*{background-color:#faf9f5!important;background-image:none!important}
	#end{position:relative;background:#faf9f5;color:#161412;font-family:var(--np-body);font-weight:400;padding:96px 9.17vw 56px;display:grid;grid-template-columns:1fr auto;align-items:end;gap:56px 40px}
	#end p{margin:0} #end .t{font-family:var(--np-headline);font-size:clamp(2.1rem,4.3vw,4.2rem);letter-spacing:-.03em;line-height:1.05}
	#end a{display:inline-block;padding:10px 0;font-size:1.125rem;color:inherit;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:6px}
	#end .l{display:flex;gap:28px} #end .up{color:#233fba;font-weight:500} #end .top{text-align:right;justify-self:end}
	#end img{display:block;width:118px;height:auto;margin:0 0 0 auto;rotate:-20deg;filter:drop-shadow(0 7px 5px rgba(60,45,25,.28))}
	@media(max-width:760px){#end{padding:56px 5.13vw 36px;gap:28px 16px} #end .l{gap:22px;grid-column:1/-1;order:3} #end a{font-size:1.0625rem} #end img{width:74px} #end .up{grid-column:1/-1;order:4;justify-self:start;margin-top:-22px}}
	</style><p class="t">Thank you<br>for reading.</p><img src="/night/plane.webp" alt=""><p class="l"><a>Resume</a><a>LinkedIn</a><a>GitHub</a><a>Email</a></p><a class="up">Back to the top</a>`;
})();
