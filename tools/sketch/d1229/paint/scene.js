const DEM = ['autopaint', 'coffee', 'fashion']; loadDemos(DEM);
TLX = TL; TOTAL = +(TL.total + .5).toFixed(2);
const MUM = { coat: '#e76f51', kind: 'dress', hair: 'long', hairColor: '#3a2a20', seed: 1 };
const PNT = { coat: '#f1faee', kind: 'overalls', hat: 'cap', hatColor: '#386641', hair: 'short', hairColor: '#2b2118', seed: 2 };
const KID = { seed: 4 };
const FY = 1600, TE = S('e1') - .45;
const q = id => E(id) + .15;
const qA = q('l1'), qB = q('l2'), qC = q('l3'), qD = q('l4'), qE = E('l5') + .3, qF = q('l6'), qG = q('l7'), qH = q('l8');
const sp1 = 1.4;
function home(t) { kidRoom(t, 0); X.fillStyle = 'rgba(255,255,255,.0)'; }
function talkMum(t, ex, o = {}) { kidRoom(t, 0); person({ ...MUM, x: 400, y: FY, s: .88, t, m: env('mum', t), ex, look: [.6, .2], armR: 'phone', ...o }); }
function talkPnt(t, ex, o = {}) { paintShop(t, t < qE); person({ ...PNT, x: 420, y: FY, s: .88, t, m: env('pnt', t), ex, look: [.5, .2], armR: 'phone', ...o }); }
function paintMark(x, y) { X.save(); X.globalAlpha = .9; for (let i = 0; i < 6; i++) { circ(x + (i * 37 % 60) - 30, y + (i * 53 % 70) - 35, 10 + i % 3 * 4); fs('#1e88e5', null); } X.restore(); }
SHOTS = [
  SH(0, sp1, [[0, 540, 1040, 1.0], [sp1, 540, 1030, 1.12]], (t) => { talkMum(t, 'happy'); }),
  SH(sp1, qA, closeK(sp1, qA, 420, 1000, 1.7), (t) => { talkMum(t, 'happy', { armL: 'point' }); }),
  SH(qA, qB, closeK(qA, qB, 520, 1000, 1.45), (t) => { talkPnt(t, 'shock', { sweat: true }); }, { sk: qA + .05, amp: 10 }),
  SH(qB, qC, closeK(qB, qC, 420, 1000, 1.8), (t) => { talkMum(t, 'angry', { armL: 'up' }); }, { sk: qB + .1, amp: 10 }),
  SH(qC, qD, closeK(qC, qD, 440, 980, 1.8), (t) => { talkPnt(t, 'happy', { armL: 'hold', itemL: 'notepad' }); }),
  SH(qD, qE, closeK(qD, qE, 400, 1000, 1.9), (t) => { talkMum(t, 'shock'); }),
  SH(qE, qF, [[qE, 540, 1000, 1.05], [qF, 560, 990, 1.15]], (t) => { const k = clamp((t - qE - .2) / 1.0); kidRoom(t, ease(k)); person({ ...PNT, x: 300, y: FY, s: .84, t, m: env('pnt', t), ex: 'happy', look: [1, 0], armL: 'up', armR: 'point' }); paintMark(330, 1180); }),
  SH(qF, qG, [[qF, 540, 960, 1.0], [qG, 600, 720, 1.35]], (t) => { kidRoom(t, 1); person({ ...MUM, x: 840, y: FY, s: .84, t, m: env('mum', t), ex: 'shock', look: [-1, -.4], flip: true }); person({ ...PNT, x: 260, y: FY, s: .84, t, ex: 'happy', look: [1, 0], armR: 'point' }); }, { sk: qF + .05, amp: 12 }),
  SH(qG, qH, [[qG, 540, 1100, 1.3], [qH, 540, 1080, 1.4]], (t) => { kidRoom(t, 1); const j = Math.abs(Math.sin(t * 8)) * 70; kid(540, FY - j, .7, t, { m: env('kid', t), ex: 'happy', armL: 'up', armR: 'up' }); }),
  SH(qH, TE, [[qH, 560, 1040, 1.05], [TE, 560, 1020, 1.15]], (t) => { kidRoom(t, 1); person({ ...MUM, x: 820, y: FY, s: .84, t, m: env('mum', t), ex: 'sad', look: [-1, 0], flip: true, armL: 'hip' }); kid(540, FY, .62, t, { ex: 'happy', armL: 'up' }); person({ ...PNT, x: 240, y: FY, s: .84, t, ex: 'smug', look: [1, 0], armL: 'hip' }); }),
  { t0: TE, t1: 99, punch: false, draw: (t) => demoEnding(t, TE, DEM, () => { X.save(); cam(540, 960, 1.05); kidRoom(t, 1); person({ ...MUM, x: 820, y: FY, s: .84, t, ex: 'sad', flip: true }); person({ ...PNT, x: 240, y: FY, s: .84, t, ex: 'smug' }); X.restore(); }, S('e2') + .05) },
];
OVER = (t) => { hookCard(['POV: you booked', '*a painter by phone'], t, qA + .2); card('SATURDAY', t, qE + .05, qE + 1.1, 250, 110); };
