// d1224 shared helpers (Thu 12-24 set). Loaded after lib.js, before each scene.
DEMO_INFO.autocar = ['Instant enquiry replies', 76];
DEMO_INFO.perfume = ['Perfume brand', 76, 60];
// lead ending pill says Comment, to match the caption ask
function dmPill(t, t0, kw = 'WEBSITE', y = 1665) {
  if (t < t0) return; const k = back((t - t0) / .35); X.save(); X.translate(W / 2, y); X.scale(k, k);
  X.font = '800 50px Inter'; const s = `Comment “${kw}”`; const w = X.measureText(s).width + 150;
  const g = X.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, '#6a3df0'); g.addColorStop(1, '#a35cff');
  rr(-w / 2, -50, w, 100, 50); X.fillStyle = g; X.fill(); X.lineWidth = 5; X.strokeStyle = '#fff'; X.stroke();
  circ(-w / 2 + 52, 0, 32); fs('#14102a', '#fff', 3); txt('A', -w / 2 + 52, 2, { font: '900 36px Inter', fill: '#c9b8ff' });
  txt(s, 38, 3, { font: '800 50px Inter', fill: '#fff' }); X.restore();
}
// reach ending: dimmed scene, big question, Instagram-style comment box that types the answer, send pulse
function commentEnd(t, T0, bg, title, typed, chips) {
  const zz = 1 + .025 * Math.max(0, t - T0); X.save(); X.translate(W / 2, H / 2); X.scale(zz, zz); X.translate(-W / 2, -H / 2); commentEnd0(t, T0, bg, title, typed, chips);
  if (chips && t > T0 + 2.4) { const i = Math.floor((t - T0 - 2.4) / .45) % 3; X.save(); X.globalAlpha = .9; rr(W / 2 - 385, 860 + i * 120 - 58, 770, 116, 58); X.lineWidth = 8; X.strokeStyle = '#ffd23f'; X.stroke(); X.restore(); }
  X.restore();
}
function commentEnd0(t, T0, bg, title, typed, chips) {
  bg(); dim(.72);
  const h = eout((t - T0) / .35);
  X.save(); X.globalAlpha = h; X.translate(0, (1 - h) * -30);
  title.forEach((s, i) => { const hl = /^\*/.test(s); txt(s.replace(/\*/g, ''), W / 2, 560 + i * 96, { font: '900 72px Inter', fill: hl ? '#ffd23f' : '#fff', stroke: '#111', sw: 13 }); });
  X.restore();
  if (chips) chips(t, T0);
  const k = back((t - T0 - .35) / .4); if (t < T0 + .35) return;
  X.save(); X.translate(W / 2, 1380); X.scale(k, k);
  rr(-440, -95, 880, 190, 40); fs('#fff', '#111', 6);
  circ(-350, 0, 50); fs('#c9b8ff', '#111', 4); txt('A', -350, 3, { font: '900 46px Inter', fill: '#14102a' });
  const n = Math.floor(clamp((t - T0 - .9) / 1.1) * typed.length); const s = typed.slice(0, n);
  X.font = '800 58px Inter'; const tw = X.measureText(s).width;
  if (n === 0) txt('Add a comment...', -270, 4, { font: '600 46px Inter', fill: '#9a9aa5', align: 'left' });
  else txt(s, -270, 4, { font: '800 58px Inter', fill: '#111', align: 'left' });
  if (Math.floor(t * 2.5) % 2 === 0) line(-262 + tw + 6, -34, -262 + tw + 6, 38, 5, '#6a3df0');
  const done = t > T0 + 2.1; const pk = done ? 1 + .12 * Math.sin((t - T0 - 2.1) * 9) * Math.exp(-(t - T0 - 2.1) * 2) : 1;
  X.save(); X.translate(350, 0); X.scale(pk, pk); rr(-62, -46, 124, 92, 46); fs(done ? '#6a3df0' : '#d9d4f5', null); txt('Post', 0, 3, { font: '800 36px Inter', fill: '#fff' }); X.restore();
  X.restore();
}
// big number badge for list formats
function numBadge(t, t0, t1, n, x = 160, y = 330) { if (t < t0 || t > t1) return; const k = back((t - t0) / .3); X.save(); X.translate(x, y); X.scale(k, k); circ(0, 0, 92); fs('#ffd23f', '#111', 8); txt(String(n), 0, 6, { font: '900 110px Inter', fill: '#111' }); X.restore(); }
function bed(x, y, w = 760) { rr(x - w / 2, y - 70, w, 140, 30); fs('#e9e4f2'); rr(x - w / 2 - 20, y - 220, 50, 360, 16); fs('#6d597a'); rr(x - w / 2 + 40, y - 140, 200, 90, 40); fs('#fff'); }
function airport(t) { room('#dfe8f0', 1180, '#b8c2cc', '#aeb8c2'); rr(80, 260, 920, 120, 18); fs('#1d3557'); txt('DEPARTURES', 540, 322, { font: '900 64px Inter', fill: '#ffd23f' }); for (let i = 0; i < 3; i++) { rr(110, 410 + i * 70, 860, 56, 8); fs('#243b5a', null); txt(['LONDON   14:20   GATE 7', 'MUMBAI   15:05   GATE 2', 'NEW YORK   16:40   GATE 11'][i], 540, 440 + i * 70, { font: '800 34px Inter', fill: '#fff' }); } windowBox(120, 720, 840, 300, '#bfe3f7', false); }
function suitcase(x, y, s = 1, col = '#e76f51') { X.save(); X.translate(x, y); X.scale(s, s); rr(-70, -200, 140, 200, 18); fs(col); line(-30, -200, -30, -250, 6); line(30, -200, 30, -250, 6); line(-30, -250, 30, -250, 6); circ(-45, 6, 10); fs(INK, null); circ(45, 6, 10); fs(INK, null); X.restore(); }
function scarf(x, y, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); rr(-30, -120, 60, 240, 14); fs('#d62828'); for (let i = -1; i <= 1; i++) line(i * 15, 120, i * 15, 150, 5, '#d62828'); for (let j = 0; j < 4; j++) line(-30, -80 + j * 60, 30, -80 + j * 60, 4, '#fff'); X.restore(); }
function giftBox(x, y, s = 1, col = '#2a9d8f') { X.save(); X.translate(x, y); X.scale(s, s); rr(-90, -150, 180, 150, 10); fs(col); rr(-15, -150, 30, 150, 2); fs('#ffd23f', null); X.beginPath(); X.ellipse(-30, -165, 34, 20, -.4, 0, Math.PI * 2); fs('#ffd23f'); X.beginPath(); X.ellipse(30, -165, 34, 20, .4, 0, Math.PI * 2); fs('#ffd23f'); X.restore(); }
function xmasTree(x, y, s = 1, t = 0) { X.save(); X.translate(x, y); X.scale(s, s); for (let i = 0; i < 3; i++) { const w = 220 - i * 55, yy = -110 - i * 120; X.beginPath(); X.moveTo(-w, yy + 60); X.lineTo(0, yy - 120); X.lineTo(w, yy + 60); X.closePath(); fs('#2d6a4f'); } rr(-30, -60, 60, 60, 4); fs('#7f5539'); const cols = ['#e63946', '#ffd23f', '#4cc9f0', '#f4a261']; for (let i = 0; i < 9; i++) { const a = i * 1.7, r = 40 + (i % 3) * 50; circ(Math.cos(a) * r * .9, -150 - (i % 4) * 70 + Math.sin(a) * 20, 13); fs(cols[(i + Math.floor(t * 3)) % 4], INK, 3); } X.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 22 : 50, a = -Math.PI / 2 + i * Math.PI / 5; X.lineTo(Math.cos(a) * r, -470 + Math.sin(a) * r); } X.closePath(); fs('#ffd23f'); X.restore(); }
function thumbPhoto(x, y, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); rr(-260, -200, 520, 400, 16); fs('#fff', INK, 6); X.save(); rr(-240, -180, 480, 360, 8); X.clip(); X.fillStyle = '#a8dadc'; X.fillRect(-240, -180, 480, 220); X.fillStyle = '#f4d58d'; X.fillRect(-240, 40, 480, 140);
  for (const [cx, col] of [[-150, '#fff'], [-70, '#264653']]) { circ(cx, -40, 26); fs('#fff', INK, 4); line(cx, -14, cx, 60, 5); X.beginPath(); X.moveTo(cx - 26, 60); X.lineTo(cx + 26, 60); X.lineTo(cx + 14, -8); X.lineTo(cx - 14, -8); X.closePath(); fs(col, INK, 4); }
  X.save(); X.translate(150, 120); X.rotate(-.55); rr(-120, -330, 240, 520, 120); fs('#f2c6a0', INK, 7); X.beginPath(); X.ellipse(0, -250, 70, 62, 0, 0, Math.PI * 2); fs('#fbe3cf', INK, 5); line(-90, -60, 90, -60, 4, '#c98f6b'); line(-80, -20, 80, -20, 4, '#c98f6b'); X.restore();
  X.restore(); X.restore(); }
