const {chromium}=require('playwright');const fs=require('fs');const R=__dirname;
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;});
 await p.goto('file://'+R+'/index.html#scenes');await p.evaluate(async()=>{await Promise.all(['700 60px "Good Matcha"','600 26px Fredoka','500 26px "JetBrains Mono"'].map(f=>document.fonts.load(f)));});await p.waitForTimeout(800);
 const proj=JSON.parse(fs.readFileSync(R+'/project/main.json'));
 const out=await p.evaluate(({proj})=>{Object.assign(S,{cap:{...proj.cap,grad:'ocean',font:'matcha'},screenTitle:{label:'EPISODE 02',line1:'LEVERAGE',line2:'TRADING',tag:''},loop:'calm-window'});
  const W=1920,H=1080,res=[];const F='"Good Matcha", sans-serif',FB='"Fredoka", sans-serif',M='"JetBrains Mono", monospace';
  const words=[['That',0,.3],['means',.3,.6],['a',.6,.7],['thousand',.7,1.1],['dollars',1.1,1.5],['turns',1.5,1.9]].map(([text,start,end])=>({text,start,end}));
  const T=(c,s,x,y,sz,col,o={})=>{c.save();c.font=(o.w||700)+' '+sz+'px '+(o.f||F);c.textAlign=o.a||'center';c.textBaseline='middle';if(o.glow){c.shadowColor=o.glow;c.shadowBlur=o.gb||24;}c.fillStyle=col;c.fillText(s,x,y);c.restore();};
  const rr=(c,x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r);};
  function base(blur,dark){const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');blurredBg(x,cc=>drawLoop(cc,44),blur);if(dark){x.fillStyle='rgba(8,4,24,'+dark+')';x.fillRect(0,0,W,H);}drawHud(x,44);return [c,x];}
  function cap(x){P.dur=3;drawCaption(x,{id:'p',text:'That means a thousand dollars turns',words,dur:3},1.2);}
  // 1 Glass card (current)
  {const [c,x]=base(1);drawExplain(x,{on:true,steps:[{type:'mult',at:0,label:'30x leverage',a:'$1,000',x:'×30',b:'$30,000',sub:'one position, thirty times bigger'}]},5,10,false);cap(x);res.push(c.toDataURL('image/jpeg',.9));}
  // 2 Lower-third chip: no blur, small pill on the left above the captions
  {const [c,x]=base(.25);const X=120,Y=700,w=620,h=120;x.save();x.shadowColor='rgba(0,0,0,.4)';x.shadowBlur=30;rr(x,X,Y,w,h,60);x.fillStyle='rgba(18,11,48,.85)';x.fill();x.restore();
   x.fillStyle='#ffd54a';rr(x,X+14,Y+14,92,92,46);x.fill();T(x,'×30',X+60,Y+61,40,'#1a1035');
   T(x,'LEVERAGE',X+130,Y+38,22,'#ffd54a',{a:'left',f:FB,w:600});T(x,'$1,000  →  $30,000',X+130,Y+80,46,'#ffffff',{a:'left'});cap(x);res.push(c.toDataURL('image/jpeg',.9));}
  // 3 Notebook note: cream paper, slightly tilted, hand-drawn underline
  {const [c,x]=base(1,.05);x.save();x.translate(960,420);x.rotate(-.025);x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=36;x.shadowOffsetY=14;x.fillStyle='#fbf3e2';x.fillRect(-380,-180,760,360);x.shadowColor='transparent';
   x.strokeStyle='rgba(120,140,200,.25)';x.lineWidth=2;for(let y=-120;y<170;y+=48){x.beginPath();x.moveTo(-380,y);x.lineTo(380,y);x.stroke();}x.strokeStyle='rgba(230,90,110,.4)';x.beginPath();x.moveTo(-320,-180);x.lineTo(-320,180);x.stroke();
   x.fillStyle='rgba(255,213,74,.55)';x.fillRect(-60,-200,120,40);
   T(x,'30x leverage',0,-110,40,'#5b3fa8');T(x,'$1,000 → $30,000',0,-10,76,'#1a1035');
   x.strokeStyle='#e8557a';x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(-260,48);x.quadraticCurveTo(0,72,270,40);x.stroke();T(x,'one trade, thirty times bigger',0,110,30,'#6b5a8a',{f:FB,w:600});x.restore();cap(x);res.push(c.toDataURL('image/jpeg',.9));}
  // 4 Trading terminal: dark panel, monospace, ticker style
  {const [c,x]=base(1,.1);const X=560,Y=250,w=800,h=360;x.save();x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=40;rr(x,X,Y,w,h,14);x.fillStyle='rgba(6,10,18,.92)';x.fill();x.restore();
   x.fillStyle='#141c2b';rr(x,X,Y,w,44,[14,14,0,0]);x.fill();['#ff5f57','#febc2e','#28c840'].forEach((k,i)=>{x.fillStyle=k;x.beginPath();x.arc(X+26+i*24,Y+22,7,0,7);x.fill();});T(x,'position.calc',X+w/2,Y+22,20,'#7d8aa5',{f:M,w:500});
   const L=(s,y,col,sz)=>T(x,s,X+48,y,sz||32,col,{a:'left',f:M,w:500});
   L('> margin      $1,000',Y+100,'#9fb3d1');L('> leverage    x30',Y+150,'#ffd54a');x.fillStyle='rgba(125,138,165,.4)';x.fillRect(X+48,Y+185,w-96,2);
   L('= position    $30,000',Y+230,'#5fe0a0',40);L('  broker share 96.7%',Y+290,'#7d8aa5',26);x.fillStyle='#5fe0a0';x.fillRect(X+560,Y+213,18,34);cap(x);res.push(c.toDataURL('image/jpeg',.9));}
  // 5 Neon line art: no box, thin glowing outlines floating over the blur
  {const [c,x]=base(1,.25);x.save();x.lineWidth=4;x.strokeStyle='#5fe0a0';x.shadowColor='#5fe0a0';x.shadowBlur=20;rr(x,540,300,240,240,24);x.stroke();
   x.strokeStyle='#c9b8ff';x.shadowColor='#a78bff';rr(x,1060,190,330,460,24);x.stroke();for(let i=1;i<10;i++){x.globalAlpha=.35;x.beginPath();x.moveTo(1060,190+i*46);x.lineTo(1390,190+i*46);x.stroke();}x.globalAlpha=1;
   x.strokeStyle='#ffd54a';x.shadowColor='#ffd54a';x.beginPath();x.moveTo(820,420);x.lineTo(1010,420);x.stroke();x.beginPath();x.moveTo(990,404);x.lineTo(1012,420);x.lineTo(990,436);x.stroke();x.restore();
   T(x,'$1,000',660,420,52,'#5fe0a0',{glow:'#5fe0a0'});T(x,'×30',915,380,44,'#ffd54a',{glow:'#ffd54a'});T(x,'$30,000',1225,420,58,'#ffffff',{glow:'#a78bff'});
   T(x,'yours',660,580,26,'#5fe0a0',{f:FB,w:600});T(x,'your position',1225,690,26,'#c9b8ff',{f:FB,w:600});cap(x);res.push(c.toDataURL('image/jpeg',.9));}
  return res;},{proj});
 out.forEach((d,i)=>fs.writeFileSync(R+'/../style'+(i+1)+'.jpg',Buffer.from(d.split(',')[1],'base64')));await b.close();console.log('ok');})();
