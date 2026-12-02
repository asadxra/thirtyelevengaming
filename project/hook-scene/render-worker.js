// usage: node worker.js startFrame endFrame out.mp4 scale
const {chromium}=require('playwright');const {spawn}=require('child_process');const fs=require('fs');
const [a,b,out,scale]=[+process.argv[2],+process.argv[3],process.argv[4],+(process.argv[5]||2)];
const R=__dirname;const tl=JSON.parse(fs.readFileSync(R+'/timeline.json'));const env=JSON.parse(fs.readFileSync(R+'/env.json'));
const proj=JSON.parse(fs.readFileSync(R+'/project/main.json'));
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1280,height:800}});
 await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;try{localStorage.setItem('theme','dark')}catch(e){}});
 await p.goto('file://'+R+'/index.html#scenes');await p.addScriptTag({path:R+'/subscribe.js'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1500);
 await p.evaluate(({tl,proj,scale})=>{Object.assign(S,{cap:proj.cap,screenTitle:proj.screenTitle,loop:proj.loop});window.SCREEN_BLACK=proj.loop==='neon-desk-black';
   window.__tl=tl;const c=document.getElementById('stage');c.width=1920*scale;c.height=1080*scale;window.__sc=scale;},{tl,proj,scale});
 const W=1920*scale,H=1080*scale;
 const ff=spawn('ffmpeg',['-nostdin','-y','-loglevel','error','-f','image2pipe','-framerate','60','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-r','60',out],{stdio:['pipe','inherit','inherit']});
 const t0=Date.now();
 for(let f=a;f<b;f++){
  const T=f/60;const lv=Math.min(1,(env[f]||0)*2.2);
  const data=await p.evaluate(({T,lv})=>{const tl=window.__tl;let i=tl.findIndex(r=>T<r.start+r.dur);if(i<0)i=tl.length-1;const r=tl[i];const t=T-r.start;
    const s={id:r.id,text:r.text,words:r.words,dur:r.dur};P.dur=r.dur;
    const c=document.getElementById('stage'),x=c.getContext('2d');x.setTransform(window.__sc,0,0,window.__sc,0,0);
    window.WAVEPOS={CX:728,CY:562,HALFW:158,HALFH:72};window.onScreens=(cc)=>{drawWave(cc,1,T,lv);drawTitle(cc,T);};
    const last=i===tl.length-1,u=t-(r.dur-Math.min(6,r.dur)),endc=last&&u>=0;const xl=endc?0:explainLevel(r.expl,t,r.dur);blurredBg(x,cc=>drawLoop(cc,T),xl);drawHud(x,T);if(xl>0)drawExplain(x,r.expl,t,r.dur,false);if(endc)drawEndCard(x,u);else drawCaption(x,s,t);
    return c.toDataURL('image/jpeg',0.92).split(',')[1];},{T,lv});
  if(!ff.stdin.write(Buffer.from(data,'base64')))await new Promise(r=>ff.stdin.once('drain',r));
  if((f-a)%300===0)console.error(out,f,((Date.now()-t0)/1000).toFixed(0)+'s');
 }
 ff.stdin.end();await new Promise(r=>ff.on('close',r));await br.close();console.error('done',out,((Date.now()-t0)/1000).toFixed(0)+'s');})();