// ---- d1225 helpers ----
DEMO_INFO.perfume = ['Perfume brand', 76, 60];
function balloons(t, n = 5, y = 300) { for (let i = 0; i < n; i++) { const x = 120 + i * (840 / (n - 1)), yy = y + Math.sin(t * 2 + i) * 12; line(x, yy + 50, x + Math.sin(i) * 20, yy + 200, 3); X.beginPath(); X.ellipse(x, yy, 46, 58, 0, 0, Math.PI * 2); fs(['#ffafcc', '#bde0fe', '#ffd23f', '#cdb4db', '#a2d2ff', '#caffbf'][i % 6]); } }
function bunting(y, t) { for (let i = 0; i < 9; i++) { const x = 40 + i * 125; X.beginPath(); X.moveTo(x, y); X.lineTo(x + 110, y); X.lineTo(x + 55, y + 90 + Math.sin(t * 3 + i) * 6); X.closePath(); fs(['#e63946', '#ffd23f', '#2a9d8f', '#f4a261'][i % 4], INK, 4); } line(0, y, W, y, 4); }
// cake with piped text; rows = strings, prog = chars shown (Infinity = all), hi = row index highlighted
function cakeDraw(x, y, s, t, rows, prog = 1e9, hi = -1) { X.save(); X.translate(x, y); X.scale(s, s);
  X.beginPath(); X.ellipse(0, 0, 420, 50, 0, 0, Math.PI * 2); fs('#e9ecef');
  rr(-360, -380, 720, 370, 34); fs('#ffc8dd');
  X.beginPath(); X.moveTo(-360, -330); for (let i = 0; i <= 12; i++) { const xx = -360 + i * 60; X.quadraticCurveTo(xx - 30, -290 + (i % 2) * 30, xx, -330); } X.lineTo(360, -380); X.lineTo(-360, -380); X.closePath(); fs('#fff', INK, 5);
  for (const cx of [-200, -70, 70, 200]) candle(cx, -380, 90, t, true);
  let left = prog; rows.forEach((r, i) => { const n = Math.max(0, Math.min(r.length, left)); left -= r.length; if (n <= 0) return;
    const yy = -250 + i * 66 + (rows.length < 4 ? 30 : 0); if (i === hi) { X.save(); X.font = '56px Hand'; const w = X.measureText(r).width + 30; rr(-w / 2, yy - 34, w, 66, 18); X.fillStyle = 'rgba(255,210,63,.75)'; X.fill(); X.restore(); }
    txt(r.slice(0, n), 0, yy, { font: '56px Hand', fill: '#c9184a' }); });
  X.restore(); }
function mixer(x, y, t, on = true) { X.save(); X.translate(x, y); rr(-30, -330, 60, 300, 14); fs('#e63946'); rr(-160, -360, 260, 90, 40); fs('#e63946'); rr(-150, -40, 300, 50, 12); fs('#c1121f');
  X.beginPath(); X.moveTo(-130, -170); X.quadraticCurveTo(-120, -30, 0, -30); X.quadraticCurveTo(120, -30, 130, -170); X.closePath(); fs('#ced4da');
  for (let i = 0; i < 4; i++) { const a = t * (on ? 30 : 0) + i * 1.57; line(-60, -270, -60 + Math.cos(a) * 50, -110, 4, '#6c757d'); }
  if (on) for (let i = 0; i < 10; i++) { const k = ((t * 1.7 + i * .13) % 1); circ(-60 + Math.sin(i * 7) * 160 * k, -180 - k * 220, 10 + 16 * k); X.fillStyle = `rgba(255,255,255,${.85 * (1 - k)})`; X.fill(); }
  X.restore(); }
function loaves(y) { for (let r = 0; r < 2; r++) { line(560, y + r * 170, 1000, y + r * 170, 8); for (let i = 0; i < 4; i++) { X.beginPath(); X.ellipse(610 + i * 110, y + r * 170 - 40, 48, 36, 0, 0, Math.PI * 2); fs(['#d4a373', '#e9c46a', '#bc6c25', '#dda15e'][(i + r) % 4]); } } }
function stink(x, y, t, k = 1, col = '#7cb518') { X.save(); X.globalAlpha = .85 * k; for (let i = 0; i < 5; i++) { const ph = t * 2 + i * 1.3; X.beginPath(); for (let j = 0; j <= 20; j++) { const yy = y - j * 16, xx = x - 160 + i * 80 + Math.sin(ph + j * .5) * 26; j ? X.lineTo(xx, yy) : X.moveTo(xx, yy); } X.lineWidth = 12; X.strokeStyle = col; X.lineCap = 'round'; X.stroke(); } X.restore(); }
function bottle(x, y, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); rr(-70, -190, 140, 190, 24); fs('#5a189a'); rr(-24, -240, 48, 50, 8); fs('#ffd23f'); rr(-50, -140, 100, 60, 8); fs('#fff', INK, 4); txt('VT', 0, -108, { font: '900 34px Inter', fill: '#5a189a' }); X.restore(); }
function sparkle(x, y, r, t, ph = 0) { const k = .6 + .4 * Math.sin(t * 6 + ph); X.save(); X.translate(x, y); X.scale(k, k); X.beginPath(); for (let i = 0; i < 8; i++) { const rr2 = i % 2 ? r * .3 : r, a = i * Math.PI / 4; X.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2); } X.closePath(); fs('#fff', '#ffd23f', 4); X.restore(); }
function mess(t) { for (const [x, y, c, w, h, r] of [[160, 1230, '#e76f51', 200, 60, .1], [820, 1250, '#2a9d8f', 180, 70, -.2], [500, 1290, '#e9c46a', 160, 40, .3], [300, 1300, '#264653', 120, 50, -.1]]) { X.save(); X.translate(x, y); X.rotate(r); rr(-w / 2, -h / 2, w, h, 12); fs(c); X.restore(); } drawItem('pizzabox', 690, 1180, 1); drawItem('mug', 900, 1150, 1); }
function tower(x, y, w, h, label, col, litWin) { rr(x - w / 2, y - h, w, h, 6); fs(col); txt(label, x, y - h + 60, { font: '900 52px Inter', fill: '#fff', stroke: INK, sw: 8 }); for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) { const wx = x - w / 2 + 30 + c * ((w - 60) / 3), wy = y - h + 110 + r * 120; rr(wx, wy, (w - 60) / 3 - 20, 80, 6); fs(litWin && litWin(r, c) ? '#fff6bf' : '#9ec5e8', INK, 4); } }
function giftWrap(x, y, s = 1, col = '#e63946', open = 0) { giftBox(x, y, s, col); }
function powerBank(x, y, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); rr(-110, -60, 220, 120, 26); fs('#343a40'); for (let i = 0; i < 4; i++) { rr(-70 + i * 40, -14, 28, 28, 6); fs(i < 3 ? '#80ed99' : '#555', null); } X.restore(); }
function hangerShirt(x, y, col, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); line(0, -150, 0, -120, 4); X.beginPath(); X.moveTo(-90, -100); X.lineTo(0, -125); X.lineTo(90, -100); fs(null, INK, 5); X.beginPath(); X.moveTo(-90, -100); X.lineTo(-130, -40); X.lineTo(-90, -20); X.lineTo(-80, 120); X.lineTo(80, 120); X.lineTo(90, -20); X.lineTo(130, -40); X.lineTo(90, -100); X.closePath(); fs(col, INK, 5); X.restore(); }
// ---- d1226 helpers ----
DEMO_INFO.autocat = ['Instant order replies', 76];
DEMO_INFO.autolaund = ['Instant order replies', 76];
DEMO_INFO.autodog = ['Instant booking replies', 76];
// dog: fluffy or shaved (lion cut), faces left by default
function dogDraw(x, y, s = 1, t = 0, shaved = 0, o = {}) {
  X.save(); X.translate(x + (shaved && o.shiver ? Math.sin(t * 70) * 3 : 0), y); X.scale(o.flip ? -s : s, s);
  const fur = o.fur || '#f1e3c8', skin = '#f9c9c9';
  const puff = (px, py, r, c = fur) => { for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; circ(px + Math.cos(a) * r * .55, py + Math.sin(a) * r * .55, r * .55); fs(c, INK, 5); } circ(px, py, r * .6); fs(c, null); };
  // legs
  for (const lx of [-120, -60, 70, 130]) { if (shaved) { line(lx, -150, lx, -30, 9); puff(lx, -28, 34); } else { rr(lx - 24, -140, 48, 130, 20); fs(fur, INK, 5); } }
  // tail
  if (shaved) { line(170, -200, 230, -290, 9); puff(236, -300, 44); } else puff(205, -250, 60);
  // body
  if (shaved) { X.beginPath(); X.ellipse(10, -190, 175, 62, 0, 0, Math.PI * 2); fs(skin, INK, 6); for (let i = 0; i < 4; i++) line(-40 + i * 40, -210, -30 + i * 40, -175, 3, '#e8a3a3'); }
  else { for (let i = 0; i < 9; i++) { circ(-140 + i * 36, -200 + Math.sin(i * 1.7) * 18, 64); fs(fur, INK, 5); } X.beginPath(); X.ellipse(10, -195, 190, 70, 0, 0, Math.PI * 2); fs(fur, null); }
  // head
  const hx = -190, hy = -300;
  if (shaved) { circ(hx, hy, 66); fs(skin, INK, 6); puff(hx, hy - 85, 62); }
  else { for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; circ(hx + Math.cos(a) * 55, hy + Math.sin(a) * 55, 52); fs(fur, INK, 5); } circ(hx, hy, 80); fs(fur, null); }
  // ears
  for (const sd of [-1, 1]) { X.beginPath(); X.ellipse(hx + sd * 72, hy + 10, shaved ? 22 : 38, shaved ? 46 : 70, sd * .25, 0, Math.PI * 2); fs(shaved ? skin : shade(fur, -.12), INK, 5); }
  // face
  const ex = o.ex || 'happy';
  for (const sd of [-1, 1]) { X.beginPath(); X.ellipse(hx + sd * 24, hy - 8, 14, ex === 'shock' ? 20 : 16, 0, 0, Math.PI * 2); fs('#fff', INK, 4); circ(hx + sd * 24 - 3, hy - 4, 7); fs(INK, null); if (ex === 'sad') { X.save(); X.translate(hx + sd * 24, hy - 32); X.rotate(-sd * .4); line(-14, 0, 14, 0, 5); X.restore(); } }
  X.beginPath(); X.ellipse(hx - 4, hy + 22, 18, 12, 0, 0, Math.PI * 2); fs(INK, null);
  if (ex === 'happy') { X.beginPath(); X.ellipse(hx - 4, hy + 56, 14, 20, 0, 0, Math.PI * 2); fs('#ff6b8a', INK, 4); }
  else { X.beginPath(); X.moveTo(hx - 24, hy + 52); X.quadraticCurveTo(hx - 4, hy + 40, hx + 16, hy + 52); fs(null, INK, 5); }
  if (o.bow) { X.beginPath(); X.moveTo(hx - 30, hy - 140); X.lineTo(hx - 70, hy - 160); X.lineTo(hx - 70, hy - 120); X.closePath(); fs('#ff4d8d'); X.beginPath(); X.moveTo(hx - 30, hy - 140); X.lineTo(hx + 10, hy - 160); X.lineTo(hx + 10, hy - 120); X.closePath(); fs('#ff4d8d'); }
  X.restore();
}
function dryer(x, y, t, on = true) { X.save(); X.translate(x, y); rr(-60, -80, 120, 110, 30); fs('#5e60ce'); rr(60, -50, 110, 50, 14); fs('#5e60ce'); rr(-20, 30, 40, 120, 10); fs('#3a3c8f');
  if (on) for (let i = 0; i < 5; i++) { const k = (t * 2.5 + i * .2) % 1; line(180 + k * 160, -40 + (i - 2) * 22, 230 + k * 160, -40 + (i - 2) * 22, 5, `rgba(120,120,140,${1 - k})`); } X.restore(); }
