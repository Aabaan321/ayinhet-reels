const DEM = ['autophone', 'fashion', 'coffee']; loadDemos(DEM);
TLX = TL; TOTAL = +(TL.total + .5).toFixed(2);
const CUS = { coat: '#2a9d8f', kind: 'hoodie', hair: 'short', hairColor: '#3a2a20', seed: 1 };
const SHP = { coat: '#1d3557', kind: 'overalls', hair: 'spiky', glasses: true, seed: 2 };
const FY = 1600, TE = S('e1') - .45;
const qA = E('l1') + .15, qB = E('l2') + .3, qC = E('l3') + .3, qD = E('l4') + .3, qE = E('l5') + .15, qF = E('l6') + .15, qG = E('l7') + .25;
const sp1 = 1.1;
function benchPhone(t, mode) { phoneFlat(530, 1010, .42, t, mode); tag(620, 930, .8, '318', .3); }
function two(t, cex, sex, o = {}) { repairShop(t); if (o.bp) benchPhone(t, o.bp); person({ ...SHP, x: 760, y: FY, s: .84, t, m: env('shp', t), ex: sex, look: [-1, .2], flip: true, ...(o.shp || {}) }); person({ ...CUS, x: 300, y: FY, s: .84, t, m: env('cust', t), ex: cex, look: [1, 0], ...(o.cus || {}) }); }
SHOTS = [
  SH(0, sp1, [[0, 540, 1020, 1.0], [sp1, 540, 1010, 1.1]], (t) => { two(t, 'worried', 'n', { cus: { armR: 'point' } }); }),
  SH(sp1, qA, [[sp1, 540, 960, 1.0], [qA, 540, 950, 1.08]], (t) => { X.fillStyle = '#e3f2fd'; X.fillRect(-200, -200, W + 400, H + 400); phoneFlat(540, 960, 2.2, t, 'off'); }),
  SH(qA, qB, closeK(qA, qB, 760, 1000, 1.7), (t) => { two(t, 'n', 'happy', { shp: { armR: 'point', armL: 'hip' } }); }),
  SH(qB, qC, [[qB, 400, 1020, 1.25], [qC, 400, 1000, 1.5]], (t) => { homeRoom(t); clock(800, 760, 80, t, 6 + (t - qB) * 2, ((t - qB) * 400) % 60); person({ ...CUS, x: 330, y: FY, s: .86, t, m: env('cust', t), ex: 'worried', look: [1, -.4] }); }),
  SH(qC, qD, [[qC, 520, 1000, 1.2], [qD, 460, 990, 1.4]], (t) => { repairShop(t); benchPhone(t, 'ring'); person({ ...SHP, x: 720, y: FY, s: .86, t, m: env('shp', t), ex: 'sus', look: [1, 0], armR: 'phone', flip: true }); }),
  SH(qD, qE, [[qD, 540, 1020, 1.0], [qE, 540, 1000, 1.1]], (t) => { two(t, 'happy', 'n', { bp: 'missed', cus: { walk: t < qD + .9 ? t * 9 : null, x: t < qD + .9 ? lerp(-50, 300, (t - qD) / .9) : 300 } }); }),
  SH(qE, qF, closeK(qE, qF, 760, 1000, 1.75), (t) => { two(t, 'n', 'angry', { bp: 'missed', shp: { armL: 'up', armR: 'up' } }); }, { sk: S('l6') + .9, amp: 10 }),
  SH(qF, qG, closeK(qF, qG, 300, 1000, 1.85), (t) => { two(t, 'sus', 'angry', { bp: 'missed', cus: { armR: 'point' } }); }),
  SH(qG, TE, [[qG, 680, 960, 1.4], [TE, 680, 950, 1.55]], (t) => { repairShop(t); person({ ...SHP, x: 760, y: FY, s: .84, t, m: env('shp', t), ex: 'shock', look: [-1, 0], flip: true, sweat: true }); phoneFlat(520, 900, .75, t, 'missed'); }, { sk: S('l8'), amp: 12 }),
  { t0: TE, t1: 99, punch: false, draw: (t) => demoEnding(t, TE, DEM, () => { X.save(); cam(540, 960, 1.05); repairShop(t); benchPhone(t, 'missed'); person({ ...SHP, x: 760, y: FY, s: .84, t, ex: 'shock', flip: true }); person({ ...CUS, x: 300, y: FY, s: .84, t, ex: 'sus' }); X.restore(); }, S('e2') + .05) },
];
OVER = (t) => { hookCard(['POV: your phone is', '*at the repair shop'], t, qA + .2); card('TOMORROW', t, qB - .1, qB + 1.1, 250, 110); card('3 DAYS LATER', t, qD - .1, qD + 1.2, 250, 96); };
