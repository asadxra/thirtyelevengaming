// Cat Desk Studio explainer cards. Small card + background blur, timed to the voice.
// scene.expl = {on:true, steps:[{type, at, ...}]}  (at = seconds into the scene)
// types: number{label,value,from,sub,tone} mult{label,a,x,b,sub} split{label,left,leftVal,right,rightVal,ratio}
//        chart{label,label2,dropAt,line} warn{title,sub} text{text,sub}
(function(){
const E=x=>x<0?0:x>1?1:1-Math.pow(1-x,3),K=(t,a,b)=>E((t-a)/(b-a)),Lin=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));
const F='"Good Matcha", sans-serif',FB='"Fredoka", sans-serif';
const TONE={green:'#5fe0a0',red:'#ff8a9a',gold:'#ffd54a',white:'#ffffff',violet:'#c9b8ff',blue:'#7fe3ff'};
const LAND={cx:960,cy:430,w:760,h:330,s:1}, TALL={cx:540,cy:760,w:940,h:410,s:1.22};
function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r);}
function T(c,s,x,y,sz,col,o={}){if(s==null||s==='')return;c.save();c.font=(o.w||700)+' '+sz+'px '+(o.f||F);c.textAlign=o.a||'center';c.textBaseline='middle';c.fillStyle=col;
  let size=sz;if(o.max){while(c.measureText(String(s)).width>o.max&&size>12){size-=2;c.font=(o.w||700)+' '+size+'px '+(o.f||F);}}c.fillText(String(s),x,y);c.restore();}
function num(v){const m=String(v||'').match(/-?[\d,.]+/);return m?parseFloat(m[0].replace(/,/g,'')):null;}
function fmtLike(tpl,n){const s=String(tpl),m=s.match(/-?[\d,.]+/);if(!m)return s;const dec=(m[0].split('.')[1]||'').length;const out=n.toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec});return s.replace(m[0],out);}
function span(ex,dur){const st=(ex&&ex.on!==false&&Array.isArray(ex.steps))?ex.steps.filter(s=>s&&s.type).slice().sort((a,b)=>a.at-b.at):[];if(!st.length)return null;
  const a=Math.max(0,st[0].at-0.25),end=Math.min(dur,ex.end!=null?ex.end:dur);return {st,a,end};}