function samosa(x, y, s = 1, r = 0) { X.save(); X.translate(x, y); X.rotate(r); X.scale(s, s); X.beginPath(); X.moveTo(0, -60); X.quadraticCurveTo(10, -50, 66, 40); X.quadraticCurveTo(0, 54, -66, 40); X.quadraticCurveTo(-10, -50, 0, -60); X.closePath(); fs('#e9a23b', INK, 5); line(-30, 10, 10, -30, 3, '#b86e1a'); line(-10, 30, 30, -10, 3, '#b86e1a'); X.restore(); }
function sBox(x, y, s = 1, r = 0) { X.save(); X.translate(x, y); X.rotate(r); X.scale(s, s); rr(-90, -70, 180, 140, 8); fs('#e8c99a', INK, 5); line(-90, -30, 90, -30, 4, '#c9a46e'); txt('SAMOSA', 0, 22, { font: '900 30px Inter', fill: '#c0392b' }); X.restore(); }
function boxPile(n, baseY = 1180, seed = 1) { // n boxes stacked from the floor, 6 per row
  for (let i = 0; i < n; i++) { const row = Math.floor(i / 6), col = i % 6; const off = (row % 2) * 80; const x = 80 + col * 175 + off + Math.sin(i * 3.1 + seed) * 18; const y = baseY - 60 - row * 128; sBox(x, y, 1, Math.sin(i * 1.7) * .12); } }
function office(t) { room('#dbe7f0', 1180, '#9aa5b1', '#919ca8', true); windowBox(620, 300, 380, 360, '#bfe3f7'); rr(80, 280, 300, 200, 10); fs('#fff'); txt('Q4 GOALS', 230, 330, { font: '900 36px Inter', fill: '#1d3557' }); line(110, 420, 350, 360, 6, '#2a9d8f'); }
function desk(x, y) { rr(x - 260, y - 30, 520, 30, 6); fs('#8d6e63'); line(x - 230, y, x - 230, y + 200, 8); line(x + 230, y, x + 230, y + 200, 8); rr(x - 110, y - 220, 220, 150, 12); fs('#1d1d1f'); rr(x - 96, y - 206, 192, 122, 6); fs('#7fb3ff', null); line(x, y - 70, x, y - 30, 8); }
function van(x, y, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); rr(-330, -330, 470, 270, 20); fs('#ffd23f'); X.beginPath(); X.moveTo(140, -260); X.lineTo(260, -260); X.lineTo(330, -150); X.lineTo(330, -60); X.lineTo(140, -60); X.closePath(); fs('#ffd23f'); X.beginPath(); X.moveTo(160, -240); X.lineTo(250, -240); X.lineTo(300, -160); X.lineTo(160, -160); X.closePath(); fs('#bfe3f7', INK, 5); txt('SPICE BOX', -95, -210, { font: '900 52px Inter', fill: '#c0392b' }); txt('CATERING', -95, -140, { font: '800 36px Inter', fill: INK }); for (const wx of [-200, 210]) { circ(wx, -60, 56); fs('#2a2a2a'); circ(wx, -60, 24); fs('#c9ced6', INK, 5); } X.restore(); }
function laundry(t) { room('#e0f2fe', 1180, '#b8c0c8', '#aeb6be', true); sign('Fresh Press', 540, 180, 560, 110, '#0077b6', '#fff'); line(560, 380, 1040, 380, 8); suitHanger(640, 600, .72, '#2c3e66'); suitHanger(780, 600, .72, '#2c3e66'); suitHanger(920, 600, .72, '#1d3557'); for (let i = 0; i < 3; i++) { rr(610 + i * 140, 520, 60, 40, 6); fs('#fff', INK, 3); txt(['24', '42', '17'][i], 640 + i * 140, 541, { font: '800 24px Inter' }); } }
function ticket(x, y, n, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); X.rotate(-.06); rr(-110, -70, 220, 140, 10); fs('#fff6bf', INK, 5); txt('TICKET', 0, -30, { font: '800 30px Inter', fill: '#666' }); txt(n, 0, 24, { font: '900 64px Inter', fill: INK }); X.restore(); }
function wedding(t) { room('#fff1f2', 1180, '#e9d8d0', '#e2cfc6'); X.beginPath(); X.arc(540, 1180, 420, Math.PI, 0); fs(null, '#e8a0b4', 22); for (let i = 0; i < 14; i++) { const a = Math.PI + i / 13 * Math.PI; circ(540 + Math.cos(a) * 420, 1180 + Math.sin(a) * 420, 30); fs(['#ffafcc', '#fff', '#ffc8dd'][i % 3]); } bunting(120, t); }
// a grown man squeezed into a kid's suit (draw after person; s = person scale, x,y = feet)
function tinySuit(x, y, s, t) { X.save(); X.translate(x, y); X.scale(s, s); const top = -720 + Math.sin(t * 2.2 + 1) * 3;
  X.beginPath(); X.moveTo(-96, top + 40); X.lineTo(96, top + 40); X.lineTo(84, top + 230); X.lineTo(-84, top + 230); X.closePath(); fs('#2c3e66', INK, 6);
  X.beginPath(); X.moveTo(-30, top + 40); X.lineTo(0, top + 130); X.lineTo(30, top + 40); fs('#f4f4f4', INK, 4);
  for (let i = 0; i < 2; i++) { circ(0, top + 160 + i * 40, 9); fs('#ffd23f', INK, 3); line(-26, top + 150 + i * 40, -10, top + 160 + i * 40, 3); line(26, top + 150 + i * 40, 10, top + 160 + i * 40, 3); }
  for (const sd of [-1, 1]) { rr(sd * 40 - 26, -218, 52, 120, 8); fs('#2c3e66', INK, 5); }
  X.save(); X.translate(110, top + 200); X.rotate(.25); line(0, -40, 0, 0, 3); rr(-60, 0, 120, 70, 8); fs('#fff6bf', INK, 4); txt('24', 0, 36, { font: '900 44px Inter' }); X.restore();
  X.restore(); }
// a little kid swimming in a giant suit
function bigSuit(x, y, s, t, walk = 0) { X.save(); X.translate(x, y); X.scale(s, s); const top = -720;
  X.beginPath(); X.moveTo(-190, top + 20); X.quadraticCurveTo(0, top - 40, 190, top + 20); X.lineTo(260, 30); X.lineTo(-260, 30); X.closePath(); fs('#1d3557', INK, 7);
  X.beginPath(); X.moveTo(-50, top); X.lineTo(0, top + 240); X.lineTo(50, top); fs('#f4f4f4', INK, 5);
  for (const sd of [-1, 1]) { X.beginPath(); X.moveTo(sd * 170, top + 40); X.quadraticCurveTo(sd * 300, top + 300, sd * 250, top + 560); X.lineTo(sd * 180, top + 560); X.quadraticCurveTo(sd * 220, top + 300, sd * 120, top + 80); X.closePath(); fs('#1d3557', INK, 6); }
  X.save(); X.translate(150, top + 330); X.rotate(-.2); line(0, -40, 0, 0, 3); rr(-60, 0, 120, 70, 8); fs('#fff6bf', INK, 4); txt('42', 0, 36, { font: '900 44px Inter' }); X.restore();
  X.restore(); }
function shopFront(x, name, col, t) { rr(x - 250, 300, 500, 880, 10); fs('#fefae0'); rr(x - 270, 300, 540, 120, 14); fs(col); txt(name, x, 362, { font: '900 64px Inter', fill: '#fff', stroke: INK, sw: 8 }); windowBox(x - 200, 470, 400, 300, '#fff8e1', false); for (let i = 0; i < 3; i++) { giftBox(x - 120 + i * 120, 740, .42, ['#e63946', '#2a9d8f', '#ffd23f'][i]); } rr(x - 70, 860, 140, 320, 8); fs(shade(col, -.2)); }
function sweets(t) { room('#fff3e0', 1180, '#c9ada7', '#bfa39d', true); sign("Zaid's Sweets", 540, 180, 620, 110, '#e76f51', '#fff'); line(540, 420, 1040, 420, 8); for (let i = 0; i < 4; i++) { giftBox(600 + i * 120, 410, .4, ['#e63946', '#2a9d8f', '#ffd23f', '#8338ec'][i]); } rr(40, 1000, 470, 180, 10); fs('#8d6e63'); }
function till(x, y, s, amt, t, moth = 0) { X.save(); X.translate(x, y); X.scale(s, s); rr(-200, -160, 400, 160, 16); fs('#adb5bd'); rr(-150, -260, 300, 110, 12); fs('#1d1d1f'); txt(amt, 0, -204, { font: '900 66px Inter', fill: '#80ed99' }); rr(-220, 0, 440, 110, 12); fs('#ced4da'); rr(-190, 20, 380, 70, 8); fs('#495057', null);
  if (moth) { const k = t * 1.4 % 1, mx = Math.sin(t * 5) * 90 * moth, my = -60 - moth * 260; X.save(); X.translate(mx, my); for (const sd of [-1, 1]) { X.beginPath(); X.ellipse(sd * 26, -6, 28, 18 + Math.sin(t * 30) * 8, sd * .4, 0, Math.PI * 2); fs('#d6ccc2', INK, 4); } X.beginPath(); X.ellipse(0, 0, 8, 20, 0, 0, Math.PI * 2); fs('#6c584c'); X.restore(); }
  X.restore(); }
