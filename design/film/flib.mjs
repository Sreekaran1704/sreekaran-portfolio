import {spawn} from 'child_process';import fs from 'fs';
export const z=ms=>new Promise(r=>setTimeout(r,ms));
export async function open(port,w,h,mobile=w<900){setTimeout(()=>{console.log('TIMEOUT');process.exit(1)},480000).unref();const prof=fs.mkdtempSync(process.cwd()+'/prof-');
const c=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new',`--remote-debugging-port=${port}`,`--user-data-dir=${prof}`,'--no-first-run','--hide-scrollbars','about:blank'],{stdio:'ignore'});
let t;for(let i=0;i<60&&!t;i++){await z(250);try{t=(await(await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x=>x.type==='page')}catch{}}
const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;const p={},errs=[];ws.onmessage=m=>{const d=JSON.parse(m.data);if(p[d.id])p[d.id](d);if(d.method==='Runtime.exceptionThrown')errs.push(d.params.exceptionDetails.exception?.description?.slice(0,160))};
const s=(method,params={})=>new Promise(r=>{const i=++id;p[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
const ev=async e=>{const q=(await s('Runtime.evaluate',{expression:`(async()=>{${e}})()`,awaitPromise:true,returnByValue:true})).result;if(q.exceptionDetails)console.log('ERR',q.exceptionDetails.exception?.description?.slice(0,200));return q.result?.value};
await s('Page.enable');await s('Runtime.enable');const size=(w,h,m=w<900)=>s('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile:m});await size(w,h,mobile);
const go=async(u,ms=3000)=>{await s('Page.navigate',{url:'http://localhost:3000'+u});await z(ms)};
const shot=async n=>{const g=await s('Page.captureScreenshot',{format:'jpeg',quality:80});fs.writeFileSync(`so/${n}.jpg`,Buffer.from(g.result.data,'base64'))};
const key=async(k,code,mod=0)=>{for(const type of ['keyDown','keyUp'])await s('Input.dispatchKeyEvent',{type,key:k,code:k,windowsVirtualKeyCode:code,modifiers:mod});await z(150)};
const wheel=async(x,y,dy)=>s('Input.dispatchMouseEvent',{type:'mouseWheel',x,y,deltaX:0,deltaY:dy});
return{s,ev,size,go,shot,key,wheel,errs,end:async()=>{await s('Browser.close').catch(()=>{});c.kill();process.exit(0)}}}
