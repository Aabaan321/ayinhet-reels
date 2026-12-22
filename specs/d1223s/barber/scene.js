const DEM = ['watch', 'coffee', 'sodat', 'skyt']; loadDemos(DEM);
TLX = TL; TOTAL = +(TL.total + .7).toFixed(2);
const BAR = { coat: '#3a3a3a', kind: 'apron', apron: '#1d1d1f', hair: 'slick', hairColor: '#111', seed: 1, glasses: false };
const C1 = { coat: '#2f6fd6', kind: 'hoodie', hat: 'cap', hatColor: '#e63946', seed: 2 };
const C2 = { coat: '#f4a261', kind: 'coat', hair: 'spiky', seed: 3 };
const C3 = { coat: '#2a9d8f', kind: 'suit', hair: 'short', hairColor: '#7a4a1a', tie: '#264653', seed: 4, glasses: true };
const FY = 1600, TE = S('e1') - .45;
const qA = E('l1') + .1, qB = E('l2') + .3, qC = E('l3') + .1, qD = E('l4') + .3, qF = E('l5') + .1, qG = E('l6') + .45, qH = E('l7') + .2, qI = E('l10') + .25, qJ = E('l11') + .3;
function shop(t, three) { wallStripes('#f7f3ea', '#ece4d2', 1180, 70); floor(1180, '#ddd', '#333', true); sign('FADE FACTORY', 540, 190, 600, 120, '#b8322a', '#fff', 'Bal'); for (const mx of [150, 930]) { rr(mx - 110, 330, 220, 380, 100); fs('#d7ecf7', INK, 8); } X.save(); X.translate(540, 0); const p = (Math.floor(t * 3) % 2); rr(-40, 330, 80, 300, 30); fs('#fff', INK, 6); for (let i = 0; i < 5; i++) line(-40, 350 + i * 60 + p * 30, 40, 330 + i * 60 + p * 30 + 40, 10, '#e63946'); X.restore(); clock(540, 820, 80, t, 3, three ? 0 : 0); }
function book(t, n) { rr(60, 1060, 360, 120, 8); fs('#5d4634'); X.save(); X.translate(240, 1040); X.rotate(-.06); rr(-120, -70, 240, 140, 6); fs('#fff7c2', INK, 5); for (let i = 0; i < n; i++) txt('3 PM ✓', -20 + i * 14, -36 + i * 36, { font: '700 28px Hand', fill: '#1d3557' }); X.restore(); }
function says(who) { return (t) => { const l = TLX.lines.find(m => m.who === who); return l && t > l.start - .05; }; }
SHOTS = [
  SH(0, qA, closeK(0, qA, 540, 990, 1.7), (t) => { shop(t); person({ ...C1, x: 540, y: FY, s: .86, t, m: env('c1', t), ex: 'happy', look: [.4, .2], armR: 'wave' }); }),
  SH(qA, qB, closeK(qA, qB, 460, 1010, 1.6), (t) => { shop(t); person({ ...BAR, x: 580, y: FY, s: .88, t, m: env('barber', t), ex: 'happy', look: [-.3, .8], armR: 'hold', itemR: 'notepad' }); book(t, 1); }),
  SH(qB, qC, closeK(qB, qC, 540, 990, 1.7), (t) => { shop(t); person({ ...C2, x: 540, y: FY, s: .86, t, m: env('c2', t), ex: 'happy', look: [-.4, .2], armL: 'wave' }); }),
  SH(qC, qD, closeK(qC, qD, 460, 1010, 1.6), (t) => { shop(t); person({ ...BAR, x: 580, y: FY, s: .88, t, m: env('barber', t), ex: 'happy', look: [-.3, .8], armR: 'hold', itemR: 'notepad' }); book(t, 2); }),
  SH(qD, qF, closeK(qD, qF, 540, 990, 1.7), (t) => { shop(t); person({ ...C3, x: 540, y: FY, s: .86, t, m: env('c3', t), ex: 'smug', look: [.4, .2], armR: 'phone' }); }),
  SH(qF, qG, closeK(qF, qG, 470, 1010, 1.7), (t) => { shop(t); person({ ...BAR, x: 580, y: FY, s: .88, t, m: env('barber', t), ex: 'happy', look: [-.3, .8], armR: 'hold', itemR: 'notepad', armL: 'up' }); book(t, 3); }),
  SH(qG, qH, [[qG, 540, 1000, 1.08], [qH, 540, 990, 1.14]], (t) => { shop(t, true); person({ ...BAR, x: 180, y: FY, s: .82, t, m: env('barber', t), ex: 'worried', look: [1, 0], armL: 'shrug', armR: 'hold', itemR: 'notepad' }); for (const [o, x] of [[C1, 470], [C2, 690], [C3, 910]]) person({ ...o, x, y: FY, s: .78, t, ex: 'n', look: [-1, 0], flip: true }); }),
  SH(qH, qI, [[qH, 690, 980, 1.35], [qI, 690, 960, 1.45]], (t) => { shop(t, true); for (const [o, x, w] of [[C1, 470, 'c1'], [C2, 690, 'c2'], [C3, 910, 'c3']]) { const on = t > S({ c1: 'l8', c2: 'l9', c3: 'l10' }[w]) - .05; person({ ...o, x, y: FY, s: .78, t, m: env(w, t), ex: on ? 'angry' : 'n', look: [-1, 0], flip: true, armL: on ? 'up' : 'down', armR: on ? 'up' : 'down' }); } }, { sk: E('l10'), amp: 8 }),
  SH(qI, qJ, closeK(qI, qJ, 180, 1000, 1.9), (t) => { shop(t, true); person({ ...BAR, x: 180, y: FY, s: .82, t, m: env('barber', t), ex: 'happy', sweat: true, look: [1, 0], armR: 'up', armL: 'hip' }); }),
  SH(qJ, TE, [[qJ, 820, 1000, 1.6], [TE, 820, 990, 1.7]], (t) => { shop(t, true); person({ ...C1, x: 600, y: FY, s: .78, t, ex: 'smug', look: [1, 0] }); person({ ...C3, x: 860, y: FY, s: .78, t, m: env('c3', t), ex: 'smug', look: [-1, 0], flip: true, armL: 'point' }); }),
  { t0: TE, t1: 99, punch: false, draw: (t) => demoEnding(t, TE, DEM, () => { X.save(); cam(540, 960, 1.05); shop(t, true); person({ ...BAR, x: 540, y: FY, s: .86, t, ex: 'sad', armR: 'hold', itemR: 'notepad' }); X.restore(); }, S('e2') + .05) },
];
OVER = (t) => { hookCard(['POV: your barber still', 'books in a *notebook'], t); card('3:00 PM', t, qG, qG + 1.3, 250, 100); };
