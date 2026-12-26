TLX = TL; TOTAL = +(TL.total + 1.6).toFixed(2);
const CUS = { coat: '#3a86ff', kind: 'suit', tie: '#ffd23f', hair: 'short', hairColor: '#222', seed: 1 };
const DAT = { coat: '#ff006e', kind: 'dress', hair: 'long', hairColor: '#5e3023', seed: 3 };
const HST = { coat: '#111', kind: 'suit', tie: '#9d0208', hair: 'slick', hairColor: '#2b2118', seed: 2 };
const FY = 1600, TE = S('e1') - .45;
const q = id => E(id) + .12;
const qA = q('l1'), qB = q('l2'), qC = q('l3'), qD = q('l4'), qE = S('l5') + 1.0, qF = E('l5') + .55, qG = S('l6') + .35, qH = q('l6'), qI = q('l7');
function front(t, hex, cex, o = {}) { resto(t, o.closed); hostStand(820, FY); person({ ...HST, x: 820, y: FY, s: .84, t, m: env('hst', t), ex: hex, look: [-1, .2], flip: true, ...(o.hst || {}) }); person({ ...DAT, x: 180, y: FY, s: .8, t, ex: o.dex || cex, look: [1, 0], ...(o.dat || {}) }); person({ ...CUS, x: 400, y: FY, s: .84, t, m: env('cus', t), ex: cex, look: [1, 0], ...(o.cus || {}) }); }
SHOTS = [
  SH(0, qA, [[0, 540, 1000, 1.0], [qA, 540, 990, 1.1]], (t) => { front(t, 'smug', 'happy', { cus: { walk: t < 1.5 ? t * 9 : null, x: lerp(-100, 400, clamp(t / 1.5)) }, dat: { walk: t < 1.5 ? t * 9 : null, x: lerp(-300, 180, clamp(t / 1.5)) } }); }),
  SH(qA, qB, closeK(qA, qB, 400, 1000, 1.7), (t) => { front(t, 'n', 'happy', { cus: { armR: 'point' } }); }),
  SH(qB, qC, closeK(qB, qC, 820, 1000, 1.75), (t) => { front(t, 'sus', 'n', { hst: { armL: 'hold', itemL: 'notepad' } }); }),
  SH(qC, qD, closeK(qC, qD, 400, 1000, 1.9), (t) => { front(t, 'sus', 'worried'); }),
  SH(qD, qE, closeK(qD, qE, 820, 1000, 1.85), (t) => { front(t, 'smug', 'worried', { hst: { armL: 'hip' } }); }),
  SH(qE, qF, [[qE, 540, 900, 1.0], [qF, 540, 880, 1.06]], (t) => { resto(t); cobweb(-20, -20, 1.3); cobweb(1100, -20, -1.3); tumbleweed(lerp(-100, 1200, (t - qE) / (qF - qE + .6)), 1180, t); }),
  SH(qF, qG, [[qF, 540, 1000, 1.0], [qG, 540, 990, 1.05]], (t) => { resto(t); rr(40, 1360, 560, 40, 10); fs('#8d6e63'); person({ ...DAT, x: 180, y: FY, s: .8, t, ex: 'sad', look: [.6, -.5] }); person({ ...CUS, x: 420, y: FY, s: .84, t, ex: 'sad', look: [.6, -.5], armL: 'hold', itemL: 'phone' }); clock(840, 520, 90, t, 8, 20 + (t - qF) * 30); }),
  SH(qG, qH, closeK(qG, qH, 820, 1000, 1.7), (t) => { front(t, 'happy', 'sad', { hst: { armL: 'wave' } }); }),
  SH(qH, qI, closeK(qH, qI, 330, 1000, 1.5), (t) => { front(t, 'happy', 'happy', { cus: { armL: 'up', armR: 'up' }, dat: { armL: 'up', armR: 'up' } }); }, { sk: S('l7'), amp: 8 }),
  SH(qI, TE, [[qI, 540, 1000, 1.0], [TE, 540, 990, 1.1]], (t) => { front(t, 'smug', 'shock', { closed: t > S('l8') + .8, hst: { armR: 'point' }, cus: { armL: 'up' } }); }, { sk: S('l8') + .8, amp: 12 }),
  { t0: TE, t1: 99, punch: false, draw: (t) => commentEnd(t, TE, () => { X.save(); cam(540, 960, 1.05); front(t, 'smug', 'sad', { closed: true }); X.restore(); }, ['Rate this restaurant', '*Comment 1 to 10'], '1 (generous)', null) },
];
CAP.skip.add('e1'); CAP.skip.add('l1');
OVER = (t) => { hookCard(['Rate this restaurant', '*from 1 to 10'], t, qA); card('FULLY BOOKED?', t, qE, qF, 300, 92); card('40 MINUTES LATER', t, qF - .05, qG + .3, 250, 88); };
