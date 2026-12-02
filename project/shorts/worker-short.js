// usage: node worker-short.js clip.json out.mp4   (clip: {loop,hook,from,to,cap})
const {chromium}=require('playwright');const {spawn,execFileSync}=require('child_process');const fs=require('fs');const R=__dirname;
const clip=JSON.parse(fs.readFileSync(process.argv[2]));const out=process.argv[3];
const tl=JSON.parse(fs.readFileSync(R+'/timeline.json')).slice(clip.from,clip.to+1);const t0s=tl[0].start;const dur=tl.reduce((a,r)=>a+r.dur,0);
const proj=JSON.parse(fs.readFileSync(R+'/project/main.json'));
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1280,height:800}});
 await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;});
 await p.goto('file://'+R+'/index.html#shorts');await p.evaluate(async()=>{await Promise.all(['700 86px "Good Matcha"','700 60px Fredoka'].map(f=>document.fonts.load(f)));});await p.waitForTimeout(1200);
 await p.evaluate(({clip,proj})=>{Object.assign(S,{cap:{...proj.cap,...clip.cap},loop:clip.loop,short:clip.margin!=null?{margin:clip.margin}:(proj.short||{})});window.__c=document.createElement('canvas');__c.width=1080;__c.height=1920;window.__k=document.createElement('canvas');__k.width=1920;__k.height=1080;},{clip,proj});
 const ff=spawn('ffmpeg',['-nostdin','-y','-loglevel','error','-f','image2pipe','-framerate','60','-c:v','mjpeg','-i','-','-ss',String(t0s),'-t',String(dur),'-i',R+'/voice/voice.wav','-map','0:v','-map','1:a','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-r','60','-c:a','aac','-b:a','192k','-shortest',out],{stdio:['pipe','inherit','inherit']});
 const N=Math.round(dur*60);
 for(let f=0;f<N;f++){const T=f/60;
  const data=await p.evaluate(({T,tl,hook})=>{let acc=0,i=0;while(i<tl.length-1&&T>=acc+tl[i].dur){acc+=tl[i].dur;i++;}const r=tl[i],t=T-acc;
   const c=__c.getContext('2d');drawShortFrame(c,T+3,hook,'',{expl:r.expl,t,dur:r.dur});
   const k=__k.getContext('2d');k.setTransform(1,0,0,1,0,0);k.clearRect(0,0,1920,1080);P.dur=r.dur;window.CAP_NOSHADE=true;drawCaption(k,{id:r.id,text:r.text,words:r.words,dur:r.dur},t);
   drawShortCap(c,__k,shM());
   return __c.toDataURL('image/jpeg',0.9).split(',')[1];},{T,tl,hook:clip.hook});
  if(!ff.stdin.write(Buffer.from(data,'base64')))await new Promise(r=>ff.stdin.once('drain',r));
  if(f%600===0)console.error(out,f,'/',N);}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));await br.close();console.error('done',out);})();
