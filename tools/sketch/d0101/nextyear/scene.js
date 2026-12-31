TLX = TL; TOTAL = +(TL.total + 1.6).toFixed(2);
const CUS = { coat: '#8338ec', kind: 'coat', hair: 'slick', hairColor: '#111', seed: 1 };
const ROBE = { ...CUS, coat: '#ffafcc', kind: 'robe' };
const OWN = { coat: '#e76f51', kind: 'apron', apron: '#fff3e0', hair: 'short', hairColor: '#3a2a20', seed: 2 };
const FY = 1600, TE = S('e1') - .45, q = id => E(id) + .12;
const qA = q('l1'), qB = q('l2'), qC = q('l3'), qD = q('l4');
function shop(t, o = {}) { sweets(t); calendar(900, 780, 'DEC', '31', '#e63946'); person({ ...OWN, x: 300, y: FY, s: .86, t, m: env('own', t), ex: o.oex || 'happy', look: [1, 0], armL: o.oarm || 'down' }); counterTop(1330, '#8d6e63'); person({ ...CUS, x: 800, y: 1680, s: .86, t, m: env('cus', t), ex: o.cex || 'smug', look: [-1, 0], flip: true, armL: 'hold', itemL: null }); giftBox(700, 1330, .8, '#e63946'); }
function door(t, o = {}) { shopDoor(t); const op = o.open || 0; if (op > 0) { X.save(); rr(330, 420, 420 * (1 - op * .8), 760, 10); X.restore(); rr(330, 420, 420, 760, 10); fs('#2b2118'); person({ ...ROBE, x: 520, y: 1560, s: .8, t, m: env('cus', t), ex: o.cex || 'sus', look: [1, 0] }); rr(330, 420, 84, 760, 6); fs('#8d5524'); }
  person({ ...OWN, x: 860, y: 1640, s: .84, t, m: env('own', t), ex: o.oex || 'happy', look: [-1, 0], flip: true, armL: 'up', armR: 'down' }); partyHat(860, 1640, .84, '#ffd23f'); bill(1000, 860, .9, 'AED 120'); }
function fainted(t) { shopDoor(t); rr(330, 420, 420, 760, 10); fs('#2b2118'); person({ ...ROBE, x: 520, y: 1560, s: .8, t, ex: 'smug', look: [1, .6] }); rr(330, 420, 84, 760, 6); fs('#8d5524'); lying({ ...OWN, s: .6, t, m: env('own', t), ex: 'sad', look: [0, -1] }, 1180, 1700); bill(980, 1590, .7, 'AED 120'); }
SHOTS = [
  SH(0, qA, [[0, 540, 1080, 1.0], [qA, 700, 1060, 1.3]], (t) => { shop(t, { cex: 'happy' }); }),
  SH(qA, qB, closeK(qA, qB, 300, 1000, 1.7), (t) => { shop(t, { oarm: 'wave' }); }),
  SH(qB, qC, [[qB, 540, 1060, 1.0], [qC, 700, 1040, 1.2]], (t) => { door(t, { open: clamp((t - S('l3') - .9) / .3) }); }),
  SH(qC, qD, closeK(qC, qD, 520, 980, 1.8), (t) => { door(t, { open: 1, cex: 'smug', oex: 'shock' }); }, { sk: S('l4') + .2, amp: 8 }),
  SH(qD, TE, [[qD, 540, 1200, 1.0], [TE - .3, 760, 1450, 1.35], [TE, 770, 1450, 1.37]], (t) => { fainted(t); }, { sk: qD + .1, amp: 14 }),
  { t0: TE, t1: 99, punch: false, draw: (t) => commentEnd(t, TE, () => { X.save(); cam(600, 1250, 1.05); fainted(t); X.restore(); }, ['Has a customer said this?', '*Comment NEXT YEAR'], 'NEXT YEAR', null) },
];
CAP.skip.add('e1');
OVER = (t) => { hookCard(['POV: a customer says', "*'I'll pay you next year'"], t, qA); card('DECEMBER 31', t, .1, qA, 1720, 90); card('JANUARY 1, 7 AM', t, qB - .05, qB + 1.2, 250, 92); };