function street(t) { X.fillStyle = '#cde7f6'; X.fillRect(-400, -400, W + 800, 1600); floor(1180, '#adb5bd', '#a4acb4'); }
function flat(t, night = true) { room(night ? '#3d405b' : '#e9edc9', 1180, '#6d597a', '#665370'); windowBox(620, 300, 360, 360, night ? '#14213d' : '#bfe3f7'); if (night) { circ(880, 400, 40); fs('#fff6bf', null); for (let i = 0; i < 9; i++) { circ(650 + (i * 71) % 310, 330 + (i * 47) % 300, 4); fs('#fff', null); } } rr(80, 1000, 460, 180, 30); fs('#e07a5f'); rr(60, 940, 80, 240, 30); fs('#c9624b'); }
function kitchen(t) { room('#f1faee', 1180, '#a8dadc', '#9ccfd1', true); rr(60, 980, 960, 200, 10); fs('#adb5bd'); rr(360, 930, 360, 60, 10); fs('#495057'); for (let i = 0; i < 4; i++) { rr(100 + i * 230, 330, 200, 260, 10); fs('#fff'); } }
function smoke(x, y, t, k = 1) { X.save(); X.globalAlpha = .9 * k; for (let i = 0; i < 14; i++) { const ph = (t * .6 + i * .07) % 1; circ(x + Math.sin(i * 2.3 + t) * 140 * ph, y - ph * 900, 50 + ph * 120); X.fillStyle = `rgba(90,90,100,${(1 - ph) * .7})`; X.fill(); } X.restore(); }
function pan(x, y, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); X.beginPath(); X.ellipse(0, 0, 150, 34, 0, 0, Math.PI * 2); fs('#343a40'); rr(140, -12, 200, 24, 10); fs('#212529'); X.beginPath(); X.ellipse(0, -6, 110, 20, 0, 0, Math.PI * 2); fs('#1a1a1a', null); X.restore(); }
function alarmFlash(t, t0) { if (t < t0) return; if (Math.floor((t - t0) * 4) % 2 === 0) { X.fillStyle = 'rgba(230,57,70,.22)'; X.fillRect(0, 0, W, H); } }
function helmet(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); const hy = -812; X.beginPath(); X.arc(0, hy - 10, 118, Math.PI, 0); X.closePath(); fs('#e63946'); rr(-150, hy - 18, 300, 30, 12); fs('#c1121f'); rr(-26, hy - 120, 52, 70, 10); fs('#ffd23f'); X.restore(); }
// three option chips (A/B/C) for the guess format
function optionChips(t, t0, opts, hi = -1, y0 = 760) { opts.forEach((s, i) => { const tt = t0 + i * .5; if (t < tt) return; const k = back((t - tt) / .3); X.save(); X.translate(W / 2, y0 + i * 150); X.scale(k, k); const on = i === hi; rr(-420, -60, 840, 120, 60); fs(on ? '#ffd23f' : '#fff', INK, 7); circ(-350, 0, 44); fs(on ? INK : '#6a3df0', null); txt('ABC'[i], -350, 3, { font: '900 52px Inter', fill: '#fff' }); txt(s, 40, 3, { font: '800 50px Inter', fill: INK }); X.restore(); }); }
// ---- d1227 helpers ----
DEMO_INFO.autoprint = ['Instant order replies', 76];
DEMO_INFO.autophone = ['Instant repair updates', 76];
DEMO_INFO.autotutor = ['Instant booking replies', 76];
function printer(x, y, t, on = true) { X.save(); X.translate(x, y); rr(-200, -330, 400, 330, 24); fs('#adb5bd'); rr(-170, -300, 340, 70, 10); fs('#495057'); circ(130, -265, 14); fs(on ? '#80ed99' : '#555', INK, 3); rr(-150, -200, 300, 30, 6); fs('#343a40');
  rr(-130, -20, 260, 30, 4); fs('#6c757d');
  if (on) { for (let i = 0; i < 3; i++) { const k = (t * 1.6 + i / 3) % 1; X.save(); X.translate(-60 + k * 420, -180 - Math.sin(k * 3.1) * 260); X.rotate(k * 3 + i); rr(-55, -40, 110, 80, 4); fs('#fff', INK, 4); X.restore(); }
    for (let i = 0; i < 4; i++) { const a = -2.3 + i * .35, r = 240 + Math.sin(t * 30 + i) * 12; line(Math.cos(a) * r, -170 + Math.sin(a) * r, Math.cos(a) * (r + 50), -170 + Math.sin(a) * (r + 50), 6, '#ffd23f'); } }
  X.restore(); }
function printShop(t, on = true) { room('#fff3b0', 1180, '#b5838d', '#ab7a84', true); sign('Print Hub', 540, 180, 560, 110, '#e63946', '#fff'); printer(330, 1180, t, on); for (let i = 0; i < 3; i++) { rr(640 + i * 120, 600, 100, 140, 6); fs(['#ffafcc', '#bde0fe', '#caffbf'][i]); } }
// business card: name big, title small
function bizCard(x, y, s, name, title, r = -.05, hi = false) { X.save(); X.translate(x, y); X.rotate(r); X.scale(s, s); rr(-300, -170, 600, 340, 22); fs('#fff', INK, 7); rr(-300, -170, 40, 340, 0); X.fillStyle = '#e63946'; X.fillRect(-296, -166, 30, 332);
  if (hi) { rr(-210, -110, 430, 130, 20); X.fillStyle = 'rgba(255,210,63,.8)'; X.fill(); }
  txt(name, 10, -44, { font: '900 110px Inter', fill: INK }); txt(title, 10, 60, { font: '800 52px Inter', fill: '#6c757d' }); txt('sam@email.com', 10, 122, { font: '600 30px Inter', fill: '#999' }); X.restore(); }
function cardPile(x, y, n, t) { for (let i = 0; i < n; i++) { X.save(); X.translate(x + Math.sin(i * 2.1) * 60, y - i * 9); X.rotate(Math.sin(i * 1.3) * .15); rr(-150, -85, 300, 170, 10); fs('#fff', INK, 4); txt('SPAM', 0, -10, { font: '900 54px Inter', fill: INK }); X.restore(); } }
// phone repair
function phoneFlat(x, y, s, t, mode) { // mode: 'ring' | 'missed' | 'off'
  X.save(); X.translate(x, y); X.scale(s, s); if (mode === 'ring') X.rotate(Math.sin(t * 60) * .06);
  rr(-130, -240, 260, 480, 36); fs('#1d1d1f', INK, 6); rr(-112, -214, 224, 428, 22); fs(mode === 'off' ? '#2b2d42' : '#4361ee', null);
  for (const [a, b, c, d] of [[-100, -180, 60, 40], [60, 40, -20, 200], [-80, 120, 90, -60]]) line(a, b, c, d, 3, 'rgba(255,255,255,.7)');
  if (mode === 'ring') { txt('Fix Point', 0, -90, { font: '800 40px Inter', fill: '#fff' }); txt('calling...', 0, -40, { font: '600 30px Inter', fill: '#cfe4ff' }); circ(-60, 140, 36); fs('#e63946', null); circ(60, 140, 36); fs('#2ecc71', null);
    for (let i = 0; i < 3; i++) { const k = (t * 1.5 + i / 3) % 1; X.beginPath(); X.arc(0, 0, 160 + k * 150, -0.6, 0.6); X.lineWidth = 8; X.strokeStyle = `rgba(255,210,63,${1 - k})`; X.stroke(); X.beginPath(); X.arc(0, 0, 160 + k * 150, Math.PI - .6, Math.PI + .6); X.stroke(); } }
  if (mode === 'missed') { rr(-100, -120, 200, 150, 20); fs('#e63946', null); txt('20', 0, -60, { font: '900 74px Inter', fill: '#fff' }); txt('missed calls', 0, 0, { font: '800 26px Inter', fill: '#fff' }); txt('Fix Point', 0, 80, { font: '700 30px Inter', fill: '#fff' }); }
  X.restore(); }
