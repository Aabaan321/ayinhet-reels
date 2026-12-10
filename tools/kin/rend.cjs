// node rend.cjs <scene> '<durs json>' <outdir> [extra query]
const { chromium } = require('playwright'); const fs = require('fs'); const path=require('path');
(async () => {
 const [r, durs, out, extra] = process.argv.slice(2); fs.rmSync(out,{recursive:true,force:true}); fs.mkdirSync(out, { recursive: true });
 const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
 const p = await (await b.newContext({ viewport: { width: 1080, height: 1920 } })).newPage();
 p.on('pageerror', e => console.log('ERR', e.message));
 await p.goto(`file://${path.resolve(__dirname,'kin.html')}?r=${r}&d=${encodeURIComponent(durs)}&${extra||''}`);
 await p.evaluate(()=>document.fonts.ready);await p.evaluate(()=>window.render(0.5));await p.waitForTimeout(1200);
 const total = await p.evaluate(() => window.TOTAL); const n = Math.ceil(total * 30);
 for (let i = 0; i < n; i++) {
  const data = await p.evaluate(t => { window.render(t); return document.getElementById('c').toDataURL('image/jpeg', 0.92); }, i / 30);
  fs.writeFileSync(`${out}/f${String(i).padStart(5, '0')}.jpg`, Buffer.from(data.split(',')[1], 'base64'));
 }
 console.log('frames', n); await b.close();
})();