window.explainLevel=function(ex,t,dur){const s=span(ex,dur);if(!s)return 0;return K(t,s.a,s.a+.5)*(1-K(t,s.end-.5,s.end));};
window.drawExplain=function(c,ex,t,dur,tall){const s=span(ex,dur);if(!s)return;const L=tall?TALL:LAND,S=L.s;
  const ap=K(t,s.a,s.a+.5)*(1-K(t,s.end-.5,s.end));if(ap<=0)return;
  const x0=L.cx-L.w/2,y0=L.cy-L.h/2;
  c.save();c.globalAlpha=ap;c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=40;c.shadowOffsetY=12;rr(c,x0,y0,L.w,L.h,28*S);c.fillStyle='rgba(18,11,48,.78)';c.fill();
  c.shadowColor='transparent';c.strokeStyle='rgba(185,168,255,.28)';c.lineWidth=2;c.stroke();c.restore();
  s.st.forEach((st,i)=>{const a=st.at,b=i<s.st.length-1?s.st[i+1].at:s.end,last=i===s.st.length-1;
    const v=Math.min(K(t,a,a+.45),last?1:1-K(t,b-.3,b));if(v<=0)return;c.save();c.globalAlpha=ap*v;
    const X=L.cx,Y=y0,W=L.w,H=L.h,lt=t-a;const z=S;const top=Y+68*z,mid=Y+H*.47,low=Y+H-58*z;const tone=TONE[st.tone]||TONE.green;
    switch(st.type){
    case 'number':{const to=num(st.value),fr=num(st.from);let val=st.value;if(to!=null&&fr!=null){const p=K(lt,.4,1.6);val=fmtLike(st.value,Math.round(fr+(to-fr)*p));}
      T(c,(st.label||'').toUpperCase(),X,top,26*z,'#b9a8ff',{f:FB,w:600,max:W-80});T(c,val,X,mid,96*z,tone,{max:W-80});T(c,st.sub,X,low,26*z,'rgba(255,255,255,.75)',{f:FB,w:500,max:W-80});break;}
    case 'mult':{const xn=num(st.x),bn=num(st.b),an=num(st.a);const p=K(lt,.4,1.7);let xs=st.x,bs=st.b;
      if(xn!=null){const xm=Math.max(1,Math.round(1+(xn-1)*p));xs=fmtLike(st.x,xm);if(bn!=null&&an!=null)bs=fmtLike(st.b,Math.round(an*xm));}
      T(c,(st.label||'WITH LEVERAGE').toUpperCase(),X,top,26*z,'#ffd54a',{f:FB,w:600});
      T(c,st.a,X-W*.3,mid,52*z,'#5fe0a0',{max:W*.26});T(c,'→',X-W*.15,mid,36*z,'rgba(255,255,255,.5)',{f:FB});T(c,xs,X,mid,60*z,'#ffd54a',{max:W*.2});
      T(c,'→',X+W*.15,mid,36*z,'rgba(255,255,255,.5)',{f:FB});T(c,bs,X+W*.31,mid,52*z,'#ffffff',{max:W*.28});T(c,st.sub,X,low,26*z,'rgba(255,255,255,.75)',{f:FB,w:500,max:W-80});break;}
    case 'split':{const r=Math.max(.02,Math.min(.98,+st.ratio||.5)),p=K(lt,.3,1.5);const bx=X-W*.4,bw=W*.8,by=mid-28*z,bh=56*z;
      T(c,(st.label||'').toUpperCase(),X,top,26*z,'#b9a8ff',{f:FB,w:600,max:W-80});c.fillStyle='rgba(167,139,255,.15)';rr(c,bx,by,bw,bh,14*z);c.fill();
      c.fillStyle='#5fe0a0';rr(c,bx,by,bw*r,bh,[14*z,0,0,14*z]);c.fill();c.fillStyle='#a78bff';rr(c,bx+bw*r,by,bw*(1-r)*p,bh,[0,14*z,14*z,0]);c.fill();
      T(c,[st.left,st.leftVal].filter(Boolean).join('  '),bx,by+bh+40*z,24*z,'#5fe0a0',{a:'left',f:FB,w:600,max:bw*.48});T(c,[st.right,st.rightVal].filter(Boolean).join('  '),bx+bw,by+bh+40*z,24*z,'#c9b8ff',{a:'right',f:FB,w:600,max:bw*.5});break;}
    case 'chart':{const d=(st.dropAt!=null?st.dropAt:a+2.5)-a;const gx=X-W*.4,gw=W*.8,gy=Y+90*z,gh=H-150*z,ly=gy+gh*.86;
      T(c,(lt<d*.5||!st.label2?st.label||'PRICE':st.label2).toUpperCase(),X,Y+50*z,26*z,lt<d*.5?'#ff8a9a':'#ffd54a',{f:FB,w:600});
      c.save();c.setLineDash([12,10]);c.strokeStyle='#ff5c78';c.lineWidth=3;c.globalAlpha*=K(lt,.6,1.4);c.beginPath();c.moveTo(gx,ly);c.lineTo(gx+gw,ly);c.stroke();c.restore();
      T(c,st.line||'liquidation',gx+gw,ly+22*z,20*z,'#ff8a9a',{a:'right',f:FB,w:600});
      const rev=K(lt,.1,1.2),drop=Lin(lt,d*.45,d);let lx=gx,lyy=gy;c.strokeStyle='#7fe3ff';c.lineWidth=5;c.lineJoin='round';c.beginPath();
      for(let k=0;k<=80*rev;k++){const u=k/80,base=.35+.06*Math.sin(u*9)+.03*Math.sin(u*23),pr=Math.min(.86,base+Math.max(0,u-.55)/.45*.58*drop),x=gx+u*gw,y=gy+gh*pr;k?c.lineTo(x,y):c.moveTo(x,y);lx=x;lyy=y;}
      c.stroke();c.fillStyle='#7fe3ff';c.beginPath();c.arc(lx,lyy,8,0,7);c.fill();
      if(lt>d){const f=1-Lin(lt,d,d+.6);c.strokeStyle='rgba(255,92,120,'+f+')';c.lineWidth=4;c.beginPath();c.arc(lx,lyy,14+30*(1-f),0,7);c.stroke();}break;}
    case 'warn':{const p=K(lt,.05,.5);c.save();c.translate(X,mid-36*z);c.scale(z*(.8+.2*p),z*(.8+.2*p));c.fillStyle='rgba(255,92,120,.18)';c.beginPath();c.arc(0,0,52,0,7);c.fill();
      c.strokeStyle='#ff5c78';c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(-19,-19);c.lineTo(19,19);c.moveTo(19,-19);c.lineTo(-19,19);c.stroke();c.restore();
      T(c,(st.title||'').toUpperCase(),X,mid+62*z,52*z,'#ff8a9a',{max:W-80});T(c,st.sub,X,low+8*z,24*z,'rgba(255,255,255,.7)',{f:FB,w:500,max:W-80});break;}
    default:{T(c,st.text,X,mid-12*z,56*z,tone==='#5fe0a0'?'#ffffff':tone,{max:W-80});T(c,st.sub,X,low,26*z,'rgba(255,255,255,.75)',{f:FB,w:500,max:W-80});}
    }c.restore();});};
// draw a background with blur when a card is on screen
window.blurredBg=function(c,drawBg,level,w,h){if(level<=0){drawBg(c);return;}
  const o=blurredBg._o||(blurredBg._o=document.createElement('canvas'));if(o.width!==c.canvas.width){o.width=c.canvas.width;o.height=c.canvas.height;}
  const ox=o.getContext('2d');ox.setTransform(c.getTransform());drawBg(ox);c.save();c.setTransform(1,0,0,1,0,0);c.filter='blur('+(10*level*c.canvas.width/1920)+'px)';c.drawImage(o,0,0);c.filter='none';c.restore();
  c.fillStyle='rgba(10,5,30,'+(.25*level)+')';c.fillRect(0,0,w||1920,h||1080);};
})();