function tag(x, y, s, label, r = .2) { X.save(); X.translate(x, y); X.rotate(r); X.scale(s, s); line(0, -40, 0, 0, 3); rr(-70, 0, 140, 76, 10); fs('#fff6bf', INK, 4); txt(label, 0, 38, { font: '900 40px Inter' }); X.restore(); }
function repairShop(t) { room('#e3f2fd', 1180, '#90a4ae', '#86999f', true); sign('Fix Point', 540, 180, 520, 110, '#1565c0', '#fff'); rr(-100, 980, 1280, 50, 8); fs('#6d4c41'); rr(-100, 1030, 1280, 150, 0); fs('#5d4037'); for (let i = 0; i < 4; i++) { rr(620 + i * 100, 420, 70, 130, 10); fs('#263238'); rr(628 + i * 100, 430, 54, 100, 6); fs(['#90caf9', '#a5d6a7', '#ffcc80', '#ce93d8'][i], null); } line(600, 570, 1040, 570, 8); }
function homeRoom(t) { room('#fde4cf', 1180, '#b08968', '#a47e5f'); windowBox(640, 330, 320, 320, '#bfe3f7'); rr(60, 1000, 460, 180, 30); fs('#457b9d'); rr(40, 940, 80, 240, 30); fs('#3b6c8c'); }
// tutoring
function tutorRoom(t) { room('#e8f5e9', 1180, '#a1887f', '#977d74', true); sign('Bright Minds', 540, 180, 580, 110, '#2e7d32', '#fff'); rr(600, 330, 420, 520, 10); fs('#8d6e63'); for (let r = 0; r < 3; r++) { line(600, 330 + (r + 1) * 170, 1020, 330 + (r + 1) * 170, 7); for (let i = 0; i < 6; i++) { rr(620 + i * 64, 330 + r * 170 + 40, 50, 128, 4); fs(['#e63946', '#457b9d', '#ffd23f', '#2a9d8f', '#f4a261', '#6d597a'][(i + r) % 6]); } } }
function momHome(t) { room('#fce4ec', 1180, '#bcaaa4', '#b29f99'); windowBox(620, 330, 340, 340, '#bfe3f7'); plant(940, 1180, .9); }
function kid(x, y, s, t, o = {}) { person({ coat: '#ffb703', kind: 'hoodie', hair: 'spiky', x, y, s, t, seed: 4, ...o }); }
function certificate(x, y, s, t) { X.save(); X.translate(x, y); X.rotate(-.08); X.scale(s, s); rr(-170, -120, 340, 240, 10); fs('#fffbe6', INK, 6); txt('MATHS', 0, -60, { font: '900 40px Inter', fill: '#2e7d32' }); txt('A+', 0, 30, { font: '900 110px Inter', fill: '#e63946' }); X.restore(); }
// haggle
function lamp(x, y, s, t, price) { X.save(); X.translate(x, y); X.scale(s, s); X.beginPath(); X.ellipse(0, 0, 110, 26, 0, 0, Math.PI * 2); fs('#b08968'); line(0, 0, 0, -330, 12); X.beginPath(); X.moveTo(-150, -320); X.lineTo(150, -320); X.lineTo(90, -520); X.lineTo(-90, -520); X.closePath(); fs('#ffd166', INK, 7);
  const g = .25 + .1 * Math.sin(t * 3); X.fillStyle = `rgba(255,230,140,${g})`; X.beginPath(); X.moveTo(-150, -320); X.lineTo(150, -320); X.lineTo(260, 0); X.lineTo(-260, 0); X.closePath(); X.fill();
  if (price) { X.save(); X.translate(150, -300); X.rotate(.25 + Math.sin(t * 4) * .05); line(0, -30, 0, 0, 3); rr(-80, 0, 160, 90, 12); fs('#fff', INK, 5); txt(price, 0, 46, { font: '900 52px Inter', fill: '#e63946' }); X.restore(); }
  X.restore(); }
function lampShop(t) { room('#f8edeb', 1180, '#a68a64', '#9c8059', true); sign('Lamp & Co.', 540, 180, 560, 110, '#6d597a', '#fff'); line(560, 560, 1040, 560, 8); for (let i = 0; i < 3; i++) { X.beginPath(); X.ellipse(640 + i * 150, 500, 40, 60, 0, 0, Math.PI * 2); fs(['#e07a5f', '#81b29a', '#3d405b'][i]); } rr(40, 1000, 470, 180, 10); fs('#8d6e63'); }
function bigPrice(t, t0, t1, s, old) { if (t < t0 || t > t1) return; const k = back((t - t0) / .3); X.save(); X.translate(W / 2, 300); X.scale(k, k); rr(-220, -90, 440, 180, 30); fs('#fff', INK, 8); txt(s, 0, 8, { font: '900 120px Inter', fill: '#e63946' }); if (old) { txt(old, -300, -40, { font: '900 64px Inter', fill: '#999' }); } X.restore(); }
// restaurant
function chair(x, y, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); line(-40, 0, -40, -110, 7); line(40, 0, 40, -110, 7); rr(-50, -120, 100, 20, 6); fs('#8d6e63'); line(-40, -120, -40, -230, 7); rr(-50, -240, 100, 30, 6); fs('#8d6e63'); X.restore(); }
function tTable(x, y, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); chair(-150, 0, .9); chair(150, 0, .9); rr(-120, -150, 240, 26, 8); fs('#fff', INK, 5); line(0, -124, 0, 0, 9); line(-50, 0, 50, 0, 7); rr(-12, -200, 24, 50, 6); fs('#c1121f'); X.restore(); }
function resto(t, closed = false) { room('#fff1e6', 760, '#ddbea9', '#d4b49f', true); sign('La Tavola', 540, 180, 540, 110, '#9d0208', '#fff');
  for (const [x, y] of [[200, 820], [540, 820], [880, 820]]) tTable(x, y, .9); for (const [x, y] of [[300, 1150], [780, 1150]]) tTable(x, y, 1);
  if (closed) { X.save(); X.translate(830, 420); X.rotate(.08); rr(-170, -70, 340, 140, 14); fs('#e63946', INK, 6); txt('KITCHEN', 0, -18, { font: '900 44px Inter', fill: '#fff' }); txt('CLOSED', 0, 34, { font: '900 44px Inter', fill: '#fff' }); X.restore(); } }
