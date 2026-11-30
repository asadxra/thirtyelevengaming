const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+process.cwd()+'/scene-calm.html');
await p.addScriptTag({path:'pixelroom.js'});
await p.evaluate(()=>{
 const st=document.createElement('style');st.textContent=`
 #s{background:#1a1030!important}.bokeh,.mic{display:none!important}
 #pc{position:absolute;inset:0;width:1920px;height:1080px;image-rendering:pixelated}
 #shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,5,25,0) 55%,rgba(10,5,25,.8) 100%)}
 #wave{left:700px!important;width:520px!important;top:170px!important;height:90px!important;padding:18px 34px;background:rgba(15,8,35,.6);border:1px solid rgba(127,209,255,.35);border-radius:70px}
 #cap{bottom:110px!important}.ep{background:rgba(15,8,35,.65);padding:8px 16px;border-radius:8px}
 #cap .hl{color:#8fd3ff!important}`;
 document.head.appendChild(st);
 const c=document.createElement('canvas');c.id='pc';c.width=320;c.height=180;const s=document.getElementById('s');s.prepend(c);
 const sh=document.createElement('div');sh.id='shade';c.after(sh);
 window.ctx=c.getContext('2d');
});
await p.evaluate(()=>document.fonts.ready);
const only=process.argv[2];
for(let f=0;f<300;f++){if(only&&f!=+only)continue;await p.evaluate(t=>{render(t);drawRoom(ctx,t);},f/30);
 await p.screenshot({path:only?'pixel-still.jpg':`f/${String(f).padStart(4,'0')}.jpg`,type:'jpeg',quality:92});}
// clean background still
await p.evaluate(()=>{document.querySelectorAll('#wave,#cap,.ep,.rec,#title,.vig,#shade').forEach(e=>e.style.display='none');drawRoom(ctx,3);});
await p.screenshot({path:'pixel-bg.png'});
await b.close();})();
