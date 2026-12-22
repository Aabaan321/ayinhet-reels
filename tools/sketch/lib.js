// Stick-figure "sketch" cartoon kit (Ayinhet reels, 12-21). Canvas 1080x1920, window.render(t).
const C = document.getElementById('c'), X = C.getContext('2d'), W = 1080, H = 1920, FPS = 30;
const INK = '#1d1d1f', LW = 7;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const ease = k => { k = clamp(k); return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
const eout = k => 1 - Math.pow(1 - clamp(k), 3);
const back = k => { k = clamp(k); const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); };
const ramp = (t, a, b) => clamp((t - a) / (b - a));
let TLX = null;
function L(id) { return TLX.lines.find(l => l.id === id); }
const S = id => L(id).start, E = id => L(id).end;
function env(who, t) { const e = TLX.env[who]; if (!e) return 0; const f = Math.round(t * FPS); return e[f] || 0; }
function talking(who, t) { return TLX.lines.some(l => l.who === who && t >= l.start && t <= l.end); }

// ---------- primitives ----------
function P(fn) { X.beginPath(); fn(); }
function fs(fill, stroke = INK, lw = LW) { if (fill) { X.fillStyle = fill; X.fill(); } if (stroke) { X.lineWidth = lw; X.strokeStyle = stroke; X.lineJoin = 'round'; X.lineCap = 'round'; X.stroke(); } }
function rr(x, y, w, h, r) { X.beginPath(); X.roundRect(x, y, w, h, r); }
function circ(x, y, r) { X.beginPath(); X.arc(x, y, r, 0, Math.PI * 2); }
function line(x1, y1, x2, y2, w = LW, c = INK) { X.beginPath(); X.moveTo(x1, y1); X.lineTo(x2, y2); X.lineWidth = w; X.strokeStyle = c; X.lineCap = 'round'; X.stroke(); }
function txt(s, x, y, o = {}) {
  X.save(); X.font = o.font || '800 60px Inter'; X.textAlign = o.align || 'center'; X.textBaseline = o.base || 'middle';
  if (o.rot) { X.translate(x, y); X.rotate(o.rot); x = 0; y = 0; }
  if (o.stroke) { X.lineWidth = o.sw || 12; X.strokeStyle = o.stroke; X.lineJoin = 'round'; X.strokeText(s, x, y); }
  X.fillStyle = o.fill || INK; X.fillText(s, x, y); X.restore();
}
function shade(hex, k) { // k<0 darker, k>0 lighter
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const f = v => Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k);
  return '#' + [f(r), f(g), f(b)].map(v => v.toString(16).padStart(2, '0')).join('');
}

