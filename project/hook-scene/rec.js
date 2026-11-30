const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+process.cwd()+'/'+(process.argv[2]||'scene.html')+'');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
for(let f=0;f<300;f++){await p.evaluate(t=>render(t),f/30);await p.screenshot({path:`f/${String(f).padStart(4,'0')}.jpg`,type:'jpeg',quality:92});}
await b.close();})();
