// 10.8 s leverage explainer, 1920x1080. drawLev(ctx,t,words)
(function(){const W=1920,H=1080;
const ease=x=>x<0?0:x>1?1:1-Math.pow(1-x,3), pop=x=>{x=Math.max(0,Math.min(1,x));return 1+Math.sin(x*Math.PI)*.12*(1-x)+0*x;};
const k=(t,a,b)=>ease((t-a)/(b-a));
function rr(c,x,y,w,h,r,f){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill();}
function txt(c,s,x,y,sz,col,o={}){c.save();c.font=(o.w||700)+' '+sz+'px '+(o.f||'"Good Matcha", sans-serif');c.textAlign=o.a||'center';c.textBaseline='middle';c.lineJoin='round';
 if(o.st!==0){c.lineWidth=o.st||sz*.14;c.strokeStyle='#0a0520';c.strokeText(s,x,y);}c.fillStyle=col;c.fillText(s,x,y);c.restore();}
const stars=Array.from({length:70},(_,i)=>[(i*937)%W,(i*571)%700,(i%3)+1,i]);
function bg(c,t){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1a1150');g.addColorStop(1,'#0c0626');c.fillStyle=g;c.fillRect(0,0,W,H);
 stars.forEach(([x,y,s,i])=>{c.globalAlpha=.25+.3*Math.sin(t*1.5+i);c.fillStyle='#e8e0ff';c.fillRect(x,y,s,s);});c.globalAlpha=1;
 c.strokeStyle='rgba(167,139,255,.08)';c.lineWidth=1;for(let x=0;x<W;x+=80){c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke();}for(let y=0;y<H;y+=80){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke();}}
function coin(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,r,r*.35,0,0,7);c.fill();c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=3;c.stroke();}
function stack(c,x,y,n,col){for(let i=0;i<n;i++)coin(c,x,y-i*16,70,i%2?col:shade(col));}
function shade(h){return h==='#5fe0a0'?'#43c287':h==='#a78bff'?'#8a6bff':h;}
function bank(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#2c1d6a';c.beginPath();c.moveTo(-130,-60);c.lineTo(0,-140);c.lineTo(130,-60);c.fill();rr(c,-120,-60,240,20,4,'#3a2a8a');
 for(let i=-2;i<=2;i++)rr(c,i*48-12,-36,24,110,4,'#3a2a8a');rr(c,-140,74,280,26,6,'#3a2a8a');c.restore();txt(c,'BROKER',x,y+150*s,44,'#c9b8ff',{st:8});}
function arrow(c,x1,y1,x2,y2,p,col){const x=x1+(x2-x1)*p,y=y1+(y2-y1)*p;c.save();c.strokeStyle=col;c.lineWidth=10;c.lineCap='round';c.setLineDash([22,18]);c.lineDashOffset=-p*200;c.beginPath();c.moveTo(x1,y1);c.lineTo(x,y);c.stroke();c.setLineDash([]);
 const a=Math.atan2(y2-y1,x2-x1);c.fillStyle=col;c.beginPath();c.moveTo(x+Math.cos(a)*26,y+Math.sin(a)*26);c.lineTo(x+Math.cos(a+2.4)*24,y+Math.sin(a+2.4)*24);c.lineTo(x+Math.cos(a-2.4)*24,y+Math.sin(a-2.4)*24);c.fill();c.restore();}
function caption(c,t,words){const grp=[];let cur=[];words.forEach(w=>{cur.push(w);if(cur.length===4||/[.,]$/.test(w.t)){grp.push(cur);cur=[];}});if(cur.length)grp.push(cur);
 const g=grp.find(g=>t>=g[0].s-.05&&t<g[g.length-1].e+.3)||grp.filter(g=>g[0].s<=t).pop();if(!g)return;
 c.save();c.font='700 64px "Good Matcha", sans-serif';const parts=g.map(w=>w.t.toUpperCase());const ws=parts.map(p=>c.measureText(p+' ').width);let x=W/2-ws.reduce((a,b)=>a+b,0)/2;
 parts.forEach((p,i)=>{const on=t>=g[i].s&&t<=(g[i+1]?g[i+1].s:g[i].e+.3);txt(c,p,x,980,64,on?'#7fe3ff':'#ffffff',{a:'left',st:12});x+=ws[i];});c.restore();}
window.drawLev=function(c,t,words){bg(c,t);
 // scene A: your own $1,000 (0 - 3.5)
 const a=k(t,0.1,0.8),toLev=k(t,3.5,4.3);
 const yx=560-toLev*220, yy=640;
 if(a>0){c.save();c.globalAlpha=a;stack(c,yx,yy,Math.round(a*6),'#5fe0a0');c.restore();
   txt(c,'$1,000',yx,yy-170,96*pop((t-1.5)/0.6),'#5fe0a0');txt(c,'YOUR OWN MONEY',yx,yy+90,42,'#ffffff',{st:8});}
 if(t<3.6){const p=k(t,0.4,1.2);txt(c,'PLACE A TRADE',1300,420,70*(.8+.2*p),'rgba(255,255,255,'+p+')');
   c.save();c.globalAlpha=p;c.strokeStyle='#5fe0a0';c.lineWidth=8;c.beginPath();for(let i=0;i<=40;i++){const x=1050+i*13,y=640-Math.sin(i*.5+t*2)*30-i*3*k(t,1,2.5);i?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();c.restore();}
 // scene B: "With leverage, you multiply that amount" (3.5 - 5.8): x30 tower
 if(t>=3.5){const m=k(t,4.2,5.4),fade=1-k(t,5.6,6.2)*0.0;
   txt(c,'LEVERAGE',1150,170,88*pop((t-3.5)/.6),'#ffd54a',{});
   const mult=Math.max(1,Math.round(1+29*m));txt(c,'×'+mult,1150,290,120,'#ffd54a',{});
   const bh=Math.round(20*m);for(let i=0;i<bh;i++)rr(c,1010,780-i*22,280,18,6,i<1?'#5fe0a0':'#a78bff');
   txt(c,'$'+(1000*mult).toLocaleString('en-US'),1150,820+30,72,'#ffffff',{});}
 // scene C: borrowing from the broker (5.8 - 10.8)
 if(t>=5.8){const b=k(t,5.8,6.6);bank(c,1700-0*b,560,0.9*b+0.01);
   arrow(c,1590,560,1320,560,k(t,6.6,7.6),'#a78bff');
   const bl=k(t,7.0,7.8);txt(c,'$29,000 BORROWED',1460,470,46*bl+1,'rgba(201,184,255,'+bl+')',{st:8});}
 if(t>=8.6){const p=k(t,8.6,9.6);c.save();c.fillStyle='rgba(8,4,24,'+(.65*p)+')';c.fillRect(0,0,W,H);c.restore();
   const w=1300*p,x=W/2-650,y=420;rr(c,x,y,w,150,22,'#a78bff');rr(c,x,y,Math.max(0,w*(1/30)),150,22,'#5fe0a0');
   txt(c,'$30,000 POSITION',W/2,330,96*pop((t-8.6)/.7),'#ffffff');
   if(p>.6){txt(c,'$1,000 yours',x+10,y+210,40,'#5fe0a0',{a:'left',st:8});txt(c,'$29,000 the broker’s',x+1300,y+210,40,'#c9b8ff',{a:'right',st:8});}
   if(t>9.8)txt(c,'MUCH BIGGER THAN YOU COULD ALONE',W/2,800,48*k(t,9.8,10.3)+1,'#ffd54a',{st:8});}
 caption(c,t,words);};
})();