// ---------- person ----------
// o: x,y(feet),s, coat, kind(hoodie|coat|suit|apron|dress|overalls|robe), hat(cap|beanie|none), hatColor, hair(none|bun|long|slick|short), hairColor,
// m(mouth 0..1), ex(n|happy|shock|angry|sad|smug|sus|worried), look[dx,dy], armL/armR ('down'|'phone'|'point'|'up'|'hold'|'wave'|'hip'|'knock' or {x,y} rel), itemR/itemL, glasses, flip, walk(phase), t
function person(o) {
  const s = o.s || 1, x = o.x, y = o.y, f = o.flip ? -1 : 1;
  X.save(); X.translate(x, y); X.scale(s, s);
  const t = o.t || 0, bob = o.bob === false ? 0 : Math.sin(t * 2.2 + (o.seed || 0)) * 3;
  const top = -720 + bob, bot = -205, hy = top - 92, hr = 105;
  const walk = o.walk != null ? o.walk : null;
  // legs
  const lp = walk != null ? Math.sin(walk) * 34 : 0;
  const legs = o.kind === 'dress' ? 26 : 40;
  line(-legs, bot - 10, -legs - 6 + lp, 0, 7); line(legs, bot - 10, legs + 6 - lp, 0, 7);
  X.fillStyle = INK; X.beginPath(); X.ellipse(-legs - 14 + lp, -2, 20, 8, 0, 0, Math.PI * 2); X.fill();
  X.beginPath(); X.ellipse(legs + 14 - lp, -2, 20, 8, 0, 0, Math.PI * 2); X.fill();
  // arms behind? draw arms after body, but 'down' arms behind coat sides look fine in front
  const coat = o.coat || '#2b2b2b';
  const wTop = 100, wBot = o.kind === 'dress' ? 185 : (o.kind === 'suit' ? 150 : 168);
  // long hair behind
  if (o.hair === 'long') { X.beginPath(); X.moveTo(-hr - 6, hy - 10); X.quadraticCurveTo(-hr - 30, hy + 140, -hr + 10, top + 120); X.lineTo(hr - 10, top + 120); X.quadraticCurveTo(hr + 30, hy + 140, hr + 6, hy - 10); X.closePath(); fs(o.hairColor || '#3a2a20'); }
  // body
  X.beginPath(); X.moveTo(-wTop, top + 46); X.quadraticCurveTo(-wTop + 6, top - 4, 0, top - 6); X.quadraticCurveTo(wTop - 6, top - 4, wTop, top + 46);
  X.quadraticCurveTo(wBot - 10, (top + bot) / 2, wBot, bot - 14); X.quadraticCurveTo(wBot, bot, wBot - 16, bot); X.lineTo(-wBot + 16, bot); X.quadraticCurveTo(-wBot, bot, -wBot, bot - 14);
  X.quadraticCurveTo(-wBot + 10, (top + bot) / 2, -wTop, top + 46); X.closePath(); fs(coat);
  // body details
  X.save(); X.clip();
  X.fillStyle = 'rgba(0,0,0,.10)'; X.fillRect(wTop * .25, top - 10, 400, 900);
  if (o.kind === 'hoodie') {
    line(-22, top + 20, -26, top + 150, 5, '#f4f4f4'); line(22, top + 20, 26, top + 150, 5, '#f4f4f4');
    rr(-70, bot - 150, 140, 70, 18); fs(null, shade(coat, -.35), 5);
  } else if (o.kind === 'apron' || o.kind === 'overalls') {
    const ap = o.apron || '#f7f7f7';
    X.beginPath(); X.moveTo(-70, top + 60); X.lineTo(70, top + 60); X.lineTo(110, bot); X.lineTo(-110, bot); X.closePath(); fs(ap, INK, 5);
    rr(-36, top + 280, 72, 56, 8); fs(shade(ap, -.08), INK, 4);
    if (o.kind === 'overalls') { line(-60, top + 6, -55, top + 60, 10, shade(ap, -.2)); line(60, top + 6, 55, top + 60, 10, shade(ap, -.2)); }
  } else if (o.kind === 'suit') {
    X.beginPath(); X.moveTo(-40, top + 2); X.lineTo(0, top + 140); X.lineTo(40, top + 2); fs('#f4f4f4', INK, 4);
    X.beginPath(); X.moveTo(-8, top + 30); X.lineTo(8, top + 30); X.lineTo(4, top + 130); X.lineTo(0, top + 140); X.lineTo(-4, top + 130); X.closePath(); fs(o.tie || '#c0392b', INK, 3);
    line(-40, top + 2, -10, top + 240, 5, shade(coat, -.35)); line(40, top + 2, 10, top + 240, 5, shade(coat, -.35));
    circ(0, top + 280, 7); fs(shade(coat, -.4), null); circ(0, top + 340, 7); fs(shade(coat, -.4), null);
  } else if (o.kind === 'dress') {
    for (let i = 0; i < 24; i++) { const px = ((i * 97) % 300) - 150, py = top + 60 + ((i * 61) % 440); circ(px, py, 6); fs('rgba(255,255,255,.75)', null); }
  } else if (o.kind === 'robe') {
    line(-60, top + 10, 30, top + 330, 6, shade(coat, -.25)); line(-110, top + 300, 110, top + 300, 12, shade(coat, -.2));
  } else if (o.kind === 'coat') {
    line(0, top + 10, 0, bot, 4, shade(coat, -.3)); for (let i = 0; i < 4; i++) { circ(-14, top + 90 + i * 90, 6); fs(shade(coat, .3), null); }
  }
  X.restore();
  // arms
  const sh = [-wTop + 8, top + 70], shR = [wTop - 8, top + 70];
  const pose = (p, side) => {
    const sx = side * (wTop - 8), sy = top + 70;
    if (typeof p === 'object' && p) return [p.x, p.y];
    switch (p) {
      case 'phone': return [side * 128, hy + 20];
      case 'point': return [side * 300, top + 90];
      case 'up': return [side * 200, top - 180];
      case 'wave': return [side * 210, top - 150 + Math.sin(t * 14) * 30];
      case 'hold': return [side * 70, top + 230];
      case 'hip': return [side * 150, top + 210];
      case 'knock': return [side * 230, top + 80 + Math.abs(Math.sin(t * 12)) * 40];
      case 'shrug': return [side * 220, top + 20];
      default: return [side * (wBot - 2), top + 380];
    }
  };
  const arm = (p, side, item) => {
    const [hx, hy2] = pose(p || 'down', side); const sx = side * (wTop - 8), sy = top + 70;
    let ex = (sx + hx) / 2 + side * 40, ey = (sy + hy2) / 2 + 20;
    if (p === 'hold' || p === 'phone') { ex = sx + side * 70; ey = sy + 120; }
    X.beginPath(); X.moveTo(sx, sy); X.quadraticCurveTo(ex, ey, hx, hy2); X.lineWidth = 7; X.strokeStyle = INK; X.lineCap = 'round'; X.stroke();
    if (item) drawItem(item, hx, hy2, side);
    if (p === 'phone' && !item) drawItem('phone', hx, hy2, side);
  };
  arm(o.armL, -1 * f, o.itemL); arm(o.armR, 1 * f, o.itemR);
  // head
  X.save(); X.translate(0, hy);
  if (o.hair === 'long' || o.hair === 'bun' || o.hair === 'short') { }
  circ(0, 0, hr); fs('#fbfbfb');
  // hair on top
  const hc = o.hairColor || '#3a2a20';
  if (o.hair === 'bun' || o.hair === 'long') { X.beginPath(); X.arc(0, 0, hr, Math.PI * 1.08, Math.PI * 1.92); X.quadraticCurveTo(10, -50, -hr * .98, -18); X.closePath(); fs(hc); if (o.hair === 'bun') { circ(0, -hr - 26, 36); fs(hc); } }
  if (o.hair === 'slick') { X.beginPath(); X.arc(0, 0, hr, Math.PI * 1.05, Math.PI * 1.95); X.quadraticCurveTo(40, -70, -20, -60); X.quadraticCurveTo(-70, -55, -hr, -20); X.closePath(); fs(hc); }
  if (o.hair === 'short') { X.beginPath(); X.arc(0, 0, hr, Math.PI * 1.1, Math.PI * 1.9); X.quadraticCurveTo(0, -78, -hr * .95, -32); X.closePath(); fs(hc); }
  if (o.hair === 'spiky') { for (let i = -3; i <= 3; i++) { X.beginPath(); X.moveTo(i * 18 - 6, -hr + 6); X.quadraticCurveTo(i * 18 + 4, -hr - 30, i * 18 + 10, -hr + 4); fs(null, INK, 5); } }
  // face
  const lk = o.look || [0, 0], ex = o.ex || 'n';
  const blink = ((t + (o.seed || 0) * .7) % 3.7) < .09;
  for (const sd of [-1, 1]) {
    const ex0 = sd * 38, ey0 = -6;
    X.beginPath(); X.ellipse(ex0, ey0, 22, blink ? 3 : (ex === 'shock' ? 30 : 26), 0, 0, Math.PI * 2); fs('#fff', INK, 5);
    if (!blink) { circ(ex0 + lk[0] * 9, ey0 + lk[1] * 9 + 2, ex === 'shock' ? 7 : 10); fs(INK, null); }
    // brows
    let a = 0, by = -42;
    if (ex === 'angry') a = sd * 0.42; if (ex === 'sad' || ex === 'worried') a = -sd * 0.35; if (ex === 'shock') by = -54;
    if (ex === 'sus') { a = sd * .25; if (sd === 1) { a = -.25; by = -50; } }
    if (ex === 'smug') { a = sd * .15; }
    X.save(); X.translate(ex0, by); X.rotate(a); line(-18, 0, 18, 0, 6); X.restore();
  }
  // mouth
  const m = clamp(o.m || 0);
  if (m > 0.06) {
    const mw = 16 + m * 14, mh = 6 + m * 26;
    X.beginPath(); X.ellipse(0, 52, mw, mh, 0, 0, Math.PI * 2); fs('#3b0d0d', INK, 5);
    X.save(); X.beginPath(); X.ellipse(0, 52, mw, mh, 0, 0, Math.PI * 2); X.clip(); X.beginPath(); X.ellipse(0, 52 + mh * .8, mw * .8, mh * .55, 0, 0, Math.PI * 2); X.fillStyle = '#e2585c'; X.fill(); X.restore();
  } else if (ex === 'happy') { X.beginPath(); X.moveTo(-34, 40); X.quadraticCurveTo(0, 90, 34, 40); X.closePath(); fs('#3b0d0d', INK, 5); }
  else if (ex === 'smug') { X.beginPath(); X.moveTo(-22, 54); X.quadraticCurveTo(10, 66, 30, 44); fs(null, INK, 6); }
  else if (ex === 'sad' || ex === 'worried') { X.beginPath(); X.moveTo(-22, 62); X.quadraticCurveTo(0, 44, 22, 62); fs(null, INK, 6); }
  else if (ex === 'shock') { X.beginPath(); X.ellipse(0, 56, 12, 16, 0, 0, Math.PI * 2); fs('#3b0d0d', INK, 5); }
  else if (ex === 'angry') { line(-22, 58, 22, 54, 6); }
  else { line(-16, 54, 16, 54, 6); }
  // sweat
  if (o.sweat) { X.beginPath(); X.moveTo(hr - 20, -40); X.quadraticCurveTo(hr - 2, -10, hr - 14, 0); X.quadraticCurveTo(hr - 30, -10, hr - 20, -40); fs('#7fc8ff', INK, 3); }
  // hats
  const hcol = o.hatColor || '#222';
  if (o.hat === 'cap') {
    X.beginPath(); X.arc(0, -20, hr + 2, Math.PI * 1.04, Math.PI * 1.96); X.closePath(); fs(hcol);
    X.beginPath(); X.moveTo(f * 40, -36); X.quadraticCurveTo(f * 150, -40, f * 160, -24); X.lineTo(f * 50, -16); X.closePath(); fs(shade(hcol, -.15));
  } else if (o.hat === 'beanie') {
    X.beginPath(); X.arc(0, -26, hr + 4, Math.PI, 0); X.closePath(); fs(hcol); rr(-hr - 8, -54, hr * 2 + 16, 34, 14); fs(shade(hcol, -.15));
  } else if (o.hat === 'chef') { rr(-70, -hr - 90, 140, 90, 10); fs('#fff'); for (const dx of [-50, 0, 50]) { circ(dx, -hr - 90, 42); fs('#fff'); } rr(-hr * .8, -hr - 10, hr * 1.6, 40, 8); fs('#fff');
  } else if (o.hat === 'band') { rr(-hr + 4, -70, hr * 2 - 8, 22, 8); fs(hcol); }
  // glasses
  if (o.glasses === 'sun') { rr(-66, -30, 56, 40, 12); fs(INK, null); rr(10, -30, 56, 40, 12); fs(INK, null); line(-12, -16, 12, -16, 5); }
  X.restore();
  X.restore();
}
function drawItem(k, x, y, side) {
  X.save(); X.translate(x, y);
  if (k === 'phone') { X.rotate(side * .12); rr(-22, -44, 44, 82, 9); fs('#4b8de0', INK, 5); rr(-15, -34, 30, 58, 4); fs('#cfe4ff', null); }
  else if (k === 'wrench') { X.rotate(-side * .6); rr(-8, -90, 16, 110, 6); fs('#9aa3ad', INK, 5); X.beginPath(); X.arc(0, -98, 22, Math.PI * .25, Math.PI * 1.75 + .0001 + Math.PI * 1); fs('#9aa3ad', INK, 5); }
  else if (k === 'roses') {
    X.beginPath(); X.moveTo(-60, -40); X.lineTo(60, -40); X.lineTo(10, 90); X.lineTo(-10, 90); X.closePath(); fs('#f7c6d9', INK, 5);
    for (const [px, py] of [[-36, -62], [0, -78], [36, -62], [-18, -48], [18, -48], [-50, -36], [50, -36]]) { circ(px, py, 20); fs('#d72638', INK, 4); X.beginPath(); X.arc(px, py, 9, 0, 4); fs(null, '#8e0f1f', 3); }
    line(-60, -40, 60, -40, 5);
  }
  else if (k === 'mug') { rr(-28, -40, 56, 64, 8); fs('#f5f0e6', INK, 5); X.beginPath(); X.arc(30, -8, 16, -1.4, 1.4); fs(null, INK, 6); for (let i = 0; i < 2; i++) { X.beginPath(); X.moveTo(-10 + i * 18, -50); X.quadraticCurveTo(-20 + i * 18, -70, -8 + i * 18, -90); fs(null, 'rgba(120,120,120,.7)', 4); } }
  else if (k === 'notepad') { X.rotate(-.1); rr(-40, -56, 80, 100, 6); fs('#fff7c2', INK, 5); for (let i = 0; i < 4; i++) line(-28, -30 + i * 20, 26, -30 + i * 20, 3, '#c9b96a'); }
  else if (k === 'keys') { circ(0, 0, 16); fs(null, '#c9a227', 6); rr(10, -6, 50, 12, 4); fs('#c9a227', INK, 3); }
  else if (k === 'pizzabox') { X.rotate(-side * .05); rr(-90, -20, 180, 40, 4); fs('#e8c99a', INK, 5); txt('PIZZA', 0, 2, { font: '800 20px Inter', fill: '#c0392b' }); }
  else if (k === 'openbox') { rr(-100, -10, 200, 30, 4); fs('#e8c99a', INK, 5); X.beginPath(); X.ellipse(0, -2, 80, 14, 0, 0, Math.PI * 2); fs('#f2b24c', INK, 4); X.beginPath(); X.moveTo(0, -2); X.lineTo(80, -2); X.lineTo(60, -14); X.closePath(); fs('#e8c99a', null); circ(-30, -4, 7); fs('#c0392b', null); rr(-100, -120, 200, 110, 4); fs('#e8c99a', INK, 5); }
  else if (k === 'slice') { X.rotate(-.4); X.beginPath(); X.moveTo(0, 40); X.lineTo(-34, -40); X.quadraticCurveTo(0, -56, 34, -40); X.closePath(); fs('#f2b24c', INK, 5); circ(-6, -16, 8); fs('#c0392b', null); circ(10, 6, 7); fs('#c0392b', null); }
  else if (k === 'suitcase') { X.rotate(0); rr(-70, 10, 140, 170, 14); fs('#3d7dd8', INK, 5); rr(-26, -10, 52, 24, 8); fs(null, INK, 6); line(-70, 70, 70, 70, 4, '#2c5fa8'); circ(-46, 186, 10); fs(INK, null); circ(46, 186, 10); fs(INK, null); }
  else if (k === 'card') { X.rotate(-.08); rr(-60, -40, 120, 80, 6); fs('#fff', INK, 5); }
  X.restore();
}

