const DEM = ['autoresto', 'coffee', 'fashion']; loadDemos(DEM);
TLX = TL; TOTAL = +(TL.total + .5).toFixed(2);
const CUS = { coat: '#ef476f', kind: 'dress', hair: 'long', hairColor: '#1b1b1b', seed: 1 };
const DATE = { coat: '#264653', kind: 'suit', tie: '#e9c46a', hair: 'short', hairColor: '#111', seed: 4 };
const OWN = { coat: '#6d597a', kind: 'apron', apron: '#f8edeb', hair: 'slick', hairColor: '#111', seed: 2 };
const CHF = [{ coat: '#fff', kind: 'apron', apron: '#eee', hair: 'short', hairColor: '#333', seed: 5 }, { coat: '#fff', kind: 'apron', apron: '#eee', hair: 'bun', hairColor: '#3a2a20', seed: 6 }, { coat: '#fff', kind: 'apron', apron: '#eee', hair: 'short', hairColor: '#111', seed: 7 }];
const FY = 1600, TE = S('e1') - .45, q = id => E(id) + .12;
const qA = q('l1'), qB = q('l2'), qC = q('l3'), qD = E('l4') + .3, qE = q('l5'), qF = q('l6'), qG = E('l7') + .3;
function callCus(t, ex, o = {}) { homeRoom(t); person({ ...CUS, x: 420, y: FY, s: .88, t, m: env('cus', t), ex, look: [.6, .2], armR: 'phone', ...o }); }
function callOwn(t, ex, o = {}) { nyeResto(t); speaker(150, 1250, t, 1.1); speaker(930, 1250, t, 1.1); noteFly(t, 150, 900); noteFly(t, 930, 900); person({ ...OWN, x: 540, y: FY, s: .88, t, m: env('own', t), ex, look: [0, .3], armR: 'phone', ...o }); }
// long-table hall: camera pans; x0 = start of table
const TX0 = -900, NCH = 14;
function hall(t, o = {}) { X.fillStyle = '#2d1e2f'; X.fillRect(-3000, -3000, 7000, 4250); X.fillStyle = '#56393a'; X.fillRect(-3000, 1250, 7000, 3000); nyeResto(t); for (let i = 0; i < 40; i++) { circ(-1500 + i * 90, 300 + Math.sin(i) * 20, 12); fs(['#ffd23f', '#ff006e', '#3a86ff'][i % 3], null); } line(-1500, 300, 2200, 300, 3, '#888'); longTable(t, TX0, NCH, 1380); if (o.chefs) CHF.forEach((c, i) => { const k = clamp((t - o.chefs - i * .25) / .5); const x = lerp(1500, 380 + i * 190, k); person({ ...c, x, y: 1560, s: .62, t, ex: 'happy', walk: k < 1 ? t * 9 : null, look: [-1, 0], flip: true }); chefHat(x, 1560, .62); if (t > S('l8') - .2) partyHat(x, 1560 - 40, .62, ['#ffd23f', '#ff006e', '#3a86ff'][i]); });
  person({ ...CUS, x: -650, y: 1560, s: .7, t, m: env('cus', t), ex: o.cex || 'happy', look: [1, 0], armL: o.carm || 'down' }); partyHat(-650, 1560, .7, '#3a86ff');
  person({ ...DATE, x: -470, y: 1560, s: .7, t, ex: o.dex || 'happy', look: [-1, 0], flip: true }); partyHat(-470, 1560, .7, '#06d6a0');
  person({ ...OWN, x: o.ox ?? 150, y: 1560, s: .7, t, m: env('own', t), ex: o.oex || 'happy', look: [-1, 0], flip: true, armL: o.oarm || 'down', armR: o.oarmR || 'down' }); }
const tM = S('l8') - .9; // countdown starts
SHOTS = [
  SH(0, qA, [[0, 540, 1040, 1.0], [qA, 480, 1010, 1.25]], (t) => { callCus(t, 'happy', { armL: 'point' }); }),
  SH(qA, qB, closeK(qA, qB, 540, 980, 1.6), (t) => { callOwn(t, 'worried', { armL: 'shrug' }); }, { sk: S('l2'), amp: 10 }),
  SH(qB, qC, closeK(qB, qC, 420, 990, 1.85), (t) => { callCus(t, 'angry', { armL: 'up' }); }, { sk: S('l3'), amp: 12 }),
  SH(qC, qD, [[qC, 540, 1040, 1.0], [qD, 540, 1000, 1.5]], (t) => { callOwn(t, 'happy', { armL: 'up' }); }),
  SH(qD, qE, [[qD, -560, 1150, 1.15], [qE - 1.0, -560, 1150, 1.2], [qE - .1, 820, 1150, 1.0], [qE, 830, 1150, 1.0]], (t) => { hall(t, { oarm: 'point', ox: t < qE - .9 ? -250 : 150 }); }),
  SH(qE, qF, [[qE, -560, 1130, 1.6], [qF, -560, 1120, 1.7]], (t) => { hall(t, { cex: 'shock', dex: 'shock', carm: 'up', ox: 150 }); }, { sk: S('l6'), amp: 12 }),
  SH(qF, tM, [[qF, 150, 1130, 1.5], [tM - .4, 100, 1150, .82], [tM, 100, 1150, .8]], (t) => { hall(t, { chefs: E('l7') - .3, oarm: 'up' }); }),
  SH(tM, TE, [[tM, 100, 1150, .8], [S('l8') + .2, 100, 1150, .86], [TE - .7, -560, 1130, 1.5], [TE, -560, 1130, 1.55]], (t) => { hall(t, { chefs: -9, oarm: 'up', oarmR: 'up', cex: t > TE - .8 ? 'sad' : 'shock', dex: 'sus' }); }),
  { t0: TE, t1: 99, punch: false, draw: (t) => demoEnding(t, TE, DEM, () => { X.save(); cam(100, 1150, .85); hall(t, { chefs: -9, oarm: 'up' }); X.restore(); }, S('e2') + .05) },
];
OVER = (t) => { hookCard(['POV: you booked a New', "*Year's Eve table by phone"], t, qA + .1); card("NEW YEAR'S EVE, 8 PM", t, qD + .05, qD + 1.2, 250, 78); card('TABLE FOR 28', t, qE - .95, qE + .3, 420, 100);
  if (t > tM && t < S('l8') + .1) { const n = 3 - Math.floor((t - tM) / .3); if (n >= 1) { const k = back(((t - tM) % .3) / .2); X.save(); X.translate(W / 2, 640); X.scale(k, k); txt(String(n), 0, 0, { font: '900 300px Inter', fill: '#ffd23f', stroke: INK, sw: 16 }); X.restore(); } }
  if (t > S('l8') && t < TE) { X.save(); fireworks(t, 4, 420); X.restore(); } };
