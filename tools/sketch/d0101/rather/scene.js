TLX = TL; TOTAL = +(TL.total + 1.6).toFixed(2);
const OWN = { coat: '#e76f51', kind: 'apron', apron: '#fff3e0', hair: 'short', hairColor: '#3a2a20', seed: 2 };
const TE = S('e1') - .45, t2 = S('l3') - .1, t3 = S('l5') - .15;
function shop1(t, o = {}) { crowdShop(t, 12, .5); person({ ...OWN, x: 280, y: 1250, s: .6, t, m: 0, ex: o.oex || 'worried', look: [1, .5], armL: 'shrug', sweat: true }); }
function own2(t) { sweets(t); person({ ...OWN, x: 540, y: 1600, s: .9, t, ex: t > S('l5') + .3 ? 'shock' : 'sus', look: [0, .2], armR: 'phone', armL: t > S('l5') + .3 ? 'up' : 'hip', sweat: t > S('l5') + .3 }); counterTop(1380, '#8d6e63'); }
SHOTS = [
  SH(0, t2, [[0, 300, 1050, 1.6], [1.6, 400, 1150, 1.3], [t2, 540, 1300, .95]], (t) => { shop1(t); }, { sk: S('l2') + .2, amp: 6 }),
  { t0: t2, t1: t3, draw: (t) => phoneBig(t, t2, voiceChat(t, t2, [['Day 1', S('l3') + .2], ['Day 2', S('l3') + .9], ['Day 3', S('l3') + 1.6], ['Today', S('l4') - .1]]), '#ffe5ec') },
  SH(t3, TE, closeK(t3, TE, 540, 1000, 1.7), (t) => { own2(t); }, { sk: S('l5') + .3, amp: 14 }),
  { t0: TE, t1: 99, punch: false, draw: (t) => commentEndN(t, TE, () => { X.save(); cam(540, 1000, 1.05); own2(t); X.restore(); }, ['Which one would you pick?', '*Comment 1 or 2'], '2', twoChips) },
];
CAP.skip.add('e1'); CAP.topY = 1640;
OVER = (t) => { hookCard(['WOULD YOU RATHER...', '*1 or 2? Comment below'], t, 2.8); numBadge(t, .1, t2, 1, 150, 520); numBadge(t, t2, t3, 2, 150, 300); card('11 MINUTES LATER', t, E('l4') + .05, S('l5') + .5, 1780, 88); };