// ---------- scenery helpers ----------
function floor(yTop, c1, c2, check) {
  X.fillStyle = c1; X.fillRect(-400, yTop, W + 800, H - yTop + 400);
  if (check) { X.fillStyle = c2; const s = 90; for (let i = -6; i < 20; i++) for (let j = 0; j < 14; j++) if ((i + j) % 2 === 0) X.fillRect(i * s, yTop + j * s * .6, s, s * .6); }
  line(-400, yTop, W + 400, yTop, 6);
}
function wallStripes(c1, c2, y1, w = 60) { X.fillStyle = c1; X.fillRect(-400, -400, W + 800, y1 + 400); X.fillStyle = c2; for (let x = -400; x < W + 400; x += w * 2) X.fillRect(x, -400, w, y1 + 400); }
function sign(text, x, y, w, h, bg, fg = '#fff', font = 'Pac') { rr(x - w / 2, y - h / 2, w, h, 14); fs(bg); txt(text, x, y + 4, { font: `${Math.round(h * .55)}px ${font}`, fill: fg }); }
function windowBox(x, y, w, h, sky = '#bfe3f7', bars = true) { rr(x, y, w, h, 6); fs(sky, INK, 7); if (bars) { line(x + w / 2, y, x + w / 2, y + h, 7); line(x, y + h / 2, x + w, y + h / 2, 7); } X.save(); rr(x, y, w, h, 6); X.clip(); X.fillStyle = 'rgba(255,255,255,.35)'; X.beginPath(); X.moveTo(x + w * .15, y + h); X.lineTo(x + w * .45, y); X.lineTo(x + w * .6, y); X.lineTo(x + w * .3, y + h); X.fill(); X.restore(); }
function clock(x, y, r, t, hh = 3, mm = 0) { circ(x, y, r); fs('#fff'); const a1 = (hh % 12 + mm / 60) / 12 * Math.PI * 2 - Math.PI / 2, a2 = mm / 60 * Math.PI * 2 - Math.PI / 2; line(x, y, x + Math.cos(a1) * r * .5, y + Math.sin(a1) * r * .5, 6); line(x, y, x + Math.cos(a2) * r * .78, y + Math.sin(a2) * r * .78, 4); circ(x, y, 5); fs(INK, null); }
function plant(x, y, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); for (let i = -3; i <= 3; i++) { X.beginPath(); X.ellipse(i * 16, -110 + Math.abs(i) * 14, 20, 50, i * .3, 0, Math.PI * 2); fs('#4caf50', INK, 4); } X.beginPath(); X.moveTo(-50, -60); X.lineTo(50, -60); X.lineTo(36, 0); X.lineTo(-36, 0); X.closePath(); fs('#c8734a'); X.restore(); }
function bush(x, y, r, c = '#5cb85c') { for (const [dx, dy, k] of [[-r * .9, 0, .8], [0, -r * .35, 1], [r * .9, 0, .8]]) { circ(x + dx, y + dy, r * k); fs(c); } }
function car(x, y, s = 1, col = '#d63a2f', o = {}) {
  X.save(); X.translate(x, y); X.scale(o.flip ? -s : s, s);
  // body
  X.beginPath(); X.moveTo(-330, -70); X.lineTo(-320, -150); X.quadraticCurveTo(-300, -175, -250, -180); X.lineTo(-170, -185); X.quadraticCurveTo(-120, -290, -40, -292); X.lineTo(110, -292); X.quadraticCurveTo(170, -290, 220, -190); X.lineTo(300, -175); X.quadraticCurveTo(340, -165, 340, -110); X.lineTo(340, -70); X.closePath(); fs(col);
  X.beginPath(); X.moveTo(-150, -188); X.quadraticCurveTo(-110, -268, -45, -272); X.lineTo(30, -272); X.lineTo(30, -188); X.closePath(); fs('#bfe3f7', INK, 6);
  X.beginPath(); X.moveTo(55, -188); X.lineTo(55, -272); X.lineTo(105, -272); X.quadraticCurveTo(160, -268, 196, -188); X.closePath(); fs('#bfe3f7', INK, 6);
  if (o.driver) { X.save(); X.beginPath(); X.moveTo(-150, -188); X.quadraticCurveTo(-110, -268, -45, -272); X.lineTo(30, -272); X.lineTo(30, -188); X.closePath(); X.clip(); o.driver(); X.restore(); }
  line(-20, -180, -20, -80, 5, shade(col, -.35)); line(-50, -150, -25, -150, 5, shade(col, -.35));
  rr(300, -150, 36, 26, 8); fs('#ffe88a', INK, 4); rr(-332, -150, 22, 26, 6); fs('#ff6b5e', INK, 4);
  for (const wx of [-200, 200]) { circ(wx, -70, 62); fs('#2a2a2a'); circ(wx, -70, 28); fs('#c9ced6', INK, 5); }
  X.restore();
}

