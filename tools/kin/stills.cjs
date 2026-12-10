// node stills.cjs <scene> '<durs>' out.jpg [extra] -> contact sheet, frame every 0.75s
const { chromium } = require('playwright'); const path=require('path');
(async()=>{const [r,durs,out,extra]=process.argv.slice(2);const b=await chromium.launch({args:['--allow-file-access-from-files']});
const p=await (await b.newContext({viewport:{width:1080,height:1920}})).newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(`file://${path.resolve(__dirname,'kin.html')}?r=${r}&d=${encodeURIComponent(durs)}&${extra||''}`);await p.evaluate(()=>document.fonts.ready);await p.evaluate(()=>window.render(0.5));await p.waitForTimeout(1200);
const tot=await p.evaluate(()=>window.TOTAL);const ts=[];for(let t=0.05;t<tot;t+=0.75)ts.push(t);
const urls=[];for(const t of ts)urls.push(await p.evaluate(t=>{window.render(t);return document.getElementById('c').toDataURL('image/jpeg',0.8)},t));
await p.setContent('<body style="margin:0;background:#000;display:flex;flex-wrap:wrap;width:2160px">'+urls.map((u,i)=>`<div style="position:relative"><img src="${u}" style="width:216px;height:384px;display:block"><span style="position:absolute;top:0;left:0;color:#0f0;font:20px sans-serif">${ts[i].toFixed(2)}</span></div>`).join('')+'</body>');
await p.setViewportSize({width:2160,height:384*Math.ceil(urls.length/10)});await p.screenshot({path:out,type:'jpeg',quality:80});await b.close();})();
