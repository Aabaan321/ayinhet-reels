const DEM = ['automove', 'fashion', 'coffee']; loadDemos(DEM);
TLX = TL; TOTAL = +(TL.total + .5).toFixed(2);
const CUS = { coat: '#e76f51', kind: 'dress', hair: 'long', hairColor: '#3a2a20', seed: 1 };
const OWN = { coat: '#2a9d8f', kind: 'overalls', apron: '#264653', hair: 'short', hairColor: '#111', hat: 'cap', hatColor: '#264653', seed: 2 };
const FR = [{ coat: '#8338ec', kind: 'hoodie', hair: 'short', hairColor: '#111', seed: 5 }, { coat: '#ffb703', kind: 'coat', hair: 'bun', hairColor: '#5a3825', seed: 6 }];
const FY = 1600, TE = S('e1') - .45, q = id => E(id) + .12;
const qA = q('l1'), qB = q('l2'), qC = q('l3'), qD = q('l4'), qE = q('l5');
function oldFlat(t) { flat(t, false); for (let i = 0; i < 2; i++) mBox(700 + i * 190, 1110, 1, 0, ['BOOKS', 'FRAGILE'][i]); }
function callCus(t, ex, o = {}) { oldFlat(t); person({ ...CUS, x: 480, y: FY, s: .88, t, m: env('cus', t), ex, look: [.5, -.2], armR: 'phone', ...o }); }
function callOwn(t, ex, o = {}) { moveOffice(t); person({ ...OWN, x: 560, y: FY, s: .88, t, m: env('own', t), ex, look: [0, .2], armR: 'phone', ...o }); }
function vanShot(t, ex) { street(t); bush(150, 1180, 70); moveVan(560, 1250, 1.1); person({ ...OWN, x: 860, y: 1620, s: .8, t, m: env('own', t), ex, look: [-.3, -.2], armR: 'phone', armL: 'up' }); }
function moved(t, o = {}) { newFlat(t); lying({ ...FR[0], s: .5, t, ex: 'sad', bob: false }, 820, 1500); lying({ ...FR[1], s: .5, t, ex: 'sad', bob: false }, 1080, 1700); person({ ...CUS, x: 250, y: 1560, s: .8, t, m: env('cus', t), ex: o.ex || 'smug', look: [.6, -.2], armR: 'phone', armL: 'hip', sweat: true }); }
SHOTS = [
  SH(0, qA, [[0, 540, 1040, 1.0], [qA, 500, 1010, 1.25]], (t) => { callCus(t, 'happy', { armL: 'point' }); }),
  SH(qA, qB, closeK(qA, qB, 560, 1000, 1.7), (t) => { callOwn(t, 'smug', { armL: 'hip' }); }),
  { t0: qB, t1: qC, draw: (t) => phoneBig(t, qB, photoGrid(t, qB + .35), '#fde2e4') },
  SH(qC, qD, [[qC, 560, 1000, 1.5], [qD, 560, 980, 1.9]], (t) => { callOwn(t, 'sus', { armL: 'point' }); }, { sk: S('l4') + 1.6, amp: 8 }),
  SH(qD, qE, [[qD, 560, 1040, .95], [qE, 700, 1000, 1.25]], (t) => { vanShot(t, 'happy'); }),
  SH(qE, TE, [[qE, 540, 1040, 1.0], [S('l6') + .2, 360, 980, 1.4], [S('l6') + 1.6, 620, 1160, 1.05], [TE, 640, 1160, 1.1]], (t) => { moved(t); }, { sk: S('l6') + .1, amp: 10 }),
  { t0: TE, t1: 99, punch: false, draw: (t) => demoEnding(t, TE, DEM, () => { X.save(); cam(540, 1000, 1.05); moved(t); X.restore(); }, S('e2') + .05) },
];
OVER = (t) => { hookCard(['POV: you ask a mover', '*for a price'], t, qA);
  const b = [['THE FLOOR?', 0, 290, 1610], ['THE LIFT?', .9, 790, 1610], ['THE SOFA?', 1.8, 540, 1760]]; if (t > qC && t < qD) b.forEach(([s, o, x, y]) => { const tt = S('l4') + o; if (t < tt) return; const k = back((t - tt) / .3); X.save(); X.translate(x, y); X.scale(k, k); rr(-210, -55, 420, 110, 40); fs('#e63946', INK, 6); txt(s, 0, 4, { font: '900 50px Inter', fill: '#fff' }); X.restore(); });
  card('5 DAYS LATER', t, qD - .05, qD + 1.2, 250, 100); };
