// Liquidation explainer cards. drawLevCard(ctx,t), levBlur(t)
(function(){
const E=x=>x<0?0:x>1?1:1-Math.pow(1-x,3),K=(t,a,b)=>E((t-a)/(b-a)),Lin=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));
const F='"Good Matcha", sans-serif',FB='"Fredoka", sans-serif',END=12.9;
function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r);}
function T(c,s,x,y,sz,col,o={}){c.save();c.font=(o.w||700)+' '+sz+'px '+(o.f||F);c.textAlign=o.a||'center';c.textBaseline='middle';c.fillStyle=col;c.fillText(s,x,y);c.restore();}
const STEPS=[[0.2,7.5],[7.5,10.2],[10.2,END]];
function vis(t,[a,b],last){return Math.min(K(t,a,a+.45),last?1-K(t,END-.45,END):1-K(t,b-.3,b));}
window.levBlur=t=>K(t,0,.5)*(1-K(t,END-.5,END));
// price path: wiggles, then drops into the red line at t=6.96
function price(u,t){const base=0.35+0.06*Math.sin(u*9)+0.03*Math.sin(u*23);const drop=Lin(t,4.3,6.96);return base+Math.max(0,(u-0.55))/0.45*0.58*drop;}
window.drawLevCard=function(c,t){
 const CX=960,CY=430,W=760,H=330,y0=CY-H/2;const ap=K(t,0,.5)*(1-K(t,END-.5,END));if(ap<=0)return;
 c.save();c.globalAlpha=ap;c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=40;c.shadowOffsetY=12;rr(c,CX-W/2,y0,W,H,28);c.fillStyle='rgba(18,11,48,.78)';c.fill();c.shadowColor='transparent';c.strokeStyle='rgba(185,168,255,.28)';c.lineWidth=2;c.stroke();c.restore();
 // 1: chart with liquidation line
 let a=vis(t,STEPS[0]);if(a>0){c.save();c.globalAlpha=a;
  T(c,t<4.0?'LIQUIDATION PRICE':'PRICE DROPS…',CX,y0+52,26,t<4.0?'#ff8a9a':'#ffd54a',{f:FB,w:600});
  const gx=CX-300,gw=600,gy=y0+85,gh=190,ly=gy+gh*0.86;
  c.setLineDash([12,10]);c.strokeStyle='#ff5c78';c.lineWidth=3;c.globalAlpha=a*K(t,1.8,2.8);c.beginPath();c.moveTo(gx,ly);c.lineTo(gx+gw,ly);c.stroke();c.setLineDash([]);
  T(c,'liquidation',gx+gw,ly+24,22,'#ff8a9a',{a:'right',f:FB,w:600});c.globalAlpha=a;
  const reveal=K(t,0.3,1.6);c.strokeStyle='#7fe3ff';c.lineWidth=5;c.lineJoin='round';c.beginPath();let lx=gx,lyy=gy;
  for(let i=0;i<=80*reveal;i++){const u=i/80,x=gx+u*gw,y=gy+gh*Math.min(.86,price(u,t));i?c.lineTo(x,y):c.moveTo(x,y);lx=x;lyy=y;}c.stroke();
  c.fillStyle='#7fe3ff';c.beginPath();c.arc(lx,lyy,8,0,7);c.fill();
  if(t>6.96){const f=1-Lin(t,6.96,7.5);c.strokeStyle='rgba(255,92,120,'+f+')';c.lineWidth=4;c.beginPath();c.arc(lx,lyy,14+30*(1-f),0,7);c.stroke();}
  T(c,'entry',gx,gy+gh*price(0,t)-26,20,'rgba(255,255,255,.6)',{a:'left',f:FB,w:500});c.restore();}
 // 2: position closed
 a=vis(t,STEPS[1]);if(a>0){c.save();c.globalAlpha=a;const s=K(t,7.6,8.1);
  c.translate(CX,y0+130);c.scale(.8+.2*s,.8+.2*s);c.fillStyle='rgba(255,92,120,.18)';c.beginPath();c.arc(0,0,56,0,7);c.fill();c.strokeStyle='#ff5c78';c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(-20,-20);c.lineTo(20,20);c.moveTo(20,-20);c.lineTo(-20,20);c.stroke();c.setTransform(1,0,0,1,0,0);
  c.restore();c.save();c.globalAlpha=a;T(c,'POSITION CLOSED',CX,y0+235,56,'#ff8a9a');T(c,'automatically, by the broker',CX,y0+290,24,'rgba(255,255,255,.7)',{f:FB,w:500});c.restore();}
 // 3: money gone
 a=vis(t,STEPS[2],true);if(a>0){c.save();c.globalAlpha=a;const z=K(t,11.2,12.4);const left=Math.round(1000*(1-z));
  T(c,'YOUR MONEY',CX,y0+70,26,'#b9a8ff',{f:FB,w:600});T(c,'$'+left.toLocaleString('en-US'),CX,y0+155,96,z>.98?'#ff8a9a':'#5fe0a0');
  c.fillStyle='rgba(95,224,160,.15)';rr(c,CX-150,y0+225,300,14,7);c.fill();c.fillStyle='#5fe0a0';rr(c,CX-150,y0+225,Math.max(0,300*(1-z)),14,7);c.fill();
  T(c,z>.98?'gone':'just like that',CX,y0+272,26,'rgba(255,255,255,.75)',{f:FB,w:500});c.restore();}
};})();
