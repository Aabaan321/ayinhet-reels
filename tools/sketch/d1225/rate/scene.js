TLX = TL; TOTAL = +(TL.total + 1.6).toFixed(2);
const CUS = { coat: '#ffb703', kind: 'coat', hair: 'long', hairColor: '#5e3023', seed: 1 };
const OWN = { coat: '#495057', kind: 'hoodie', hair: 'short', hairColor: '#111', seed: 2 };
const FY = 1600, TE = S('e1') - .45;
const qA = E('l1') + .15, qB = E('l2') + .12, qC = E('l3') + .12, qD = E('l4') + .12, qE = E('l5') + .15, qF = E('l6') + .1, qG = E('l7') + .1, qH = E('l8') + .1, qI = E('l9') + .3, qJ = E('l10') + .15;
function store(t) { room('#e9f5db', 1180, '#adb5bd', '#a4acb4', true); sign('Style Point', 540, 180, 560, 110, '#1d3557', '#fff'); line(560, 430, 1020, 430, 8); hangerShirt(640, 600, '#1d4ed8', .8); hangerShirt(780, 600, '#e63946', .8); hangerShirt(920, 600, '#2a9d8f', .8); rr(60, 1000, 420, 180, 10); fs('#8d6e63'); }
function both(t, cex, oex, o = {}) { store(t); person({ ...OWN, x: 300, y: FY, s: .84, t, m: env('own', t), ex: oex, look: [0, .7], armR: 'phone', ...(o.own || {}) }); person({ ...CUS, x: 780, y: FY, s: .84, t, m: env('cust', t), ex: cex, look: [-1, 0], flip: true, ...(o.cus || {}) }); }
function feed(t, t0) { return (w, h) => { X.fillStyle = '#fff'; X.fillRect(0, 0, w, h); circ(80, 90, 40); fs('#495057', INK, 4); txt('stylepoint_shop', 140, 92, { font: '800 34px Inter', fill: INK, align: 'left' }); rr(30, 160, w - 60, 520, 20); fs('#e9f5db', null); hangerShirt(w / 2, 460, '#1d4ed8', 1.3);
  const s = 'Why is business so slow??'; const n = Math.floor(clamp((t - t0) / 1.2) * s.length); txt(s.slice(0, n), 40, 740, { font: '800 38px Inter', fill: INK, align: 'left' }); txt('♡ 0   💬 0', 40, 810, { font: '700 34px Inter', fill: '#888', align: 'left' }); }; }
SHOTS = [
  SH(0, qA, [[0, 540, 1000, 1.0], [qA, 540, 990, 1.1]], (t) => { both(t, 'happy', 'n', { cus: { walk: t * 9, x: 1000 - t * 120 } }); }),
  SH(qA, qB, closeK(qA, qB, 780, 1000, 1.65), (t) => { both(t, 'happy', 'n', { cus: { armR: 'point' } }); }),
  SH(qB, qC, closeK(qB, qC, 300, 1000, 1.8), (t) => { both(t, 'n', 'n'); }),
  SH(qC, qD, closeK(qC, qD, 780, 1000, 1.7), (t) => { both(t, 'sus', 'n', { cus: { armR: 'point' } }); }),
  SH(qD, qE, [[qD, 520, 820, 1.5], [qE, 520, 800, 1.7]], (t) => { both(t, 'sus', 'smug'); }),
  SH(qE, qF, closeK(qE, qF, 780, 1000, 1.7), (t) => { both(t, 'worried', 'n', { cus: { armL: 'hold', itemL: 'card' } }); }),
  SH(qF, qG, closeK(qF, qG, 300, 1000, 1.85), (t) => { both(t, 'n', 'n'); }),
  SH(qG, qH, closeK(qG, qH, 780, 1000, 1.75), (t) => { both(t, 'angry', 'n', { cus: { armL: 'shrug', armR: 'shrug' } }); }, { sk: qG + .05, amp: 6 }),
  SH(qH, qI, [[qH, 300, 1000, 1.7], [qI, 300, 990, 1.95]], (t) => { both(t, 'angry', 'smug'); }),
  SH(qI, TE + .01, [[qI, 540, 980, 1.0], [TE, 540, 960, 1.08]], (t) => { X.fillStyle = '#e9f5db'; X.fillRect(-200, -200, W + 400, H + 400); phone(540, 1000, 700, 1200, feed(t, S('l10')), t); pip(t, qI + .1, TE, { ...OWN, who: 'own', ex: 'sad' }, 'Owner', 880, 1720); }),
  { t0: TE + .01, t1: 99, punch: false, draw: (t) => commentEnd(t, TE, () => { X.save(); cam(540, 960, 1.05); store(t); person({ ...OWN, x: 300, y: FY, s: .84, t, ex: 'sad', armR: 'phone' }); X.restore(); }, ['Rate this shop', '*Comment 1 to 10'], '2 (generous)', null) },
];
CAP.skip.add('e1'); CAP.skip.add('l1');
OVER = (t) => { hookCard(['Rate this shop', '*from 1 to 10'], t, qA); };
