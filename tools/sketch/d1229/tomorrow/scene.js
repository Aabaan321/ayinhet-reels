TLX = TL; TOTAL = +(TL.total + 1.6).toFixed(2);
const CUS = { coat: '#9b5de5', kind: 'coat', hair: 'bun', hairColor: '#3a2a20', seed: 1 };
const OWN = { coat: '#283618', kind: 'apron', apron: '#fefae0', hair: 'short', hairColor: '#111', seed: 2 };
const FY = 1600, TE = S('e1') - .45;
const q = id => E(id) + .12;
const qA = q('l1'), qB = q('l2'), qC = q('l3'), qD = q('l4'), qE = E('l5') + .1, qM1 = qE + .55, qM2 = qE + 1.1, qF = S('l6') - .1, qG = q('l6'), qH = q('l7');
// montage: day 2 (waiting), day 30 (beard), 1 year (long beard, cobwebs)
function stage(t) { return t < qE ? 0 : t < qM1 ? 1 : t < qM2 ? 2 : 3; }
const BEARD = [0, 0, 40, 160];
function sc(t, oex, cex, o = {}) { const st = o.st != null ? o.st : stage(t); shoeShop(t, st >= 2 ? (st === 2 ? .5 : 1) : 0); shoe(540, 1150, 1.1, '#e63946'); if (!o.noOwn) { const ox = o.ox || 250; person({ ...OWN, x: ox, y: FY, s: .84, t, m: env('own', t), ex: oex, look: [1, 0], ...(o.own || {}) }); if (BEARD[st]) beard(ox, FY, .84, BEARD[st], st === 3 ? '#bbb' : '#5a4632'); } if (!o.noCus) person({ ...CUS, x: 830, y: FY, s: .84, t, m: env('cus', t), ex: cex, look: [-1, 0], flip: true, ...(o.cus || {}) }); }
const cO = (a, b, z = 1.75) => closeK(a, b, 250, 1000, z), cC = (a, b, z = 1.75) => closeK(a, b, 830, 1000, z);
SHOTS = [
  SH(0, qA, [[0, 540, 1040, 1.0], [qA, 540, 1020, 1.1]], (t) => { sc(t, 'happy', 'happy', { cus: { walk: t < 1.6 ? t * 9 : null, x: t < 1.6 ? lerp(1150, 830, t / 1.6) : 830 } }); }),
  SH(qA, qB, cC(qA, qB, 1.6), (t) => { sc(t, 'happy', 'happy', { cus: { armR: 'point' } }); }),
  SH(qB, qC, cO(qB, qC), (t) => { sc(t, 'happy', 'n', { own: { armL: 'hip' } }); }),
  SH(qC, qD, cC(qC, qD, 1.85), (t) => { sc(t, 'happy', 'happy', { cus: { armR: 'wave' } }); }),
  SH(qD, qE, [[qD, 540, 1040, 1.0], [qE, 540, 1020, 1.08]], (t) => { const k = clamp((t - S('l5') + .3) / 1.0); sc(t, 'happy', 'happy', { own: { armR: 'wave' }, cus: { armR: 'wave', walk: k > 0 && k < 1 ? t * 9 : null, x: lerp(830, 1250, k), flip: k <= 0 } }); }),
  SH(qE, qM1, [[qE, 300, 1000, 1.5], [qM1, 300, 990, 1.6]], (t) => { sc(t, 'happy', '', { noCus: true, ox: 300, own: { look: [1, 0] } }); }, { sk: qE + .02, amp: 8 }),
  SH(qM1, qM2, [[qM1, 300, 1000, 1.5], [qM2, 300, 990, 1.6]], (t) => { sc(t, 'worried', '', { noCus: true, ox: 300 }); }, { sk: qM1 + .02, amp: 8 }),
  SH(qM2, qF, [[qM2, 300, 1000, 1.5], [qF, 300, 990, 1.6]], (t) => { sc(t, 'sad', '', { noCus: true, ox: 300, own: { look: [1, .3] } }); }, { sk: qM2 + .02, amp: 8 }),
  SH(qF, qG, [[qF, 540, 1040, 1.0], [qG, 560, 1030, 1.1]], (t) => { const k = clamp((t - qF) / .9); sc(t, 'shock', 'happy', { st: 3, cus: { x: lerp(1250, 830, k), walk: k < 1 ? t * 9 : null, armR: k >= 1 ? 'wave' : 'down' } }); }),
  SH(qG, qH, [[qG, 250, 1000, 1.6], [qH, 250, 990, 1.7]], (t) => { sc(t, 'happy', 'happy', { st: 3, own: { armL: 'up', armR: 'point' } }); }),
  SH(qH, TE, [[qH, 540, 1040, 1.0], [TE, 540, 1030, 1.06]], (t) => { const f = t > E('l8') + .1; const k = clamp((t - E('l8') - .1) / .6); sc(t, 'shock', 'happy', { st: 3, noOwn: f, cus: { armR: 'wave', walk: k > 0 && k < 1 ? t * 9 : null, x: lerp(830, 1250, k), flip: k <= 0 } }); if (f) { lying({ ...OWN, s: .84, t, ex: 'shock' }, 800, FY - 60); } }, { sk: E('l8') + .1, amp: 14 }),
  { t0: TE, t1: 99, punch: false, draw: (t) => commentEnd(t, TE, () => { X.save(); cam(540, 960, 1.05); shoeShop(t, 1); shoe(540, 1150, 1.1); lying({ ...OWN, s: .84, t, ex: 'shock' }, 800, FY - 60); X.restore(); }, ['Heard this one?', '*Comment TOMORROW'], 'TOMORROW', null) },
];
CAP.skip.add('e1'); CAP.skip.add('l1');
OVER = (t) => { hookCard(['POV: a customer says', '*"I\'ll come back tomorrow"'], t, qA); card('DAY 2', t, qE + .02, qM1, 250, 110); card('DAY 30', t, qM1 + .02, qM2, 250, 110); card('1 YEAR LATER', t, qM2 + .02, qF, 250, 100); if (t > qB && t < qD + .3) bigPrice(t, qB + .1, qD + .3, '200', null); };
