TLX = TL; TOTAL = +(TL.total + 1.6).toFixed(2);
const CUS = { coat: '#ef476f', kind: 'coat', hair: 'bun', hairColor: '#3a2a20', seed: 1 };
const OWN = { coat: '#6d597a', kind: 'apron', apron: '#f8edeb', hair: 'short', hairColor: '#111', seed: 2 };
const COU = { coat: '#ffd166', kind: 'coat', hair: 'long', hairColor: '#222', seed: 3 };
const FY = 1600, TE = S('e1') - .45;
const q = id => E(id) + .12;
const qA = q('l1'), qB = q('l2'), qC = q('l3'), qD = q('l4'), qE = q('l5'), qF = q('l6'), qG = q('l7'), qH = q('l8'), qI = q('l9'), qJ = E('l10') + .3;
function price(t) { return t < qC ? 'AED 100' : t < qE ? 'AED 90' : t < qG ? 'AED 80' : 'AED 50'; }
function sc(t, oex, cex, o = {}) { lampShop(t); lamp(540, FY, .8, t, price(t)); if (!o.noOwn) person({ ...OWN, x: 250, y: FY, s: .84, t, m: env('own', t), ex: oex, look: [1, 0], ...(o.own || {}) }); if (!o.noCus) person({ ...CUS, x: 830, y: FY, s: .84, t, m: env('cus', t), ex: cex, look: [-1, 0], flip: true, ...(o.cus || {}) }); }
const cO = (a, b, z = 1.75) => closeK(a, b, 250, 1000, z), cC = (a, b, z = 1.75) => closeK(a, b, 830, 1000, z);
SHOTS = [
  SH(0, qA, [[0, 540, 1040, 1.0], [qA, 540, 1020, 1.1]], (t) => { sc(t, 'happy', 'happy', { cus: { walk: t < 1.6 ? t * 9 : null, x: t < 1.6 ? lerp(1150, 830, t / 1.6) : 830 } }); }),
  SH(qA, qB, cC(qA, qB, 1.6), (t) => { sc(t, 'happy', 'happy', { cus: { armR: 'point' } }); }),
  SH(qB, qC, cO(qB, qC), (t) => { sc(t, 'happy', 'n', { own: { armL: 'hip' } }); }),
  SH(qC, qD, cC(qC, qD, 1.85), (t) => { sc(t, 'n', 'sus', { cus: { armL: 'hip' } }); }),
  SH(qD, qE, cO(qD, qE, 1.85), (t) => { sc(t, 'worried', 'sus'); }),
  SH(qE, qF, cC(qE, qF, 2.0), (t) => { sc(t, 'worried', 'smug', { cus: { armL: 'hip', armR: 'point' } }); }, { sk: S('l6') + .3, amp: 8 }),
  SH(qF, qG, cO(qF, qG, 2.0), (t) => { sc(t, 'sad', 'smug', { own: { sweat: true } }); }),
  SH(qG, qH, cC(qG, qH, 1.7), (t) => { sc(t, 'sad', 'smug', { cus: { armR: 'phone' } }); }),
  SH(qH, qI, [[qH, 400, 1060, 1.3], [qI, 380, 1040, 1.5]], (t) => { sc(t, 'sad', 'happy', { own: { sweat: true, armL: 'shrug', armR: 'shrug' } }); }),
  SH(qI, qJ, [[qI, 540, 1040, 1.0], [qJ, 540, 1020, 1.08]], (t) => { const k = clamp((t - S('l10') - .5) / 1.2); sc(t, 'shock', 'happy', { cus: { armR: 'wave', walk: k > 0 && k < 1 ? t * 9 : null, x: lerp(830, 1250, k), flip: k <= 0 } }); }),
  SH(qJ, TE, [[qJ, 540, 1040, 1.0], [TE, 540, 1030, 1.06]], (t) => { lampShop(t); lamp(540, FY, .8, t, 'AED 100'); const k = clamp((t - qJ) / .9); person({ ...COU, x: lerp(1250, 900, k), y: FY, s: .84, t, m: env('cou', t), ex: 'happy', look: [-1, 0], flip: true, armR: k >= 1 ? 'point' : 'down', walk: k < 1 ? t * 9 : null }); person({ ...CUS, x: lerp(1400, 1060, k), y: FY, s: .8, t, ex: 'smug', look: [-1, 0], flip: true, walk: k < 1 ? t * 9 : null });
    if (t < S('l11') + .9) person({ ...OWN, x: 250, y: FY, s: .84, t, ex: 'happy', look: [1, 0] }); else lying({ ...OWN, s: .84, t, ex: 'shock' }, 780, FY - 60); }, { sk: S('l11') + .9, amp: 14 }),
  { t0: TE, t1: 99, punch: false, draw: (t) => commentEnd(t, TE, () => { X.save(); cam(540, 960, 1.05); lampShop(t); lamp(540, FY, .8, t, 'AED 100'); lying({ ...OWN, s: .84, t, ex: 'shock' }, 780, FY - 60); person({ ...COU, x: 920, y: FY, s: .84, t, ex: 'happy', flip: true }); X.restore(); }, ['Heard this one?', '*Comment LAST PRICE'], 'LAST PRICE', null) },
];
CAP.skip.add('e1'); CAP.skip.add('l1');
OVER = (t) => { hookCard(['POV: a customer asks', '*for the last price'], t, qA); const pr = [[qB, qC, 'AED 100', ''], [qD, qE, 'AED 90', ''], [qF, qG, 'AED 80', ''], [qH, qI, 'AED 50', '']]; for (const [a, b, s] of pr) bigPrice(t, a + .15, b, s.replace('AED ', ''), null); card('THE NEXT DAY', t, qJ - .1, qJ + 1.1, 250, 96); };
