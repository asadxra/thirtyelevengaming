const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+process.cwd()+'/scene-calm.html');
await p.addScriptTag({path:'neonroom.js'});await p.addScriptTag({path:'waves.js'});await p.addScriptTag({content:`window.drawTitle=function(ctx,t){const x=1300,y=560;ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';
ctx.fillStyle='#a78bff';ctx.font='500 18px JetBrains Mono, monospace';ctx.fillText('EPISODE 01',x,y-62);
ctx.shadowColor='#a78bff';ctx.shadowBlur=18;ctx.fillStyle='#f1ebff';ctx.font='800 40px Archivo, sans-serif';ctx.fillText('HOW IT ALL',x,y-12);
ctx.fillStyle='#ff9be3';ctx.shadowColor='#ff7ad9';ctx.fillText('STARTED',x,y+40);
ctx.shadowBlur=0;const cur=Math.floor(t*1.6)%2;if(cur){ctx.fillStyle='#ff9be3';ctx.fillRect(x+106,y+25,10,30);}
ctx.restore();};`});
await p.evaluate(()=>{
 const st=document.createElement('style');st.textContent=`
 #s{background:#2b1d6e!important}.bokeh,.mic{display:none!important}
 #pc{position:absolute;inset:0;width:1920px;height:1080px;}
 #shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,5,25,0) 55%,rgba(10,5,25,.8) 100%)}
 #wave{left:700px!important;width:520px!important;top:170px!important;height:90px!important;padding:18px 34px;background:rgba(15,8,35,.6);border:1px solid rgba(127,209,255,.35);border-radius:70px}
 #cap{bottom:110px!important}.ep{background:rgba(15,8,35,.65);padding:8px 16px;border-radius:8px}
 #cap .hl{color:#ff9be3!important}#wave i{background:linear-gradient(#e6dcff,#a78bff)!important;box-shadow:0 0 18px #a78bff88!important}`;
 document.head.appendChild(st);
 const c=document.createElement('canvas');c.id='pc';c.width=1920;c.height=1080;const s=document.getElementById('s');s.prepend(c);
 const sh=document.createElement('div');sh.id='shade';c.after(sh);
 window.ctx=c.getContext('2d');document.getElementById('wave').style.display='none';
 const lbl=document.createElement('div');lbl.id='lbl';lbl.style.cssText='position:absolute;right:60px;bottom:40px;font:600 30px JetBrains Mono,monospace;color:#fff;background:rgba(15,8,35,.75);padding:10px 20px;border-radius:10px;letter-spacing:.1em';lbl.textContent=window.__LBL||'';document.body.appendChild(lbl);
});
await p.evaluate(()=>document.fonts.ready);
const only=process.argv[2];if(process.env.HIDEUI)await p.addStyleTag({content:'.ep,.rec{display:none!important}'});const ST=+(process.env.STYLE||1);const OUT=process.env.OUT||'f';await p.evaluate(l=>document.getElementById('lbl').textContent=l,process.env.LBL||'');
for(let f=0;f<300;f++){if(only&&f!=+only)continue;await p.evaluate(([t,ST])=>{render(t);const a=Math.min(1,(window.ENV[Math.min(299,Math.round(t*30))]||0)*2.2);window.WAVEPOS={CX:620,CY:560,HALFW:140,HALFH:72};window.onScreens=(c,tt)=>{drawWave(c,ST,tt,a);drawTitle(c,tt);};drawNeon(ctx,t);},[f/30,ST]);
 await p.screenshot({path:only?'neon-still.jpg':`${OUT}/${String(f).padStart(4,'0')}.jpg`,type:'jpeg',quality:92});}
await b.close();})();
