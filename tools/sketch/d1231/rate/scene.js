TLX = TL; TOTAL = +(TL.total + 1.6).toFixed(2);
const CUS = { coat: '#ffd166', kind: 'coat', hair: 'bun', hairColor: '#3a2a20', seed: 1 };
const OWN = { coat: '#7f5539', kind: 'apron', apron: '#f8edeb', hair: 'short', hairColor: '#111', seed: 2 };
const FY = 1600, TE = S('e1') - .45, q = id => E(id) + .12;
const qA = q('l1'), qB = q('l2'), qC = E('l3') + .3, qD = q('l4'), qE = q('l5'), qF = q('l6'), qG = q('l7');
function cafe(t, oex, cex, o = {}) { newCafe(t); const h1 = o.h1 ?? 9, m1 = o.m1 ?? 0, h2 = o.h2 ?? 10, m2 = o.m2 ?? 30; const f = (h, m) => `${h > 12 ? h - 12 : h}:${String(m).padStart(2, '0')}`; clock(430, 590, 62, 0, h1, m1); clock(650, 590, 62, 0, h2, m2); rr(340, 664, 180, 74, 12); fs('#fff', INK, 4); txt('DUBAI', 430, 686, { font: '900 26px Inter', fill: INK }); txt(f(h1, m1), 430, 718, { font: '900 30px Inter', fill: '#e63946' }); rr(560, 664, 180, 74, 12); fs('#fff', INK, 4); txt('MUMBAI', 650, 686, { font: '900 26px Inter', fill: INK }); txt(f(h2, m2), 650, 718, { font: '900 30px Inter', fill: '#e63946' }); bunting(440, t);
  if (o.closing) { X.save(); X.translate(540, 900); X.rotate(-.06); rr(-170, -60, 340, 120, 14); fs('#e63946', INK, 6); txt('CLOSED', 0, 6, { font: '900 64px Inter', fill: '#fff' }); X.restore(); }
  person({ ...OWN, x: 260, y: FY, s: .84, t, m: env('own', t), ex: oex, look: [1, 0], ...(o.own || {}) }); person({ ...CUS, x: 820, y: FY, s: .84, t, m: env('cus', t), ex: cex, look: [-1, 0], flip: true, ...(o.cus || {}) }); partyHat(820, FY, .84, '#ff006e'); }
const cO = (a, b, z = 1.75) => closeK(a, b, 260, 1000, z), cC = (a, b, z = 1.75) => closeK(a, b, 820, 1000, z);
const late = { h1: 10, m1: 30, h2: 12, m2: 0 };
SHOTS = [
  SH(0, qA, [[0, 540, 1040, 1.0], [qA, 540, 1020, 1.1]], (t) => { cafe(t, 'happy', 'happy', { cus: { walk: t < 1.6 ? t * 9 : null, x: t < 1.6 ? lerp(1150, 820, t / 1.6) : 820 } }); }),
  SH(qA, qB, cC(qA, qB, 1.6), (t) => { cafe(t, 'happy', 'happy', { cus: { armR: 'point' } }); }),
  SH(qB, qC, cO(qB, qC), (t) => { cafe(t, 'happy', 'happy', { own: { armL: 'up' } }); }),
  SH(qC, qD, [[qC, 540, 1000, 1.0], [qD, 540, 990, 1.08]], (t) => { cafe(t, 'n', 'happy', { ...late, own: { armL: 'point' } }); }),
  SH(qD, qE, cC(qD, qE, 1.85), (t) => { cafe(t, 'n', 'angry', { ...late, cus: { armL: 'up' } }); }, { sk: S('l5') + .2, amp: 10 }),
  SH(qE, qF, [[qE, 540, 720, 1.6], [S('l6') + .6, 650, 650, 2.1], [qF, 650, 640, 2.2]], (t) => { cafe(t, 'smug', 'angry', { ...late, own: { armL: 'point' } }); }),
  SH(qF, qG, cC(qF, qG, 1.8), (t) => { cafe(t, 'smug', 'sus', { ...late, closing: true, cus: { armR: 'phone' } }); }),
  SH(qG, TE, [[qG, 540, 1040, 1.0], [S('l8') + .8, 400, 1020, 1.4], [TE, 400, 1010, 1.45]], (t) => { cafe(t, 'happy', 'shock', { ...late, closing: true, own: { armL: 'wave', armR: 'up' } }); partyHat(260, FY, .84, '#ffd23f'); }, { sk: S('l8') + .2, amp: 8 }),
  { t0: TE, t1: 99, punch: false, draw: (t) => commentEnd(t, TE, () => { X.save(); cam(540, 1000, 1.05); cafe(t, 'happy', 'shock', { ...late, closing: true }); X.restore(); }, ['So, 1 to 10?', '*Comment your number'], '2', null) },
];
CAP.skip.add('e1'); CAP.skip.add('l1');
OVER = (t) => { hookCard(['Rate this café on', "*New Year's Eve, 1-10"], t, qA); card('10:30 PM', t, qC - .05, qC + 1.1, 250, 110); if (t > qG && t < TE) bigPrice(t, S('l8') - .1, TE, 'CASH', null); };
