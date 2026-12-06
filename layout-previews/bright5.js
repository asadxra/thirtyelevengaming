(function(){const W=1920,H=1080;
function rr(c,x,y,w,h,r,f){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill();}
function lg(c,y0,y1,stops){const g=c.createLinearGradient(0,y0,0,y1);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g;}
function cat(c,x,y,s,col,rim){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=col||'#2b2233';c.beginPath();c.ellipse(0,-70,62,72,0,0,7);c.fill();c.beginPath();c.arc(0,-160,44,0,7);c.fill();
 c.beginPath();c.moveTo(-40,-180);c.lineTo(-30,-224);c.lineTo(-8,-192);c.fill();c.beginPath();c.moveTo(12,-192);c.lineTo(32,-226);c.lineTo(42,-176);c.fill();
 if(rim){c.strokeStyle=rim;c.lineWidth=4;c.beginPath();c.arc(0,-160,44,Math.PI*1.12,Math.PI*1.88);c.stroke();c.beginPath();c.ellipse(0,-70,62,72,0,Math.PI*1.15,Math.PI*1.85);c.stroke();}
 c.strokeStyle=col||'#2b2233';c.lineWidth=15;c.lineCap='round';c.beginPath();c.moveTo(40,-12);c.quadraticCurveTo(80,40,62,110);c.stroke();c.restore();}
function cloud(c,x,y,s,col){c.fillStyle=col||'rgba(255,255,255,.9)';[[0,0,60],[55,-20,70],[120,0,55],[60,15,60]].forEach(([dx,dy,r])=>{c.beginPath();c.arc(x+dx*s,y+dy*s,r*s,0,7);c.fill();});}
function city(c,x0,x1,base,col,seed,minH,maxH,win){let s=seed;const R=()=>(s=(s*16807)%2147483647)/2147483647;let x=x0;while(x<x1){const w=60+R()*110,h=minH+R()*(maxH-minH);c.fillStyle=col;c.fillRect(x,base-h,w,h);
 if(win){c.fillStyle=win;for(let y=base-h+20;y<base-14;y+=26)for(let xx=x+10;xx<x+w-12;xx+=20)if(R()<.5)c.fillRect(xx,y,8,12);}x+=w+6;}}
function sun(c,x,y,r,col,glow){const g=c.createRadialGradient(x,y,r*.3,x,y,r*4);g.addColorStop(0,glow);g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(x-r*4,y-r*4,r*8,r*8);c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill();}
// 1 Sunny morning: cream walls, big daylight window
window.bgMorning=function(c){c.fillStyle=lg(c,0,H,['#fbf2e4','#f3e3cc']);c.fillRect(0,0,W,H);const X=320,Y=90,WW=1280,WH=600;
 c.save();c.beginPath();c.rect(X,Y,WW,WH);c.clip();c.fillStyle=lg(c,Y,Y+WH,['#8fd0ff','#cdeeff']);c.fillRect(X,Y,WW,WH);sun(c,X+WW*.78,Y+150,60,'#fff6c8','rgba(255,240,180,.7)');
 cloud(c,X+160,Y+150,1.1);cloud(c,X+620,Y+110,.8);cloud(c,X+420,Y+260,.6,'rgba(255,255,255,.75)');city(c,X,X+WW,Y+WH,'#b7d3ea',5,90,280,'rgba(255,255,255,.6)');c.restore();
 c.fillStyle='#ffffff';c.fillRect(X-16,Y-16,WW+32,16);c.fillRect(X-16,Y,16,WH);c.fillRect(X+WW,Y,16,WH);c.fillRect(X+WW/2-7,Y,14,WH);c.fillRect(X,Y+WH*.45,WW,12);
 c.fillStyle='rgba(255,236,190,.35)';c.beginPath();c.moveTo(X+200,Y+WH);c.lineTo(X+700,Y+WH);c.lineTo(X+900,H);c.lineTo(X+100,H);c.fill();
 rr(c,X-60,Y+WH,WW+120,30,6,'#ffffff');c.fillStyle='rgba(180,140,100,.15)';c.fillRect(X-60,Y+WH+30,WW+120,40);cat(c,X+WW-280,Y+WH-2,1,'#3a2f3d','rgba(255,240,200,.9)');}
// 2 Golden hour: peach light, warm wood desk, cat on desk facing window
window.bgGolden=function(c){c.fillStyle=lg(c,0,H,['#ffe2c6','#f6c9a4']);c.fillRect(0,0,W,H);const X=260,Y=80,WW=1400,WH=560;
 c.save();c.beginPath();c.roundRect(X,Y,WW,WH,30);c.clip();c.fillStyle=lg(c,Y,Y+WH,['#ffb38a','#ffd6a0','#ffeac2']);c.fillRect(X,Y,WW,WH);sun(c,X+WW*.5,Y+WH-60,90,'#fff1c9','rgba(255,200,140,.8)');
 city(c,X,X+WW,Y+WH,'rgba(214,130,110,.75)',9,120,320,'rgba(255,230,170,.7)');c.restore();c.strokeStyle='#fff3e6';c.lineWidth=18;c.beginPath();c.roundRect(X,Y,WW,WH,30);c.stroke();
 c.fillStyle='rgba(255,220,170,.35)';for(let i=0;i<5;i++){c.beginPath();c.moveTo(X+200+i*260,Y+WH);c.lineTo(X+330+i*260,Y+WH);c.lineTo(X+420+i*260,H);c.lineTo(X+240+i*260,H);c.fill();}
 rr(c,180,650,1560,40,10,'#c98b62');c.fillStyle='#b5774f';c.fillRect(230,690,30,390);c.fillRect(1660,690,30,390);
 rr(c,340,560,90,90,10,'#fff3e6');rr(c,352,572,66,66,6,'#ffd29a');rr(c,1430,575,160,22,4,'#e8a07a');rr(c,1440,553,140,22,4,'#ffcf9e');rr(c,1435,531,150,22,4,'#d98a6a');
 cat(c,1020,652,1,'#4a3436','rgba(255,214,160,.95)');}
// 3 Pastel studio: lavender + pink, arch window with clouds
window.bgPastel=function(c){c.fillStyle=lg(c,0,H,['#f1e6ff','#ffe3f0']);c.fillRect(0,0,W,H);
 const cx=960,top=110,w=760,h=600;c.save();c.beginPath();c.moveTo(cx-w/2,top+h);c.lineTo(cx-w/2,top+w/2);c.arc(cx,top+w/2,w/2,Math.PI,0);c.lineTo(cx+w/2,top+h);c.closePath();c.clip();
 c.fillStyle=lg(c,top,top+h,['#c9b8ff','#ffc9e4','#ffe9d6']);c.fillRect(cx-w/2,top,w,h);cloud(c,cx-260,top+260,1,'rgba(255,255,255,.85)');cloud(c,cx+60,top+200,.8,'rgba(255,255,255,.8)');cloud(c,cx-80,top+400,.7,'rgba(255,255,255,.7)');
 sun(c,cx+210,top+300,46,'#fff4fb','rgba(255,240,250,.8)');c.restore();
 c.strokeStyle='#ffffff';c.lineWidth=22;c.beginPath();c.moveTo(cx-w/2,top+h);c.lineTo(cx-w/2,top+w/2);c.arc(cx,top+w/2,w/2,Math.PI,0);c.lineTo(cx+w/2,top+h);c.stroke();c.lineWidth=10;c.beginPath();c.moveTo(cx,top);c.lineTo(cx,top+h);c.stroke();
 rr(c,cx-w/2-60,top+h,w+120,30,15,'#ffffff');rr(c,cx-200,top+h-40,400,50,25,'#f7b6d2');cat(c,cx+10,top+h-36,1,'#5b4a6e','rgba(255,255,255,.95)');
 c.fillStyle='rgba(201,184,255,.35)';c.beginPath();c.arc(240,300,120,0,7);c.fill();c.fillStyle='rgba(255,182,210,.35)';c.beginPath();c.arc(1700,420,160,0,7);c.fill();
 rr(c,150,560,260,16,8,'#ffffff');rr(c,180,512,46,48,8,'#c9b8ff');rr(c,236,524,70,36,8,'#ffb6d2');rr(c,1530,330,260,16,8,'#ffffff');rr(c,1560,282,120,48,8,'#ffd6a0');}
// 4 Cozy sand living room: sofa, rug, lamp (matches the dashboard)
window.bgCozy=function(c){c.fillStyle=lg(c,0,H,['#f4ebde','#eadbc6']);c.fillRect(0,0,W,H);c.fillStyle='#e2d0b7';c.fillRect(0,760,W,320);
 const X=1180,Y=120,WW=560,WH=440;c.save();c.beginPath();c.rect(X,Y,WW,WH);c.clip();c.fillStyle=lg(c,Y,Y+WH,['#a9d8f5','#e5f4ff']);c.fillRect(X,Y,WW,WH);cloud(c,X+120,Y+150,.8);sun(c,X+420,Y+120,40,'#fff8d6','rgba(255,245,200,.7)');
 city(c,X,X+WW,Y+WH,'#c5d9ea',3,60,200,'rgba(255,255,255,.6)');c.restore();c.fillStyle='#fffaf2';c.fillRect(X-14,Y-14,WW+28,14);c.fillRect(X-14,Y,14,WH);c.fillRect(X+WW,Y,14,WH);c.fillRect(X+WW/2-6,Y,12,WH);rr(c,X-40,Y+WH,WW+80,22,6,'#fffaf2');
 c.fillStyle='rgba(255,240,210,.4)';c.beginPath();c.moveTo(X,Y+WH+22);c.lineTo(X+WW,Y+WH+22);c.lineTo(X+WW-120,H);c.lineTo(X-300,H);c.fill();
 rr(c,300,880,1100,90,45,'#d9c2a3');c.fillStyle='rgba(255,255,255,.25)';rr(c,360,900,980,50,25,'rgba(255,255,255,.18)');
 rr(c,250,520,820,260,60,'#c79f7a');rr(c,220,600,120,220,50,'#b88d68');rr(c,980,600,120,220,50,'#b88d68');rr(c,300,640,720,150,40,'#d6b18d');rr(c,330,560,300,120,40,'#e8d2b8');rr(c,690,560,300,120,40,'#e2c7a8');
 cat(c,660,650,.95,'#4b3b36','rgba(255,240,215,.95)');
 c.fillStyle='#8a6a52';c.fillRect(150,320,8,440);c.beginPath();c.moveTo(90,330);c.lineTo(218,330);c.lineTo(190,250);c.lineTo(118,250);c.fill();const g=c.createRadialGradient(154,330,10,154,330,260);g.addColorStop(0,'rgba(255,220,160,.45)');g.addColorStop(1,'rgba(255,220,160,0)');c.fillStyle=g;c.fillRect(0,100,420,520);
 rr(c,1200,640,280,20,6,'#c79f7a');rr(c,1230,600,60,40,6,'#f2c9a0');rr(c,1300,612,90,28,6,'#a8c8e0');}
// 5 Daytime balcony: blue sky, light city, cat on railing
window.bgBalcony=function(c){c.fillStyle=lg(c,0,820,['#7cc4ff','#bfe6ff','#e9f7ff']);c.fillRect(0,0,W,H);sun(c,1520,200,80,'#fffbe0','rgba(255,250,210,.7)');
 cloud(c,260,180,1.2);cloud(c,820,130,.9);cloud(c,1180,300,.7,'rgba(255,255,255,.8)');city(c,0,W,800,'#cfe3f2',11,180,460,'rgba(255,255,255,.55)');city(c,0,W,820,'#b4cfe6',17,80,240,'rgba(255,255,255,.6)');
 c.fillStyle='#f6efe6';c.fillRect(0,820,W,260);c.fillStyle='#ffffff';c.fillRect(0,760,W,18);for(let x=20;x<W;x+=64)c.fillRect(x,778,10,120);c.fillRect(0,890,W,14);
 cat(c,1180,762,1.05,'#3b3445','rgba(255,255,255,.95)');c.fillStyle='rgba(255,255,255,.5)';c.fillRect(0,904,W,4);}
})();
