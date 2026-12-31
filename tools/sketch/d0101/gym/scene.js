const DEM = ['autogym', 'coffee', 'perfume']; loadDemos(DEM);
TLX = TL; TOTAL = +(TL.total + .5).toFixed(2);
const CUS = { coat: '#3a86ff', kind: 'hoodie', hair: 'short', hairColor: '#111', hat: 'band', hatColor: '#e63946', seed: 1 };
const OWN = { coat: '#1d1d1f', kind: 'hoodie', hair: 'slick', hairColor: '#111', seed: 2 };
const FY = 1600, TE = S('e1') - .45, q = id => E(id) + .12;
const qA = q('l1'), qB = q('l2'), qC = q('l3'), qD = q('l4'), qE = q('l5');
function callCus(t, m, d, ex, o = {}) { homeNY(t, m, d); person({ ...CUS, x: 560, y: FY, s: .88, t, m: env('cus', t), ex, look: [.4, -.3], armR: 'phone', ...o }); }
function callOwn(t, ex, o = {}) { gymDesk(t); person({ ...OWN, x: 540, y: FY, s: .88, t, m: env('own', t), ex, look: [0, .3], armR: 'phone', ...o }); deskTop(1290); dumbbell(300, 1260, .8, '#e63946'); }
function sofa(t, o = {}) { homeRoom(t); calendar(260, 720, 'MAR', '1', '#e63946'); noteCard(820, 860, 'New year,', 'NEW ME!', o.cross ?? 1); lying({ ...CUS, hat: 'none', s: .62, t, m: env('cus', t), ex: o.ex || 'smug', look: [1, -.3], armL: 'down', armR: { x: 150, y: -560 } }, 600, 1000); chipsBag(330, 880, .55); }
SHOTS = [
  SH(0, qA, [[0, 540, 1040, 1.0], [qA, 560, 1000, 1.25]], (t) => { callCus(t, 'JAN', '1', 'happy', { armL: 'up' }); }),
  SH(qA, qB, closeK(qA, qB, 540, 1000, 1.7), (t) => { callOwn(t, 'smug', { armL: 'hip' }); }),
  SH(qB, qC, [[qB, 540, 1040, 1.0], [qC, 520, 1010, 1.3]], (t) => { callCus(t, 'JAN', '3', 'sus', { armL: 'hip' }); }),
  SH(qC, qD, closeK(qC, qD, 540, 1000, 1.8), (t) => { callOwn(t, 'worried', { armL: 'shrug' }); }, { sk: S('l4') + .2, amp: 8 }),
  SH(qD, qE, [[qD, 540, 1040, 1.0], [qE, 540, 1000, 1.35]], (t) => { callOwn(t, 'happy', { armL: 'up' }); }),
  SH(qE, TE, [[qE, 540, 1040, 1.0], [S('l6') + .5, 400, 980, 1.3], [TE - .5, 760, 860, 1.6], [TE, 780, 860, 1.65]], (t) => { sofa(t, { cross: clamp((t - E('l6') + .3) / .5) }); }, { sk: S('l6'), amp: 10 }),
  { t0: TE, t1: 99, punch: false, draw: (t) => demoEnding(t, TE, DEM, () => { X.save(); cam(540, 1000, 1.05); sofa(t, { cross: 1 }); X.restore(); }, S('e2') + .05) },
];
OVER = (t) => { hookCard(['POV: you try to join a gym', '*on January 1st'], t, qA); card('JANUARY 3', t, qB - .05, qB + 1.1, 250, 104); card('MARCH', t, qD - .05, qD + 1.1, 250, 120); };
