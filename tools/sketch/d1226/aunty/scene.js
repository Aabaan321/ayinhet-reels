TLX = TL; TOTAL = +(TL.total + 1.6).toFixed(2);
const OWN = { coat: '#2a9d8f', kind: 'apron', apron: '#fff', hair: 'short', hairColor: '#111', seed: 1 };
const AUN = { coat: '#9d4edd', kind: 'dress', hair: 'bun', hairColor: '#444', seed: 2, glasses: null };
const COU = [{ coat: '#ffd23f', kind: 'hoodie', hair: 'short', hairColor: '#222' }, { coat: '#ef476f', kind: 'coat', hair: 'long', hairColor: '#3a2a20' }, { coat: '#118ab2', kind: 'hoodie', hat: 'cap', hatColor: '#e63946' }, { coat: '#06d6a0', kind: 'coat', hair: 'bun', hairColor: '#222' }, { coat: '#f77f00', kind: 'hoodie', hair: 'spiky' }];
const FY = 1600, TE = S('e1') - .45;
const qA = E('l1') + .15, qB = E('l2') + .15, qC = E('l3') + .15, qD = E('l4') + .15, qE = E('l5') + .2, qF = E('l6') + .1, qG = E('l7') + .15, qH = E('l8') + .3, qI = E('l9') + .3;
function shop(t) { sweets(t); }
function own(t, ex, o = {}) { person({ ...OWN, x: 280, y: FY, s: .86, t, m: env('own', t), ex, look: [1, 0], ...o }); }
function aun(t, ex, o = {}) { person({ ...AUN, x: 760, y: FY, s: .86, t, m: env('aun', t), ex, look: [-1, 0], flip: true, ...o }); }
function cousins(t, n, x0 = 560, talk = false, walkIn = 0) { for (let i = 0; i < n; i++) person({ ...COU[i], x: x0 + i * 120 + walkIn, y: FY, s: .5, t, seed: i + 5, m: talk ? env('cou', t) : 0, ex: talk ? 'happy' : 'smug', look: [-1, 0], flip: true, armL: talk ? 'up' : 'down', armR: talk ? 'up' : 'down', walk: walkIn ? t * 10 + i : null }); }
function twoShops(t) { street(t); shopFront(270, "ZAID'S", '#e76f51', t); shopFront(810, "AUNTY'S", '#9d4edd', t); }
SHOTS = [
  SH(0, qA, [[0, 540, 1040, 1.02], [qA, 540, 1030, 1.12]], (t) => { shop(t); own(t, 'happy', { armL: 'wave' }); aun(t, 'happy', { x: 1000 - Math.min(1, t / 1.6) * 240, walk: t < 1.6 ? t * 9 : null }); }),
  SH(qA, qB, closeK(qA, qB, 760, 1000, 1.7), (t) => { shop(t); aun(t, 'happy', { armL: 'up', armR: 'up' }); }),
  SH(qB, qC, closeK(qB, qC, 280, 1000, 1.8), (t) => { shop(t); own(t, 'happy', { armR: 'hip' }); }),
  SH(qC, qD, closeK(qC, qD, 760, 1000, 1.8), (t) => { shop(t); aun(t, 'angry', { armR: 'point', armL: 'hip' }); }, { sk: S('l4') + .1, amp: 10 }),
  SH(qD, qE, [[qD, 280, 980, 1.8], [qE, 280, 960, 2.1]], (t) => { shop(t); own(t, 'sad'); }),
  SH(qE, qF, [[qE, 600, 1040, 1.1], [qF, 640, 1040, 1.18]], (t) => { shop(t); own(t, 'worried'); aun(t, 'smug', { x: 520, armR: 'point', flip: false, look: [1, 0] }); cousins(t, 5, 640, false, (1 - eout((t - qE) / 1.0)) * 600); }),
  SH(qF, qG, [[qF, 800, 1250, 1.55], [qG, 800, 1240, 1.7]], (t) => { shop(t); cousins(t, 5, 560, true); }, { sk: S('l7') + .05, amp: 12 }),
  SH(qG, qH, [[qG, 640, 1040, 1.25], [qH, 700, 1030, 1.35]], (t) => { shop(t); const k = ramp(t, qG + .3, qH); aun(t, 'happy', { x: 700 + k * 260, armL: 'wave', armR: 'hold', walk: t * 9 }); for (let i = 0; i < 3; i++) giftBox(700 + k * 260 + 40, FY - 300 - i * 55, .35, ['#e63946', '#2a9d8f', '#ffd23f'][i]); }),
  SH(qH, qI, [[qH, 540, 980, 1.05], [qI, 540, 960, 1.15]], (t) => { shop(t); X.fillStyle = 'rgba(255,243,224,.6)'; X.fillRect(-400, -400, W + 800, H + 800); till(540, 1150, 1.4, 'AED 0.00', t, ramp(t, qH + .4, qI)); pip(t, qH + .2, qI, { ...OWN, who: 'own', ex: 'sad' }, 'Owner', 880, 1720); }),
  SH(qI, TE, [[qI, 540, 980, 1.0], [TE, 760, 1000, 1.25]], (t) => { twoShops(t); person({ ...OWN, x: 270, y: FY, s: .7, t, ex: 'shock', look: [1, 0] }); person({ ...AUN, x: 810, y: FY, s: .7, t, m: env('aun', t), ex: 'happy', look: [-1, 0], flip: true, armL: 'wave' }); }),
  { t0: TE, t1: 99, punch: false, draw: (t) => commentEnd(t, TE, () => { X.save(); cam(540, 960, 1.05); twoShops(t); person({ ...AUN, x: 810, y: FY, s: .7, t, ex: 'happy', armL: 'wave', flip: true }); X.restore(); }, ['Met this aunty?', '*Comment AUNTY'], 'AUNTY', null) },
];
CAP.skip.add('e1'); CAP.skip.add('l1');
OVER = (t) => { hookCard(['POV: your first customer', '*is family'], t, qA); card('50% OFF?!', t, S('l4') + 1.1, qD, 250, 110); card('END OF DAY 1', t, qH - .1, qH + 1.3, 250, 96); card('THE NEXT DAY', t, qI - .1, qI + 1.2, 250, 96); };
