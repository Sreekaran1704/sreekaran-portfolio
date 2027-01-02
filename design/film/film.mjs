import {open,z} from './flib.mjs';import fs from 'fs';
const [,,port,name,limit]=process.argv;
const CLOCK=`(()=>{const P=performance,pn=P.now.bind(P),raf=window.requestAnimationFrame.bind(window),caf=window.cancelAnimationFrame.bind(window),st=window.setTimeout.bind(window),ct=window.clearTimeout.bind(window),dn=Date.now.bind(Date);
let on=false,T=0,D=0,q=new Map(),tm=new Map(),id=1e6;const seen=new WeakMap();window.__real={raf,st};
P.now=()=>on?T:pn();Date.now=()=>on?D:dn();
// callbacks asked for before the freeze still join the slowed clock
window.requestAnimationFrame=f=>{const i=++id;q.set(i,f);if(!on)raf(()=>{if(!on&&q.delete(i))f(pn())});return i};
window.cancelAnimationFrame=i=>{q.delete(i);caf(i)};
window.setTimeout=(f,ms=0,...a)=>{if(!on||typeof f!=='function')return st(f,ms,...a);const i=++id;tm.set(i,[T+ms,()=>f(...a)]);return i};
window.clearTimeout=i=>{tm.delete(i);ct(i)};
const grab=(dt)=>{for(const a of document.getAnimations()){if(a.timeline&&a.timeline!==document.timeline)continue;let c=seen.get(a);if(c===undefined){c=Number(a.currentTime)||0;seen.set(a,c);if(a.playState!=='finished')a.pause()}if(a.playState==='finished')continue;c+=dt*(a.playbackRate||1);seen.set(a,c);const end=a.effect.getComputedTiming().endTime;if(c>=end)a.finish();else a.currentTime=c}};
window.__freeze=()=>{T=pn();D=dn();on=true;grab(0)};
window.__step=(dt)=>{T+=dt;D+=dt;for(const [i,[at,f]] of [...tm])if(at<=T){tm.delete(i);f()}const now=[...q];q.clear();for(const [,f] of now)f(T);document.body&&document.body.offsetWidth;grab(dt)};
})()`;
const CURSOR=`if(!window.__cur){const c=document.createElement('div');c.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none;will-change:transform';c.innerHTML='<svg width="30" height="38" viewBox="0 0 30 38" style="display:block;filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))"><path d="M3 2l0 26 6.4-5.6 4.3 10 5-2.1-4.3-9.9 8.9-.6z" fill="#111" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>';document.documentElement.append(c);window.__cur=c}`;
const ease=x=>x<0?0:x>1?1:x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const path=(pts,t)=>{let p=pts[0];for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i];if(t>=b[0]){p=b;continue}if(t>a[0]){const k=ease((t-a[0])/(b[0]-a[0]));return a.slice(1).map((v,j)=>v+(b[j+1]-v)*k)}break}return p.slice(1)};
const at=(id,dy=0)=>`{const e=document.getElementById('${id}');window.scrollTo({top:e.getBoundingClientRect().top+scrollY+${dy},behavior:'instant'})}`;
// sec: seconds kept; skip: seconds played before the first kept picture; rate(t): how fast the site's clock runs
const SHOTS={
 night:{dpr:4,sec:4.8,pre:'',cur:'next',click:[1.35],rate:t=>t>1.4&&t<3.1?1.15:1},
 world:{dpr:3,sec:3.0,pre:at('experience'),cur:'school',click:[1.2]},
 chair:{dpr:3,skip:3.9,sec:1.9,pre:at('ask-room'),cur:'ask',type:'What do you do?',rate:t=>t>3?1.5:1},
 end:{dpr:4,sec:1.5,pre:''},
};
for(const k in SHOTS)Object.assign(SHOTS[k],{w:1280,h:720});
const S=SHOTS[name];const b=await open(+port,S.w,S.h);const dpr=S.dpr;
await b.s('Emulation.setDeviceMetricsOverride',{width:S.w,height:S.h,deviceScaleFactor:dpr,mobile:false});
await b.s('Page.addScriptToEvaluateOnNewDocument',{source:CLOCK});
await b.go('/',3500);
// bring every picture in first
await b.ev(`document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager');await new Promise(r=>__real.st(r,2500))`);
await b.ev(S.pre||'');await z(1800);
await b.ev(CURSOR+(S.cur?'':`window.__cur.style.display='none'`));
let cur=S.cur;
if(cur==='box')cur=await b.ev(`const p=[...document.querySelectorAll('[aria-label="Moments so far"] button')].map(e=>{const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height*.45]});return [[0,p[0][0]-160,p[0][1]+40],[.35,...p[0]],[.55,...p[0]],[.85,...p[2]],[1.0,...p[2]],[1.35,...p[4]],[2.2,...p[4]],[2.6,...p[6]]]`);
if(cur==='books')cur=await b.ev(`const sec=[...document.querySelectorAll('h3')].find(h=>/Six more/.test(h.textContent)).closest('[class*=screen]');const p=[...sec.querySelectorAll('[role=group] button')].map(e=>{const r=e.getBoundingClientRect();return [r.x+r.width*.55,r.y+r.height/2]});return [[0,p[0][0]+60,p[0][1]-120],[.4,...p[1]],[.6,...p[1]],[1.0,...p[3]],[1.9,...p[3]],[2.4,...p[5]]]`);
const mid=(sel,fx=.5,fy=.5)=>b.ev(`const r=document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect();return [r.x+r.width*${fx},r.y+r.height*${fy}]`);
if(cur==='next'){const p=await mid('[data-next]',.5,.4);cur=[[0,p[0]-330,p[1]+110],[.6,p[0]-330,p[1]+110],[1.25,...p],[1.6,...p],[2.3,p[0]+60,760]]}
if(cur==='next2'){const p=await mid('[data-next]',.5,.4);cur=[[0,p[0]+30,p[1]+60],[.2,...p]]}
if(cur==='school'){const p=await mid('#experience a[href="#avanthi"]');cur=[[0,p[0]+380,p[1]+150],[.35,p[0]+380,p[1]+150],[1.1,...p],[1.5,...p],[2.3,420,760]]}
if(cur==='ask')cur=[[0,900,760],[1,900,760]];
if(S.scroll==='cards'){const ys=await b.ev(`const o=[];for(const m of [...document.querySelectorAll('#projects [class*=mark], [class*=Projects_mark]')]){m.scrollIntoView({block:'start',behavior:'instant'});o.push(scrollY)}window.scrollTo({top:o[0],behavior:'instant'});return [...new Set(o)]`);console.log('ys',ys);const d=ys.slice(0,4).map(y=>y-ys[0]);S.scroll=[[0,0],[.3,0],[1.0,d[1]],[1.15,d[1]],[1.85,d[2]],[2.0,d[2]],[2.7,d[3]]];await z(500)}
console.log(name,JSON.stringify(cur));
const base=await b.ev('return scrollY');const SK=Math.round((S.skip||0)*60),N=SK+Math.round((limit||S.sec)*60),FPS=60;
fs.rmSync(`frames/${name}`,{recursive:true,force:true});fs.mkdirSync(`frames/${name}`,{recursive:true});
await b.ev('__freeze()');let clicked=0,typed=0,sent=false;const t0=Date.now();
for(let i=0;i<N;i++){const t=i/FPS;
 if(cur){const [x,y]=path(cur,t);await b.s('Input.dispatchMouseEvent',{type:'mouseMoved',x,y});
  const c=(S.click||[])[clicked];const near=(S.click||[]).reduce((m,k)=>Math.min(m,Math.abs(t-k)),9);const sc=near<.1?1-.18*(1-near/.1):1;
  await b.ev(`__cur.style.transform='translate(${x-3}px,${y-2}px) scale(${sc})'`);
  if(c!==undefined&&t>=c){clicked++;for(const type of ['mousePressed','mouseReleased'])await b.s('Input.dispatchMouseEvent',{type,x,y,button:'left',clickCount:1})}}
 if(S.scroll)await b.ev(`window.scrollTo({top:${base+path(S.scroll,t)[0]},behavior:'instant'})`);
 if(S.type){if(t>=.55&&!typed){await b.ev(`document.querySelector('#ask-room input,#ask-me input,#ask-room textarea').focus({preventScroll:true})`);typed=1}
  const want=Math.min(S.type.length,Math.floor((t-.7)*17));while(typed&&typed-1<want){await b.s('Input.insertText',{text:S.type[typed-1]});typed++}
  if(!sent&&typed-1>=S.type.length&&t>1.9){sent=true;await b.ev(`document.querySelector('#ask-room form').requestSubmit()`)}
  // the answer comes from the real assistant, in real time
  if(sent&&t>2.5&&sent!==2){sent=2;await z(6000);console.log('said',await b.ev(`return document.querySelector('#ask-me,#ask-room').innerText.slice(-500)`))}}
 await b.ev(`__step(${1000/FPS*(S.rate?S.rate(t):1)});await Promise.all([...document.images].filter(i=>!i.complete&&i.loading!=='lazy').map(i=>Promise.race([i.decode().catch(()=>{}),new Promise(r=>__real.st(r,400))])))`);
 if(i<SK)continue;const g=await b.s('Page.captureScreenshot',{format:'jpeg',quality:93,optimizeForSpeed:true});fs.writeFileSync(`frames/${name}/${i-SK}.jpg`,Buffer.from(g.result.data,'base64'));
}
console.log(name,N,'frames',((Date.now()-t0)/1000).toFixed(0)+'s',b.errs);await b.end();