// ---------- camera ----------
function cam(cx, cy, z) { X.translate(W / 2, H / 2); X.scale(z, z); X.translate(-cx, -cy); }
function camShot(t, keys) { // keys: [[t, cx, cy, z], ...] eased between
  let k0 = keys[0], k1 = keys[keys.length - 1];
  for (let i = 0; i < keys.length - 1; i++) if (t >= keys[i][0] && t <= keys[i + 1][0]) { k0 = keys[i]; k1 = keys[i + 1]; }
  if (t <= keys[0][0]) return keys[0].slice(1); if (t >= k1[0] && k1 === keys[keys.length - 1]) return k1.slice(1);
  const k = ease((t - k0[0]) / (k1[0] - k0[0] || 1)); return [lerp(k0[1], k1[1], k), lerp(k0[2], k1[2], k), lerp(k0[3], k1[3], k)];
}
function shake(t, t0, amp = 14, dur = .35) { const k = 1 - ramp(t, t0, t0 + dur); if (t < t0 || k <= 0) return; X.translate(Math.sin(t * 90) * amp * k, Math.cos(t * 77) * amp * k); }

// ---------- overlays ----------
function wrapWords(words, maxW, font) { X.font = font; const rows = [[]]; for (const w of words) { const r = rows[rows.length - 1]; const test = [...r, w].map(q => q.w.replace(/\*/g, '')).join(' '); if (X.measureText(test).width > maxW && r.length) rows.push([w]); else r.push(w); } return rows; }
function drawWordRows(rows, cy, size, hl = '#ffd23f') {
  const font = `800 ${size}px Inter`; X.font = font; const lh = size * 1.12; const y0 = cy - (rows.length - 1) * lh / 2;
  rows.forEach((r, i) => {
    const parts = r.map(q => q.w); const full = parts.map(p => p.replace(/\*/g, '')).join(' '); let x = W / 2 - X.measureText(full).width / 2;
    r.forEach((q, j) => {
      const isHl = /^\*/.test(q.w) || /\*[.,!?]*$/.test(q.w) || q.hl; const s = q.w.replace(/\*/g, '') + (j < r.length - 1 ? ' ' : '');
      const sc = q.pop != null ? 1 + .18 * (1 - eout(q.pop)) : 1;
      X.save(); X.font = font; const ww = X.measureText(s).width; X.translate(x + ww / 2, y0 + i * lh); X.scale(sc, sc);
      X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineWidth = size * .2; X.strokeStyle = '#111'; X.lineJoin = 'round'; X.strokeText(s.trimEnd(), 0, 0);
      X.fillStyle = isHl ? hl : '#fff'; X.fillText(s.trimEnd(), 0, 0); X.restore(); x += ww;
    });
  });
}
const CAP = { y: 1430, topY: 330, size: 70, per: 6, skip: new Set() };
function captions(t) {
  for (const l of TLX.lines) {
    if (CAP.skip.has(l.id)) continue;
    if (t < l.start - .05 || t > l.end + .35) continue;
    const nar0 = l.who === 'nar'; if (TLX.lines.some(m => m !== l && (m.who === 'nar') === nar0 && m.start > l.start && t >= m.start - .05)) continue;
    const ws = l.words; const cur = ws.filter(w => w.s <= t + .02);
    if (!cur.length) continue;
    const per = l.who === 'nar' ? 8 : CAP.per; const page = Math.floor((cur.length - 1) / per); const shown = cur.slice(page * per).map(w => ({ ...w, pop: (t - w.s) / .14 }));
    const nar = l.who === 'nar'; const size = nar ? 50 : CAP.size;
    const rows = wrapWords(shown, nar ? 900 : 860, `800 ${size}px Inter`);
    drawWordRows(rows, nar ? CAP.topY : (CAP.yFor ? CAP.yFor(l, t) : CAP.y), size);
  }
}
function pill(t) { // WATCH TILL THE END
  const y = 88, k = eout(t / .3); X.save(); X.globalAlpha = k; X.font = '800 40px Inter';
  const a = 'WATCH TILL ', b = 'THE END ↓'; const wa = X.measureText(a).width, wb = X.measureText(b).width, w = wa + wb + 64;
  rr(W / 2 - w / 2, y - 36, w, 72, 36); fs('rgba(20,16,36,.86)', '#8b7bff', 4);
  X.textBaseline = 'middle'; X.textAlign = 'left'; X.fillStyle = '#fff'; X.fillText(a, W / 2 - w / 2 + 32, y + 2); X.fillStyle = '#c9b8ff'; X.fillText(b, W / 2 - w / 2 + 32 + wa, y + 2); X.restore();
}
function card(text, t, t0, t1, y = 250, size = 104) { if (t < t0 || t > t1) return; const k = back((t - t0) / .28), o = 1 - ramp(t, t1 - .15, t1); X.save(); X.globalAlpha = o; X.translate(W / 2, y); X.scale(k, k); txt(text, 0, 0, { font: `900 ${size}px Inter`, fill: '#fff', stroke: '#111', sw: size * .2 }); X.restore(); }
function pip(t, t0, t1, who, label, x = 190, y = 360, opts = {}) { // calling bubble with a head
  if (t < t0 || t > t1) return; const k = back((t - t0) / .3) * (1 - ramp(t, t1 - .12, t1));
  X.save(); X.translate(x, y); X.scale(k, k);
  circ(0, 0, 118); fs('#bfe3f7', '#2e7d32', 10);
  X.save(); circ(0, 0, 112); X.clip(); person({ ...who, x: 0, y: 815 * .6 + 10, s: .6, t, bob: false, m: who.who ? env(who.who, t) : 0 }); X.restore();
  rr(-80, 96, 160, 44, 22); fs('#2e7d32', null); txt(label, 0, 119, { font: '800 26px Inter', fill: '#fff' });
  X.restore();
}
function dim(a) { X.fillStyle = `rgba(0,0,0,${a})`; X.fillRect(0, 0, W, H); }
function dmPill(t, t0, kw = 'WEBSITE', y = 1665) {
  if (t < t0) return; const k = back((t - t0) / .35); X.save(); X.translate(W / 2, y); X.scale(k, k);
  X.font = '800 50px Inter'; const s = `DM us “${kw}”`; const w = X.measureText(s).width + 150;
  const g = X.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, '#6a3df0'); g.addColorStop(1, '#a35cff');
  rr(-w / 2, -50, w, 100, 50); X.fillStyle = g; X.fill(); X.lineWidth = 5; X.strokeStyle = '#fff'; X.stroke();
  circ(-w / 2 + 52, 0, 32); fs('#14102a', '#fff', 3); txt('A', -w / 2 + 52, 2, { font: '900 36px Inter', fill: '#c9b8ff' });
  txt(s, 38, 3, { font: '800 50px Inter', fill: '#fff' }); X.restore();
}
function phone(x, y, w, h, drawScreen, t) { // big UI phone
  X.save(); X.translate(x, y);
  rr(-w / 2 - 6, -h / 2 + 10, w + 12, h, 60); X.fillStyle = 'rgba(0,0,0,.35)'; X.fill();
  rr(-w / 2, -h / 2, w, h, 56); fs('#1b1b1f', INK, 6);
  rr(-w / 2 + 18, -h / 2 + 18, w - 36, h - 36, 42); X.fillStyle = '#fff'; X.fill();
  X.save(); rr(-w / 2 + 18, -h / 2 + 18, w - 36, h - 36, 42); X.clip(); X.translate(-w / 2 + 18, -h / 2 + 18); drawScreen(w - 36, h - 36, t); X.restore();
  rr(-46, -h / 2 + 28, 92, 22, 11); X.fillStyle = '#1b1b1f'; X.fill();
  X.restore();
}
function tapper(x, y, t, tTap) { // stick arm from bottom right tapping at x,y
  const d = t < tTap ? 1 - eout((t - (tTap - .5)) / .5) : (t < tTap + .18 ? 0 : 0); const px = x + 40 * d, py = y + 60 * d;
  X.save(); X.beginPath(); X.moveTo(W + 40, H + 60); X.quadraticCurveTo(px + 140, py + 260, px, py); X.lineWidth = 12; X.strokeStyle = INK; X.lineCap = 'round'; X.stroke(); circ(px, py, 16); fs(INK, null);
  if (t > tTap && t < tTap + .45) { const k = (t - tTap) / .45; circ(x, y, 20 + 50 * k); fs(null, `rgba(106,61,240,${1 - k})`, 6); }
  X.restore();
}
function uiField(x, y, w, label, value, t, tIn, opts = {}) {
  const k = eout((t - tIn) / .3); if (t < tIn) return; X.save(); X.globalAlpha = k; X.translate(0, (1 - k) * 20);
  txt(label, x, y, { font: '700 24px Inter', fill: '#6b6b76', align: 'left' });
  rr(x, y + 18, w, 62, 14); fs(opts.fill || '#f4f4f8', opts.stroke || '#d6d6e0', 3);
  const n = opts.type ? Math.floor(clamp((t - tIn) / opts.type) * value.length) : value.length;
  txt(value.slice(0, n), x + 20, y + 50, { font: '700 28px Inter', fill: '#1b1b1f', align: 'left' }); X.restore();
}
function uiButton(x, y, w, label, t, tTap, done = '') {
  const on = done && t > tTap + .1; rr(x, y, w, 72, 36); fs(on ? '#22a861' : '#1b1b1f', null);
  txt(on ? done : label, x + w / 2, y + 38, { font: '800 30px Inter', fill: '#fff' });
}
function whip(t, tc, d = .16) { // white-ish flash + slight blur feel at cut
  if (Math.abs(t - tc) > d) return; const k = 1 - Math.abs(t - tc) / d; X.fillStyle = `rgba(255,255,255,${k * .55})`; X.fillRect(0, 0, W, H);
}

