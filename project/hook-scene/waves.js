// Five waveform styles that fit inside the centre window pane (x 740-1180, y 175-430).
(function(){
let CX=960,CY=302,HALFW=210,HALFH=110;
const n=(i,t)=>(Math.sin(i*1.7+t*9)+Math.sin(i*.6-t*13.3)+Math.sin(i*3.1+t*5.1))/3;
const hist=[];
function glow(ctx,c,b){ctx.shadowColor=c;ctx.shadowBlur=b;}
window.drawWave=function(ctx,style,t,a){ // a = voice level 0..1
  if(window.WAVEPOS){({CX,CY,HALFW,HALFH}=window.WAVEPOS);}
  ctx.save();
  const N1=window.WAVEPOS?20:36;
  if(style===1){ // clean mirrored bars
    const N=N1,gap=4,bw=(HALFW*2-gap*(N-1))/N;
    for(let i=0;i<N;i++){const c=1-Math.abs(i-(N-1)/2)/(N/2)*0.55;const h=6+(0.08+a*0.92)*c*(0.55+0.45*n(i,t))*HALFH*1.7;
      const x=CX-HALFW+i*(bw+gap);const g=ctx.createLinearGradient(0,CY-h/2,0,CY+h/2);g.addColorStop(0,'#f1ebff');g.addColorStop(1,'#a78bff');
      ctx.fillStyle=g;glow(ctx,'#a78bff',14);ctx.beginPath();ctx.roundRect(x,CY-h/2,bw,h,bw/2);ctx.fill();}
  }
  if(style===2){ // silk lines
    const cols=['#ff7ad9','#a78bff','#7fe3ff'];ctx.globalCompositeOperation='lighter';
    cols.forEach((c,k)=>{ctx.strokeStyle=c;ctx.lineWidth=3;glow(ctx,c,16);ctx.globalAlpha=.85;ctx.beginPath();
      for(let i=0;i<=120;i++){const u=i/120,x=CX-HALFW+u*HALFW*2;const env=Math.sin(Math.PI*u);
        const y=CY+Math.sin(u*Math.PI*(3+k)+t*(2.2+k*.7)+k*2)*env*(6+a*HALFH*0.85)*(1-k*.18);i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();});
  }
  if(style===3){ // radial ring
    const N=72,r0=62;ctx.lineCap='round';
    for(let i=0;i<N;i++){const ang=i/N*Math.PI*2-Math.PI/2;const l=6+(0.06+a*0.94)*(0.5+0.5*n(i%36,t))*54;
      const c=`hsl(${260+Math.sin(ang)*40},90%,${72+a*10}%)`;ctx.strokeStyle=c;ctx.lineWidth=4;glow(ctx,'#a78bff',10);
      ctx.beginPath();ctx.moveTo(CX+Math.cos(ang)*r0,CY+Math.sin(ang)*r0);ctx.lineTo(CX+Math.cos(ang)*(r0+l),CY+Math.sin(ang)*(r0+l));ctx.stroke();}
    ctx.fillStyle='#120a33';ctx.beginPath();ctx.arc(CX,CY,r0-8,0,7);ctx.fill();
    ctx.strokeStyle='#b9a8ff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(CX,CY,r0-8,0,7);ctx.stroke();
    // little cat head mark in the middle
    ctx.fillStyle='#b9a8ff';ctx.beginPath();ctx.arc(CX,CY+6,22,0,7);ctx.fill();
    ctx.beginPath();ctx.moveTo(CX-20,CY-4);ctx.lineTo(CX-16,CY-30);ctx.lineTo(CX-2,CY-14);ctx.fill();
    ctx.beginPath();ctx.moveTo(CX+20,CY-4);ctx.lineTo(CX+16,CY-30);ctx.lineTo(CX+2,CY-14);ctx.fill();
  }
  if(style===4){ // pixel equalizer
    const N=16,M=8,cell=20,gap=5,w=N*(cell+gap)-gap,h=M*(cell+gap)-gap;const x0=CX-w/2,y0=CY+h/2;
    for(let i=0;i<N;i++){const c=1-Math.abs(i-(N-1)/2)/(N/2)*0.4;const lit=Math.round((0.1+a*0.9)*c*(0.6+0.4*n(i,t))*M);
      for(let j=0;j<M;j++){const on=j<lit;const top=j===lit-1;ctx.fillStyle=on?(top?'#ff7ad9':j>6?'#d6c8ff':'#a78bff'):'rgba(167,139,255,.12)';
        if(on)glow(ctx,top?'#ff7ad9':'#a78bff',8);else ctx.shadowBlur=0;ctx.fillRect(x0+i*(cell+gap),y0-(j+1)*(cell+gap)+gap,cell,cell);}}
  }
  if(style===5){ // pulse orb with ripples
    hist.push({t,a});while(hist.length&&t-hist[0].t>2)hist.shift();
    [0,.5,1,1.5].forEach(o=>{const ph=((t+o)%2)/2;const r=60+ph*68;ctx.strokeStyle=`rgba(185,168,255,${(1-ph)*(.15+a*.6)})`;ctx.lineWidth=3;ctx.beginPath();ctx.arc(CX,CY,r,0,7);ctx.stroke();});
    const r=48+a*38;const g=ctx.createRadialGradient(CX,CY,4,CX,CY,r);g.addColorStop(0,'#ffffff');g.addColorStop(.35,'#e2d6ff');g.addColorStop(.75,'#a78bff');g.addColorStop(1,'rgba(167,139,255,0)');
    glow(ctx,'#a78bff',40);ctx.fillStyle=g;ctx.beginPath();ctx.arc(CX,CY,r,0,7);ctx.fill();
  }
  ctx.restore();
};
})();
