const DEM = ['perfume', 'fashion', 'coffee']; loadDemos(DEM);
TLX = TL; TOTAL = +(TL.total + .7).toFixed(2);
const CUS = { coat: '#ff70a6', kind: 'dress', hair: 'long', hairColor: '#2b1d14', seed: 1 };
const SHP = { coat: '#212529', kind: 'suit', tie: '#ffd23f', hair: 'slick', hairColor: '#111', glasses: 'sun', seed: 2 };
const DAD = { coat: '#6c757d', kind: 'coat', hair: 'short', hairColor: '#aaa', seed: 3 };
const FY = 1600, TE = S('e1') - .45;
const qA = E('l1') + .15, qB = E('l2') + .15, qC = E('l3') + .15, qD = E('l4') + .15, qE = E('l5') + .3, qE2 = S('l6') + .6, qF = E('l6') + .15;
function home(t) { room('#cdeac0', 1180, '#b08968', '#a47e5e'); windowBox(640, 380, 320, 360, '#bfe3f7'); rr(60, 980, 420, 200, 30); fs('#ffc6ff'); }
function boutique(t) { room('#240046', 1180, '#3c096c', '#35085f'); sign('Maison Oud', 540, 190, 560, 120, '#ffd23f', '#240046'); for (let i = 0; i < 2; i++) { line(80, 500 + i * 220, 460, 500 + i * 220, 8, '#ffd23f'); for (let j = 0; j < 3; j++) bottle(140 + j * 120, 495 + i * 220, .5); } }
function roomStink(t, k) { home(t); catDraw(860, 1180, .8 + .0 * t, t); }
SHOTS = [
  SH(0, qA, closeK(0, qA, 540, 1000, 1.6), (t) => { home(t); person({ ...CUS, x: 540, y: FY, s: .88, t, m: env('cust', t), ex: 'happy', look: [.4, .2], armR: 'phone' }); }),
  SH(qA, qB, closeK(qA, qB, 600, 1000, 1.7), (t) => { boutique(t); person({ ...SHP, x: 620, y: FY, s: .88, t, m: env('shop', t), ex: 'smug', look: [-.4, .2], armR: 'phone', armL: 'hip' }); }),
  SH(qB, qC, closeK(qB, qC, 540, 1000, 1.85), (t) => { home(t); person({ ...CUS, x: 540, y: FY, s: .88, t, m: env('cust', t), ex: 'sus', look: [.4, .2], armR: 'phone' }); }),
  SH(qC, qD, [[qC, 600, 1000, 1.6], [qD, 600, 960, 1.9]], (t) => { boutique(t); person({ ...SHP, x: 620, y: FY, s: .88, t, m: env('shop', t), ex: 'smug', look: [-.4, .2], armR: 'phone', armL: 'up' }); }),
  SH(qD, qE, closeK(qD, qE, 540, 1000, 1.7), (t) => { home(t); person({ ...CUS, x: 540, y: FY, s: .88, t, m: env('cust', t), ex: 'happy', look: [.4, .2], armR: 'phone', armL: 'up' }); }),
  SH(qE, qE2, [[qE, 540, 1000, 1.1], [qE2, 540, 980, 1.2]], (t) => { home(t); catDraw(860, 1180, .8, t); person({ ...CUS, x: 460, y: FY, s: .86, t, ex: 'happy', look: [.6, -.3], armR: { x: 150, y: -840 } }); bottle(589, 930, .42); const k = ramp(t, qE + .35, qE2); if (t > qE + .35 && t < qE + .6) { for (let i = 0; i < 8; i++) { circ(620 + i * 22, 820 - i * 6, 8 + i); X.fillStyle = 'rgba(180,220,120,.6)'; X.fill(); } } stink(600, 820, t, k); }, { sk: qE + .4, amp: 6 }),
  SH(qE2, qF, closeK(qE2, qF, 500, 1000, 1.7), (t) => { home(t); stink(540, 900, t, 1); person({ ...CUS, x: 500, y: FY, s: .88, t, m: env('cust', t), ex: 'worried', look: [0, .3], sweat: true }); }),
  SH(qF, TE, [[qF, 540, 1000, 1.05], [TE, 540, 990, 1.15]], (t) => { home(t); stink(540, 900, t, 1); person({ ...CUS, x: 300, y: FY, s: .84, t, ex: 'sad', look: [1, 0], sweat: true }); person({ ...DAD, x: 800, y: FY, s: .86, t, m: env('dad', t), ex: 'angry', look: [-1, 0], flip: true, armR: 'point', walk: t < qF + .6 ? t * 9 : null }); catDraw(560 + (t - qF) * 500, 1180, .6, t); }, { sk: qF + .1, amp: 8 }),
  { t0: TE, t1: 99, punch: false, draw: (t) => demoEnding(t, TE, DEM, () => { X.save(); cam(540, 960, 1.05); home(t); stink(540, 900, t, .6); X.restore(); }, S('e2') + .05) },
];
OVER = (t) => { hookCard(['POV: you asked a perfume shop', '*"what does it smell like?"'], t); card('3 DAYS LATER', t, qE, qE + 1.3, 250, 92); };