// ---------- renderer ----------
let SHOTS = [], OVER = null, TOTAL = 0;
window.render = function (t) {
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = '#000'; X.fillRect(0, 0, W, H);
  let sh = SHOTS.find(s => t >= s.t0 && t < s.t1) || SHOTS[SHOTS.length - 1];
  X.save(); const pk = 1 + .05 * (1 - eout((t - sh.t0) / .22)) * (sh.punch === false ? 0 : 1);
  X.translate(W / 2, H / 2); X.scale(pk, pk); X.translate(-W / 2, -H / 2);
  sh.draw(t, t - sh.t0); X.restore();
  X.setTransform(1, 0, 0, 1, 0, 0);
  if (OVER) OVER(t);
  captions(t); pill(t);
  // subtle grain-free vignette
  const g = X.createRadialGradient(W / 2, H / 2, H * .35, W / 2, H / 2, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.18)'); X.fillStyle = g; X.fillRect(0, 0, W, H);
};

// ---------- real demo endings (12-22) ----------
const DEMOS = {};
const DEMO_INFO = { coffee: ['Coffee shop', 76], sky: ['Property launch', 76], skyt: ['Property launch', 76], sodat: ['Drinks brand', 76], watch: ['Luxury watch', 74], soda: ['Drinks brand', 74], fashion: ['Fashion boutique', 72] };
window.__ready = (async () => {})();
function loadDemos(list) {
  const ps = [];
  for (const k of list) { const n = DEMO_INFO[k][1]; DEMOS[k] = [];
    const off = DEMO_INFO[k][2] || 0;
    for (let i = off; i < off + 130; i++) { const im = new Image(); im.src = `file:///home/claude/cap/${k}/f${String(i).padStart(5, '0')}.jpg`; DEMOS[k].push(im); ps.push(new Promise(r => { im.onload = r; im.onerror = r; })); } }
  window.__ready = Promise.all(ps).then(() => { for (const k of list) DEMOS[k] = DEMOS[k].filter(im => im.naturalWidth > 0); });
}
function hookCard(lines, t, t1 = 2.6) { // POV hook at the top from frame 0
  if (t > t1) return; const o = 1 - ramp(t, t1 - .2, t1);
  X.save(); X.globalAlpha = o; rr(60, 160, W - 120, 70 + lines.length * 76, 26); X.fillStyle = 'rgba(17,17,17,.82)'; X.fill();
  lines.forEach((s, i) => { const hl = /^\*/.test(s); txt(s.replace(/\*/g, ''), W / 2, 232 + i * 76, { font: '900 58px Inter', fill: hl ? '#ffd23f' : '#fff' }); }); X.restore();
}
// ending: dimmed scene + "you can have websites like these" + phone with real demo recordings
function demoEnding(t, T0, list, bg, kwT) {
  bg(); dim(.7);
  const head = eout((t - T0) / .35);
  X.save(); X.globalAlpha = head; X.translate(0, (1 - head) * -30);
  txt('YOU CAN HAVE', W / 2, 300, { font: '900 66px Inter', fill: '#fff', stroke: '#111', sw: 12 });
  txt('WEBSITES LIKE THESE', W / 2, 380, { font: '900 66px Inter', fill: '#ffd23f', stroke: '#111', sw: 12 }); X.restore();
  const per = 2.3, i = Math.min(list.length - 1, Math.floor(Math.max(0, t - T0 - .2) / per)), k = list[i], lt = Math.max(0, t - T0 - .2 - i * per);
  const fr = DEMOS[k]; let fi = Math.floor(lt * 20 * 1.35); const L2 = 2 * (fr.length - 1); fi = fi % L2; if (fi >= fr.length) fi = L2 - fi;
  const pk = eout((t - T0) / .45); const sw = 1 - eout(lt / .25);
  X.save(); X.translate(W / 2, 1090 + (1 - pk) * 900); X.scale(1 + sw * .04, 1 + sw * .04); X.rotate(-.015);
  const w = 560, h = 996; rr(-w / 2 - 18, -h / 2 - 18, w + 36, h + 36, 64); fs('#121216', '#000', 6);
  X.save(); rr(-w / 2, -h / 2, w, h, 48); X.clip(); const im = fr[fi]; if (im && im.width) X.drawImage(im, -w / 2, -h / 2, w, h); X.fillStyle = `rgba(255,255,255,${sw * .5})`; X.fillRect(-w / 2, -h / 2, w, h); X.restore();
  rr(-52, -h / 2 + 10, 104, 26, 13); X.fillStyle = '#121216'; X.fill();
  X.restore();
  // label chip
  const lab = DEMO_INFO[k][0] + ' · live demo'; X.font = '800 38px Inter'; const lw = X.measureText(lab).width + 60;
  rr(W / 2 - lw / 2, 1625, lw, 70, 35); fs('#fff', '#111', 5); txt(lab, W / 2, 1662, { font: '800 38px Inter', fill: '#111' });
  // dots
  list.forEach((_, j) => { circ(W / 2 + (j - (list.length - 1) / 2) * 30, 1725, 9); fs(j === i ? '#ffd23f' : 'rgba(255,255,255,.45)', null); });
  dmPill(t, kwT, 'WEBSITE', 1810);
}
CAP.topY = 492;

