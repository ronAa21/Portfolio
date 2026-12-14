import { spawn } from "node:child_process";
const CHROME="C:/Program Files/Google/Chrome/Application/chrome.exe";
const PORT=9334;
const chrome=spawn(CHROME,["--headless=new",`--remote-debugging-port=${PORT}`,"--no-first-run","--hide-scrollbars","--window-size=1440,900","about:blank"]);
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));
async function target(){for(let i=0;i<60;i++){try{const l=await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();const p=l.find(t=>t.type==="page");if(p)return p.webSocketDebuggerUrl;}catch{}await sleep(200);}throw new Error("no target");}
const ws=new WebSocket(await target());
await new Promise(r=>ws.addEventListener("open",r,{once:true}));
let id=0;const pend=new Map();
ws.addEventListener("message",e=>{const m=JSON.parse(e.data);if(m.id&&pend.has(m.id)){const{res,rej}=pend.get(m.id);pend.delete(m.id);m.error?rej(new Error(JSON.stringify(m.error))):res(m.result);}});
const send=(method,params={})=>new Promise((res,rej)=>{const i=++id;pend.set(i,{res,rej});ws.send(JSON.stringify({id:i,method,params}));});
const ev=async(expression)=>(await send("Runtime.evaluate",{expression,returnByValue:true,awaitPromise:true})).result.value;
await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride",{width:1440,height:900,deviceScaleFactor:1,mobile:false});
await send("Page.navigate",{url:"http://localhost:4173/"});
await sleep(3200);
const rows=await ev(`[...document.querySelectorAll('.tile')].map(t=>{
  const p=t.querySelector('.tile-stack');
  const pr=p.getBoundingClientRect();
  return {
    name:t.querySelector('.tile-name').textContent,
    tile:Math.round(t.getBoundingClientRect().width),
    pill:Math.round(pr.width),
    pillH:Math.round(pr.height),
    scroll:p.scrollWidth,
    client:p.clientWidth,
    font:getComputedStyle(p).fontSize,
  };
})`);
console.log(JSON.stringify(rows,null,1));
ws.close();chrome.kill();process.exit(0);
