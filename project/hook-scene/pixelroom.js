// Original pixel-art trader room. drawRoom(ctx, t) draws one frame on a 320x180 canvas.
(function(){
const W=320,H=180;
function rnd(seed){let s=seed;return()=> (s=(s*16807)%2147483647)/2147483647;}
const R=rnd(42);
const bld=[];{let x=96;while(x<226){const w=8+Math.floor(R()*10),h=20+Math.floor(R()*58);bld.push({x,w,h,c:R()<.5?'#1b1e4a':'#22265a'});x+=w+1;}}
const wins=[];bld.forEach(b=>{for(let y=108-b.h+3;y<104;y+=4)for(let x=b.x+2;x<b.x+b.w-1;x+=3)if(R()<.45)wins.push({x,y,ph:R()*10,sp:.1+R()*.25,c:R()<.6?'#ffd98a':'#8fd3ff'});});
const stars=[];for(let i=0;i<20;i++)stars.push({x:98+Math.floor(R()*126),y:18+Math.floor(R()*30),ph:R()*6});
const books=[];{const cols=['#5b3a8c','#2f6a8f','#8f3a5b','#3a8f6a','#c08a3a','#4a4ab0','#7a2f8f'];for(let s=0;s<3;s++){let x=268;while(x<314){const w=3+Math.floor(R()*3),h=10+Math.floor(R()*6);books.push({x,y:56+s*28-h,w,h,c:cols[Math.floor(R()*cols.length)]});x+=w+ (R()<.2?3:0);}}}
const cat=[ // 13x12 sitting cat, o=orange d=dark orange w=white e=eye p=pink
"..o.......o..",
".ooo.....ooo.",
".ooooooooooo.",
"ooeoooooooeoo",
"ooeoooooooeoo",
"oooooppoooooo",
".ooooowoooooo",
"..ooooooooo..",
"..ooddoddoo..",
".oooodoooooo.",
".ooooooooooo.",
".ww.oooo..ww."];
function hsl(h,s,l){return `hsl(${h},${s}%,${l}%)`;}
window.drawRoom=function(ctx,t){
 const r=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h);};
 // wall stripes
 for(let x=0;x<W;x+=8){r(x,0,4,H,'#2b1a46');r(x+4,0,4,H,'#251640');}
 // window sky (banded)
 const bands=['#120f33','#171442','#1d1a52','#262063','#322873','#45307e'];
 bands.forEach((c,i)=>r(96,14+i*16,130,16,c));
 stars.forEach(s=>{if(Math.sin(t*2+s.ph)>-.3)r(s.x,s.y,1,1,'#e8e4ff');});
 r(196,22,8,8,'#f2ecff');r(195,24,1,4,'#f2ecff');r(204,24,1,4,'#f2ecff');r(198,21,4,1,'#f2ecff');r(198,30,4,1,'#f2ecff');
 bld.forEach(b=>r(b.x,108-b.h,b.w,b.h,b.c));
 wins.forEach(w=>{if(Math.sin(t*w.sp*6+w.ph)>-.2)r(w.x,w.y,1,2,w.c);});
 // window frame
 r(94,12,134,2,'#140c26');r(94,108,134,3,'#140c26');r(94,12,2,98,'#140c26');r(226,12,2,98,'#140c26');r(160,12,2,98,'#140c26');r(94,60,134,2,'#140c26');
 // LED strip
 for(let x=90;x<232;x+=3)r(x,9,2,1,hsl((x*3+t*60)%360,90,65));
 // curtains
 const cur=(x0,dir)=>{for(let i=0;i<14;i++){const x=x0+i*dir;r(x,10,1,104,i%4<2?'#5a2d8c':'#4a2276');}r(x0+(dir>0?0:-13),10,14,3,'#3a1a5e');};
 cur(84,1);cur(237,-1);r(80,8,162,2,'#1a1030');
 // shelf right + books
 for(let s=0;s<3;s++)r(264,56+s*28,54,3,'#3b2560');
 books.forEach(b=>{r(b.x,b.y,b.w,b.h,b.c);r(b.x,b.y+2,b.w,1,'#ffffff22');});
 r(266,8,50,10,'#1a1030');r(268,10,46,6,'#2a1a48');
 // floor lamp left
 const lg=['#ff7ad9','#e07ae8','#b48af0','#8fb0f5','#79d3f5','#7ff0ec'];
 lg.forEach((c,i)=>r(14-i,40+i*5,34+i*2,5,c));
 r(29,70,3,60,'#1a1030');r(22,128,18,3,'#1a1030');
 ctx.globalAlpha=.10+.02*Math.sin(t*2);ctx.fillStyle='#7ff0ec';ctx.beginPath();ctx.arc(30,62,26,0,7);ctx.fill();ctx.globalAlpha=1;
 // mirror
 r(44,14,22,26,'#1a1030');r(46,16,18,22,'#5a6aa8');r(48,18,3,16,'#9fb0e8');r(53,18,2,16,'#9fb0e8');
 // desk
 r(54,118,214,6,'#3a2a66');r(54,124,214,4,'#2a1d4c');r(60,128,90,40,'#2f2156');r(172,128,90,40,'#2f2156');
 [140,155].forEach(y=>{r(66,y-4,78,1,'#1d1438');r(178,y-4,78,1,'#1d1438');r(103,y-9,6,2,'#8a7ac0');r(215,y-9,6,2,'#8a7ac0');});
 r(150,128,22,40,'#1d1438');
 // monitor
 r(128,74,66,40,'#121022');r(131,77,60,33,'#0c1a2e');
 for(let y=80;y<108;y+=6)r(132,y,58,1,'#132640');
 const pts=[[133,104],[140,100],[146,102],[152,95],[158,97],[165,90],[172,92],[178,85],[188,81]];
 const shift=(t*8)%6;
 for(let i=0;i<pts.length-1;i++){const [x1,y1]=pts[i],[x2,y2]=pts[i+1];const n=x2-x1;for(let k=0;k<n;k++){const x=x1+k,y=Math.round(y1+(y2-y1)*k/n);if(((x+shift)|0)%6<4)r(x,y,1,1,'#7fd1ff');}}
 r(186,80,3,3,'#7fff9a');
 r(158,114,6,4,'#121022');r(150,117,22,2,'#121022');
 // keyboard RGB
 r(132,120,56,5,'#1b1630');for(let x=134;x<186;x+=3)r(x,121,2,1,hsl((x*5+t*90)%360,80,60)),r(x,123,2,1,hsl((x*5+t*90+40)%360,80,55));
 r(194,120,8,5,'#1b1630');r(197,121,2,2,hsl((t*90)%360,80,60));
 // desk lamp
 r(84,116,12,2,'#5a4a9a');r(89,96,2,20,'#5a4a9a');r(90,96,14,2,'#5a4a9a');r(100,96,10,6,'#7a5ad0');
 ctx.globalAlpha=.16;ctx.fillStyle='#8fe8ff';ctx.beginPath();ctx.moveTo(101,102);ctx.lineTo(112,102);ctx.lineTo(124,118);ctx.lineTo(92,118);ctx.fill();ctx.globalAlpha=1;
 // candle
 r(114,108,5,10,'#efe6ff');const fl=Math.sin(t*14)>0?1:0;r(115,104+fl,3,4,'#ffb347');r(116,103+fl,1,2,'#ffe08a');
 ctx.globalAlpha=.12+.04*Math.sin(t*9);ctx.fillStyle='#ffb347';ctx.beginPath();ctx.arc(116,106,12,0,7);ctx.fill();ctx.globalAlpha=1;
 // PC tower
 r(232,70,30,48,'#141024');r(234,72,26,44,'#1d1736');
 for(let i=0;i<3;i++){const c=hsl((t*70+i*60)%360,90,60);const cy=80+i*12;r(244,cy-3,6,1,c);r(244,cy+3,6,1,c);r(242,cy-1,1,3,c);r(252,cy-1,1,3,c);}
 r(235,74,1,40,hsl((t*70)%360,90,60));
 // chair back
 for(let y=130;y<180;y+=6){r(70,y,40,3,'#d8d4f0');r(70,y+3,40,3,'#2a2440');}
 r(66,128,48,2,'#1a1030');
 // cat on desk (right of monitor), tail swish
 const cx=198,cy=94,S=2;const blink=(t%5)>4.85;
 cat.forEach((row,j)=>[...row].forEach((ch,i)=>{if(ch==='.')return;let c={o:'#e8964a',d:'#b8682a',w:'#fff4e6',p:'#ff9fb0',e:blink?'#e8964a':'#1a1030'}[ch];r(cx+i*S,cy+j*S,S,S,c);}));
 if(blink){r(cx+4,cy+8,2,1,'#7a3a1a');r(cx+20,cy+8,2,1,'#7a3a1a');}
 const sw=Math.round(Math.sin(t*2.4)*2);
 r(cx+26,cy+18,4,4,'#e8964a');r(cx+29,cy+12+sw,3,7,'#e8964a');r(cx+30,cy+6+sw*2,3,7,'#e8964a');r(cx+30,cy+5+sw*2,3,2,'#b8682a');
 // dust
 for(let i=0;i<6;i++){const x=(110+i*25+Math.sin(t*.7+i)*6)|0,y=(40+((t*4+i*17)%60))|0;r(x,y,1,1,'#ffffff55');}
};
})();