// ---------- auto scene (12-23): close-ups on the speaker, per-line poses ----------
function autoScene(cfg) {
  const story = TLX.lines.filter(l => l.who !== 'nar');
  const TE = S('e1') - .45;
  const shots = [];
  const castDraw = (t, spk, lc) => {
    for (const [who, c] of Object.entries(cfg.cast)) {
      const me = who === spk; const o = { ...c, t };
      if (me) { Object.assign(o, lc.pose || {}); o.m = env(who, t); o.ex = lc.ex || c.ex || 'n'; }
      else { o.m = 0; o.ex = (lc.react && lc.react[who]) || c.ex || 'n'; Object.assign(o, (lc.poses && lc.poses[who]) || {}); }
      if (lc.all && lc.all[who]) Object.assign(o, lc.all[who]);
      person(o);
    }
  };
  story.forEach((l, i) => {
    const lc = cfg.lines[l.id] || {};
    const t0 = i === 0 ? 0 : l.start - .12, t1 = i === story.length - 1 ? TE : story[i + 1].start - .12;
    if (lc.merge) { shots[shots.length - 1].t1 = t1; shots[shots.length - 1].ids.push(l.id); return; }
    shots.push({ t0, t1, ids: [l.id], draw: (t) => {
      const cur = story.filter(m => m.start - .12 <= t).pop() || l; const c = cfg.lines[cur.id] || {}; const spk = cur.who;
      const sp = cfg.cast[spk] || Object.values(cfg.cast)[0];
      let cm = lc.cam;
      if (!cm || cm === 'close') { const s = sp.s || 1, hy = sp.y - 815 * s; cm = [[t0, sp.x, hy + 170 * s, lc.z || 1.7], [t1, sp.x, hy + 160 * s, (lc.z || 1.7) * 1.06]]; }
      else if (cm === 'wide') cm = [[t0, cfg.wide[0], cfg.wide[1], cfg.wide[2]], [t1, cfg.wide[0], cfg.wide[1] - 10, cfg.wide[2] * 1.05]];
      X.save(); if (lc.shake) shake(t, l.start + lc.shake, 12, .5); cam(...camShot(t, cm)); cfg.bg(t, c); castDraw(t, spk, c); if (cfg.fg) cfg.fg(t, c); X.restore();
      if (lc.tint) { X.fillStyle = lc.tint; X.fillRect(0, 0, W, H); }
    } });
  });
  SHOTS = [...(cfg.inserts || []), ...shots, { t0: TE, t1: 99, punch: false, draw: (t) => demoEnding(t, TE, cfg.demos, () => { X.save(); cam(540, 960, 1.05); cfg.bg(t, {}); for (const [who, c] of Object.entries(cfg.cast)) person({ ...c, t, ex: c.endEx || 'n' }); if (cfg.fg) cfg.fg(t, {}); X.restore(); }, S('e2') + .05) }];
  loadDemos(cfg.demos);
  OVER = (t) => { hookCard(cfg.hook, t); (cfg.cards || []).forEach(([s, id, d, off]) => { const t0 = S(id) - .2 + (off || 0); card(s, t, t0, t0 + (d || 1.2), 250, 92); }); };
  return TE;
}
function counterTop(y, col = '#8d5b3c') { rr(-200, y, 1480, 70, 10); fs(shade(col, .15)); rr(-200, y + 70, 1480, 700, 4); fs(col); }
function phoneBig(t, t0, drawScreen, bgc = '#efe6d6') { X.fillStyle = bgc; X.fillRect(0, 0, W, H); const k = eout((t - t0) / .3); X.save(); X.translate(0, (1 - k) * 200); phone(540, 1000, 700, 1360, drawScreen, t); X.restore(); }
function catDraw(x, y, s = 1, t = 0) { X.save(); X.translate(x, y); X.scale(s, s); X.beginPath(); X.ellipse(0, -60, 90, 70, 0, 0, Math.PI * 2); fs('#f2a65a'); circ(0, -170, 70); fs('#f2a65a'); for (const sd of [-1, 1]) { X.beginPath(); X.moveTo(sd * 30, -225); X.lineTo(sd * 60, -270); X.lineTo(sd * 66, -205); X.closePath(); fs('#f2a65a'); circ(sd * 26, -178, 12); fs('#fff', INK, 4); circ(sd * 26, -176, 6); fs(INK, null); line(sd * 20, -145, sd * 95, -150, 3); line(sd * 20, -140, sd * 95, -132, 3); } X.beginPath(); X.moveTo(-8, -156); X.lineTo(8, -156); X.lineTo(0, -146); X.closePath(); fs('#e2585c', INK, 3); X.beginPath(); X.moveTo(-18, -110); X.lineTo(18, -110); X.lineTo(10, -40); X.lineTo(0, -30); X.lineTo(-10, -40); X.closePath(); fs('#1f4e79', INK, 4); X.beginPath(); X.moveTo(80, -40); X.quadraticCurveTo(170 + Math.sin(t * 3) * 20, -90, 150, -170); fs(null, INK, 14); X.beginPath(); X.moveTo(80, -40); X.quadraticCurveTo(170 + Math.sin(t * 3) * 20, -90, 150, -170); fs(null, '#f2a65a', 8); X.restore(); }

