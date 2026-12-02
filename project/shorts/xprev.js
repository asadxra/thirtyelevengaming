// node xprev.js <sceneId> <land|tall> <outdir>
const {chromium}=require('playwright');const fs=require('fs');const R=__dirname;const [id,mode,out]=process.argv.slice(2);
const sc=JSON.parse(fs.readFileSync(R+'/../sync4/scenes/'+id+'.json'));const EX=JSON.parse(fs.readFileSync(R+'/xp-'+id+'.json'));
const dur=sc.dur||sc.words[sc.words.length-1].end+.3;fs.mkdirSync(out,{recursive:true});const tall=mode==='tall';
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;});
 await p.goto('file://'+R+'/index.html#scenes');await p.evaluate(async()=>{await Promise.all(['700 60px "Good Matcha"','600 26px Fredoka','500 26px Fredoka'].map(f=>document.fonts.load(f)));});await p.waitForTimeout(800);
 const proj=JSON.parse(fs.readFileSync(R+'/project/main.json'));
 await p.evaluate(({proj,tall})=>{Object.assign(S,{cap:{...proj.cap,grad:'ocean',font:'matcha',size:tall?60:proj.cap.size},screenTitle:{label:'EPISODE 02',line1:'LEVERAGE',line2:'TRADING',tag:''},loop:'calm-window',short:{margin:60}});
  window.__c=document.createElement('canvas');__c.width=tall?1080:1920;__c.height=tall?1920:1080;window.__k=document.createElement('canvas');__k.width=1920;__k.height=1080;},{proj,tall});
 const N=Math.round(dur*60);
 for(let f=0;f<N;f++){const d=await p.evaluate(({t,sc,EX,dur,tall})=>{const s={id:'x',text:sc.text,words:sc.words,dur};P.dur=dur;
   if(!tall){const x=__c.getContext('2d');const xl=explainLevel(EX,t,dur);blurredBg(x,cc=>drawLoop(cc,t+40),xl);drawHud(x,t+40);if(xl>0)drawExplain(x,EX,t,dur,false);drawCaption(x,s,t);}
   else{const c=__c.getContext('2d');drawShortFrame(c,t+3,'Leverage in 20 seconds','',{expl:EX,t,dur});const k=__k.getContext('2d');k.setTransform(1,0,0,1,0,0);k.clearRect(0,0,1920,1080);window.CAP_NOSHADE=true;drawCaption(k,s,t);drawShortCap(c,__k,60);}
   return __c.toDataURL('image/jpeg',.9).split(',')[1];},{t:f/60,sc,EX,dur,tall});
  fs.writeFileSync(out+'/'+String(f).padStart(4,'0')+'.jpg',Buffer.from(d,'base64'));}
 await b.close();console.log('ok',N);})();
