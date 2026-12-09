import { chromium } from '/home/claude/rec/node_modules/playwright-core/index.mjs';
import fs from 'fs';
const [r, durs, out] = [process.argv[2], process.argv[3], process.argv[4]];
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--allow-file-access-from-files'] });
const p = await (await b.newContext({ viewport: { width: 1080, height: 1920 } })).newPage();
p.on('pageerror', e => console.log('ERR', e.message));
await p.goto(`file:///home/claude/reels/d3/series.html?r=${r}&d=${encodeURIComponent(durs)}`);
await p.waitForTimeout(800);
const total = await p.evaluate(() => window.TOTAL);
const n = Math.ceil(total * 30);
for (let i = 0; i < n; i++) {
  const data = await p.evaluate(t => { window.render(t); return document.getElementById('c').toDataURL('image/jpeg', 0.92); }, i / 30);
  fs.writeFileSync(`${out}/f${String(i).padStart(5, '0')}.jpg`, Buffer.from(data.split(',')[1], 'base64'));
}
console.log('frames', n); await b.close();
