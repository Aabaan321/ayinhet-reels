const DEM = ['autotutor', 'coffee', 'fashion']; loadDemos(DEM);
TLX = TL; TOTAL = +(TL.total + .5).toFixed(2);
const MOM = { coat: '#e76f51', kind: 'coat', hair: 'long', hairColor: '#3a2a20', seed: 1 };
const TUT = { coat: '#8338ec', kind: 'coat', hair: 'bun', hairColor: '#222', glasses: true, seed: 2 };
const FY = 1600, TE = S('e1') - .45;
const qA = E('l1') + .15, qB = E('l2') + .3, qC = E('l3') + .15, qD = E('l4') + .3, qE = E('l4b') + .15, qF = E('l4c') + .3, qG = E('l5') + .15, qH = E('l6') + .15;
const sp1 = 1.4;
function stacks(n, t) { for (let i = 0; i < n; i++) { const x = 180 + (i % 5) * 190, h = 120 + ((i * 37) % 5) * 40 + Math.floor(i / 5) * 160; for (let j = 0; j < h; j += 18) { rr(x - 70 + Math.sin(j + i) * 6, 1180 - j - 18, 140, 16, 3); fs(j % 36 ? '#fff' : '#fff6bf', INK, 3); } } }
function tutor(t, ex, n, o = {}) { tutorRoom(t); rr(160, 1060, 520, 30, 6); fs('#8d6e63'); stacks(n, t); person({ ...TUT, x: 420, y: FY, s: .86, t, m: env('tut', t), ex, look: [.3, .3], armR: 'phone', ...o }); }
function home(t, ex, ks, o = {}) { momHome(t); person({ ...MOM, x: 380, y: FY, s: .86, t, m: env('mom', t), ex, look: [.5, .3], armR: 'phone', ...o }); kid(730, FY, ks, t, { m: env('kid', t), ex: o.kex || 'n', look: [-.6, 0], flip: true, ...(o.kid || {}) }); }
SHOTS = [
  SH(0, sp1, [[0, 540, 1040, 1.0], [sp1, 540, 1030, 1.1]], (t) => { home(t, 'happy', .5, { kex: 'sad' }); }),
  SH(sp1, qA, closeK(sp1, qA, 400, 1000, 1.7), (t) => { home(t, 'happy', .5, { armL: 'point' }); }),
  SH(qA, qB, closeK(qA, qB, 420, 1000, 1.65), (t) => { tutor(t, 'happy', 1, { armL: 'hip' }); }),
  SH(qB, qC, [[qB, 540, 1040, 1.05], [qC, 520, 1020, 1.2]], (t) => { home(t, 'sus', .55); }),
  SH(qC, qD, closeK(qC, qD, 420, 1000, 1.55), (t) => { tutor(t, 'happy', 4, { sweat: true }); }),
  SH(qD, qE, [[qD, 540, 1040, 1.05], [qE, 480, 1010, 1.3]], (t) => { home(t, 'angry', .64, { armL: 'up' }); }, { sk: S('l4b') + .2, amp: 8 }),
  SH(qE, qF, [[qE, 540, 960, 1.05], [qF, 480, 960, 1.2]], (t) => { tutor(t, 'worried', 12, { sweat: true }); }),
  SH(qF, qG, closeK(qF, qG, 420, 1000, 1.6), (t) => { tutor(t, 'happy', 12, { armL: 'up' }); }),
  SH(qG, qH, [[qG, 560, 1020, 1.1], [qH, 520, 1000, 1.25]], (t) => { home(t, 'smug', .74, { armL: 'hip', kex: 'happy', kid: { armL: 'hold' } }); certificate(870, 1270, .8, t); }),
  SH(qH, TE, [[qH, 720, 1180, 1.5], [TE, 720, 1170, 1.65]], (t) => { home(t, 'smug', .74, { kex: 'happy', kid: { armL: 'hold', armR: 'phone' } }); certificate(870, 1270, .8, t); }),
  { t0: TE, t1: 99, punch: false, draw: (t) => demoEnding(t, TE, DEM, () => { X.save(); cam(540, 960, 1.05); home(t, 'smug', .74, { kex: 'happy' }); certificate(870, 1270, .8, t); X.restore(); }, S('e2') + .05) },
];
OVER = (t) => { hookCard(['POV: you asked a tutor', '*for one free slot'], t, qA + .2); card('DAY 3', t, qB - .1, qB + 1.1, 250, 110); card('2 MONTHS LATER', t, qD - .1, qD + 1.2, 250, 92); card('6 MONTHS LATER', t, qF - .1, qF + 1.2, 250, 92); };
