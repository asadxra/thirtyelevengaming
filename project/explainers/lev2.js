// Small, clean explainer cards over a blurred wallpaper. drawLevCard(ctx,t) -> returns card visibility 0..1
(function(){
const E=x=>x<0?0:x>1?1:1-Math.pow(1-x,3),K=(t,a,b)=>E((t-a)/(b-a));
const F='"Good Matcha", sans-serif',FB='"Fredoka", sans-serif';
function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r);}
function T(c,s,x,y,sz,col,o={}){c.save();c.font=(o.w||700)+' '+sz+'px '+(o.f||F);c.textAlign=o.a||'center';c.textBaseline='middle';c.fillStyle=col;c.fillText(s,x,y);c.restore();}
const STEPS=[[0.2,3.45],[3.45,5.8],[5.8,8.55],[8.55,10.8]];
function vis(t,[a,b],last){const i=K(t,a,a+.45),o=last?1-K(t,10.35,10.8):1-K(t,b-.3,b);return Math.min(i,o);}
window.levBlur=t=>K(t,0.0,0.5)*(1-K(t,10.3,10.8));
window.drawLevCard=function(c,t){
 const CX=960,CY=430,W=760,H=330;
 const v=Math.max(...STEPS.map((s,i)=>vis(t,s,i===3)));const appear=K(t,0,.5)*(1-K(t,10.3,10.8));if(appear<=0)return;
 c.save();c.globalAlpha=appear;c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=40;c.shadowOffsetY=12;rr(c,CX-W/2,CY-H/2,W,H,28);c.fillStyle='rgba(18,11,48,.78)';c.fill();c.shadowColor='transparent';
 c.strokeStyle='rgba(185,168,255,.28)';c.lineWidth=2;c.stroke();c.restore();
 const y0=CY-H/2;
 // step 1: your money
 let a=vis(t,STEPS[0]);if(a>0){c.save();c.globalAlpha=a;const s=.9+.1*a;
   T(c,'YOUR MONEY',CX,y0+70,26,'#b9a8ff',{f:FB,w:600});T(c,'$1,000',CX,y0+150,96*s,'#5fe0a0');
   c.fillStyle='rgba(95,224,160,.18)';rr(c,CX-150,y0+225,300,14,7);c.fill();c.fillStyle='#5fe0a0';rr(c,CX-150,y0+225,300*K(t,.8,2.4),14,7);c.fill();
   T(c,'placed on one trade',CX,y0+272,26,'rgba(255,255,255,.75)',{f:FB,w:500});c.restore();}
 // step 2: x30
 a=vis(t,STEPS[1]);if(a>0){c.save();c.globalAlpha=a;const m=Math.max(1,Math.round(1+29*K(t,3.9,5.2)));
   T(c,'WITH LEVERAGE',CX,y0+70,26,'#ffd54a',{f:FB,w:600});
   T(c,'$1,000',CX-230,y0+165,58,'#5fe0a0');T(c,'×'+m,CX,y0+165,64,'#ffd54a');T(c,'$'+(1000*m).toLocaleString('en-US'),CX+235,y0+165,58,'#ffffff');
   T(c,'→',CX-115,y0+165,40,'rgba(255,255,255,.5)',{f:FB});T(c,'→',CX+110,y0+165,40,'rgba(255,255,255,.5)',{f:FB});
   T(c,'the same trade, multiplied',CX,y0+262,26,'rgba(255,255,255,.75)',{f:FB,w:500});c.restore();}
 // step 3: borrowed
 a=vis(t,STEPS[2]);if(a>0){c.save();c.globalAlpha=a;const p=K(t,6.1,7.4);
   T(c,'WHERE THE REST COMES FROM',CX,y0+70,26,'#b9a8ff',{f:FB,w:600});
   const bx=CX-300,bw=600,by=y0+140;c.fillStyle='rgba(167,139,255,.15)';rr(c,bx,by,bw,56,14);c.fill();
   c.fillStyle='#5fe0a0';rr(c,bx,by,bw/30,56,[14,0,0,14]);c.fill();c.fillStyle='#a78bff';rr(c,bx+bw/30,by,(bw-bw/30)*p,56,[0,14,14,0]);c.fill();
   T(c,'you  $1,000',bx,by+95,26,'#5fe0a0',{a:'left',f:FB,w:600});T(c,'borrowed from the broker  $29,000',bx+bw,by+95,26,'#c9b8ff',{a:'right',f:FB,w:600});c.restore();}
 // step 4: position
 a=vis(t,STEPS[3],true);if(a>0){c.save();c.globalAlpha=a;
   T(c,'YOUR POSITION',CX,y0+70,26,'#b9a8ff',{f:FB,w:600});T(c,'$30,000',CX,y0+155,96,'#ffffff');
   T(c,'only $1,000 of it is yours',CX,y0+250,30,'#5fe0a0',{f:FB,w:600});c.restore();}
};})();