function hostStand(x, y) { rr(x - 110, y - 330, 220, 330, 12); fs('#5e3023'); rr(x - 130, y - 350, 260, 30, 8); fs('#3e1f16'); rr(x - 70, y - 390, 140, 50, 6); fs('#fff6bf', INK, 4); }
function tumbleweed(x, y, t, r = 70) { X.save(); X.translate(x, y - r); X.rotate(t * 6); for (let i = 0; i < 7; i++) { X.beginPath(); X.ellipse(0, 0, r, r * .45, i * .45, 0, Math.PI * 2); fs(null, '#a0522d', 5); } X.restore(); }
function cobweb(x, y, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); for (let i = 0; i < 5; i++) { const a = i / 4 * Math.PI / 2; line(0, 0, Math.cos(a) * 160, Math.sin(a) * 160, 3, '#888'); } for (let r = 40; r <= 160; r += 40) { X.beginPath(); for (let i = 0; i < 5; i++) { const a = i / 4 * Math.PI / 2; i ? X.lineTo(Math.cos(a) * r, Math.sin(a) * r) : X.moveTo(Math.cos(a) * r, Math.sin(a) * r); } X.lineWidth = 3; X.strokeStyle = '#888'; X.stroke(); } X.restore(); }
// ---------- d1229 (Tue 12-29 set) ----------
DEMO_INFO.autopaint = ['Instant booking replies', 76];
DEMO_INFO.autoring = ['Instant order replies', 76];
DEMO_INFO.autotravel = ['Instant enquiry replies', 76];
DEMO_INFO.autoballoon = ['Instant order replies', 76];
DEMO_INFO.autovenue = ['Instant enquiry replies', 76];
DEMO_INFO.autokitchen = ['Instant enquiry replies', 76];
// beard drawn over a person: head centre = (x, y - 812*s)
function beard(x, y, s, len, col = '#5a4632') { const hy = y - 812 * s; X.save(); X.translate(x, hy); X.scale(s, s); X.beginPath(); X.moveTo(-92, 20); X.quadraticCurveTo(-100, 60 + len * .5, -30, 80 + len); X.quadraticCurveTo(0, 100 + len * 1.1, 30, 80 + len); X.quadraticCurveTo(100, 60 + len * .5, 92, 20); X.quadraticCurveTo(60, 90, 0, 92); X.quadraticCurveTo(-60, 90, -92, 20); X.closePath(); fs(col, INK, 5); X.beginPath(); X.ellipse(0, 54, 20, 10, 0, 0, Math.PI * 2); fs('#3b0d0d', null); X.restore(); }
// painter's studio / paint shop
function paintShop(t, on = true) { room('#e9f5db', 1180, '#b08968', '#a47e5f'); sign('Brush & Co.', 540, 180, 560, 110, '#386641', '#fff'); for (let i = 0; i < 5; i++) { const c = ['#e63946', '#ffb703', '#219ebc', '#8ac926', '#ffafcc'][i]; rr(90 + i * 190, 1060, 120, 120, 10); fs('#adb5bd'); X.beginPath(); X.ellipse(150 + i * 190, 1060, 60, 16, 0, 0, Math.PI * 2); fs(c); } if (on) drill(820, 900, t); }
function drill(x, y, t) { X.save(); X.translate(x + Math.sin(t * 60) * 3, y); rr(-90, -40, 160, 80, 20); fs('#f77f00'); rr(-40, 30, 50, 110, 14); fs('#333'); line(70, 0, 150, 0, 10, '#9aa3ad'); X.restore(); for (let i = 0; i < 3; i++) { const k = ((t * 2 + i / 3) % 1); X.save(); X.globalAlpha = 1 - k; X.beginPath(); X.arc(x + 170, y, 30 + k * 70, -.6, .6); fs(null, INK, 5); X.restore(); } }
// kid's room: wall colour or beach mural (k 0..1 reveal)
function kidRoom(t, mural = 0) { room('#fdf0d5', 1180, '#b08968', '#a47e5f'); if (mural > 0) { X.save(); X.beginPath(); X.rect(-400, -400, (W + 800) * mural, 1580); X.clip(); X.fillStyle = '#8fd3ff'; X.fillRect(-400, -400, W + 800, 1100); X.fillStyle = '#1e88e5'; X.fillRect(-400, 700, W + 800, 220); X.beginPath(); for (let x = -400; x < W + 400; x += 60) X.arc(x + 30, 700, 30, Math.PI, 0); X.fillStyle = '#1e88e5'; X.fill(); X.fillStyle = '#f4d58d'; X.fillRect(-400, 920, W + 800, 260); circ(860, 230, 90); fs('#ffd23f'); line(160, 920, 190, 560, 16, '#8d5b3c'); for (let i = 0; i < 5; i++) { const a = -2.6 + i * .5; X.beginPath(); X.ellipse(190 + Math.cos(a) * 80, 560 + Math.sin(a) * 50, 90, 26, a, 0, Math.PI * 2); fs('#2a9d8f'); } const fx = 560 + Math.sin(t * 1.5) * 120; X.beginPath(); X.moveTo(fx - 50, 760); X.quadraticCurveTo(fx, 640, fx + 40, 600); X.quadraticCurveTo(fx + 30, 700, fx + 60, 760); X.closePath(); fs('#6c757d'); X.restore(); } rr(640, 1040, 380, 140, 20); fs('#4361ee'); rr(620, 980, 90, 200, 20); fs('#3a0ca3'); }
// jeweller
function jewelShop(t, on = true) { room('#f1e3f3', 1180, '#6d597a', '#665370', true); sign('Gold Line', 540, 180, 520, 110, '#9d6b00', '#fff'); rr(80, 1020, 920, 160, 12); fs('#bde0fe'); for (let i = 0; i < 6; i++) { circ(170 + i * 150, 1080, 26); fs(null, '#e9c46a', 9); } if (on) { const x = 840, y = 880; circ(x, y, 70); fs('#adb5bd'); circ(x, y, 46 + Math.sin(t * 50) * 3); fs('#dee2e6', INK, 4); line(x, y, x + Math.cos(t * 40) * 40, y + Math.sin(t * 40) * 40, 5); for (let i = 0; i < 3; i++) { const k = ((t * 2 + i / 3) % 1); X.save(); X.globalAlpha = 1 - k; X.beginPath(); X.arc(x - 90, y, 30 + k * 70, Math.PI - .6, Math.PI + .6); fs(null, INK, 5); X.restore(); } } }
function ringBox(x, y, s, text, open = 1) { X.save(); X.translate(x, y); X.scale(s, s); rr(-200, -40, 400, 200, 24); fs('#9d0208'); X.save(); X.translate(0, -40); X.rotate(-open * .9); rr(-200, -150, 400, 150, 24); fs('#b5172a'); X.restore(); rr(-160, -20, 320, 120, 20); fs('#2b2d42', null); X.beginPath(); X.ellipse(0, 30, 120, 90, 0, 0, Math.PI * 2); fs(null, '#e9c46a', 26); X.beginPath(); X.ellipse(0, 30, 120, 90, 0, 0, Math.PI * 2); fs(null, INK, 4); if (text) { X.save(); X.beginPath(); X.ellipse(0, 30, 108, 78, 0, Math.PI * .1, Math.PI * .9); X.restore(); } X.restore(); }
function homeNight(t) { room('#3d405b', 1180, '#6d597a', '#665370'); windowBox(640, 300, 340, 340, '#14213d'); circ(880, 400, 36); fs('#fff6bf', null); table(300, 1060, 420, '#9d0208'); candle(240, 1060, 90, t); candle(360, 1060, 70, t); }
// travel agency + beach
function agency(t) { room('#e0fbfc', 1180, '#98c1d9', '#8fb8d0', true); sign('Sunny Trips', 540, 180, 580, 110, '#ee6c4d', '#fff'); rr(80, 300, 330, 230, 10); fs('#fff'); X.fillStyle = '#48cae4'; X.fillRect(95, 315, 300, 140); X.fillStyle = '#f4d58d'; X.fillRect(95, 455, 300, 60); line(150, 515, 170, 380, 8, '#8d5b3c'); txt('MALDIVES', 245, 350, { font: '900 34px Inter', fill: '#fff', stroke: INK, sw: 6 }); desk(760, 1180); }
function beach(t) { X.fillStyle = '#8fd3ff'; X.fillRect(-400, -400, W + 800, 1300); circ(860, 260, 90); fs('#ffd23f'); X.fillStyle = '#1e88e5'; X.fillRect(-400, 820, W + 800, 280); X.fillStyle = '#f4d58d'; X.fillRect(-400, 1100, W + 800, 900); line(-400, 1100, W + 400, 1100, 5); for (let i = 0; i < 4; i++) { const x = ((i * 300 + t * 40) % 1400) - 200; X.beginPath(); X.arc(x, 900, 50, Math.PI * 1.1, Math.PI * 1.9); fs(null, '#fff', 6); } line(120, 1120, 160, 640, 18, '#8d5b3c'); for (let i = 0; i < 5; i++) { const a = -2.6 + i * .5 + Math.sin(t * 2) * .05; X.beginPath(); X.ellipse(160 + Math.cos(a) * 90, 640 + Math.sin(a) * 55, 100, 28, a, 0, Math.PI * 2); fs('#2a9d8f'); } }
function lounger(x, y, col = '#e76f51') { X.beginPath(); X.moveTo(x - 220, y - 60); X.lineTo(x + 120, y - 60); X.lineTo(x + 220, y - 200); X.lineTo(x + 250, y - 180); X.lineTo(x + 150, y - 40); X.lineTo(x - 220, y - 40); X.closePath(); fs(col); line(x - 200, y - 40, x - 200, y, 8); line(x + 120, y - 40, x + 120, y, 8); }
function sitting(o, x, y) { // person reclining: rotate a bit back
  X.save(); X.translate(x, y); X.rotate(-.5); person({ ...o, x: 0, y: 0, bob: false }); X.restore(); }
