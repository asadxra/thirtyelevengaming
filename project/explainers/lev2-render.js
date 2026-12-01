const {chromium}=require('playwright');const fs=require('fs');const R=__dirname;
const sc=JSON.parse(fs.readFileSync(R+'/../sync4/scenes/scene_006.json'));const OFF=5.9,DUR=10.8;
const words=sc.words.filter(w=>w.start>=OFF-0.05).map(w=>({text:w.text,start:w.start-OFF,end:w.end-OFF}));const text=words.map(w=>w.text).join(' ');
const proj=JSON.parse(fs.readFileSync(R+'/project/main.json'));fs.mkdirSync(R+'/levfr',{recursive:true});
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;});
 await p.goto('file://'+R+'/index.html#scenes');await p.addScriptTag({path:R+'/lev2.js'});
 await p.evaluate(async()=>{await Promise.all(['700 60px "Good Matcha"','600 26px Fredoka','500 26px Fredoka'].map(f=>document.fonts.load(f)));});await p.waitForTimeout(800);
 await p.evaluate(({proj})=>{Object.assign(S,{cap:{...proj.cap,grad:'ocean',font:'matcha'},screenTitle:{label:'EPISODE 02',line1:'LEVERAGE',line2:'TRADING',tag:''},loop:'calm-window'});
  window.__bg=document.createElement('canvas');__bg.width=1920;__bg.height=1080;window.__o=document.createElement('canvas');__o.width=1920;__o.height=1080;},{proj});
 const N=Math.round(DUR*60);
 for(let f=0;f<N;f++){const d=await p.evaluate(({t,words,text})=>{const bg=__bg.getContext('2d');drawCalm(bg,t+40);
   const x=__o.getContext('2d');const bl=levBlur(t);x.filter=bl>0?'blur('+(10*bl)+'px)':'none';x.drawImage(__bg,0,0);x.filter='none';
   if(bl>0){x.fillStyle='rgba(10,5,30,'+(.25*bl)+')';x.fillRect(0,0,1920,1080);}
   drawHud(x,t+40);drawLevCard(x,t);P.dur=10.8;drawCaption(x,{id:'lev',text,words,dur:10.8},t);
   return __o.toDataURL('image/jpeg',.92).split(',')[1];},{t:f/60,words,text});
  fs.writeFileSync(R+'/levfr/'+String(f).padStart(4,'0')+'.jpg',Buffer.from(d,'base64'));}
 await b.close();console.log('frames ok');})();
