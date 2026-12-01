(function(){const W=1920,H=1080;
function rng(s){return()=>(s=(s*16807)%2147483647)/2147483647;}
function city(R,x0,x1,base,minH,maxH){const a=[];let x=x0;while(x<x1){const w=50+R()*110,h=minH+R()*(maxH-minH);const L=[];for(let y=base-h+16;y<base-10;y+=22)for(let xx=x+9;xx<x+w-9;xx+=18)if(R()<.22)L.push([xx,y,R()*9,R()<.75?'#d9ccff':'#ffd98a']);a.push({x,w,h,L});x+=w+4;}return a;}
function drawCity(c,a,base,col,t){a.forEach(b=>{c.fillStyle=col;c.fillRect(b.x,base-b.h,b.w,b.h);b.L.forEach(([x,y,p,k])=>{c.globalAlpha=Math.sin(t*.4+p)>-.3?.85:.15;c.fillStyle=k;c.fillRect(x,y,6,9);});c.globalAlpha=1;});}
function stars(R,n,x0,y0,w,h){return Array.from({length:n},()=>[x0+R()*w,y0+R()*h,R()*1.6+.6,R()*6]);}
function drawStars(c,s,t){s.forEach(([x,y,z,p])=>{c.globalAlpha=.35+.45*Math.max(0,Math.sin(t*.9+p));c.fillStyle='#efe9ff';c.fillRect(x,y,z,z);});c.globalAlpha=1;}
function moon(c,x,y,r){const g=c.createRadialGradient(x,y,r*.4,x,y,r*4);g.addColorStop(0,'rgba(240,232,255,.35)');g.addColorStop(1,'rgba(240,232,255,0)');c.fillStyle=g;c.fillRect(x-r*4,y-r*4,r*8,r*8);c.fillStyle='#f4efff';c.beginPath();c.arc(x,y,r,0,7);c.fill();}
function cat(c,x,y,s,t,rim){const br=1+Math.sin(t*2)*.012;c.save();c.translate(x,y);c.scale(s,s*br);c.fillStyle='#07041a';
 c.beginPath();c.ellipse(0,-70,62,72,0,0,7);c.fill();c.beginPath();c.arc(0,-160,44,0,7);c.fill();
 const e=Math.sin(t*1.1)>.93?-.22:0;c.save();c.translate(-26,-188);c.rotate(e);c.beginPath();c.moveTo(-14,8);c.lineTo(-4,-36);c.lineTo(18,0);c.fill();c.restore();
 c.beginPath();c.moveTo(12,-190);c.lineTo(32,-226);c.lineTo(42,-176);c.fill();
 c.strokeStyle=rim||'rgba(205,190,255,.75)';c.lineWidth=3/s;c.beginPath();c.arc(0,-160,44,Math.PI*1.12,Math.PI*1.88);c.stroke();c.beginPath();c.ellipse(0,-70,62,72,0,Math.PI*1.15,Math.PI*1.85);c.stroke();
 const sw=Math.sin(t*1.3)*22;c.strokeStyle='#07041a';c.lineWidth=15;c.lineCap='round';c.beginPath();c.moveTo(40,-12);c.quadraticCurveTo(70+sw,40,56+sw*1.3,120);c.stroke();c.restore();}
function bottomFade(c){const g=c.createLinearGradient(0,H-260,0,H);g.addColorStop(0,'rgba(8,4,24,0)');g.addColorStop(1,'rgba(8,4,24,.6)');c.fillStyle=g;c.fillRect(0,H-260,W,260);}
function rr(c,x,y,w,h,r,f){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill();}
// 1 Rainy window
{const R=rng(3),WX=280,WY=80,WW=1360,WH=640,S=WY+WH;const cy=city(R,WX,WX+WW,S,120,420);const drops=Array.from({length:70},()=>[WX+R()*WW,R()*WH,4+R()*8,R()*6,30+R()*60]);
window.drawRain=function(c,t){c.fillStyle='#160d40';c.fillRect(0,0,W,H);c.save();c.beginPath();c.rect(WX,WY,WW,WH);c.clip();
 const g=c.createLinearGradient(0,WY,0,S);g.addColorStop(0,'#241a6a');g.addColorStop(1,'#4b3aa8');c.fillStyle=g;c.fillRect(WX,WY,WW,WH);
 c.filter='blur(3px)';drawCity(c,cy,S,'rgba(28,18,84,.95)',t);c.filter='none';
 c.strokeStyle='rgba(210,200,255,.18)';c.lineWidth=1.5;for(let i=0;i<120;i++){const x=WX+((i*97+t*40)%WW),y=WY+((i*53+t*700)%WH);c.beginPath();c.moveTo(x,y);c.lineTo(x-4,y+30);c.stroke();}
 drops.forEach(([x,y0,r,p,sp])=>{const y=WY+((y0+t*sp)%WH);c.fillStyle='rgba(230,225,255,.35)';c.beginPath();c.ellipse(x,y,r*.7,r,0,0,7);c.fill();c.fillStyle='rgba(255,255,255,.55)';c.fillRect(x-r*.3,y-r*.4,2,2);});
 c.restore();c.fillStyle='#0f0830';c.fillRect(WX-14,WY-14,WW+28,14);c.fillRect(WX-14,WY,14,WH);c.fillRect(WX+WW,WY,14,WH);c.fillRect(WX+WW/2-6,WY,12,WH);
 rr(c,WX-50,S,WW+100,26,6,'#24165c');cat(c,WX+WW-300,S-4,1,t);
 const lg=c.createRadialGradient(170,420,10,170,420,300);lg.addColorStop(0,'rgba(255,214,170,.18)');lg.addColorStop(1,'rgba(255,214,170,0)');c.fillStyle=lg;c.fillRect(0,100,500,700);bottomFade(c);};}
// 2 Rooftop
{const R=rng(9);const far=city(R,0,W,760,150,420),near=city(R,0,W,820,60,220);const st=stars(R,90,0,0,W,500);
window.drawRoof=function(c,t){const g=c.createLinearGradient(0,0,0,820);g.addColorStop(0,'#1a1155');g.addColorStop(1,'#6b52e0');c.fillStyle=g;c.fillRect(0,0,W,H);drawStars(c,st,t);moon(c,1450,230,90);
 drawCity(c,far,760,'rgba(52,36,140,.9)',t);drawCity(c,near,820,'rgba(30,20,90,.97)',t);
 c.fillStyle='#0f0830';c.fillRect(0,820,W,H-820);c.fillStyle='#24165c';c.fillRect(0,820,W,22);
 c.strokeStyle='rgba(20,12,50,.9)';c.lineWidth=2;c.beginPath();c.moveTo(0,120);c.quadraticCurveTo(480,260,960,140);c.quadraticCurveTo(1440,260,1920,120);c.stroke();
 for(let i=0;i<24;i++){const u=i/23,x=u*W,y=(u<.5?120+(1-Math.pow(1-u*2*2+1,2))*0:0);const yy=u<.5?120+ (2*(1-u*2)*(u*2)*140)+ (u*2)*(u*2)*20 : 140+(2*(1-(u-.5)*2)*((u-.5)*2)*120)-((u-.5)*2)**2*20;c.fillStyle=Math.sin(t*2+i)>-.5?'#ffd98a':'#8a6a3a';c.beginPath();c.arc(x,yy+6,6,0,7);c.fill();}
 cat(c,700,842,1.15,t);bottomFade(c);};}
// 3 Round window (cosy attic)
{const R=rng(21);const st=stars(R,70,560,120,800,500);const cy=city(R,560,1360,760,80,260);
window.drawAttic=function(c,t){c.fillStyle='#1b1150';c.fillRect(0,0,W,H);c.fillStyle='#140c3c';c.beginPath();c.moveTo(0,0);c.lineTo(420,0);c.lineTo(0,520);c.fill();c.beginPath();c.moveTo(W,0);c.lineTo(W-420,0);c.lineTo(W,520);c.fill();
 c.save();c.beginPath();c.arc(960,440,340,0,7);c.clip();const g=c.createLinearGradient(0,100,0,780);g.addColorStop(0,'#2a1d7a');g.addColorStop(1,'#8a6bff');c.fillStyle=g;c.fillRect(600,100,720,700);drawStars(c,st,t);moon(c,1080,300,50);drawCity(c,cy,780,'rgba(34,22,100,.95)',t);c.restore();
 c.strokeStyle='#0f0830';c.lineWidth=26;c.beginPath();c.arc(960,440,340,0,7);c.stroke();c.lineWidth=12;c.beginPath();c.moveTo(620,440);c.lineTo(1300,440);c.moveTo(960,100);c.lineTo(960,780);c.stroke();
 rr(c,420,760,1080,60,20,'#3a2a7a');rr(c,440,740,320,44,22,'#5a3f9a');rr(c,1160,740,320,44,22,'#5a3f9a');c.fillStyle='#24165c';c.fillRect(420,820,1080,260);
 cat(c,960,770,1.05,t);for(let i=0;i<5;i++){c.fillStyle=Math.sin(t*1.5+i)>0?'#ffd98a':'#6a5a3a';c.beginPath();c.arc(500+i*230,40+Math.sin(i)*14,7,0,7);c.fill();}bottomFade(c);};}
// 4 Night train
{const R=rng(33);const lights=Array.from({length:40},()=>[R()*W*2,300+R()*300,R()<.7?'#d9ccff':'#ffd98a',2+R()*5]);const cy=city(R,0,W*2,640,100,380);
window.drawTrain=function(c,t){c.fillStyle='#120a36';c.fillRect(0,0,W,H);c.save();c.beginPath();c.roundRect(200,120,1520,560,40);c.clip();
 const g=c.createLinearGradient(0,120,0,680);g.addColorStop(0,'#21186a');g.addColorStop(1,'#5a45c9');c.fillStyle=g;c.fillRect(200,120,1520,560);moon(c,1500,230,48);
 const off=(t*260)%(W*2);c.save();c.translate(-off,0);drawCity(c,cy,640,'rgba(30,20,90,.95)',0);c.translate(W*2,0);drawCity(c,cy,640,'rgba(30,20,90,.95)',0);c.restore();
 lights.forEach(([x,y,k,r])=>{const xx=((x-t*900)%(W*2)+W*2)%(W*2);c.fillStyle=k;c.globalAlpha=.6;c.fillRect(xx,y,r*14,r*.6);});c.globalAlpha=1;
 c.fillStyle='#1a1145';c.fillRect(200,640,1520,40);c.restore();c.strokeStyle='#0b0624';c.lineWidth=28;c.beginPath();c.roundRect(200,120,1520,560,40);c.stroke();
 rr(c,160,690,1600,40,10,'#24165c');c.fillStyle='#0d0730';c.fillRect(0,730,W,350);rr(c,300,740,1320,120,30,'#2c1d6a');
 cat(c,1100,742+Math.sin(t*9)*1.5,1,t);bottomFade(c);};}
// 5 Dusk balcony
{const R=rng(47);const cy=city(R,0,W,800,160,460);const st=stars(R,40,0,0,W,260);
window.drawDusk=function(c,t){const g=c.createLinearGradient(0,0,0,800);g.addColorStop(0,'#2a1a6e');g.addColorStop(.55,'#b05ab8');g.addColorStop(1,'#ff9e8a');c.fillStyle=g;c.fillRect(0,0,W,H);drawStars(c,st,t);
 const sg=c.createRadialGradient(960,800,20,960,800,420);sg.addColorStop(0,'rgba(255,200,150,.8)');sg.addColorStop(1,'rgba(255,200,150,0)');c.fillStyle=sg;c.fillRect(500,380,920,420);
 drawCity(c,cy,800,'rgba(60,30,110,.92)',t);c.fillStyle='#1a0e40';c.fillRect(0,800,W,H-800);
 c.fillStyle='#0f0830';c.fillRect(0,760,W,18);for(let x=20;x<W;x+=70)c.fillRect(x,778,10,140);c.fillRect(0,910,W,14);
 cat(c,1280,762,1.05,t,'rgba(255,190,170,.8)');bottomFade(c);};}
})();
