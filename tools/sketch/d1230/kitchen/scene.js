const DEM = ['autokitchen', 'coffee', 'watch']; loadDemos(DEM);
TLX = TL; TOTAL = +(TL.total + .5).toFixed(2);
const CUS = { coat: '#e76f51', kind: 'coat', hair: 'long', hairColor: '#3a2a20', seed: 1 };
const SHP = { coat: '#1d3557', kind: 'suit', tie: '#e63946', hair: 'slick', hairColor: '#111', seed: 2 };
const MAN = { coat: '#2a9d8f', kind: 'hoodie', hat: 'beanie', hatColor: '#264653', seed: 3 };
const FY = 1600, TE = S('e1') - .45;
const q = id => E(id) + .15;
const qA = q('l1'), qB = q('l2'), qC = q('l3'), qD = E('l4') + .3, qE = q('l5'), qF = q('l6'), qG = q('l7');
const sp1 = 1.4;
function talkCus(t, ex, o = {}) { homeRoom(t); person({ ...CUS, x: 420, y: FY, s: .88, t, m: env('cus', t), ex, look: [.6, .2], armR: 'phone', ...o }); }
function talkShp(t, ex, o = {}) { showroom(t); person({ ...SHP, x: 380, y: FY, s: .88, t, m: env('shp', t), ex, look: [.5, .2], armR: 'phone', ...o }); }
function arrows(t, t0) { const steps = [['MOSQUE', 0], ['LEFT', .9], ['SHAWARMA', 1.8], ['RAJU?', 2.8]]; steps.forEach(([s, d], i) => { if (t < t0 + d) return; const k = back((t - t0 - d) / .3); X.save(); X.translate(540, 330 + i * 0); X.restore(); }); }
SHOTS = [
  SH(0, sp1, [[0, 540, 1040, 1.0], [sp1, 540, 1030, 1.12]], (t) => { talkCus(t, 'happy'); }),
  SH(sp1, qA, closeK(sp1, qA, 420, 1000, 1.7), (t) => { talkCus(t, 'happy', { armL: 'point' }); }),
  SH(qA, qB, closeK(qA, qB, 480, 1000, 1.45), (t) => { talkShp(t, 'smug', { armL: 'hip' }); }),
  SH(qB, qC, closeK(qB, qC, 420, 1000, 1.8), (t) => { talkCus(t, 'sus'); }),
  SH(qC, qD, [[qC, 480, 1000, 1.5], [qD, 480, 990, 1.7]], (t) => { talkShp(t, 'happy', { armL: S('l4') + 1.6 < t ? 'up' : 'point' }); }),
  SH(qD, qE, [[qD, 540, 1040, 1.0], [qE, 600, 1020, 1.25]], (t) => { mosqueStreet(t); const k = clamp((t - qD) / 1.2); person({ ...CUS, x: lerp(1200, 760, k), y: FY, s: .84, t, m: env('cus', t), ex: 'worried', look: [-1, -.3], flip: true, sweat: true, walk: k < 1 ? t * 9 : null }); }),
  SH(qE, qF, closeK(qE, qF, 760, 1000, 1.6), (t) => { mosqueStreet(t); closedShop(300, t); person({ ...MAN, x: 400, y: FY, s: .84, t, m: env('man', t), ex: 'sus', look: [1, 0] }); person({ ...CUS, x: 760, y: FY, s: .84, t, m: env('cus', t), ex: 'worried', look: [-1, 0], flip: true, sweat: true }); }),
  SH(qF, qG, [[qF, 300, 1000, 1.05], [qG, 360, 990, 1.25]], (t) => { mosqueStreet(t); closedShop(300, t); person({ ...MAN, x: 520, y: FY, s: .84, t, m: env('man', t), ex: 'n', look: [1, 0], armL: 'point' }); person({ ...CUS, x: 820, y: FY, s: .84, t, ex: 'shock', look: [-1, 0], flip: true, sweat: true }); }, { sk: S('l6') + .9, amp: 10 }),
  SH(qG, q('l7') + .0001 > TE ? TE : TE, [[qG, 540, 1000, 1.6], [TE, 540, 990, 1.75]], (t) => { if (t < E('l7') + .1) { mosqueStreet(t); closedShop(180, t); person({ ...CUS, x: 600, y: FY, s: .84, t, m: env('cus', t), ex: 'angry', look: [-1, 0], flip: true, sweat: true, armR: 'phone' }); } else { showroom(t); person({ ...SHP, x: 540, y: FY, s: .84, t, m: env('shp', t), ex: 'happy', look: [0, .2], armR: 'phone', armL: 'shrug' }); } }),
  { t0: TE, t1: 99, punch: false, draw: (t) => demoEnding(t, TE, DEM, () => { X.save(); cam(540, 960, 1.05); mosqueStreet(t); closedShop(300, t); person({ ...CUS, x: 760, y: FY, s: .84, t, ex: 'angry', flip: true, sweat: true }); X.restore(); }, S('e2') + .05) },
];
OVER = (t) => { hookCard(['POV: you asked a shop', '*"where are you?"'], t, qA + .2); card('3 HOURS LATER', t, qD + .05, qD + 1.2, 250, 96); };
