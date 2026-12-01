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
  if(window.SCREEN_BLACK){ // powered-off dark glass, faint neon reflection, slow edge highlight
    rr(ctx,x,y,w,h,8,C.darker);ctx.save();ctx.beginPath();ctx.rect(x+8,y+8,w-16,h-16);ctx.clip();
    ctx.fillStyle='#040208';ctx.fillRect(x+8,y+8,w-16,h-16);
    const rg=ctx.createLinearGradient(x,y,x+w,y+h);rg.addColorStop(0,'rgba(167,139,255,.10)');rg.addColorStop(.45,'rgba(167,139,255,0)');rg.addColorStop(1,'rgba(255,122,217,.05)');ctx.fillStyle=rg;ctx.fillRect(x+8,y+8,w-16,h-16);
    const k=((t*0.06+seed*0.13)%1),sx=x-120+k*(w+240);const sh=ctx.createLinearGradient(sx-60,0,sx+60,0);sh.addColorStop(0,'rgba(255,255,255,0)');sh.addColorStop(.5,'rgba(220,210,255,.07)');sh.addColorStop(1,'rgba(255,255,255,0)');
    ctx.fillStyle=sh;ctx.save();ctx.transform(1,0,-.35,1,0,0);ctx.fillRect(sx-60+(y+h/2)*.35,y,120,h);ctx.restore();ctx.restore();
    ctx.save();ctx.beginPath();ctx.roundRect(x+8,y+8,w-16,h-16,4);ctx.strokeStyle='rgba(185,168,255,'+(0.18+0.08*Math.sin(t*0.8+seed))+')';ctx.lineWidth=1.5;ctx.stroke();ctx.restore();
    ctx.save();ctx.beginPath();ctx.roundRect(x,y,w,h,8);ctx.strokeStyle=C.rim;ctx.globalAlpha=.55;ctx.lineWidth=2;ctx.stroke();ctx.restore();
    rr(ctx,x+w/2-10,y+h,20,40,2,C.dark);rr(ctx,x+w/2-50,y+h+36,100,10,4,C.dark);return;}
  const g=ctx.createRadialGradient(x+w/2,y+h/2,10,x+w/2,y+h/2,w*1.1);g.addColorStop(0,'rgba(167,139,255,.22)');g.addColorStop(1,'rgba(200,180,255,0)');
  ctx.fillStyle=g;ctx.fillRect(x-w,y-h,w*3,h*3);
  rr(ctx,x,y,w,h,8,C.darker);rr(ctx,x+8,y+8,w-16,h-16,4,'#100a2c');
  ctx.save();ctx.beginPath();ctx.rect(x+8,y+8,w-16,h-16);ctx.clip();
  rr(ctx,x+8,y+8,w-16,h-16,4,'#100a2c');for(let gy=y+40;gy<y+h-10;gy+=40){ctx.fillStyle='rgba(167,139,255,.10)';ctx.fillRect(x+12,gy,w-24,1);}
  ctx.restore();
  rim(ctx,x,y,w,h,8);
  rr(ctx,x+w/2-10,y+h,20,40,2,C.dark);rr(ctx,x+w/2-50,y+h+36,100,10,4,C.dark);
}
function drawRoom(ctx,t){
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
  monitor(ctx,560,450,360,220,t,3);monitor(ctx,1000,450,360,220,t,7);
  if(window.onScreens&&!window.SCREEN_BLACK){ctx.save();ctx.beginPath();ctx.rect(568,458,344,204);ctx.rect(1008,458,344,204);ctx.clip();window.onScreens(ctx,t);ctx.restore();}
  // desk lamp left
  ctx.strokeStyle=C.darker;ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(450,710);ctx.lineTo(420,600);ctx.lineTo(495,560);ctx.stroke();
  rr(ctx,482,545,60,30,8,C.darker);
  ctx.globalAlpha=.18;ctx.fillStyle=C.cyan;ctx.beginPath();ctx.moveTo(495,575);ctx.lineTo(535,575);ctx.lineTo(615,710);ctx.lineTo(450,710);ctx.fill();ctx.globalAlpha=1;
  // right desk stuff: speaker + mug-less holder
  rr(ctx,1424,565,60,145,8,C.darker);rim(ctx,1424,565,60,145,8);ctx.fillStyle=C.dark;ctx.beginPath();ctx.arc(1454,645,18,0,7);ctx.fill();
  // desk
  rr(ctx,380,705,1160,26,4,C.darker);rim(ctx,380,705,1160,26,4);
  rr(ctx,410,731,24,340,2,C.darker);rr(ctx,1486,731,24,340,2,C.darker);
  rr(ctx,780,690,360,16,4,'#1c1250');for(let i=0;i<20;i++){ctx.fillStyle=`hsla(${(i*14+t*40)%360},70%,70%,.6)`;ctx.fillRect(790+i*17,695,12,5);}
  // chair (from behind)
  rr(ctx,820,560,280,330,60,C.darker);rim(ctx,820,560,280,330,60);
  rr(ctx,790,860,340,40,14,C.darker);rim(ctx,790,860,340,40,14);
  if(!window.LOOP_CLEAN){ctx.fillStyle=C.darker;ctx.fillRect(950,900,20,190);}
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
// clean layout: the room sits higher and the bottom of the frame is a calm, empty floor for the captions
window.drawNeon=function(ctx,t){
  if(!window.LOOP_CLEAN){drawRoom(ctx,t);return;}
  const LIFT=160;ctx.save();ctx.translate(0,-LIFT);drawRoom(ctx,t);ctx.restore();
  const y0=1080-LIFT-40;const g=ctx.createLinearGradient(0,y0,0,1080);g.addColorStop(0,'rgba(18,10,51,0)');g.addColorStop(.25,'#120a33');g.addColorStop(1,'#0b0624');ctx.fillStyle=g;ctx.fillRect(0,y0,1920,1080-y0);
  const r=ctx.createRadialGradient(960,y0+40,20,960,y0+40,700);r.addColorStop(0,'rgba(167,139,255,.16)');r.addColorStop(1,'rgba(167,139,255,0)');ctx.fillStyle=r;ctx.fillRect(0,y0,1920,1080-y0);
  ctx.strokeStyle='rgba(185,168,255,.18)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,y0+36);ctx.lineTo(1920,y0+36);ctx.stroke();
};
})();
