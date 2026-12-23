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
  if (t > T0 + 2.4) { const i = Math.floor((t - T0 - 2.4) / .45) % 3; X.save(); X.globalAlpha = .9; rr(W / 2 - 385, 860 + i * 120 - 58, 770, 116, 58); X.lineWidth = 8; X.strokeStyle = '#ffd23f'; X.stroke(); X.restore(); }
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