// shoe shop
function shoeShop(t, dust = 0) { room('#fff3e0', 1180, '#bc6c25', '#b06420', true); sign('Step Up Shoes', 540, 180, 620, 110, '#283618', '#fff'); for (let r = 0; r < 3; r++) { line(80, 420 + r * 170, 460, 420 + r * 170, 8); for (let i = 0; i < 3; i++) { const c = ['#e63946', '#457b9d', '#ffb703', '#2a9d8f', '#6d597a', '#f4a261'][(r * 3 + i) % 6]; X.beginPath(); X.moveTo(100 + i * 125, 418 + r * 170); X.lineTo(100 + i * 125, 360 + r * 170); X.quadraticCurveTo(140 + i * 125, 360 + r * 170, 150 + i * 125, 390 + r * 170); X.lineTo(200 + i * 125, 400 + r * 170); X.quadraticCurveTo(212 + i * 125, 418 + r * 170, 200 + i * 125, 418 + r * 170); X.closePath(); fs(c, INK, 4); } } rr(620, 340, 360, 560, 8); fs('#bfe3f7'); line(800, 340, 800, 900, 6); txt('OPEN', 800, 300, { font: '900 40px Inter', fill: '#2a9d8f' }); if (dust > 0) { X.save(); X.globalAlpha = dust; cobweb(80, 260, 1.2); cobweb(1000, 300, 1); X.restore(); } }
function shoe(x, y, s, col = '#e63946') { X.save(); X.translate(x, y); X.scale(s, s); X.beginPath(); X.moveTo(-80, 0); X.lineTo(-80, -90); X.quadraticCurveTo(-20, -90, -10, -50); X.lineTo(70, -36); X.quadraticCurveTo(96, 0, 70, 0); X.closePath(); fs(col, INK, 6); line(-80, -8, 80, -8, 8, '#fff'); X.restore(); }
// café counter for the "would you go back" reel
function newCafe(t) { room('#f6e7d8', 1180, '#7f5539', '#774f33', true); sign('Bean There', 540, 180, 560, 110, '#7f5539', '#fff'); rr(80, 300, 300, 200, 12); fs('#2b2d42'); txt('MENU', 230, 340, { font: '900 40px Inter', fill: '#fff' }); txt('see Instagram', 230, 410, { font: '700 30px Inter', fill: '#ffd23f' }); txt('@beanthere', 230, 455, { font: '700 28px Inter', fill: '#ccc' }); counterTop(1040, '#9c6644'); rr(720, 900, 140, 140, 14); fs('#adb5bd'); }
function cookie(x, y, s = 1) { circ(x, y, 60 * s); fs('#d4a373', INK, 5); for (const [dx, dy] of [[-20, -15], [18, -22], [5, 15], [-25, 22], [28, 12]]) { circ(x + dx * s, y + dy * s, 8 * s); fs('#5c3d2e', null); } }
function igOld(x, y, s, t) { X.save(); X.translate(x, y); X.scale(s, s); rr(-260, -440, 520, 880, 50); fs('#1b1b1f'); rr(-240, -420, 480, 840, 36); fs('#fff', null); circ(-150, -300, 60); fs('#d4a373', INK, 4); txt('beanthere', 20, -320, { font: '800 36px Inter', align: 'left', fill: INK }); txt('3 posts', 20, -270, { font: '600 30px Inter', align: 'left', fill: '#666' }); for (let i = 0; i < 3; i++) { rr(-220 + i * 150, -180, 140, 140, 4); fs(['#ccd5ae', '#e9edc9', '#faedcd'][i], null); } txt('Posted in 2019', 0, 60, { font: '900 50px Inter', fill: '#e63946' }); X.restore(); }
// ---------- d1230 (Wed 12-30 set) ----------
function heliumTank(x, y, t, on = true) { rr(x - 50, y - 300, 100, 300, 40); fs('#adb5bd'); rr(x - 20, y - 340, 40, 50, 6); fs('#6c757d'); if (on) for (let i = 0; i < 3; i++) { const k = ((t * 2 + i / 3) % 1); X.save(); X.globalAlpha = 1 - k; X.beginPath(); X.arc(x + 40, y - 330, 30 + k * 70, -1.2, .2); fs(null, INK, 5); X.restore(); } }
function balloon(x, y, r, col, t, ph = 0) { const bx = x + Math.sin(t * 1.6 + ph) * 8; X.beginPath(); X.moveTo(bx, y + r); X.quadraticCurveTo(bx - 20, y + r + 80, bx + 6, y + r + 170); fs(null, INK, 3); X.beginPath(); X.ellipse(bx, y, r * .85, r, 0, 0, Math.PI * 2); fs(col, INK, 5); X.beginPath(); X.ellipse(bx - r * .3, y - r * .35, r * .15, r * .25, -.4, 0, Math.PI * 2); fs('rgba(255,255,255,.6)', null); }
function partyShop(t, on = true) { room('#fff0f3', 1180, '#c9ada7', '#bea39c', true); sign('Pop Party', 540, 180, 520, 110, '#ff006e', '#fff'); const cs = ['#ff006e', '#3a86ff', '#ffbe0b', '#8338ec', '#fb5607']; for (let i = 0; i < 7; i++) balloon(120 + i * 75, 420 + (i % 2) * 70, 50, cs[i % 5], t, i); heliumTank(860, 1180, t, on); }
function bigDigit(d, x, y, s, t, col = '#ffbe0b') { X.save(); X.translate(x, y + Math.sin(t * 1.5 + x) * 10); X.scale(s, s); txt(d, 0, 0, { font: '900 420px Inter', fill: col, stroke: INK, sw: 14 }); X.restore(); }
function party(t, fifty = true) { room('#caf0f8', 1180, '#b08968', '#a47e5f'); bunting(250, t); if (fifty) { bigDigit('5', 380, 640, 1, t); bigDigit('0', 700, 640, 1, t); rr(170, 920, 740, 110, 20); fs('#fff'); txt('HAPPY 50TH!', 540, 978, { font: '900 78px Inter', fill: '#9d0208' }); } else { bigDigit('5', 540, 640, 1, t, '#3a86ff'); } }
function showroom(t) { room('#f8f9fa', 1180, '#adb5bd', '#a4acb4', true); sign('Kitchen Hub', 540, 180, 560, 110, '#1d3557', '#fff'); rr(560, 700, 460, 480, 8); fs('#e9ecef'); rr(560, 700, 460, 60, 4); fs('#495057'); for (let i = 0; i < 3; i++) { rr(580 + i * 150, 790, 130, 170, 6); fs('#ffffff'); circ(700 + i * 150 - 10, 870, 6); fs(INK, null); } rr(600, 400, 380, 220, 6); fs('#dee2e6'); }
function mosqueStreet(t, lost = 0) { X.fillStyle = '#ffe8cc'; X.fillRect(-400, -400, W + 800, 1600); X.fillStyle = '#e9c46a'; X.beginPath(); X.arc(540, 640, 170, Math.PI, 0); X.fill(); X.fillRect(370, 640, 340, 540); fs(null, null); rr(160, 360, 60, 820, 6); fs('#e9c46a'); X.beginPath(); X.moveTo(150, 360); X.lineTo(190, 270); X.lineTo(230, 360); X.closePath(); fs('#e9c46a'); rr(860, 360, 60, 820, 6); fs('#e9c46a'); X.beginPath(); X.moveTo(850, 360); X.lineTo(890, 270); X.lineTo(930, 360); X.closePath(); fs('#e9c46a'); floor(1180, '#adb5bd', '#a4acb4'); }
function closedShop(x, t) { rr(x - 200, 600, 400, 580, 8); fs('#ced4da'); rr(x - 220, 560, 440, 100, 10); fs('#6c757d'); txt('SHAWARMA', x, 612, { font: '900 52px Inter', fill: '#dee2e6' }); for (let i = 0; i < 8; i++) line(x - 180, 700 + i * 55, x + 180, 700 + i * 55, 5, '#adb5bd'); rr(x - 120, 820, 240, 90, 6); fs('#fff'); txt('CLOSED', x, 868, { font: '900 48px Inter', fill: '#e63946' }); cobweb(x - 190, 680, .9); }
function hallOffice(t) { room('#fdf0d5', 1180, '#c9ada7', '#bea39c', true); sign('Grand Hall', 540, 180, 520, 110, '#b5838d', '#fff'); rr(620, 330, 360, 260, 10); fs('#fff'); txt('DECEMBER', 800, 370, { font: '900 34px Inter', fill: '#b5838d' }); for (let i = 0; i < 4; i++) for (let j = 0; j < 7; j++) { const n = i * 7 + j + 1; txt(String(n), 650 + j * 50, 420 + i * 44, { font: '700 26px Inter', fill: n === 14 ? '#2a9d8f' : '#555' }); } desk(760, 1180); }
function chatHi(msgs, t, name = 'Customer') { return screenChat(name, msgs, t); }
function igProfile(t, t0, marks) { // made-up bakery profile with numbered mistake circles
  X.fillStyle = '#fef6e4'; X.fillRect(0, 0, W, H); const k = eout((t - t0) / .35); X.save(); X.translate(0, (1 - k) * 200);
  phone(540, 1010, 760, 1420, (w, h) => { X.fillStyle = '#fff'; X.fillRect(0, 0, w, h);
    txt('sweetcrumbs.bakery', 40, 120, { font: '800 38px Inter', align: 'left', fill: INK }); circ(120, 260, 80); fs('#f4a261', INK, 4); txt('SC', 120, 266, { font: '900 52px Inter', fill: '#fff' });
    txt('12 posts', 260, 230, { font: '700 30px Inter', align: 'left', fill: INK }); txt('140 followers', 260, 280, { font: '700 30px Inter', align: 'left', fill: INK });
    txt('Sweet Crumbs Bakery', 40, 400, { font: '800 44px Inter', align: 'left', fill: INK });
    txt('DM for price', 40, 490, { font: '700 42px Inter', align: 'left', fill: '#333' }); txt('Open: sometimes', 40, 560, { font: '700 42px Inter', align: 'left', fill: '#333' }); txt('Call me!', 40, 630, { font: '700 42px Inter', align: 'left', fill: '#333' });
    txt('linkk.bio/sweetcrumbz', 40, 700, { font: '700 38px Inter', align: 'left', fill: '#1c64f2' });
    for (let i = 0; i < 6; i++) { const cx = 4 + (i % 3) * 240, cy = 790 + Math.floor(i / 3) * 236; rr(cx, cy, 232, 230, 2); fs(['#ffe5d9', '#fcd5ce', '#f8edeb', '#fae1dd', '#e8e8e4', '#d8e2dc'][i], null); circ(cx + 113, cy + 120, 55); fs(['#f4a261', '#e76f51', '#e9c46a', '#f4a261', '#e9c46a', '#e76f51'][i], INK, 4); }
    txt('Last post: March 2021', w / 2, 1300, { font: '800 44px Inter', fill: '#888' }); }, t);
  X.restore();
  // mistake marks: [x, y, w, h, n, t]
  for (const [x, y, w, h, n, tm] of marks) { if (t < tm) continue; const kk = back((t - tm) / .3); X.save(); X.translate(x, y); X.scale(kk, kk); X.beginPath(); X.ellipse(0, 0, w / 2, h / 2, -.05, 0, Math.PI * 2); fs(null, '#e63946', 9); X.restore(); X.save(); X.translate(x + w / 2 + 10, y - h / 2); X.scale(kk, kk); circ(0, 0, 38); fs('#e63946', '#fff', 5); txt(String(n), 0, 3, { font: '900 44px Inter', fill: '#fff' }); X.restore(); }
}
function bigChat(msgs, t, seen) { return (w, h) => { X.fillStyle = '#f4f6fa'; X.fillRect(0, 0, w, h); X.fillStyle = '#fff'; X.fillRect(0, 0, w, 190); line(0, 190, w, 190, 3, '#ddd'); circ(100, 120, 48); fs('#ffd166', INK, 4); txt('Customer', 170, 122, { font: '800 44px Inter', fill: INK, align: 'left' }); let yy = 250;
  for (const [me, s, t0] of msgs) { if (t < t0) continue; const k = back((t - t0) / .25); X.font = '700 54px Inter'; const words = s.split(' '); const rows = ['']; for (const wd of words) { const tr = (rows[rows.length - 1] + ' ' + wd).trim(); if (X.measureText(tr).width > w - 230 && rows[rows.length - 1]) rows.push(wd); else rows[rows.length - 1] = tr; } const tw = Math.max(...rows.map(r => X.measureText(r).width)) + 70, th = rows.length * 66 + 40;
    X.save(); X.translate(me ? w - 30 : 30, yy); X.scale(k, k); rr(me ? -tw : 0, 0, tw, th, 34); fs(me ? '#2b7cf0' : '#e4e6eb', null); rows.forEach((r, i) => txt(r, me ? -tw + 35 : 35, 52 + i * 66, { font: '700 54px Inter', fill: me ? '#fff' : INK, align: 'left' })); X.restore(); yy += th + 28; }
  if (seen) txt('Seen ✓', w - 40, yy + 20, { font: '700 38px Inter', fill: '#888', align: 'right' }); }; }
