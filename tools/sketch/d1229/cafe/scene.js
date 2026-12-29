TLX = TL; TOTAL = +(TL.total + 1.6).toFixed(2);
const CUS = { coat: '#3a86ff', kind: 'hoodie', hair: 'long', hairColor: '#5a3825', seed: 1 };
const OWN = { coat: '#7f5539', kind: 'apron', apron: '#ede0d4', hat: 'beanie', hatColor: '#264653', hair: 'short', hairColor: '#111', seed: 2 };
const FY = 1600, TE = S('e1') - .45;
const q = id => E(id) + .12;
const qA = q('l1'), qB = q('l2'), qC = q('l3'), qD = q('l4'), qE = q('l5'), qF = q('l6'), qG = q('l7'), qH = q('l8');
function sc(t, oex, cex, o = {}) { newCafe(t); if (o.cashSign) { rr(560, 820, 200, 90, 10); fs('#fff'); txt('CASH ONLY', 660, 866, { font: '900 32px Inter', fill: '#e63946' }); } if (o.wifi) { rr(540, 640, 300, 130, 12); fs('#fff'); txt('WiFi:', 690, 680, { font: '800 30px Inter', fill: INK }); txt('buy something', 690, 730, { font: '800 34px Inter', fill: '#e63946' }); }
  person({ ...OWN, x: 250, y: FY, s: .84, t, m: env('own', t), ex: oex, look: [1, 0], ...(o.own || {}) }); person({ ...CUS, x: 830, y: FY, s: .84, t, m: env('cus', t), ex: cex, look: [-1, 0], flip: true, ...(o.cus || {}) }); if (o.cookie) cookie(o.cookie[0], o.cookie[1], 1); }
const cO = (a, b, z = 1.75) => closeK(a, b, 250, 1000, z), cC = (a, b, z = 1.75) => closeK(a, b, 830, 1000, z);
SHOTS = [
  SH(0, qA, [[0, 540, 1040, 1.0], [qA, 600, 1020, 1.15]], (t) => { sc(t, 'happy', 'happy', { cus: { walk: t < 1.2 ? t * 9 : null, x: t < 1.2 ? lerp(1150, 830, t / 1.2) : 830, armR: t > 1.2 ? 'point' : 'down' } }); }),
  SH(qA, qB, cO(qA, qB, 1.7), (t) => { sc(t, 'smug', 'n', { own: { armR: 'point' } }); }),
  SH(qB, qC, [[qB, 540, 960, 1.0], [qC, 540, 940, 1.08]], (t) => { X.fillStyle = '#fde2e4'; X.fillRect(-200, -200, W + 400, H + 400); igOld(540, 960, 1.4, t); }, { sk: S('l3') + .9, amp: 10 }),
  SH(qC, qD, cO(qC, qD, 1.8), (t) => { sc(t, 'smug', 'sus', { own: { armL: 'hip' } }); }),
  SH(qD, qE, cC(qD, qE, 1.7), (t) => { sc(t, 'smug', 'worried', { cus: { armR: 'hold', itemR: 'card' } }); }),
  SH(qE, qF, [[qE, 560, 1000, 1.35], [qF, 560, 990, 1.45]], (t) => { sc(t, 'smug', 'shock', { cashSign: true, own: { armR: 'point' }, cus: { armR: 'hold', itemR: 'card' } }); }, { sk: S('l6') + .1, amp: 10 }),
  SH(qF, qG, cC(qF, qG, 1.75), (t) => { sc(t, 'smug', 'sus', { cus: { armR: 'phone' } }); }),
  SH(qG, qH, [[qG, 560, 1000, 1.35], [qH, 560, 990, 1.45]], (t) => { sc(t, 'smug', 'angry', { wifi: true, own: { armL: 'hip' }, cus: { armR: 'phone' } }); }, { sk: S('l8') + .2, amp: 8 }),
  SH(qH, TE, [[qH, 540, 1040, 1.05], [TE, 540, 1020, 1.25]], (t) => { const k = clamp((t - qH - .2) / .5); sc(t, 'happy', t > S('l9') + 1.2 ? 'happy' : 'sus', { own: { armR: 'point' }, cookie: [lerp(380, 700, k), 1060 - Math.sin(k * Math.PI) * 120] }); if (t > S('l9') + 1.2) for (let i = 0; i < 3; i++) { const a = t * 3 + i * 2.1; X.save(); X.translate(830 + Math.cos(a) * 140, 820 + Math.sin(a) * 40); txt('♥', 0, 0, { font: '900 60px Inter', fill: '#e63946' }); X.restore(); } }),
  { t0: TE, t1: 99, punch: false, draw: (t) => commentEnd(t, TE, () => { X.save(); cam(540, 960, 1.05); sc(t, 'happy', 'happy', { cookie: [700, 1060] }); X.restore(); }, ['Would you go back?', '*Comment YES or NO'], 'YES or NO', null) },
];
CAP.skip.add('e1');
OVER = (t) => { hookCard(['POV: your first visit', '*to a new café'], t, qA + .1); };
