const DEM = ['autocar', 'fashion', 'coffee']; loadDemos(DEM);
TLX = TL; TOTAL = +(TL.total + .7).toFixed(2);
const DAN = { coat: '#f9c74f', kind: 'hoodie', hair: 'short', hairColor: '#c9a227', glasses: true, seed: 1 };
const AGT = { coat: '#1d3557', kind: 'suit', hair: 'slick', hairColor: '#151515', tie: '#e63946', seed: 2 };
const FY = 1600, TE = S('e1') - .45;
const qA = E('l1') + .15, qB = E('l2') + .3, qC = E('l3') + .15, qD = E('l4') + .3, qE = E('l5') + .15, qF = E('l6') + .35, qG = E('l7') + .2;
function hotel(t) { room('#cdeffd', 1180, '#e9c46a', '#e0bb5f'); windowBox(560, 340, 420, 420, '#90e0ef', false); X.fillStyle = '#f4d58d'; X.fillRect(564, 640, 412, 116); circ(880, 440, 40); fs('#ffd23f', null); for (let i = 0; i < 2; i++) { line(620 + i * 160, 640, 640 + i * 160, 520, 6, '#2d6a4f'); circ(640 + i * 160, 510, 34); fs('#52b788'); } rr(60, 980, 420, 190, 20); fs('#ffffff'); }
function office(t) { room('#e5e5e5', 1180, '#9a8c98', '#8f8290'); sign('FAST WHEELS RENT A CAR', 540, 190, 840, 110, '#e63946', '#fff', 'Bal'); car(780, 1180, .62, '#264653'); rr(60, 960, 440, 220, 10); fs('#4a4e69'); }
SHOTS = [
  SH(0, qA, closeK(0, qA, 540, 1000, 1.6), (t) => { hotel(t); person({ ...DAN, x: 540, y: FY, s: .88, t, m: env('dan', t), ex: 'happy', look: [.4, .2], armR: 'phone' }); }),
  SH(qA, qB, closeK(qA, qB, 420), (t) => { office(t); person({ ...AGT, x: 420, y: FY, s: .88, t, m: env('agent', t), ex: 'smug', look: [.4, .2], armR: 'phone', armL: 'hip' }); }),
  SH(qB, qC, closeK(qB, qC, 540, 1000, 1.7), (t) => { hotel(t); person({ ...DAN, x: 540, y: FY, s: .88, t, m: env('dan', t), ex: 'sus', look: [.4, .2], armR: 'phone' }); }),
  SH(qC, qD, closeK(qC, qD, 420), (t) => { office(t); person({ ...AGT, x: 420, y: FY, s: .88, t, m: env('agent', t), ex: 'happy', look: [.4, .2], armR: 'phone', armL: 'hold', itemL: 'mug' }); }),
  SH(qD, qE, closeK(qD, qE, 540, 1000, 1.8), (t) => { hotel(t); person({ ...DAN, x: 540, y: FY, s: .88, t, m: env('dan', t), ex: 'angry', look: [.4, .2], armR: 'phone', armL: 'up' }); }, { sk: qD + .05, amp: 10 }),
  SH(qE, qF, closeK(qE, qF, 420, 1000, 1.85), (t) => { office(t); person({ ...AGT, x: 420, y: FY, s: .88, t, m: env('agent', t), ex: 'smug', look: [.4, .2], armR: 'phone', armL: 'up' }); }),
  SH(qF, qG, closeK(qF, qG, 420, 1000, 1.6), (t) => { office(t); person({ ...AGT, x: 420, y: FY, s: .88, t, m: env('agent', t), ex: 'happy', look: [.4, .2], armR: 'phone', armL: 'wave' }); }),
  SH(qG, TE, [[qG, 540, 1000, 1.12], [TE, 560, 980, 1.22]], (t) => { airport(t); suitcase(760, FY, 1.1); person({ ...DAN, coat: '#ef476f', x: 520, y: FY, s: .88, t, m: env('dan', t), ex: 'smug', look: [.4, .2], armR: 'phone', armL: { x: 230, y: -380 } }); }),
  { t0: TE, t1: 99, punch: false, draw: (t) => demoEnding(t, TE, DEM, () => { X.save(); cam(540, 960, 1.05); office(t); person({ ...AGT, x: 420, y: FY, s: .88, t, ex: 'sad' }); X.restore(); }, S('e2') + .05) },
];
OVER = (t) => { hookCard(['POV: you asked a car rental', '*"is the SUV free?"'], t); card('DAY 2', t, qB, qB + 1.2, 250, 104); card('DAY 5', t, qD, qD + 1.2, 250, 104); card('DAY 7 · LAST DAY', t, qF, qF + 1.3, 250, 88); };
