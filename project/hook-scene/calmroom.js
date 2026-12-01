// Calm room: a big window over the night city, the cat on the windowsill looking out, a laptop with the waveform,
// a soft floor lamp. The lower third of the frame stays quiet for the captions. drawCalm(ctx,t) on 1920x1080.
(function(){
const W=1920,H=1080;let sd=7;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
const WX=300,WY=90,WW=1320,WH=620;           // window
const SILL=WY+WH;                             // windowsill top
const city=[];{let x=WX;while(x<WX+WW){const w=50+R()*110,h=90+R()*330;city.push({x,w,h,d:R()<.5});x+=w+4;}}
const lights=[];city.forEach(b=>{for(let y=SILL-b.h+18;y<SILL-10;y+=24)for(let x=b.x+10;x<b.x+b.w-10;x+=20)if(R()<.22)lights.push({x,y,ph:R()*9,sp:.2+R()*.6,c:R()<.75?'#d9ccff':'#ffd98a'});});
const stars=[];for(let i=0;i<60;i++)stars.push({x:WX+R()*WW,y:WY+R()*260,s:R()*1.6+.6,ph:R()*6});
const clouds=[];for(let i=0;i<4;i++)clouds.push({y:WY+60+R()*160,w:260+R()*260,sp:4+R()*6,off:R()*2000});
const dust=[];for(let i=0;i<30;i++)dust.push({x:R()*W,y:R()*H,s:R()*1.8+.8,ph:R()*6});
function rr(c,x,y,w,h,r,f){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill();}
window.drawCalm=function(c,t){
 // wall
 const wg=c.createLinearGradient(0,0,0,H);wg.addColorStop(0,'#1c1250');wg.addColorStop(.7,'#150c3c');wg.addColorStop(1,'#0c0626');c.fillStyle=wg;c.fillRect(0,0,W,H);
 // window: sky
 c.save();c.beginPath();c.rect(WX,WY,WW,WH);c.clip();
 const sg=c.createLinearGradient(0,WY,0,SILL);sg.addColorStop(0,'#2a1d7a');sg.addColorStop(.6,'#5a45c9');sg.addColorStop(1,'#8a6bff');c.fillStyle=sg;c.fillRect(WX,WY,WW,WH);
 stars.forEach(s=>{c.globalAlpha=.35+.45*Math.max(0,Math.sin(t*.9+s.ph));c.fillStyle='#efe9ff';c.fillRect(s.x,s.y,s.s,s.s);});c.globalAlpha=1;
 // moon + glow
 const mx=WX+WW*.78,my=WY+150;const mg=c.createRadialGradient(mx,my,20,mx,my,220);mg.addColorStop(0,'rgba(240,232,255,.35)');mg.addColorStop(1,'rgba(240,232,255,0)');c.fillStyle=mg;c.fillRect(mx-240,my-240,480,480);
 c.fillStyle='#f4efff';c.beginPath();c.arc(mx,my,54,0,7);c.fill();
 // slow clouds
 clouds.forEach(k=>{const x=WX+((k.off+t*k.sp)%(WW+k.w*2))-k.w;c.fillStyle='rgba(200,185,255,.12)';c.beginPath();c.ellipse(x,k.y,k.w/2,26,0,0,7);c.fill();c.beginPath();c.ellipse(x+k.w*.2,k.y-14,k.w/3,20,0,0,7);c.fill();});
 // city (two depths)
 city.forEach(b=>{c.fillStyle=b.d?'rgba(44,30,120,.9)':'rgba(30,20,88,.95)';c.fillRect(b.x,SILL-b.h,b.w,b.h);});
 lights.forEach(l=>{c.globalAlpha=Math.sin(t*l.sp+l.ph)>-.3?.85:.15;c.fillStyle=l.c;c.fillRect(l.x,l.y,7,10);});c.globalAlpha=1;
 // glass reflection
 const rg=c.createLinearGradient(WX,WY,WX+WW,SILL);rg.addColorStop(0,'rgba(255,255,255,.06)');rg.addColorStop(.3,'rgba(255,255,255,0)');c.fillStyle=rg;c.fillRect(WX,WY,WW,WH);
 c.restore();
 // window frame + mullions
 c.fillStyle='#0f0830';c.fillRect(WX-14,WY-14,WW+28,14);c.fillRect(WX-14,WY,14,WH);c.fillRect(WX+WW,WY,14,WH);
 c.fillRect(WX+WW/3-6,WY,12,WH);c.fillRect(WX+2*WW/3-6,WY,12,WH);c.fillRect(WX,WY+WH*.42,WW,10);
 // sill
 rr(c,WX-50,SILL,WW+100,26,6,'#24165c');c.fillStyle='rgba(185,168,255,.35)';c.fillRect(WX-50,SILL,WW+100,2);
 const sh=c.createLinearGradient(0,SILL+26,0,SILL+120);sh.addColorStop(0,'rgba(0,0,0,.35)');sh.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=sh;c.fillRect(WX-50,SILL+26,WW+100,94);
 // laptop on the sill (left) with screen glow
 const LX=WX+150,LY=SILL-150,LW=250,LH=150;
 const lg=c.createRadialGradient(LX+LW/2,LY+LH/2,10,LX+LW/2,LY+LH/2,260);lg.addColorStop(0,'rgba(167,139,255,.22)');lg.addColorStop(1,'rgba(167,139,255,0)');c.fillStyle=lg;c.fillRect(LX-200,LY-200,LW+400,LH+400);
 rr(c,LX,LY,LW,LH,8,'#0a0520');rr(c,LX+8,LY+8,LW-16,LH-16,4,'#100a2c');rr(c,LX-24,SILL-8,LW+48,10,4,'#0a0520');
 if(window.onCalmScreen){c.save();c.beginPath();c.rect(LX+8,LY+8,LW-16,LH-16);c.clip();window.onCalmScreen(c,t,{x:LX+8,y:LY+8,w:LW-16,h:LH-16});c.restore();}
 // mug-free, plant-free: a small stack of books on the right of the laptop
 rr(c,LX+LW+40,SILL-26,120,13,3,'#3a2a7a');rr(c,LX+LW+48,SILL-40,104,14,3,'#5a3f9a');rr(c,LX+LW+44,SILL-52,112,12,3,'#2c2060');
 // the cat on the sill, seen from behind, looking out
 const cx=WX+WW-250,cy=SILL-4,br=1+Math.sin(t*2)*.012;
 c.save();c.translate(cx,cy);c.scale(1,br);c.fillStyle='#07041a';
 c.beginPath();c.ellipse(0,-70,62,72,0,0,7);c.fill();c.beginPath();c.arc(0,-160,44,0,7);c.fill();
 const ear=Math.sin(t*1.1)>.93?-.22:0;c.save();c.translate(-26,-188);c.rotate(ear);c.beginPath();c.moveTo(-14,8);c.lineTo(-4,-36);c.lineTo(18,0);c.fill();c.restore();
 c.beginPath();c.moveTo(12,-190);c.lineTo(32,-226);c.lineTo(42,-176);c.fill();c.restore();
 c.strokeStyle='rgba(205,190,255,.75)';c.lineWidth=3;c.beginPath();c.arc(cx,cy-160*br,44,Math.PI*1.12,Math.PI*1.88);c.stroke();c.beginPath();c.ellipse(cx,cy-70*br,62,72,0,Math.PI*1.15,Math.PI*1.85);c.stroke();
 // tail hanging over the sill, swaying slowly
 const sw=Math.sin(t*1.3)*22;c.strokeStyle='#07041a';c.lineWidth=15;c.lineCap='round';c.beginPath();c.moveTo(cx+40,cy-12);c.quadraticCurveTo(cx+70+sw,cy+40,cx+56+sw*1.3,cy+120);c.stroke();
 // floor lamp (left), warm-lavender glow
 const fx=150,fy=330;const fg=c.createRadialGradient(fx,fy+40,10,fx,fy+40,320);fg.addColorStop(0,'rgba(255,214,170,.20)');fg.addColorStop(1,'rgba(255,214,170,0)');c.fillStyle=fg;c.fillRect(fx-340,fy-300,680,700);
 c.fillStyle='#0a0520';c.fillRect(fx-3,fy+40,6,H-fy-40);c.beginPath();c.moveTo(fx-60,fy+40);c.lineTo(fx+60,fy+40);c.lineTo(fx+40,fy-30);c.lineTo(fx-40,fy-30);c.fill();
 c.fillStyle='rgba(255,224,180,.55)';c.fillRect(fx-56,fy+40,112,3);
 // floor line far below, kept dark and empty for captions
 const fl=c.createLinearGradient(0,H-200,0,H);fl.addColorStop(0,'rgba(8,4,24,0)');fl.addColorStop(1,'rgba(8,4,24,.55)');c.fillStyle=fl;c.fillRect(0,H-200,W,200);
 // dust
 dust.forEach(d=>{const y=(d.y-t*9)%H;c.globalAlpha=.2+.2*Math.sin(t+d.ph);c.fillStyle='#e0d8ff';c.fillRect(d.x+Math.sin(t*.4+d.ph)*10,(y+H)%H,d.s,d.s);});c.globalAlpha=1;
};
})();
