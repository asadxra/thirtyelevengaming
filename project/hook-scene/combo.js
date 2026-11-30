const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
const p1=await b.newPage();await p1.goto('file://'+process.cwd()+'/../'+(process.env.ROOM||'cat-rooms.html'));await p1.waitForTimeout(300);
const svg=await p1.evaluate(()=>document.querySelectorAll('.frame svg')[1].outerHTML);
const css=await p1.evaluate(()=>[...document.styleSheets[1]?.cssRules||document.styleSheets[0].cssRules].map(r=>r.cssText).filter(t=>t.startsWith('@keyframes')).join('\n'));
const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+process.cwd()+'/'+(process.env.SCENE||'scene-blue.html'));
await p.evaluate(({svg,css})=>{
 const st=document.createElement('style');st.textContent=css+`
 #s{background:#0b1533!important}#room{position:absolute;inset:0}#room svg{width:100%;height:100%;display:block}
 .bokeh,.mic{display:none!important}
 #shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(5,10,25,.25) 0%,rgba(5,10,25,0) 30%,rgba(5,10,25,0) 55%,rgba(5,10,25,.75) 100%)}
 #wave{left:660px!important;width:600px!important;top:auto!important;bottom:300px;height:110px!important;padding:18px 34px;background:rgba(8,16,40,.55);border:1px solid rgba(127,209,255,.35);border-radius:70px;backdrop-filter:blur(8px)}
 #cap{bottom:110px!important}
 .ep{background:rgba(8,16,40,.6);padding:8px 16px;border-radius:8px}`;
 document.head.appendChild(st);
 const r=document.createElement('div');r.id='room';r.innerHTML=svg;const s=document.getElementById('s');s.prepend(r);
 const sh=document.createElement('div');sh.id='shade';r.after(sh);
},{svg,css});
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
for(let f=0;f<300;f++){await p.evaluate(t=>{render(t);document.getAnimations().forEach(a=>{a.pause();a.currentTime=t*1000+5000;});},f/30);
 await p.screenshot({path:`f/${String(f).padStart(4,'0')}.jpg`,type:'jpeg',quality:92});}
await b.close();})();
