const DEM = ['coffee', 'fashion', 'perfume']; loadDemos(DEM);
TLX = TL; TOTAL = +(TL.total + .7).toFixed(2);
const CUS = { coat: '#fb8500', kind: 'hoodie', hair: 'short', hairColor: '#3a2a20', seed: 1 };
const CL = { coat: '#4361ee', kind: 'overalls', apron: '#4cc9f0', hat: 'cap', hatColor: '#3a0ca3', seed: 2 };
const STR = { coat: '#f1f1f1', kind: 'robe', hair: 'short', hairColor: '#777', seed: 3 };
const FY = 1600, TE = S('e1') - .45;
const qA = E('l1') + .15, qB = E('l2') + .12, qC = E('l3') + .12, qD = E('l4') + .3, qE = E('l5') + .15, qF = E('l6') + .2, qG = E('l7') + .15;
function flat(t) { room('#dee2e6', 1180, '#a8907a', '#9f8771'); windowBox(620, 330, 360, 380, '#bfe3f7'); rr(60, 960, 400, 220, 30); fs('#6d6875'); rr(90, 900, 340, 100, 26); fs('#857e8c'); mess(t); clock(250, 420, 70, t, 12, 0); }
function van(t) { X.fillStyle = '#bde0fe'; X.fillRect(-300, -300, W + 600, 1500); tower(300, 1180, 360, 900, 'TOWER B', '#8d99ae'); tower(800, 1180, 360, 820, 'TOWER D', '#b56576'); X.fillStyle = '#6c757d'; X.fillRect(-300, 1180, W + 600, 900); }
function sparkFlat(t) { room('#fdfcdc', 1180, '#e9d8a6', '#e3d19c', true); windowBox(620, 330, 360, 380, '#bfe3f7'); rr(60, 960, 400, 220, 30); fs('#90e0ef'); for (let i = 0; i < 9; i++) sparkle(120 + (i * 137) % 860, 300 + (i * 211) % 900, 34, t, i); }
function view(t, k) { X.fillStyle = '#bde0fe'; X.fillRect(-300, -300, W + 600, 2400); tower(540, 1700, 640, 1400, 'TOWER D', '#b56576', (r, c) => r === 3 && c === 1);
  const wx = 540, wy = 1700 - 1400 + 110 + 3 * 120 + 40; rr(wx - 175, wy - 95, 350, 320, 10); fs('#fff6bf', INK, 6); for (let i = 0; i < 6; i++) sparkle(wx - 150 + i * 60, wy - 70 + (i % 2) * 140, 22, t, i);
  person({ ...CL, x: wx - 60, y: wy + 210, s: .32, t, ex: 'happy', armR: 'wave', m: env('cl', t) }); person({ ...STR, x: wx + 70, y: wy + 210, s: .32, t, ex: 'happy', armL: 'up', m: env('str', t), flip: true }); }
SHOTS = [
  SH(0, qA, closeK(0, qA, 540, 1000, 1.6), (t) => { flat(t); person({ ...CUS, x: 540, y: FY, s: .88, t, m: env('cust', t), ex: 'happy', look: [.4, .2], armR: 'phone' }); }),
  SH(qA, qB, closeK(qA, qB, 540, 1000, 1.75), (t) => { van(t); person({ ...CL, x: 540, y: FY, s: .88, t, m: env('cl', t), ex: 'sus', look: [-.4, .2], armR: 'phone' }); }),
  SH(qB, qC, closeK(qB, qC, 540, 1000, 1.85), (t) => { flat(t); person({ ...CUS, x: 540, y: FY, s: .88, t, m: env('cust', t), ex: 'angry', look: [.4, .2], armR: 'phone', armL: 'up' }); }, { sk: qB + .05, amp: 10 }),
  SH(qC, qD, closeK(qC, qD, 540, 1000, 1.7), (t) => { van(t); person({ ...CL, x: 540, y: FY, s: .88, t, m: env('cl', t), ex: 'happy', look: [-.4, .2], armR: 'phone', armL: 'up' }); }),
  SH(qD, qE, [[qD, 540, 1000, 1.1], [qE, 540, 990, 1.25]], (t) => { flat(t); person({ ...CUS, x: 540, y: FY, s: .88, t, m: env('cust', t), ex: 'sus', look: [.6, -.2], armR: 'phone' }); }),
  SH(qE, qF, closeK(qE, qF, 540, 1000, 1.65), (t) => { sparkFlat(t); person({ ...CL, x: 540, y: FY, s: .88, t, m: env('cl', t), ex: 'happy', look: [-.4, .2], armR: 'phone', armL: 'hold', itemL: 'wrench' }); }),
  SH(qF, qG, [[qF, 540, 1000, 1.0], [qG, 540, 760, 1.9]], (t) => { view(t); }),
  SH(qG, TE, closeK(qG, TE, 540, 1000, 1.75), (t) => { flat(t); person({ ...CUS, x: 540, y: FY, s: .88, t, m: env('cust', t), ex: 'shock', look: [.6, -.4], armR: 'phone' }); }, { sk: qG + .05, amp: 10 }),
  { t0: TE, t1: 99, punch: false, draw: (t) => demoEnding(t, TE, DEM, () => { X.save(); cam(540, 960, 1.05); flat(t); person({ ...CUS, x: 540, y: FY, s: .88, t, ex: 'sad' }); X.restore(); }, S('e2') + .05) },
];
OVER = (t) => { hookCard(['POV: you booked a cleaner', '*by phone'], t); card('12:00 PM', t, qD, qD + 1.3, 250, 100); bubble(t, S('l1') + 1.2, 'TOWER B · FLAT 1204', 520, '#2b7cf0', 640, 44, qA); };
