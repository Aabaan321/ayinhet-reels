// node rend.mjs scene_full.js outdir [t0 t1 | --stills t,t,t]
import { chromium } from '/home/claude/rec/node_modules/playwright-core/index.mjs';
import fs from 'fs'; import path from 'path';
const [scene, out, ...rest] = process.argv.slice(2);

const html = fs.readFileSync('/home/claude/sk/page.html', 'utf8').replace('SCENE', path.resolve(scene));
const PG = `/home/claude/sk/_page_${path.basename(scene, '.js')}_${process.pid}.html`; fs.writeFileSync(PG, html);
const b = await chromium.launch({ executablePath: '/tmp/chromium', args: ['--no-sandbox', '--allow-file-access-from-files', '--disable-web-security'] });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => console.log('LOG', m.text()));
await p.goto('file://' + PG); await p.evaluate(async () => { await document.fonts.load('40px Pac'); await document.fonts.load('40px Hand'); await document.fonts.load('800 40px Bal'); await document.fonts.load('800 40px Inter'); await document.fonts.ready; });
await p.evaluate(() => window.__ready); await p.evaluate(() => window.render(0.1)); await p.waitForTimeout(500);
const cj = await p.evaluate(() => ({ cuts: SHOTS.map(s => s.t0).filter(x => x > 0.05), te: SHOTS[SHOTS.length - 1].t0 })); fs.writeFileSync(out, JSON.stringify(cj)); console.log(JSON.stringify(cj)); await b.close(); fs.unlinkSync(PG); process.exit(0);
let ts;
if (rest[0] === '--stills') ts = rest[1].split(',').map(Number);
else { const tot = await p.evaluate(() => TOTAL); const t0 = +(rest[0] || 0), t1 = +(rest[1] || tot); ts = []; for (let i = Math.round(t0 * 30); i < Math.round(t1 * 30); i++) ts.push(i / 30); }
const cv = await p.$('#c');
for (const t of ts) {
  const data = await p.evaluate(t => { window.render(t); return document.getElementById('c').toDataURL('image/jpeg', 0.93); }, t);
  const name = rest[0] === '--stills' ? `s_${t.toFixed(2)}.jpg` : `f${String(Math.round(t * 30)).padStart(5, '0')}.jpg`;
  fs.writeFileSync(`${out}/${name}`, Buffer.from(data.split(',')[1], 'base64'));
}
console.log('done', ts.length); await b.close(); fs.unlinkSync(PG);
