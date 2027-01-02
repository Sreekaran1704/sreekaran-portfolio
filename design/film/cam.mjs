// Moves a camera over the filmed frames. node cam.mjs PORT FROM TO EVERY OUTDIR
import http from 'http';import fs from 'fs';import {open} from './flib.mjs';
const [,,port,from,to,every,out]=process.argv;
// start: when the shot begins in the film. keys: [time, centre x, centre y, zoom, ease]
const SHOTS=JSON.parse(fs.readFileSync('cam.json'));
const srv=http.createServer((q,r)=>{if(q.url==='/'){r.setHeader('content-type','text/html');return r.end('<canvas id=c width=1920 height=1080></canvas>')}const f='frames'+q.url;if(!/^\/\w+\/\d+\.jpg$/.test(q.url)||!fs.existsSync(f)){r.statusCode=404;return r.end()}fs.createReadStream(f).pipe(r)}).listen(+port+500,'127.0.0.1');
const b=await open(+port,1280,720);await b.s('Page.navigate',{url:`http://127.0.0.1:${+port+500}/`});await new Promise(r=>setTimeout(r,800));
await b.ev(`window.SH=${JSON.stringify(SHOTS)};
const E={io:x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,s:x=>-(Math.cos(Math.PI*x)-1)/2,in:x=>x*x*x,out:x=>1-Math.pow(1-x,3),l:x=>x};
window.cam=(s,t)=>{const k=s.keys;if(t<=k[0][0])return k[0].slice(1,4);for(let i=1;i<k.length;i++){const a=k[i-1],b=k[i];if(t<=b[0]){const e=E[b[4]||'io']((t-a[0])/(b[0]-a[0]));const z=a[3]*Math.pow(b[3]/a[3],e);
 // keep the travel in step with the zoom, so the target stays put on screen
 const f=Math.abs(b[3]-a[3])<.01?e:(1/a[3]-1/z)/(1/a[3]-1/b[3]);return [a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f,z]}}return k.at(-1).slice(1,4)};
const im=new Map();window.load=async u=>{if(im.has(u))return im.get(u);const r=await fetch(u);if(!r.ok)throw Error('missing '+u);const m=await createImageBitmap(await r.blob());im.set(u,m);if(im.size>3){const [o,x]=im.entries().next().value;x.close();im.delete(o)}return m};
const c=document.getElementById('c'),g=c.getContext('2d',{willReadFrequently:false});g.imageSmoothingQuality='high';
window.draw=async t=>{g.globalAlpha=1;g.fillStyle='#000';g.fillRect(0,0,1920,1080);
 const on=SH.filter(s=>t>=s.start&&t<s.end);for(const s of on){const m=await load('/'+s.n+'/'+Math.max(0,Math.min(s.count-1,Math.round((t-s.start)*60)))+'.jpg');
  const fade=s.fade?Math.min(1,(t-s.start+1/60)/s.fade):1;
  const A=cam(s,t-.004),B=cam(s,t+.004);const mv=Math.hypot(B[0]-A[0],B[1]-A[1])*B[2]*1.5+Math.abs(B[2]/A[2]-1)*900;const n=Math.max(1,Math.min(36,Math.ceil(mv/1.4)));
  const k0=s===on[0]?1:fade;if(on.length>1&&s!==on[0]||n===1){}
  const L=n>1?(window.tmp??=new OffscreenCanvas(1920,1080)):null;const gg=n>1?L.getContext('2d'):g;gg.imageSmoothingQuality='high';
  for(let i=0;i<n;i++){let [x,y,z]=cam(s,t+(n>1?(i/(n-1)-.5)*.008:0));const w=1280/z,h=720/z;x=Math.min(1280-w/2,Math.max(w/2,x));y=Math.min(720-h/2,Math.max(h/2,y));const d=m.width/1280;gg.globalAlpha=n>1?1/(i+1):k0;gg.drawImage(m,(x-w/2)*d,(y-h/2)*d,w*d,h*d,0,0,1920,1080)}
  if(n>1){g.globalAlpha=k0;g.drawImage(L,0,0)}}
 const bl=await new Promise(r=>c.toBlob(r,'image/jpeg',.97));const u=new Uint8Array(await bl.arrayBuffer());let q='';for(let i=0;i<u.length;i+=32768)q+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(q)}`);
fs.mkdirSync(out,{recursive:true});
for(let i=+from;i<+to;i+=+every){const r=await b.ev(`return await draw(${i/60})`);if(!r){console.log('bad',i);continue}fs.writeFileSync(`${out}/${String(i).padStart(4,'0')}.jpg`,Buffer.from(r,'base64'))}
console.log('done',from,to,b.errs);srv.close();await b.end();
