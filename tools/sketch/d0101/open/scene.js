const DEM = ['autoopen', 'coffee', 'fashion']; loadDemos(DEM);
TLX = TL; TOTAL = +(TL.total + .5).toFixed(2);
const DAD = { coat: '#457b9d', kind: 'coat', hair: 'short', hairColor: '#111', seed: 2 };
const FY = 1600, TE = S('e1') - .45, q = id => E(id) + .12;
const qA = q('l1'), qB = q('l2'), qC = q('l3'), qD = q('l4'), qE = q('l5');
function pageScreen(w, h) { X.fillStyle = '#fff'; X.fillRect(0, 0, w, h); }
function home(t) { homeRoom(t); calendar(260, 720, 'JAN', '1', '#e63946'); person({ ...DAD, x: 420, y: FY, s: .86, t, m: env('dad', t), ex: 'happy', look: [.3, -.3], armR: 'phone', armL: 'point' }); kid(800, FY, .62, t, { m: env('kid', t), ex: 'happy', look: [-1, -.3], armL: 'up', armR: 'up' }); if (t > .4) { X.save(); X.translate(690, 880); const k = back((t - .4) / .3); X.scale(k, k); rr(-190, -70, 380, 140, 30); fs('#fff', INK, 6); txt('OPEN DAILY ✓', 0, 4, { font: '900 48px Inter', fill: '#2a9d8f' }); X.restore(); } }
function drive(t) { X.fillStyle = '#cde7f6'; X.fillRect(-400, -400, W + 800, 1600); floor(1300, '#6c757d', '#666'); for (let i = 0; i < 8; i++) { const x = ((i * 300 - t * 900) % 2400 + 2400) % 2400 - 400; bush(x, 1300, 70); } for (let i = 0; i < 6; i++) { const x = ((i * 420 - t * 1400) % 2520 + 2520) % 2520 - 400; rr(x, 1420, 160, 18, 9); fs('#fff', null); }
  X.save(); X.translate(0, Math.sin(t * 20) * 3); car(540, 1460, 1.25, '#e63946', { driver: () => { person({ ...DAD, x: -95, y: 60, s: .36, t, bob: false, ex: 'happy', look: [-1, 0] }); kid(0, 50, .28, t, { bob: false, m: env('kid', t), ex: 'sad', look: [-1, 0] }); } }); X.restore(); }
function shop(t, o = {}) { burgerShop(t, o.nk || 0); car(1120, 1700, .8, '#e63946'); person({ ...DAD, x: 330, y: FY, s: .86, t, m: env('dad', t), ex: o.dex || 'happy', look: o.dlook || [.3, -.6], armL: o.darm || 'down', armR: o.darmR || 'down' }); kid(700, FY, .62, t, { m: env('kid', t), ex: o.kex || 'n', look: o.klook || [-.5, -.5], armL: o.karm || 'down' }); }
SHOTS = [
  SH(0, qA, [[0, 540, 1040, 1.0], [qA, 520, 1010, 1.2]], (t) => { home(t); }),
  SH(qA, qB, [[qA, 540, 1250, 1.15], [qB, 480, 1180, 1.6]], (t) => { drive(t); }),
  SH(qB, qC, [[qB, 540, 1040, 1.0], [qC, 540, 1020, 1.05]], (t) => { shop(t, { darm: 'up', darmR: 'up', kex: 'happy' }); }),
  SH(qC, qD, closeK(qC, qD, 700, 1180, 1.8), (t) => { shop(t, { kex: 'sad', karm: 'point', dex: 'shock' }); }, { sk: S('l4') + .3, amp: 8 }),
  SH(qD, qE, [[qD, 540, 780, 1.3], [qE - .4, 540, 800, 2.0], [qE, 540, 800, 2.05]], (t) => { shop(t, { nk: clamp((t - S('l5') - .3) / 1.2), dex: 'angry' }); }),
  SH(qE, TE, [[qE, 700, 1250, 1.5], [TE - .5, 900, 1350, 1.25], [TE, 900, 1350, 1.27]], (t) => { shop(t, { kex: 'sus', klook: [1, .3], karm: 'point', dex: 'sad', dlook: [1, .3] }); }),
  { t0: TE, t1: 99, punch: false, draw: (t) => demoEnding(t, TE, DEM, () => { X.save(); cam(540, 1000, 1.05); shop(t, { dex: 'sad', kex: 'sus' }); X.restore(); }, S('e2') + .05) },
];
OVER = (t) => { hookCard(["POV: their page says", "*'Open daily'"], t, qA); card('JANUARY 1', t, .1, qA - .1, 1700, 90); card('40 MINUTES LATER', t, qA - .05, qA + 1.2, 250, 88); };
