// node rend.mjs scene.js outdir [t0 t1 | --stills t,t,t]
import { chromium } from '/home/claude/rec/node_modules/playwright-core/index.mjs';
import fs from 'fs'; import path from 'path';
const [scene, out, ...rest] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const html = fs.readFileSync('/home/claude/cart/page.html', 'utf8').replace('SCENE', path.resolve(scene));
const PG = `/home/claude/cart/_page_${path.basename(scene, '.js')}.html`; fs.writeFileSync(PG, html);
const b = await chromium.launch({ executablePath: '/tmp/chromium', args: ['--no-sandbox', '--allow-file-access-from-files', '--disable-web-security'] });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => console.log('LOG', m.text()));
await p.goto('file://' + PG); await p.evaluate(() => document.fonts.ready);
await p.evaluate(() => window.render(0.1)); await p.waitForTimeout(800);
let ts;
if (rest[0] === '--stills') ts = rest[1].split(',').map(Number);
else { const tot = await p.evaluate(() => TOTAL); const t0 = +(rest[0] || 0), t1 = +(rest[1] || tot); ts = []; for (let i = Math.round(t0 * 30); i < Math.round(t1 * 30); i++) ts.push(i / 30); }
for (const t of ts) {
  await p.evaluate(t => window.render(t), t);
  const name = rest[0] === '--stills' ? `s_${t.toFixed(2)}.jpg` : `f${String(Math.round(t * 30)).padStart(5, '0')}.jpg`;
  await p.screenshot({ path: `${out}/${name}`, type: 'jpeg', quality: 95 });
}
console.log('done', ts.length); await b.close();
