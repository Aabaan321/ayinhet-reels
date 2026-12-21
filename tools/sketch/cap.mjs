// usage: node cap2.mjs plan.json
// Like cap.mjs but: plan.url (any page, e.g. file:///.../old_site.html) or plan.slug (local demo),
// plan.vw/plan.vh viewport (default 432x768 mobile), extra actions: type, wheel, zoom.
import { chromium } from '/home/claude/rec/node_modules/playwright-core/index.mjs';
import fs from 'fs';
const plan = JSON.parse(fs.readFileSync(process.argv[2]));
const out = plan.out; fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
const FPS = plan.fps || 30, DT = 1000 / FPS;
const browser = await chromium.launch({ executablePath: '/tmp/chromium', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--allow-file-access-from-files'] });
const ctx = await browser.newContext({ viewport: { width: plan.vw || 432, height: plan.vh || 768 }, deviceScaleFactor: plan.dpr || 2.5, isMobile: plan.mobile !== false, hasTouch: true });
const page = await ctx.newPage(); page.setDefaultTimeout(180000);
page.on('pageerror', e => console.log('ERR', e.message));
const url = plan.url || `http://localhost:3123/demos/${plan.slug}`;
await page.goto(url, { waitUntil: 'load', timeout: 180000 });
await page.waitForTimeout(plan.warm ?? 8000);
await page.clock.install();
await page.clock.pauseAt(Math.max(Date.now(), await page.evaluate(() => Date.now())) + 5000);
await page.clock.fastForward(plan.pre || 1000); await page.clock.runFor(100);
let f = 0;
const shot = async () => { await page.screenshot({ path: `${out}/f${String(f).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 92, timeout: 180000 }); f++; };
const step = async (n, fn) => { for (let i = 0; i < n; i++) { if (fn) await fn(i, n); await page.clock.runFor(DT); await shot(); } };
const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
for (const a of plan.actions) {
  const n = Math.round((a.sec || 1) * FPS);
  if (a.type === 'jump') { await page.evaluate(y => window.scrollTo(0, y), a.to); for (let i = 0; i < 45; i++) await page.clock.runFor(DT); }
  else if (a.type === 'hold') await step(n);
  else if (a.type === 'js') { try { await page.evaluate(a.code); } catch (e) { console.log('js fail', e.message); } await step(n); }
  else if (a.type === 'scroll') {
    const sel = a.el;
    const y0 = await page.evaluate(s => s ? document.querySelector(s).scrollTop : window.scrollY, sel);
    let to = a.to;
    if (a.toSel) to = await page.evaluate(([s, off]) => { const e = document.querySelector(s) || [...document.querySelectorAll('*')].find(x => x.textContent.trim() === s); return e ? e.getBoundingClientRect().top + window.scrollY - off : 0; }, [a.toSel, a.off || 80]);
    if (a.toText) to = await page.evaluate(([s, off]) => { const e = [...document.querySelectorAll('h1,h2,h3,h4,p,button,span,div,li,a,label')].find(x => x.children.length < 3 && x.textContent.trim().startsWith(s)); return e ? e.getBoundingClientRect().top + window.scrollY - off : window.scrollY; }, [a.toText, a.off || 80]);
    const x0 = await page.evaluate(() => window.scrollX); const tx = a.tox ?? x0;
    await step(n, async (i) => { const k = ease((i + 1) / n), y = y0 + (to - y0) * k, xx = x0 + (tx - x0) * k; await page.evaluate(([y, s, xx]) => s ? (document.querySelector(s).scrollTop = y) : window.scrollTo(xx, y), [y, sel, xx]); });
  } else if (a.type === 'click') {
    try { const loc = a.text ? page.getByText(a.text, { exact: !!a.exact }).nth(a.nth || 0) : page.locator(a.sel).nth(a.nth || 0); await loc.scrollIntoViewIfNeeded({ timeout: 3000 }).catch(() => {}); await loc.click({ timeout: 5000, force: true }); } catch (e) { console.log('click fail', a.text || a.sel); }
    await step(n);
  } else if (a.type === 'type') {
    const loc = page.locator(a.sel).first();
    try { await loc.click({ timeout: 4000, force: true }); } catch (e) { console.log('type focus fail', a.sel); }
    const chars = [...a.value]; const per = Math.max(1, Math.floor(n / Math.max(1, chars.length)));
    for (const ch of chars) { await page.keyboard.type(ch); await step(per); }
  } else if (a.type === 'fill') {
    for (const [sel, v] of Object.entries(a.values)) { try { await page.locator(sel).first().fill(v, { timeout: 4000 }); } catch (e) { console.log('fill fail', sel); } }
    await step(n);
  } else if (a.type === 'drag') {
    await step(n, async (i) => { const x = a.x0 + (a.x1 - a.x0) * ease(i / n); if (i === 0) { await page.mouse.move(a.x0, a.y); await page.mouse.down(); } await page.mouse.move(x, a.y); if (i === n - 1) await page.mouse.up(); });
  } else if (a.type === 'select') {
    try { await page.locator(a.sel).first().selectOption(a.value); } catch (e) { console.log('select fail', a.sel); }
    await step(n);
  }
}
console.log('frames', f);
await browser.close();