// ---- d1231 (New Year's Eve) ----
DEMO_INFO.autoresto = ['Instant booking replies', 76];
DEMO_INFO.autohotel = ['Instant booking replies', 76];
DEMO_INFO.autowash = ['Instant booking replies', 76];
function fwBurst(x, y, t, ph = 0, col = '#ffd23f', r = 170, per = 1.7) {
  const p = ((t + ph) % per) / per; if (p < .22) { const ry = y + 600 * (1 - p / .22); line(x, ry, x, ry + 60, 6, col); return; }
  const k = eout((p - .22) / .5), a = 1 - clamp((p - .55) / .45); X.save(); X.globalAlpha = a;
  for (let i = 0; i < 14; i++) { const an = i / 14 * Math.PI * 2 + ph; const r1 = r * k * .35, r2 = r * k; line(x + Math.cos(an) * r1, y + Math.sin(an) * r1 + k * k * 30, x + Math.cos(an) * r2, y + Math.sin(an) * r2 + k * k * 50, 7, col); circ(x + Math.cos(an) * r2, y + Math.sin(an) * r2 + k * k * 50, 9); fs('#fff', null); }
  X.restore();
}
function fireworks(t, n = 5, y0 = 300, on = true) { if (!on) return; const cs = ['#ffd23f', '#ff006e', '#3a86ff', '#06d6a0', '#fb5607', '#c77dff']; for (let i = 0; i < n; i++) fwBurst(140 + (i * 233) % 820, y0 + (i * 97) % 260, t, i * .53, cs[i % cs.length], 150 + (i % 3) * 40, 1.5 + (i % 3) * .3); }
function nightSky(t, stars = true) { const g = X.createLinearGradient(0, 0, 0, 1200); g.addColorStop(0, '#0b1026'); g.addColorStop(1, '#2b2d5c'); X.fillStyle = g; X.fillRect(-400, -400, W + 800, 1600); if (stars) for (let i = 0; i < 30; i++) { circ(-200 + (i * 173) % 1500, 60 + (i * 89) % 700, 3 + (i % 3)); fs(`rgba(255,255,255,${.5 + .5 * Math.sin(t * 3 + i)})`, null); } }
function skyline(y = 1180, col = '#1a1c3d') { X.fillStyle = col; const b = [[-300, 520], [-150, 380], [0, 600], [140, 450], [260, 760], [380, 420], [520, 900], [640, 500], [760, 650], [900, 380], [1020, 560], [1160, 470], [1300, 600]]; for (const [x, h] of b) { X.fillRect(x, y - h, 130, h + 400); for (let j = 0; j < h / 70 - 1; j++) for (let i = 0; i < 3; i++) if ((x + j * 7 + i * 3) % 4) { X.fillStyle = '#ffd56b'; X.fillRect(x + 20 + i * 36, y - h + 30 + j * 70, 18, 26); X.fillStyle = col; } } }
function partyHat(x, y, s, col = '#ff006e') { const hy = y - 812 * s; X.save(); X.translate(x, hy - 92 * s); X.scale(s, s); X.beginPath(); X.moveTo(-60, 0); X.lineTo(0, -150); X.lineTo(60, 0); X.closePath(); fs(col, INK, 5); line(-30, -70, 30, -50, 5, '#ffd23f'); circ(0, -155, 16); fs('#ffd23f', INK, 4); X.restore(); }
function chefHat(x, y, s) { const hy = y - 812 * s; X.save(); X.translate(x, hy - 80 * s); X.scale(s, s); rr(-70, -60, 140, 60, 8); fs('#fff', INK, 5); for (const [dx, dy] of [[-45, -80], [0, -100], [45, -80]]) { circ(dx, dy, 48); fs('#fff', INK, 5); } rr(-68, -64, 136, 30, 4); fs('#fff', null); X.restore(); }
function plate(x, y, s = 1) { X.beginPath(); X.ellipse(x, y, 52 * s, 16 * s, 0, 0, Math.PI * 2); fs('#fff', INK, 4); }
function longTable(t, x0, n, y = 1250) { for (let i = 0; i < n; i++) chair(x0 + 60 + i * 150, y - 40, .9); rr(x0, y - 190, n * 150 + 20, 34, 8); fs('#fff', INK, 6); for (let i = 0; i < n; i++) { plate(x0 + 85 + i * 150, y - 196, .8); const hx = x0 + 85 + i * 150; X.beginPath(); X.moveTo(hx - 22, y - 200); X.lineTo(hx, y - 260); X.lineTo(hx + 22, y - 200); X.closePath(); fs(['#ff006e', '#3a86ff', '#ffd23f', '#06d6a0'][i % 4], INK, 3); } rr(x0 + 10, y - 156, n * 150, 120, 4); fs('#e63946', INK, 5); for (let i = 0; i < n; i += 2) line(x0 + 40 + i * 150, y - 156, x0 + 40 + i * 150, y - 36, 3, '#c1121f'); }
function nyeResto(t) { room('#2d1e2f', 1250, '#5c3c3c', '#523434', true); sign('La Tavola', 540, 160, 540, 110, '#9d0208', '#fff'); for (let i = 0; i < 12; i++) { circ(60 + i * 90, 300 + Math.sin(i) * 20, 12); fs(['#ffd23f', '#ff006e', '#3a86ff'][i % 3], null); } line(0, 300, W, 300, 3, '#888'); rr(760, 360, 260, 180, 12); fs('#fff6bf', INK, 5); txt("NEW YEAR'S", 890, 425, { font: '900 34px Inter', fill: '#9d0208' }); txt('EVE PARTY', 890, 480, { font: '900 34px Inter', fill: '#9d0208' }); }
function speaker(x, y, t, s = 1) { const k = 1 + .06 * Math.abs(Math.sin(t * 16)); X.save(); X.translate(x, y); X.scale(s, s); rr(-90, -300, 180, 300, 16); fs('#222'); circ(0, -200, 50 * k); fs('#444', '#000', 6); circ(0, -80, 32 * k); fs('#444', '#000', 5); for (let i = 0; i < 3; i++) { X.beginPath(); X.arc(0, -200, 80 + i * 30 + (t * 120 % 30), -.6, .6); fs(null, 'rgba(255,210,63,.7)', 5); } X.restore(); }
function noteFly(t, x, y) { for (let i = 0; i < 4; i++) { const p = (t * .8 + i * .25) % 1; txt('♪', x + Math.sin(i * 2 + t * 3) * 60 + i * 30, y - p * 400, { font: `900 ${60 + i * 8}px Inter`, fill: `rgba(255,210,63,${1 - p})` }); } }
function lobby(t) { room('#e8f1ef', 1180, '#b8a07e', '#ad9573', true); sign('Palm View Hotel', 540, 180, 620, 110, '#1d6f5f', '#fff'); for (let i = 0; i < 3; i++) { rr(700 + i * 90, 330, 70, 90, 8); fs('#d9c9a3', INK, 4); circ(735 + i * 90, 360, 10); fs('#c9a227', INK, 3); } plant(150, 1180); rr(260, 900, 560, 280, 16); fs('#5e3023'); rr(240, 880, 600, 40, 10); fs('#3e1f16'); circ(760, 860, 22); fs('#ffd23f', INK, 4); }
function brickWall(x, y, w, h) { X.save(); rr(x, y, w, h, 4); X.clip(); X.fillStyle = '#a14a3a'; X.fillRect(x, y, w, h); for (let j = 0; j * 40 < h; j++) { line(x, y + j * 40, x + w, y + j * 40, 4, '#7d3529'); for (let i = 0; i * 90 < w + 90; i++) line(x + i * 90 + (j % 2) * 45, y + j * 40, x + i * 90 + (j % 2) * 45, y + j * 40 + 40, 4, '#7d3529'); } X.restore(); }
function hotelRoom(t, curtains = 1) { room('#3d405b', 1180, '#6d597a', '#665370'); const wx = 250, wy = 280, ww = 580, wh = 560; brickWall(wx, wy, ww, wh); rr(wx, wy, ww, wh, 6); fs(null, INK, 9); rr(wx + 200, wy + 330, 180, 120, 8); fs('#9aa3ad', INK, 5); for (let i = 0; i < 4; i++) line(wx + 215, wy + 350 + i * 25, wx + 365, wy + 350 + i * 25, 4, '#666'); const c = curtains * ww * .5; rr(wx - 30, wy - 30, c + 30, wh + 60, 10); fs('#c1121f', INK, 5); rr(wx + ww - c, wy - 30, c + 30, wh + 60, 10); fs('#c1121f', INK, 5); rr(wx - 60, wy - 50, ww + 120, 26, 10); fs('#8d6e63'); bed(540, 1110, 820); }
function gapView(t) { X.fillStyle = '#2b2d5c'; X.fillRect(-400, -400, W + 800, 3000); nightSky(t); fwBurst(540, 420, t, .3, '#ffd23f', 140, 1.6); X.fillStyle = '#a14a3a'; X.fillRect(-400, -400, 820, 2400); X.fillRect(660, -400, 820, 2400); brickWall(-400, -400, 820, 2400); brickWall(660, -400, 820, 2400); }
function washBay(t, night = false) { room(night ? '#24304a' : '#d7eef7', 1180, '#9aa3ad', '#8f98a2'); sign('Shine Car Wash', 540, 170, 620, 110, '#0077b6', '#fff'); for (let i = 0; i < 6; i++) { rr(80 + i * 160, 300, 110, 30, 8); fs('#48cae4'); } }
function foam(x, y, r, t, n = 10, ph = 0) { for (let i = 0; i < n; i++) { const a = i * 2.4 + ph, rr2 = r * (.3 + .7 * ((i * 37) % 10) / 10); circ(x + Math.cos(a) * r * .9, y + Math.sin(a) * r * .5 + Math.sin(t * 3 + i) * 4, rr2 * .6 + 20); fs('#fff', '#bde0fe', 4); } }
function sprayGun(x, y, t, dir = 1, on = true) { line(x, y, x + dir * 90, y - 40, 12, '#333'); if (!on) return; for (let i = 0; i < 9; i++) { const p = (t * 3 + i / 9) % 1; circ(x + dir * (90 + p * 300), y - 40 + (Math.random() - .5) * 0 + Math.sin(i * 3) * p * 60, 8 + p * 12); fs(`rgba(130,200,255,${1 - p})`, null); } }
function duck(x, y, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); X.beginPath(); X.ellipse(0, 0, 60, 40, 0, 0, Math.PI * 2); fs('#ffd23f', INK, 5); circ(40, -40, 30); fs('#ffd23f', INK, 5); X.beginPath(); X.moveTo(65, -42); X.lineTo(95, -34); X.lineTo(65, -26); X.closePath(); fs('#fb8500', INK, 3); circ(48, -48, 5); fs(INK, null); X.restore(); }
function nyeHome(t, fw = true) { nightSky(t); fireworks(t, 6, 260, fw); skyline(1000); X.fillStyle = '#3a3f5c'; X.fillRect(-400, 1180, W + 800, 900); rr(-100, 1120, W + 200, 70, 10); fs('#5c6185'); for (let i = 0; i < 12; i++) line(-60 + i * 110, 1120, -60 + i * 110, 960, 8, '#8d93b8'); line(-100, 960, W + 100, 960, 10, '#8d93b8'); }
function clock2(x, y, r, label, hh, mm) { clock(x, y, r, 0, hh, mm); txt(label, x, y + r + 40, { font: '900 34px Inter', fill: INK }); }
