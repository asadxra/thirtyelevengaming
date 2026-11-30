const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+process.cwd()+'/scene-blue.html');
await p.evaluate(()=>{
 const st=document.createElement('style');st.textContent=`
 #s{background:linear-gradient(180deg,#060d24 0%,#10224d 55%,#2a4f93 100%)!important}
 .bokeh,.mic{display:none!important}
 #sky{position:absolute;inset:0}
 #wave{left:660px!important;width:600px!important;top:300px!important;height:150px!important}
 #cap{bottom:120px!important}`;
 document.head.appendChild(st);
 // seeded random
 let seed=7;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
 const W=1920;
 function skyline(y0,minH,maxH,minW,maxW,color,win,winCol){
  let x=0,d=`M0 1080 `,wins='',ant='';
  while(x<W*2){const w=minW+R()*(maxW-minW),h=minH+R()*(maxH-minH),top=y0-h;
   d+=`L${x} ${top} L${x+w} ${top} `;
   if(R()<.18){ant+=`<rect x="${x+w*0.5-2}" y="${top-50}" width="4" height="50" fill="${color}"/>`;}
   if(win){for(let yy=top+24;yy<y0-10;yy+=40)for(let xx=x+12;xx<x+w-16;xx+=28)if(R()<win){const dly=(R()*6).toFixed(1),dur=(3+R()*5).toFixed(1);wins+=`<rect x="${xx}" y="${yy}" width="9" height="12" fill="${winCol}" style="animation:twk ${dur}s ${dly}s infinite"/>`;}}
   x+=w;}
  d+=`L${W*2} 1080 Z`;
  return `${ant}<path d="${d}" fill="${color}"/>${wins}`;}
 let stars='';for(let i=0;i<70;i++){const dur=(2+R()*4).toFixed(1);stars+=`<circle cx="${R()*W}" cy="${R()*520}" r="${1+R()*1.6}" fill="#dbe9ff" style="animation:twk ${dur}s ${(R()*4).toFixed(1)}s infinite"/>`;}
 const svg=`<svg id="sky" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
  <style>@keyframes twk{50%{opacity:.15}}@keyframes pan{to{transform:translateX(-1920px)}}</style>
  ${stars}
  <circle cx="1460" cy="230" r="90" fill="#e9f2ff"/><defs><radialGradient id="halo"><stop offset=".5" stop-color="#9fc6ff" stop-opacity=".18"/><stop offset="1" stop-color="#9fc6ff" stop-opacity="0"/></radialGradient></defs><circle cx="1460" cy="230" r="220" fill="url(#halo)"/>
  <g style="animation:pan 240s linear infinite">${skyline(800,80,260,110,220,'#1a3266',0,'')}</g>
  <g style="animation:pan 150s linear infinite">${skyline(880,60,240,130,260,'#11255a',.06,'#7fa8e6')}</g>
  <g style="animation:pan 90s linear infinite">${skyline(1080,140,260,160,320,'#08122e',.07,'#ffd98a')}</g>
  <rect y="0" width="1920" height="1080" fill="url(#fade)"/><defs><linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset=".6" stop-color="#050a1c" stop-opacity="0"/><stop offset="1" stop-color="#050a1c" stop-opacity=".7"/></linearGradient></defs>
 </svg>`;
 const s=document.getElementById('s');const d=document.createElement('div');d.innerHTML=svg;s.prepend(d.firstElementChild);
});
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
const only=process.argv[2];
for(let f=0;f<300;f++){if(only&&f!=+only)continue;await p.evaluate(t=>{render(t);document.getAnimations().forEach(a=>{a.pause();a.currentTime=t*1000+20000;});},f/30);
 await p.screenshot({path:only?'city-still.jpg':`f/${String(f).padStart(4,'0')}.jpg`,type:'jpeg',quality:92});}
await b.close();})();
