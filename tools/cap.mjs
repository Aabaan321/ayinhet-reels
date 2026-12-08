// usage: node cap.mjs plan.json
import { chromium } from 'playwright-core';
import fs from 'fs';
const plan = JSON.parse(fs.readFileSync(process.argv[2]));
const out = plan.out; fs.mkdirSync(out, { recursive: true });
const FPS = plan.fps || 30, DT = 1000 / FPS;
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const ctx = await browser.newContext({ viewport: { width: 432, height: 768 }, deviceScaleFactor: plan.dpr || 2, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
await page.goto(`http://localhost:3123/demos/${plan.slug}`, { waitUntil: 'load', timeout: 120000 });
// let assets load in real time while advancing fake time
await page.waitForTimeout(plan.warm || 10000);
await page.clock.install();
await page.clock.pauseAt(Date.now() + 1000);
await page.clock.fastForward(plan.pre || 2000); await page.clock.runFor(100);
let f = 0;
const shot = async () => { await page.screenshot({ path: `${out}/f${String(f).padStart(5,'0')}.jpg`, type: 'jpeg', quality: 92 }); f++; };
const step = async (n, fn) => { for (let i = 0; i < n; i++) { if (fn) await fn(i, n); await page.clock.runFor(DT); await shot(); } };
const ease = t => t < .5 ? 2*t*t : 1 - Math.pow(-2*t+2, 2)/2;
for (const a of plan.actions) {
  const n = Math.round((a.sec || 1) * FPS);
  if (a.type === 'hold') await step(n);
  else if (a.type === 'scroll') {
    const y0 = await page.evaluate(() => window.scrollY);
    await step(n, async (i) => { const y = y0 + (a.to - y0) * ease((i + 1) / n); await page.evaluate(y => window.scrollTo(0, y), y); });
  } else if (a.type === 'click') {
    try { const loc = a.text ? page.getByText(a.text, { exact: !!a.exact }).first() : page.locator(a.sel).first(); await loc.click({ timeout: 5000, force: true }); } catch (e) { console.log('click fail', a.text || a.sel); }
    await step(n);
  } else if (a.type === 'drag') {
    await step(n, async (i) => { const x = a.x0 + (a.x1 - a.x0) * (i / n); if (i === 0) { await page.mouse.move(a.x0, a.y); await page.mouse.down(); } await page.mouse.move(x, a.y); if (i === n - 1) await page.mouse.up(); });
  }
}
console.log('frames', f);
await browser.close();
