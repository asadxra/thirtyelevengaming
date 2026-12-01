// Renders 5 YouTube thumbnail designs (1280x720) using the episode's own scene.
const {chromium}=require('playwright');const fs=require('fs');const R=__dirname;
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1300,height:800}});
 await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;});
 await p.goto('file://'+R+'/index.html#scenes');await p.evaluate(async()=>{await Promise.all(['700 100px Fredoka','600 100px Fredoka','700 100px "Good Matcha"','500 20px "JetBrains Mono"'].map(f=>document.fonts.load(f)));await document.fonts.ready;});await p.waitForTimeout(1500);
 const out=await p.evaluate(()=>{
  const W=1280,H=720;const res=[];
  const scene=(blur,zoom,cx,cy,lv)=>{const b=document.createElement('canvas');b.width=1920;b.height=1080;const bx=b.getContext('2d');
    window.WAVEPOS={CX:728,CY:562,HALFW:158,HALFH:72};window.onScreens=(cc)=>{drawWave(cc,1,3.3,lv==null?.8:lv);};drawNeon(bx,3.3);
    const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.filter=blur?'blur('+blur+'px)':'none';
    const sw=1920/zoom,sh=1080/zoom;x.drawImage(b,cx-sw/2,cy-sh/2,sw,sh,0,0,W,H);x.filter='none';return [c,x];};
  const F=(w,s)=>w+' '+s+'px "Fredoka", sans-serif';
  const txt=(x,t,X,Y,size,fill,opt={})=>{x.save();x.font=opt.fam?('700 '+size+'px '+opt.fam):F(opt.w||700,size);x.textAlign=opt.align||'left';x.textBaseline='middle';x.lineJoin='round';
    if(opt.rot)x.translate(X,Y),x.rotate(opt.rot),X=0,Y=0;x.lineWidth=opt.stroke??size*.16;x.strokeStyle=opt.sc||'#0a0520';if(x.lineWidth>0)x.strokeText(t,X,Y);
    if(opt.glow){x.shadowColor=opt.glow;x.shadowBlur=30;}x.fillStyle=fill;x.fillText(t,X,Y);x.restore();};
  const badge=(x,t,X,Y,bg,fg,size=34)=>{x.save();x.font=F(700,size);const w=x.measureText(t).width+44;x.fillStyle=bg;x.beginPath();x.roundRect(X,Y,w,size*1.6,12);x.fill();x.fillStyle=fg;x.textBaseline='middle';x.fillText(t,X+22,Y+size*.82);x.restore();};
  const arrow=(x,pts,col,w)=>{x.save();x.strokeStyle=col;x.lineWidth=w;x.lineJoin='round';x.lineCap='round';x.shadowColor=col;x.shadowBlur=20;x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke();
    const [a,b]=pts[pts.length-1],[c2,d]=pts[pts.length-2];const ang=Math.atan2(b-d,a-c2);x.fillStyle=col;x.beginPath();x.moveTo(a+Math.cos(ang)*w*1.6,b+Math.sin(ang)*w*1.6);x.lineTo(a+Math.cos(ang+2.4)*w*2,b+Math.sin(ang+2.4)*w*2);x.lineTo(a+Math.cos(ang-2.4)*w*2,b+Math.sin(ang-2.4)*w*2);x.fill();x.restore();};
  const shade=(x,dir,a)=>{const g=dir==='l'?x.createLinearGradient(0,0,W,0):x.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(8,4,24,'+a+')');g.addColorStop(.6,'rgba(8,4,24,0)');x.fillStyle=g;x.fillRect(0,0,W,H);};
  // 1 — the money story: $50 → $6,000 → $0
  {const [c,x]=scene(3,1.15,960,520);x.fillStyle='rgba(8,4,24,.45)';x.fillRect(0,0,W,H);
   txt(x,'$50',80,190,120,'#ffffff');txt(x,'$6,000',330,330,150,'#5fe0a0',{glow:'#5fe0a0'});txt(x,'$0',880,520,210,'#ff4d6a',{glow:'#ff4d6a'});
   arrow(x,[[250,200],[320,250]],'#ffffff',10);arrow(x,[[800,380],[900,430]],'#ff4d6a',14);badge(x,'EPISODE 1',80,600,'#a78bff','#120a33',32);res.push(c.toDataURL('image/png'));}
  // 2 — "I LOST EVERYTHING" big text, cat at the screens
  {const [c,x]=scene(0,1.7,1000,560);shade(x,'l',.85);
   const g=x.createLinearGradient(0,0,0,H);txt(x,'I LOST',60,230,170,'#ffd54a',{w:700});txt(x,'EVERYTHING',60,400,130,'#ffffff');
   txt(x,'in one month',66,520,56,'#ff9be3',{w:600,stroke:9});arrow(x,[[600,90],[760,180],[860,140],[1080,420]],'#ff4d6a',16);res.push(c.toDataURL('image/png'));}
  // 3 — split: green up vs red crash, cat in the middle
  {const [c,x]=scene(0,1.25,960,500);x.fillStyle='rgba(40,200,120,.18)';x.fillRect(0,0,W/2,H);x.fillStyle='rgba(255,60,90,.2)';x.fillRect(W/2,0,W/2,H);
   x.fillStyle='rgba(255,255,255,.9)';x.fillRect(W/2-3,0,6,H);arrow(x,[[60,600],[200,520],[300,560],[470,300]],'#5fe0a0',16);arrow(x,[[810,280],[930,330],[1020,300],[1200,620]],'#ff4d6a',16);
   txt(x,'+$6,000',60,130,110,'#5fe0a0',{glow:'#5fe0a0'});txt(x,'-$6,000',W-60,130,110,'#ff4d6a',{align:'right',glow:'#ff4d6a'});badge(x,'SAME MONTH',W/2-150,640,'#ffffff','#120a33',30);res.push(c.toDataURL('image/png'));}
  // 4 — clean title on the scene, EP badge (matches the channel look)
  {const [c,x]=scene(0,1,960,540,.9);x.fillStyle='rgba(8,4,24,.35)';x.fillRect(0,0,W,H);
   txt(x,'HOW IT ALL',W/2,300,130,'#ffffff',{align:'center',fam:'"Good Matcha", sans-serif'});txt(x,'STARTED',W/2,440,150,'#ff9be3',{align:'center',glow:'#ff7ad9',fam:'"Good Matcha", sans-serif'});
   badge(x,'EP. 01',W/2-75,90,'#ff2a4a','#ffffff',38);txt(x,'my trading journey',W/2,580,48,'#c9b8ff',{align:'center',stroke:8,fam:'"Good Matcha", sans-serif'});res.push(c.toDataURL('image/png'));}
  // 5 — honest hook: "I'm still not profitable"
  {const [c,x]=scene(6,1.1,960,520);x.fillStyle='rgba(8,4,24,.5)';x.fillRect(0,0,W,H);
   x.save();x.fillStyle='#fff8e8';x.translate(170,190);x.rotate(-.04);x.beginPath();x.roundRect(0,0,940,330,22);x.fill();x.restore();
   x.save();const GM=(sz)=>'700 '+sz+'px "Good Matcha", sans-serif';x.translate(640,355);x.rotate(-.04);x.textAlign='center';x.textBaseline='middle';x.font=GM(112);x.fillStyle='#1a1035';x.fillText('"I\'m still not',0,-62);x.font=GM(128);x.fillStyle='#d6336c';x.fillText('profitable."',0,68);x.restore();
   badge(x,'EPISODE 1 · THE BEGINNING',350,580,'#a78bff','#120a33',30);res.push(c.toDataURL('image/png'));}
  return res;});
 out.forEach((d,i)=>i===3&&fs.writeFileSync(R+'/thumb-4-matcha.png',Buffer.from(d.split(',')[1],'base64')));await br.close();})();
