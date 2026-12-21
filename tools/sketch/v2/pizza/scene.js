loadDemos(['coffee', 'sodat', 'watch', 'fashion']);
TLX = TL; TOTAL = +(TL.total + .7).toFixed(2);
const LEO = { coat: '#e67e22', kind: 'hoodie', hair: 'short', hairColor: '#2a1a10', seed: 1 };
const GINO = { coat: '#c0392b', kind: 'apron', apron: '#ffffff', hat: 'chef', seed: 2 };
const DINO = { coat: '#2f6fd6', kind: 'hoodie', hat: 'cap', hatColor: '#c0392b', seed: 3 };
const FY = 1600, TE = S('e1') - .45;
const TB = E('l1') + .12, TC = E('l2') + .3, TD = E('l3') + .12, TE2 = E('l4') + .3, TF = E('l5') + .12, TG = E('l6') + .2, TH = S('l8') - .12;
function pizzeria(t) {
  X.fillStyle = '#c96f4a'; X.fillRect(-400, -400, W + 800, 1560);
  for (let r = 0; r < 26; r++) for (let c = -4; c < 14; c++) { rr(c * 120 + (r % 2) * 60, -380 + r * 60, 112, 52, 4); fs('#d98058', '#a9553a', 3); }
  sign("Gino's Pizza", 540, 210, 520, 120, '#2e7d32');
  // oven dome
  X.beginPath(); X.arc(800, 1000, 240, Math.PI, 0); X.lineTo(1040, 1180); X.lineTo(560, 1180); X.closePath(); fs('#8d8d8d');
  X.beginPath(); X.arc(800, 1060, 110, Math.PI, 0); X.closePath(); fs('#2b1b12');
  for (let i = 0; i < 5; i++) { const fx = 720 + i * 40, fh = 40 + 25 * Math.abs(Math.sin(t * 9 + i)); X.beginPath(); X.moveTo(fx - 18, 1060); X.quadraticCurveTo(fx, 1060 - fh * 2, fx + 18, 1060); X.closePath(); fs(i % 2 ? '#ffb347' : '#ff6b3d', null); }
  floor(1180, '#3d3d3d', '#f2f2f2', true);
}
function sofaRoom(t) {
  X.fillStyle = '#d8e3cf'; X.fillRect(-400, -400, W + 800, 1560); windowBox(640, 380, 320, 360, '#2b3a67'); circ(890, 440, 26); fs('#f7f1c8', null);
  clock(250, 520, 70, t, t > TE2 ? 10 : 9, t > TC && t <= TE2 ? 30 : 0); rr(-100, 900, 1280, 240, 30); fs('#6c7fb8'); floor(1180, '#a98a6b', '#a08264', false);
}
function chair(x, y) { rr(x - 90, y - 230, 180, 30, 8); fs('#8a5a3b'); line(x - 70, y - 200, x - 70, y, 10); line(x + 70, y - 200, x + 70, y, 10); rr(x - 90, y - 520, 30, 300, 8); fs('#8a5a3b'); }
function zzz(x, y, t) { for (let i = 0; i < 3; i++) { const k = (t * .6 + i / 3) % 1; X.save(); X.globalAlpha = 1 - k; txt('Z', x + k * 60 + i * 10, y - k * 160, { font: `900 ${40 + i * 14}px Inter`, fill: '#fff', stroke: INK, sw: 8 }); X.restore(); } }
SHOTS = [
  { t0: 0, t1: TB, draw: (t) => { X.save(); cam(...camShot(t, [[0, 540, 940, 1.55], [TB, 540, 920, 1.62]])); sofaRoom(t); person({ ...LEO, x: 540, y: FY, s: .9, t, m: env('leo', t), ex: 'happy', look: [.3, 0], armR: 'phone' }); X.restore(); } },
  { t0: TB, t1: TC, draw: (t) => { X.save(); cam(...camShot(t, [[TB, 580, 980, 1.25], [TC, 580, 960, 1.32]])); pizzeria(t); chair(820, FY - 60); person({ ...DINO, x: 820, y: FY - 60, s: .7, t, ex: 'n', look: [0, .8], bob: false }); zzz(900, 900, t); person({ ...GINO, x: 360, y: FY, s: .88, t, m: env('gino', t), ex: 'happy', look: [-.4, 0], armR: 'phone', armL: 'wave' }); X.restore(); } },
  { t0: TC, t1: TD, draw: (t) => { X.save(); cam(...camShot(t, [[TC, 540, 940, 1.6], [TD, 540, 920, 1.66]])); sofaRoom(t); person({ ...LEO, x: 540, y: FY, s: .9, t, m: env('leo', t), ex: 'n', look: [.3, -.2], armR: 'phone' }); X.restore(); } },
  { t0: TD, t1: TE2, draw: (t) => { X.save(); cam(...camShot(t, [[TD, 580, 980, 1.25], [TE2, 580, 960, 1.32]])); pizzeria(t); chair(820, FY - 60); person({ ...DINO, x: 820, y: FY - 60, s: .7, t, ex: 'n', look: [0, .8], bob: false }); zzz(900, 900, t); person({ ...GINO, x: 360, y: FY, s: .88, t, m: env('gino', t), ex: 'smug', look: [.8, 0], armR: 'phone', armL: 'hip' }); X.restore(); } },
  { t0: TE2, t1: TF, draw: (t) => { X.save(); shake(t, S('l5') + .2, 9, 1.0); cam(...camShot(t, [[TE2, 540, 900, 1.75], [TF, 540, 880, 1.95]])); sofaRoom(t); X.fillStyle = `rgba(220,40,40,${.15 * ramp(t, TE2, TE2 + .5)})`; X.fillRect(-400, -400, W + 800, H + 800); person({ ...LEO, x: 540, y: FY, s: .9, t, m: env('leo', t), ex: 'angry', look: [0, 0], armR: 'phone', armL: 'hip' }); X.restore(); } },
  { t0: TF, t1: TG, draw: (t) => { X.save(); cam(...camShot(t, [[TF, 360, 900, 1.7], [TG, 360, 880, 1.8]])); pizzeria(t); chair(820, FY - 60); person({ ...GINO, x: 360, y: FY, s: .88, t, m: env('gino', t), ex: 'worried', sweat: true, look: [-1, 0], armR: 'phone', armL: 'shrug' }); X.restore(); } },
  { t0: TG, t1: TH, draw: (t) => { X.save(); const wk = ramp(t, TG, TG + .9); cam(...camShot(t, [[TG, 560, 960, 1.25], [TH, 600, 940, 1.35]])); pizzeria(t); chair(980, FY - 60);
      person({ ...GINO, x: 360, y: FY, s: .88, t, ex: t > S('l7') + 1.1 ? 'shock' : 'worried', sweat: true, look: [1, 0], armR: 'phone' });
      person({ ...DINO, x: lerp(1250, 760, eout(wk)), y: FY, s: .86, t, m: env('dino', t), walk: wk < 1 ? t * 14 : null, ex: 'happy', look: [-1, 0], armR: 'hold', itemR: 'openbox', armL: { x: -150, y: -560 }, itemL: 'slice', flip: true }); X.restore(); } },
  { t0: TH, t1: TE, draw: (t) => { X.save(); shake(t, TH + .05, 22, .6); cam(...camShot(t, [[TH, 540, 900, 1.9], [TE, 540, 880, 2.05]])); sofaRoom(t); X.fillStyle = 'rgba(220,40,40,.2)'; X.fillRect(-400, -400, W + 800, H + 800); person({ ...LEO, x: 540, y: FY, s: .9, t, m: env('leo', t) * 1.2, ex: 'shock', look: [0, 0], armR: 'phone', armL: 'up' }); X.restore(); } },
  { t0: TE, t1: 99, punch: false, draw: (t) => { demoEnding(t, TE, ['coffee', 'sodat', 'watch', 'fashion'], () => { X.save(); cam(540, 960, 1.05); pizzeria(t); person({ ...GINO, x: 360, y: FY, s: .88, t, ex: 'worried' }); X.restore(); }, S('e2') + .05); } },
];
OVER = (t) => { hookCard(['POV: you called the', '*pizza place 3 times'], t); card('30 MIN LATER', t, TC, TC + 1.1, 250, 92); card('1 HOUR LATER', t, TE2, TE2 + 1.2, 250, 92); };
