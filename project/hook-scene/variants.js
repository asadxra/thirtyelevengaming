const {chromium}=require('playwright');
const V={
 "1-midnight-blue":`#s{background:radial-gradient(ellipse at 50% 35%,#16305a 0%,#0a1428 55%,#03060d 100%)!important}
  #wave i{background:linear-gradient(#9fd4ff,#3b7bff)!important;box-shadow:0 0 18px #4a8cff66!important}
  .mic rect:first-child{stroke:#7fb8ff!important}.ep{color:#7fb8ff!important}#cap .hl{color:#7fd1ff!important}
  .bokeh:nth-child(odd){background:#4a8cff33!important}.bokeh:nth-child(even){background:#7fd1ff22!important}`,
 "2-emerald-money":`#s{background:radial-gradient(ellipse at 50% 35%,#0f3a2a 0%,#07201a 55%,#020806 100%)!important}
  #wave i{background:linear-gradient(#7dffb8,#1fb46d)!important;box-shadow:0 0 18px #2fe08a55!important}
  .mic rect:first-child{stroke:#e6b450!important}.ep{color:#5fe0a0!important}#cap .hl{color:#f3c66b!important}
  .bokeh{background:#2fe08a26!important}
  #wave{top:auto!important;bottom:330px;height:160px!important}`,
 "3-crimson-studio":`#s{background:radial-gradient(ellipse at 50% 40%,#4a1420 0%,#1e080d 55%,#070203 100%)!important}
  #wave i{background:linear-gradient(#ff9aa8,#d6334f)!important;box-shadow:0 0 18px #ff4d6a55!important;border-radius:20px!important}
  .mic{display:none}.ep{color:#ff8a9c!important}#cap .hl{color:#ff8a9c!important}
  .bokeh{background:#ff4d6a22!important}
  #cap{font-family:'Archivo'!important;text-transform:uppercase;font-size:64px!important}`,
 "4-mono-minimal":`#s{background:radial-gradient(ellipse at 50% 40%,#2a2a2a 0%,#111 55%,#000 100%)!important}
  #wave i{background:#f2f2f2!important;box-shadow:none!important;border-radius:2px!important}
  .mic rect:first-child{stroke:#ddd!important}.ep{color:#bbb!important}.rec{background:#fff!important;color:#000!important}
  .bokeh{display:none}
  #cap{bottom:110px!important}#cap span{background:#ffffff;color:#000!important;padding:2px 14px;margin:4px .06em!important;text-shadow:none!important}
  #cap .hl{background:#000!important;color:#fff!important;outline:3px solid #fff}`,
 "5-sunset-purple":`#s{background:linear-gradient(160deg,#2b0f45 0%,#5a1a5e 45%,#b8433b 100%)!important}
  #wave i{background:linear-gradient(#ffd27a,#ff6a8a)!important;box-shadow:0 0 18px #ff8a7a66!important}
  .mic rect:first-child{stroke:#ffd27a!important}.ep{color:#ffd27a!important}#cap .hl{color:#ffd27a!important}
  .bokeh{background:#ffb07a33!important}
  #cap{top:120px;bottom:auto!important}#wave{top:470px!important}`
};
(async()=>{const b=await chromium.launch();for(const [k,css] of Object.entries(V)){const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+process.cwd()+'/scene.html');await p.addStyleTag({content:css});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
await p.evaluate(()=>{window.ENV=window.ENV.map(()=>0.32);render(4.75)});await p.screenshot({path:`v/${k}.jpg`,type:'jpeg',quality:90});await p.close();}await b.close();})();
