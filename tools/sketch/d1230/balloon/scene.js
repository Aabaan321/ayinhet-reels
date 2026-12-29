const DEM = ['autoballoon', 'coffee', 'fashion']; loadDemos(DEM);
TLX = TL; TOTAL = +(TL.total + .5).toFixed(2);
const MUM = { coat: '#8338ec', kind: 'coat', hair: 'bun', hairColor: '#3a2a20', seed: 1 };
const SHP = { coat: '#ffbe0b', kind: 'apron', apron: '#fff', hat: 'cap', hatColor: '#ff006e', hair: 'short', hairColor: '#2b2118', seed: 2 };
const FY = 1600, TE = S('e1') - .45;
const q = id => E(id) + .15;
const qA = q('l1'), qB = q('l2'), qC = q('l3'), qD = q('l4'), qE = E('l5') + .3, qF = q('l6'), qG = q('l7');
const sp1 = 1.4;
function talkMum(t, ex, o = {}) { homeRoom(t); person({ ...MUM, x: 420, y: FY, s: .88, t, m: env('mum', t), ex, look: [.6, .2], armR: 'phone', ...o }); }
function talkShp(t, ex, o = {}) { partyShop(t, t < qE); person({ ...SHP, x: 420, y: FY, s: .88, t, m: env('shp', t), ex, look: [.5, .2], armR: 'phone', ...o }); }
function hat(x, y, s) { const hy = y - 812 * s - 100 * s; X.beginPath(); X.moveTo(x - 50 * s, hy); X.lineTo(x, hy - 130 * s); X.lineTo(x + 50 * s, hy); X.closePath(); fs('#ff006e', INK, 5); circ(x, hy - 130 * s, 14 * s); fs('#ffbe0b', INK, 3); }
function partyAll(t, mex, kex, sex, o = {}) { party(t, true); person({ ...SHP, x: 170, y: FY, s: .8, t, m: env('shp', t), ex: sex, look: [1, 0], armR: 'up', ...(o.shp || {}) }); kid(560, FY, .62, t, { m: env('kid', t), ex: kex, ...(o.kid || {}) }); hat(560, FY, .62); person({ ...MUM, x: 880, y: FY, s: .8, t, m: env('mum', t), ex: mex, look: [-1, 0], flip: true, ...(o.mum || {}) }); }
SHOTS = [
  SH(0, sp1, [[0, 540, 1040, 1.0], [sp1, 540, 1030, 1.12]], (t) => { talkMum(t, 'happy'); }),
  SH(sp1, qA, closeK(sp1, qA, 420, 1000, 1.7), (t) => { talkMum(t, 'happy', { armL: 'point' }); }),
  SH(qA, qB, closeK(qA, qB, 520, 1000, 1.45), (t) => { talkShp(t, 'shock', { sweat: true }); }, { sk: qA + .05, amp: 10 }),
  SH(qB, qC, closeK(qB, qC, 420, 1000, 1.8), (t) => { talkMum(t, 'angry', { armL: 'up' }); }, { sk: qB + .1, amp: 10 }),
  SH(qC, qD, closeK(qC, qD, 440, 980, 1.8), (t) => { talkShp(t, 'happy', { armL: 'up' }); }),
  SH(qD, qE, closeK(qD, qE, 420, 1000, 1.9), (t) => { talkMum(t, 'shock'); }),
  SH(qE, qF, [[qE, 540, 900, 1.0], [qF, 540, 960, 1.05]], (t) => { partyAll(t, 'shock', 'shock', 'happy'); }, { sk: S('l6') + .2, amp: 12 }),
  SH(qF, qG, [[qF, 560, 1000, 1.6], [qG, 560, 990, 1.75]], (t) => { partyAll(t, 'shock', 'sad', 'happy'); }),
  SH(qG, TE, [[qG, 820, 1000, 1.6], [TE, 820, 990, 1.75]], (t) => { partyAll(t, 'angry', 'sad', 'happy', { mum: { armL: 'hip' } }); }),
  { t0: TE, t1: 99, punch: false, draw: (t) => demoEnding(t, TE, DEM, () => { X.save(); cam(540, 960, 1.05); partyAll(t, 'angry', 'sad', 'happy'); X.restore(); }, S('e2') + .05) },
];
OVER = (t) => { hookCard(['POV: you ordered party', '*balloons by phone'], t, qA + .2); card('SUNDAY', t, qE + .05, qE + 1.1, 250, 110); };