// ---------- 12-23 helpers ----------
function SH(t0, t1, keys, fn, o = {}) { return { t0, t1, ...o, draw: (t) => { X.save(); if (o.sk) shake(t, o.sk, o.amp || 14); cam(...camShot(t, keys)); fn(t); X.restore(); } }; }
function closeK(t0, t1, x = 540, y = 1000, z = 1.75) { return [[t0, x, y, z], [t1, x, y - 10, z * 1.05]]; }
function bubble(t, t0, text, y = 520, col = '#2b7cf0', w = 660, fsz = 36, t1 = 99) { if (t < t0 || t > t1) return; const k = back((t - t0) / .3); X.save(); X.translate(540, y); X.scale(k, k); rr(-w / 2, -70, w, 140, 40); fs(col, INK, 6); txt(text, 0, 4, { font: `700 ${fsz}px Inter`, fill: '#fff' }); X.restore(); }
function room(c, floorY = 1180, f1 = '#cdb89f', f2 = '#c4af96', check = false) { X.fillStyle = c; X.fillRect(-400, -400, W + 800, floorY + 400); floor(floorY, f1, f2, check); }
function dumbbell(x, y, s = 1, col = '#333') { X.save(); X.translate(x, y); X.scale(s, s); rr(-70, -8, 140, 16, 6); fs('#9aa3ad', INK, 4); for (const sd of [-1, 1]) { rr(sd * 70 - 18, -36, 36, 72, 8); fs(col, INK, 5); } X.restore(); }
function rack(x, y, cols) { line(x - 220, y, x + 220, y, 8); line(x - 200, y, x - 200, y + 520, 7); line(x + 200, y, x + 200, y + 520, 7); cols.forEach((c, i) => { const cx = x - 165 + i * 66; line(cx, y, cx, y + 30, 4); X.beginPath(); X.moveTo(cx - 28, y + 30); X.lineTo(cx + 28, y + 30); X.lineTo(cx + 40, y + 240); X.lineTo(cx - 40, y + 240); X.closePath(); fs(c, INK, 4); }); }
function tinyDress(x, y, s = 1, col = '#e94e77') { X.save(); X.translate(x, y); X.scale(s, s); X.beginPath(); X.moveTo(-26, -60); X.lineTo(26, -60); X.lineTo(50, 60); X.lineTo(-50, 60); X.closePath(); fs(col, INK, 5); line(-14, -60, -14, -80, 4); line(14, -60, 14, -80, 4); X.restore(); }
function candle(x, y, h, t, lit = true) { rr(x - 14, y - h, 28, h, 6); fs('#fff6dc', INK, 4); if (lit) { X.beginPath(); X.ellipse(x, y - h - 22 + Math.sin(t * 20 + x) * 2, 10, 20, 0, 0, Math.PI * 2); fs('#ffb627', INK, 3); } else { X.beginPath(); X.ellipse(x, y - 4, 40, 10, 0, 0, Math.PI * 2); fs('#fff6dc', INK, 4); } }
function table(x, y, w = 520, col = '#c0392b') { rr(x - w / 2, y, w, 40, 8); fs('#fdfdfd'); X.beginPath(); X.moveTo(x - w / 2, y + 40); X.lineTo(x - w / 2 + 30, y + 220); X.lineTo(x + w / 2 - 30, y + 220); X.lineTo(x + w / 2, y + 40); X.closePath(); fs(col, INK, 5); }
function calendar(x, y, top, big, col = '#c0392b') { rr(x - 110, y - 120, 220, 240, 14); fs('#fff'); rr(x - 110, y - 120, 220, 66, 14); fs(col); txt(top, x, y - 86, { font: '800 32px Inter', fill: '#fff' }); txt(big, x, y + 30, { font: '900 90px Inter', fill: INK }); }
function mannequin(x, y, suitK = 0, col = '#2c3e66') { line(x, y, x, y - 300, 8); line(x - 70, y, x + 70, y, 8); X.beginPath(); X.moveTo(x - 90, y - 620); X.quadraticCurveTo(x, y - 660, x + 90, y - 620); X.lineTo(x + 70, y - 300); X.lineTo(x - 70, y - 300); X.closePath(); fs('#e8d7b8', INK, 5); circ(x, y - 670, 30); fs('#e8d7b8'); if (suitK > 0) { X.save(); X.beginPath(); X.rect(x - 120, y - 640, 240, 340 * suitK); X.clip(); X.beginPath(); X.moveTo(x - 92, y - 622); X.quadraticCurveTo(x, y - 662, x + 92, y - 622); X.lineTo(x + 72, y - 298); X.lineTo(x - 72, y - 298); X.closePath(); fs(col, INK, 5); X.restore(); } }
function suitHanger(x, y, s = 1, col = '#2c3e66') { X.save(); X.translate(x, y); X.scale(s, s); X.beginPath(); X.moveTo(0, -150); X.quadraticCurveTo(20, -180, 0, -195); fs(null, INK, 5); X.beginPath(); X.moveTo(-90, -110); X.lineTo(0, -150); X.lineTo(90, -110); fs(null, INK, 6); X.beginPath(); X.moveTo(-90, -110); X.lineTo(90, -110); X.lineTo(80, 120); X.lineTo(-80, 120); X.closePath(); fs(col, INK, 5); X.beginPath(); X.moveTo(-30, -110); X.lineTo(0, -20); X.lineTo(30, -110); fs('#f4f4f4', INK, 4); X.restore(); }
function lying(o, x, y) { X.save(); X.translate(x, y); X.rotate(-Math.PI / 2); person({ ...o, x: 0, y: 0, bob: false }); X.restore(); }
function screenChat(name, msgs, t) { return (w, h) => { X.fillStyle = '#f4f6fa'; X.fillRect(0, 0, w, h); X.fillStyle = '#fff'; X.fillRect(0, 0, w, 170); line(0, 170, w, 170, 3, '#ddd'); circ(90, 110, 40); fs('#ffd166', INK, 4); txt(name, 150, 112, { font: '800 38px Inter', fill: INK, align: 'left' }); let yy = 240; for (const [me, s, t0] of msgs) { if (t < t0) continue; const k = back((t - t0) / .25); X.save(); X.translate(me ? w - 40 : 40, yy); X.scale(k, k); X.font = '600 34px Inter'; const tw = Math.min(w - 120, X.measureText(s).width + 60); rr(me ? -tw : 0, 0, tw, 84, 30); fs(me ? '#2b7cf0' : '#e4e6eb', null); txt(s, me ? -tw / 2 : tw / 2, 44, { font: '600 34px Inter', fill: me ? '#fff' : INK }); X.restore(); yy += 110; } }; }
