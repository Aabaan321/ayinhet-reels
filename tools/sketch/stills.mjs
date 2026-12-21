import { chromium } from '/home/claude/rec/node_modules/playwright-core/index.mjs';
import fs from 'fs';
const [slug, out, ...ys] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ executablePath: '/tmp/chromium', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await b.newContext({ viewport: { width: 432, height: 768 }, deviceScaleFactor: 1.5, isMobile: true, hasTouch: true });
const p = await ctx.newPage(); p.setDefaultTimeout(180000);
await p.goto(`http://localhost:3123/demos/${slug}`, { waitUntil: 'load' }); await p.waitForTimeout(20000);
let i = 0;
for (const y of ys) { await p.evaluate(y => window.scrollTo(0, +y), y); await p.waitForTimeout(4500); await p.screenshot({ path: `${out}/s${String(i++).padStart(2, '0')}_${y}.jpg`, type: 'jpeg', quality: 93, timeout: 180000 }); }
await b.close(); console.log('done', i);
