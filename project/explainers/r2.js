const {chromium}=require('playwright');const fs=require('fs');const R=__dirname;const words=JSON.parse(fs.readFileSync(R+'/words.json'));
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto('file://'+R+'/page.html');await p.evaluate(()=>document.fonts.load('700 60px "Good Matcha"'));
for(let f=0;f<648;f++){const d=await p.evaluate(({t,words})=>{const c=document.getElementById('c');drawLev(c.getContext('2d'),t,words);return c.toDataURL('image/jpeg',.92).split(',')[1];},{t:f/60,words});fs.writeFileSync(R+'/fr/'+String(f).padStart(4,'0')+'.jpg',Buffer.from(d,'base64'));}
await b.close();console.log('frames ok');})();
