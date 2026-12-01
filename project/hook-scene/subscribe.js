// Five subscribe end-cards for the last scene. drawSubscribe(ctx, style, u) on a 1920x1080 canvas; u = seconds since the card started.
(function(){
const P={
 thumb:new Path2D("M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"),
 bell:new Path2D("M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"),
 hand:new Path2D("M9 11.24V7.5C9 6.12 10.12 5 11.5 5S14 6.12 14 7.5v3.74c1.21-.81 2-2.18 2-3.74C16 5.01 13.99 3 11.5 3S7 5.01 7 7.5c0 1.56.79 2.93 2 3.74zm9.84 4.63l-4.54-2.26c-.17-.07-.35-.11-.54-.11H13v-6c0-.83-.67-1.5-1.5-1.5S10 6.67 10 7.5v10.74l-3.43-.72c-.08-.01-.15-.03-.24-.03-.31 0-.59.13-.79.33l-.79.8 4.94 4.94c.27.27.65.44 1.06.44h6.79c.75 0 1.33-.55 1.44-1.28l.75-5.27c.01-.07.02-.14.02-.2 0-.62-.38-1.16-.91-1.38z"),
 cursor:new Path2D("M4 2l16 8.5-7 1.8-3.3 6.7z")};
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));const eob=t=>{const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2);};const eio=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const F='"Fredoka", "Bricolage Grotesque", system-ui, sans-serif',M='"JetBrains Mono", ui-monospace, monospace';
function ico(x,p,cx,cy,s,fill,stroke,lw){x.save();x.translate(cx-s/2,cy-s/2);x.scale(s/24,s/24);if(fill){x.fillStyle=fill;x.fill(p);}if(stroke){x.strokeStyle=stroke;x.lineWidth=lw*24/s;x.lineJoin='round';x.stroke(p);}x.restore();}
function rr(x,X,Y,w,h,r){x.beginPath();x.roundRect(X,Y,w,h,r);}
function burst(x,cx,cy,R,k,col){if(k<=0||k>=1)return;x.save();x.globalAlpha=1-k;x.strokeStyle=col;x.lineWidth=5;x.lineCap='round';for(let i=0;i<8;i++){const a=i/8*Math.PI*2,r1=R*(.6+.5*k),r2=R*(.8+.7*k);x.beginPath();x.moveTo(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1);x.lineTo(cx+Math.cos(a)*r2,cy+Math.sin(a)*r2);x.stroke();}x.restore();}
function catHead(x,cx,cy,r,col){x.save();x.fillStyle=col;x.beginPath();x.arc(cx,cy+r*.1,r,0,7);x.fill();x.beginPath();x.moveTo(cx-r*.9,cy-r*.3);x.lineTo(cx-r*.7,cy-r*1.25);x.lineTo(cx-r*.15,cy-r*.8);x.fill();x.beginPath();x.moveTo(cx+r*.9,cy-r*.3);x.lineTo(cx+r*.7,cy-r*1.25);x.lineTo(cx+r*.15,cy-r*.8);x.fill();x.restore();}
function paw(x,cx,cy,s,col){x.save();x.fillStyle=col;x.beginPath();x.ellipse(cx,cy+s*.25,s*.42,s*.34,0,0,7);x.fill();[[-.45,-.2],[-.17,-.45],[.17,-.45],[.45,-.2]].forEach(([dx,dy])=>{x.beginPath();x.ellipse(cx+dx*s,cy+dy*s,s*.14,s*.18,0,0,7);x.fill();});x.restore();}
// pointer path helper: points [[x,y,t]], returns position at u
function path(pts,u){if(u<=pts[0][2])return [pts[0][0],pts[0][1]];for(let i=0;i<pts.length-1;i++){const[a,b,ta]=pts[i],[c,d,tb]=pts[i+1];if(u<tb){const e=eio(cl((u-ta)/(tb-ta),0,1));return [a+(c-a)*e,b+(d-b)*e-Math.sin(e*Math.PI)*24];}}const l=pts[pts.length-1];return [l[0],l[1]];}
const press=(u,tc)=>{const d=u-tc;return d>=0&&d<.16?Math.sin(d/.16*Math.PI):0;};

