// Flat purple "night trading desk" seen from behind, with the cat on the chair. drawNeon(ctx,t) on 1920x1080.
(function(){
const W=1920,H=1080;
let sd=11;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
const city=[];{let x=0;while(x<W){const w=60+R()*120,h=120+R()*360;city.push({x,w,h});x+=w+8;}}
const cwin=[];city.forEach(b=>{for(let y=760-b.h+20;y<740;y+=26)for(let x=b.x+12;x<b.x+b.w-12;x+=22)if(R()<.25)cwin.push({x,y,ph:R()*9,sp:.3+R()});});
const dust=[];for(let i=0;i<40;i++)dust.push({x:R()*W,y:R()*H,s:R()*2+1,ph:R()*6});
const C={bg:'#2b1d6e',win:'#5b48d6',winHi:'#7a68ff',glass:'#3a2a9a',frame:'#1a1045',dark:'#120a33',darker:'#0b0624',rim:'#b9a8ff',screen:'#d9d0ff',glow:'#a78bff',accent:'#ff7ad9',cyan:'#7fe3ff'};
function rr(ctx,x,y,w,h,r,f){ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=f;ctx.fill();}
function rim(ctx,x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.strokeStyle=C.rim;ctx.globalAlpha=.55;ctx.lineWidth=2;ctx.stroke();ctx.globalAlpha=1;}
function monitor(ctx,x,y,w,h,t,seed){
  const g=ctx.createRadialGradient(x+w/2,y+h/2,10,x+w/2,y+h/2,w*1.1);g.addColorStop(0,'rgba(200,180,255,.35)');g.addColorStop(1,'rgba(200,180,255,0)');
  ctx.fillStyle=g;ctx.fillRect(x-w,y-h,w*3,h*3);
  rr(ctx,x,y,w,h,8,C.darker);rr(ctx,x+8,y+8,w-16,h-16,4,'#cfc4ff');
  ctx.save();ctx.beginPath();ctx.rect(x+8,y+8,w-16,h-16);ctx.clip();
  rr(ctx,x+8,y+8,w-16,h-16,4,'#e4dcff');
  // candles
  const n=18,cw=(w-40)/n;let s=seed;const r2=()=>(s=(s*48271)%2147483647)/2147483647;let lv=y+h*0.6;
  for(let i=0;i<n;i++){const up=r2()>.42;const d=(r2()*0.12+0.02)*h;const o=lv,c=up?lv-d:lv+d;lv=Math.min(y+h-30,Math.max(y+30,c));
    const live=i===n-1;const cc=live?c+Math.sin(t*3+seed)*h*0.03:c;
    ctx.fillStyle=up?'#6b4dff':'#ff5fa8';const top=Math.min(o,cc),hh=Math.max(3,Math.abs(o-cc));ctx.fillRect(x+20+i*cw,top,cw*0.6,hh);ctx.fillRect(x+20+i*cw+cw*0.27,top-8,2,hh+16);}
  // moving line
  ctx.strokeStyle='#3a2a9a';ctx.lineWidth=2;ctx.beginPath();for(let i=0;i<=40;i++){const xx=x+12+i*(w-24)/40;const yy=y+h*0.35+Math.sin(i*.5+t*1.2+seed)*h*0.08;i?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy);}ctx.stroke();
  ctx.restore();
  rim(ctx,x,y,w,h,8);
  rr(ctx,x+w/2-10,y+h,20,40,2,C.dark);rr(ctx,x+w/2-50,y+h+36,100,10,4,C.dark);
}
window.drawNeon=function(ctx,t){
  ctx.fillStyle=C.bg;ctx.fillRect(0,0,W,H);
  // window glass
  const g=ctx.createLinearGradient(0,0,0,760);g.addColorStop(0,'#3d2fa8');g.addColorStop(1,'#6a55e8');ctx.fillStyle=g;ctx.fillRect(0,0,W,760);
  city.forEach(b=>{ctx.fillStyle='rgba(40,28,130,.55)';ctx.fillRect(b.x,760-b.h,b.w,b.h);});
  cwin.forEach(w=>{ctx.globalAlpha=.25+.35*(Math.sin(t*w.sp+w.ph)>0);ctx.fillStyle='#c9bcff';ctx.fillRect(w.x,w.y,8,12);});ctx.globalAlpha=1;
  // blinds at top
  for(let y=0;y<150;y+=14){ctx.fillStyle='rgba(20,12,60,.55)';ctx.fillRect(0,y,W,7);}
  // frames
  ctx.fillStyle=C.frame;[0,300,720,1200,1620,1910].forEach(x=>ctx.fillRect(x-8,0,16,760));ctx.fillRect(0,150,W,14);ctx.fillRect(0,440,W,10);
  // circuit-ish lines on glass
  ctx.strokeStyle='rgba(185,168,255,.25)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(40,260);ctx.lineTo(220,260);ctx.lineTo(220,380);ctx.moveTo(1700,220);ctx.lineTo(1860,220);ctx.lineTo(1860,330);ctx.moveTo(760,200);ctx.lineTo(900,200);ctx.stroke();
  // floor
  ctx.fillStyle=C.dark;ctx.fillRect(0,760,W,320);
  const fg=ctx.createRadialGradient(960,820,50,960,820,700);fg.addColorStop(0,'rgba(167,139,255,.25)');fg.addColorStop(1,'rgba(167,139,255,0)');ctx.fillStyle=fg;ctx.fillRect(0,600,W,480);
  // side furniture silhouettes
  rr(ctx,0,600,260,480,6,C.darker);rim(ctx,0,600,260,480,6);rr(ctx,20,520,180,80,6,C.darker);rim(ctx,20,520,180,80,6);
  rr(ctx,1640,560,280,520,6,C.darker);rim(ctx,1640,560,280,520,6);rr(ctx,1680,470,200,90,6,C.darker);rim(ctx,1680,470,200,90,6);
  for(let i=0;i<5;i++){ctx.fillStyle=Math.sin(t*3+i*1.7)>0?C.cyan:'#3a2a7a';ctx.fillRect(1670+i*22,600,10,6);}
  ctx.fillStyle=Math.sin(t*2)>0?C.accent:'#3a2a7a';ctx.fillRect(40,640,10,6);
  // monitors
  monitor(ctx,560,470,290,190,t,3);monitor(ctx,815,440,290,210,t,7);monitor(ctx,1070,470,290,190,t,13);
  // desk lamp left
  ctx.strokeStyle=C.darker;ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(470,710);ctx.lineTo(440,600);ctx.lineTo(520,560);ctx.stroke();
  rr(ctx,505,545,60,30,8,C.darker);
  ctx.globalAlpha=.18;ctx.fillStyle=C.cyan;ctx.beginPath();ctx.moveTo(520,575);ctx.lineTo(560,575);ctx.lineTo(640,710);ctx.lineTo(470,710);ctx.fill();ctx.globalAlpha=1;
  // right desk stuff: speaker + mug-less holder
  rr(ctx,1400,560,60,150,8,C.darker);rim(ctx,1400,560,60,150,8);ctx.fillStyle=C.dark;ctx.beginPath();ctx.arc(1430,640,18,0,7);ctx.fill();
  // desk
  rr(ctx,380,705,1160,26,4,C.darker);rim(ctx,380,705,1160,26,4);
  rr(ctx,410,731,24,340,2,C.darker);rr(ctx,1486,731,24,340,2,C.darker);
  rr(ctx,780,690,360,16,4,'#1c1250');for(let i=0;i<20;i++){ctx.fillStyle=`hsla(${(i*14+t*40)%360},70%,70%,.6)`;ctx.fillRect(790+i*17,695,12,5);}
  // chair (from behind)
  rr(ctx,820,560,280,330,60,C.darker);rim(ctx,820,560,280,330,60);
  rr(ctx,790,860,340,40,14,C.darker);rim(ctx,790,860,340,40,14);
  ctx.fillStyle=C.darker;ctx.fillRect(950,900,20,110);ctx.fillRect(820,1000,280,14);
  // cat sitting on chair top, seen from behind, looking at screens
  const cx=960,cy=560;const br=1+Math.sin(t*2.2)*.015;
  ctx.save();ctx.translate(cx,cy);ctx.scale(1,br);
  ctx.fillStyle='#0a0520';
  ctx.beginPath();ctx.ellipse(0,-40,58,62,0,0,7);ctx.fill();         // body
  ctx.beginPath();ctx.arc(0,-125,42,0,7);ctx.fill();                  // head
  const ear=Math.sin(t*1.3)>.92?-.25:0;
  ctx.save();ctx.translate(-26,-152);ctx.rotate(ear);ctx.beginPath();ctx.moveTo(-14,8);ctx.lineTo(-4,-34);ctx.lineTo(18,0);ctx.fill();ctx.restore();
  ctx.beginPath();ctx.moveTo(10,-152);ctx.lineTo(30,-188);ctx.lineTo(42,-140);ctx.fill();
  ctx.restore();
  // rim light on cat
  ctx.strokeStyle=C.rim;ctx.globalAlpha=.8;ctx.lineWidth=3;
  ctx.beginPath();ctx.arc(cx,cy-125*br,42,Math.PI*1.1,Math.PI*1.9);ctx.stroke();
  ctx.beginPath();ctx.ellipse(cx,cy-40*br,58,62,0,Math.PI*1.15,Math.PI*1.85);ctx.stroke();ctx.globalAlpha=1;
  // tail hanging down the chair back, swaying
  const sw=Math.sin(t*1.8)*28;
  ctx.strokeStyle='#0a0520';ctx.lineWidth=16;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(cx+30,cy+10);ctx.quadraticCurveTo(cx+60+sw,cy+80,cx+40+sw*1.4,cy+150);ctx.stroke();
  ctx.strokeStyle=C.rim;ctx.globalAlpha=.4;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(cx+38,cy+10);ctx.quadraticCurveTo(cx+68+sw,cy+80,cx+48+sw*1.4,cy+150);ctx.stroke();ctx.globalAlpha=1;
  // dust motes
  dust.forEach(d=>{const y=(d.y-t*12)%H;ctx.globalAlpha=.25+.25*Math.sin(t+d.ph);ctx.fillStyle='#e0d8ff';ctx.fillRect(d.x+Math.sin(t*.5+d.ph)*10,(y+H)%H,d.s,d.s);});ctx.globalAlpha=1;
};
})();
