TLX = TL; TOTAL = +(TL.total + 1.6).toFixed(2);
const OWN = { coat: '#4361ee', kind: 'apron', apron: '#edf2fb', hair: 'short', hairColor: '#111', seed: 2 };
const TE = S('e1') - .45, FY = 1600;
const tHi1 = .35, tR1 = E('l2') - .4, M = E('l2') + .15, seg = (S('l3') - .75 - M) / 3, tHi2 = S('l3') - .6, tR2 = E('l3') - .3, tP = E('l3') + .25, tSeen = E('l4') + .15;
const MSG = (t) => [[false, 'Hi', tHi1], [true, 'Hi! Welcome! How can I help you today? 😊', tR1], [false, 'Hi', tHi2], [true, 'Hi?! Hi! How can I help?', tR2], [false, 'Price?', tP]];
function chat(t) { phoneBig(t, -1, bigChat(MSG(t), t, t > tSeen), '#e0e7ff'); }
function shopOwner(t, ex, o = {}) { repairShop(t); person({ ...OWN, x: 540, y: FY, s: .88, t, m: env('own', t), ex, look: [0, .4], armR: 'phone', ...o }); if (o.beard) beard(540, FY, .88, o.beard, o.beard > 100 ? '#bbb' : '#5a4632'); }
SHOTS = [
  { t0: 0, t1: S('l2') - .1, draw: (t) => chat(t) },
  SH(S('l2') - .1, tR1 + .3, [[S('l2'), 540, 980, 1.7], [tR1, 540, 970, 1.8]], (t) => { shopOwner(t, 'happy', { armL: 'up' }); }),
  { t0: tR1 + .3, t1: M, draw: (t) => chat(t) },
  SH(M, M + seg, [[M, 540, 980, 1.6], [M + seg, 540, 975, 1.65]], (t) => { shopOwner(t, 'happy'); }),
  SH(M + seg, M + 2 * seg, [[M + seg, 540, 980, 1.6], [M + 2 * seg, 540, 975, 1.65]], (t) => { shopOwner(t, 'worried', { beard: 40 }); }),
  SH(M + 2 * seg, tHi2 - .15, [[M + 2 * seg, 540, 1000, 1.3], [tHi2, 540, 995, 1.35]], (t) => { shopOwner(t, 'sad', { beard: 150 }); cobweb(140, 380, 1.4); cobweb(940, 420, 1.2); }),
  { t0: tHi2 - .15, t1: S('l3') - .05, draw: (t) => chat(t) },
  SH(S('l3') - .05, tR2 + .2, [[S('l3'), 540, 980, 1.7], [tR2, 540, 970, 1.85]], (t) => { shopOwner(t, 'shock', { beard: 150, armL: 'up' }); }, { sk: S('l3'), amp: 12 }),
  { t0: tR2 + .2, t1: S('l4') - .05, draw: (t) => chat(t) },
  SH(S('l4') - .05, tSeen, [[S('l4'), 540, 980, 1.9], [tSeen, 540, 970, 2.0]], (t) => { shopOwner(t, 'angry', { beard: 150, armL: 'up' }); }, { sk: S('l4'), amp: 16 }),
  { t0: tSeen, t1: tSeen + .7, draw: (t) => chat(t) },
  SH(tSeen + .7, TE, [[tSeen + .7, 540, 1040, 1.0], [TE, 540, 1030, 1.05]], (t) => { repairShop(t); lying({ ...OWN, s: .84, t, ex: 'shock' }, 830, FY - 60); }, { sk: tSeen + .7, amp: 14 }),
  { t0: TE, t1: 99, punch: false, draw: (t) => commentEnd(t, TE, () => { X.save(); cam(540, 960, 1.05); repairShop(t); lying({ ...OWN, s: .84, t, ex: 'shock' }, 830, FY - 60); X.restore(); }, ['Is this your inbox?', '*Comment HI'], 'HI', null) },
];
CAP.skip.add('e1'); CAP.skip.add('l1');
OVER = (t) => { hookCard(['POV: a customer texts', '*just "Hi"'], t, S('l2') - .1); card('1 HOUR LATER', t, M + .02, M + seg, 250, 96); card('1 DAY LATER', t, M + seg + .02, M + 2 * seg, 250, 96); card('1 WEEK LATER', t, M + 2 * seg + .02, tHi2 - .15, 250, 96); };