window.SUB_STYLES=['neon','paw','monitor','lower','terminal'];
window.drawSubscribe=function(x,style,u,opt){opt=opt||{};const txt=(opt.text||'SUBSCRIBE').toUpperCase();
 const pop=cl(u/.4,0,1),sc=.6+.4*eob(pop),T1=1.0,T2=1.65,T3=2.3;
 x.save();x.textAlign='center';x.textBaseline='middle';
 if(style==='neon'){ // 1: neon glass panel with lavender icons, pink gradient button, hand taps
  const cx=960,cy=430;x.globalAlpha=cl(pop*1.6,0,1);x.translate(cx,cy);x.scale(sc,sc);x.translate(-cx,-cy);
  x.save();x.shadowColor='#a78bff';x.shadowBlur=40;rr(x,cx-470,cy-95,940,190,95);x.fillStyle='rgba(22,12,60,.72)';x.fill();x.restore();
  rr(x,cx-470,cy-95,940,190,95);x.strokeStyle='rgba(185,168,255,.9)';x.lineWidth=3;x.stroke();
  const on1=u>=T1,on2=u>=T2,on3=u>=T3;
  ico(x,P.thumb,cx-330,cy,96,on1?'#c9b8ff':'rgba(201,184,255,.0)',on1?null:'#c9b8ff',5);burst(x,cx-330,cy,70,(u-T1)/.5,'#c9b8ff');
  const k=1-.08*press(u,T2);x.save();x.translate(cx,cy);x.scale(k,k);const g=x.createLinearGradient(-200,0,200,0);g.addColorStop(0,on2?'#5a4f86':'#ff5fa8');g.addColorStop(1,on2?'#4a4170':'#a78bff');
  x.shadowColor=on2?'transparent':'#ff7ad9';x.shadowBlur=30;rr(x,-200,-58,400,116,58);x.fillStyle=g;x.fill();x.shadowBlur=0;x.fillStyle='#fff';x.font='700 50px '+F;x.fillText(on2?'SUBSCRIBED ✓':txt,0,3);x.restore();
  const r=on3?Math.sin((u-T3)*26)*.35*Math.max(0,1-(u-T3)/.9):0;x.save();x.translate(cx+330,cy-40);x.rotate(r);x.translate(-(cx+330),-(cy-40));ico(x,P.bell,cx+330,cy,96,on3?'#ffd98a':'rgba(0,0,0,0)',on3?null:'#c9b8ff',5);x.restore();burst(x,cx+330,cy,70,(u-T3)/.5,'#ffd98a');
  x.restore();x.save();const [hx,hy]=path([[1500,900,.4],[cx-330,cy,T1-.05],[cx+40,cy,T2-.05],[cx+330,cy,T3-.05],[1600,1000,T3+.8]],u);if(u>.4&&u<T3+.8)ico(x,P.hand,hx+30,hy+40,130,'#fff','#1a1035',3);x.restore();return;}
 if(style==='paw'){ // 2: the cat's paw taps a clean white pill
  const cx=960,cy=440;x.globalAlpha=cl(pop*1.6,0,1);x.translate(cx,cy);x.scale(sc,sc);x.translate(-cx,-cy);
  const on=u>=T2;const k=1-.08*press(u,T2)+(on?.06*Math.sin(cl((u-T2)/.3,0,1)*Math.PI):0);
  x.save();x.translate(cx,cy);x.scale(k,k);x.shadowColor='rgba(0,0,0,.4)';x.shadowBlur=30;x.shadowOffsetY=8;rr(x,-260,-70,520,140,70);x.fillStyle=on?'#2a2340':'#ffffff';x.fill();x.shadowBlur=0;
  catHead(x,-170,2,30,on?'#b9a8ff':'#1a1035');x.fillStyle=on?'#e6dcff':'#1a1035';x.font='700 54px '+F;x.fillText(on?'SUBSCRIBED':txt,40,4);x.restore();
  if(on&&u-T2<.7){for(let i=0;i<6;i++){const a=-Math.PI/2+(i-2.5)*.45,d=(u-T2)/.7;x.globalAlpha=1-d;paw(x,cx+Math.cos(a)*(150+220*d),cy+Math.sin(a)*(110+160*d),34,'#ff9be3');}x.globalAlpha=1;}
  x.restore();x.save();const [px,py]=path([[960,1200,.3],[cx+60,cy+40,T2-.05],[960,1250,T2+.7]],u);if(u>.3&&u<T2+.7){x.fillStyle='#0a0520';x.fillRect(px-36,py+40,72,400);paw(x,px,py+30,90,'#0a0520');x.strokeStyle='#b9a8ff';x.lineWidth=2;x.beginPath();x.ellipse(px,py+52,40,32,0,Math.PI*1.05,Math.PI*1.95);x.stroke();}x.restore();return;}
 if(style==='monitor'){ // 3: a mini channel card pops up on the right monitor
  const sx=1008,sy=458,sw=344,sh=204;x.beginPath();x.rect(sx,sy,sw,sh);x.clip();x.fillStyle='rgba(10,6,30,'+(.92*cl(pop*2,0,1))+')';x.fillRect(sx,sy,sw,sh);
  const cx=sx+sw/2+50,cy=sy+sh/2;x.translate(cx,cy);x.scale(sc,sc);x.translate(-cx,-cy);x.globalAlpha=cl(pop*1.6,0,1);
  x.beginPath();x.arc(cx-115,cy-38,30,0,7);x.fillStyle='#a78bff';x.fill();catHead(x,cx-115,cy-36,15,'#120a33');
  x.textAlign='left';x.fillStyle='#f1ebff';x.font='700 24px '+F;x.fillText('Enjoyed episode 1?',cx-72,cy-48);x.fillStyle='#b9a8ff';x.font='500 15px '+M;x.fillText('NEW EPISODE EVERY WEEK',cx-72,cy-22);x.textAlign='center';
  const on=u>=T2,k=1-.08*press(u,T2);x.save();x.translate(cx-10,cy+48);x.scale(k,k);rr(x,-110,-28,220,56,28);x.fillStyle=on?'#4a4170':'#ff2a6a';x.fill();x.fillStyle='#fff';x.font='700 24px '+F;x.fillText(on?'SUBSCRIBED ✓':txt,0,2);x.restore();
  ico(x,P.bell,cx+135,cy+48,40,u>=T3?'#ffd98a':'#6b5fa8');x.restore();x.save();const [hx,hy]=path([[1500,800,.4],[cx-10,cy+48,T2-.05],[cx+135,cy+48,T3-.05],[1560,900,T3+.7]],u);if(u>.4&&u<T3+.7)ico(x,P.cursor,hx+10,hy+14,44,'#fff','#120a33',2);x.restore();return;}
 if(style==='lower'){ // 4: lower-third bar slides in from the left
  const e=eob(cl(u/.5,0,1)),bx=-700+(700+90)*e,by=760;x.globalAlpha=cl(u/.3,0,1);
  x.save();x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=26;rr(x,bx,by,640,110,22);x.fillStyle='rgba(16,10,44,.88)';x.fill();x.restore();rr(x,bx,by,6,110,3);x.fillStyle='#ff7ad9';x.fill();
  x.beginPath();x.arc(bx+70,by+55,34,0,7);x.fillStyle='#a78bff';x.fill();catHead(x,bx+70,by+57,17,'#120a33');
  x.textAlign='left';x.fillStyle='#f1ebff';x.font='700 30px '+F;x.fillText('Want episode 2?',bx+122,by+40);x.fillStyle='#b9a8ff';x.font='500 16px '+M;x.fillText('SUBSCRIBE · TURN ON THE BELL',bx+122,by+76);x.textAlign='center';
  const on=u>=T2,k=1-.08*press(u,T2);x.save();x.translate(bx+520,by+55);x.scale(k,k);rr(x,-80,-28,160,56,28);x.fillStyle=on?'#4a4170':'#ff2a1a';x.fill();x.fillStyle='#fff';x.font='700 22px '+F;x.fillText(on?'DONE ✓':txt,0,2);x.restore();
  x.restore();x.save();const [hx,hy]=path([[700,1000,.5],[bx+520,by+55,T2-.05],[800,1050,T2+.8]],u);if(u>.5&&u<T2+.8)ico(x,P.cursor,hx+12,hy+16,48,'#fff','#120a33',2);x.restore();return;}
 if(style==='terminal'){ // 5: typed line on the left monitor, then the button flips
  const sx=568,sy=458,sw=344,sh=204;x.beginPath();x.rect(sx,sy,sw,sh);x.clip();x.fillStyle='rgba(8,5,24,'+(.95*cl(pop*2,0,1))+')';x.fillRect(sx,sy,sw,sh);
  const line='> subscribe --episode 2',n=Math.floor(cl((u-.3)/1.2,0,1)*line.length);x.textAlign='left';x.font='500 22px '+M;x.fillStyle='#7fe3ff';x.fillText(line.slice(0,n)+(Math.floor(u*2.5)%2?'▌':''),sx+24,sy+52);
  x.fillStyle='#b9a8ff';x.font='500 15px '+M;if(u>1.6)x.fillText('connecting to channel…',sx+24,sy+86);x.textAlign='center';
  const on=u>=2.3,k=on?1+.06*Math.sin(cl((u-2.3)/.3,0,1)*Math.PI):1;if(u>1.8){x.save();x.globalAlpha=cl((u-1.8)/.3,0,1);x.translate(sx+sw/2,sy+150);x.scale(k,k);rr(x,-130,-30,260,60,30);x.fillStyle=on?'#1f9a63':'#ff2a6a';x.fill();x.fillStyle='#fff';x.font='700 26px '+F;x.fillText(on?'SUBSCRIBED ✓':txt,0,2);x.restore();}
  if(on&&u-2.3<.8){for(let i=0;i<14;i++){const a=i/14*Math.PI*2,d=(u-2.3)/.8;x.globalAlpha=1-d;x.fillStyle=['#ff7ad9','#7fe3ff','#ffd98a','#a78bff'][i%4];x.fillRect(sx+sw/2+Math.cos(a)*160*d,sy+150+Math.sin(a)*110*d,8,8);}}
  x.restore();return;}
 x.restore();};
})();
