TLX = TL; TOTAL = +(TL.total + 1.6).toFixed(2);
const OWN = { coat: '#f4a261', kind: 'apron', apron: '#fff', hat: 'chef', hair: 'short', hairColor: '#111', seed: 2 };
const FY = 1600, TE = S('e1') - .45;
// marks: x, y, w, h, n, t  (canvas coords of the phone screen text)
const MK = [[365, 808, 340, 66, 1, S('l2') + .2], [455, 1018, 520, 66, 2, S('l3') + .2], [540, 1618, 560, 74, 3, S('l4') + .2], [405, 878, 420, 66, 4, S('l5') + .2], [313, 948, 230, 66, 5, S('l6') + .2]];
function prof(t) { igProfile(t, 0, MK); }
function timer(t) { if (t < .5 || t > S('l2') - .1) return; const left = Math.max(0, Math.ceil(S('l2') - .1 - t)); X.save(); X.translate(900, 470); circ(0, 0, 70); fs('#ffd23f', INK, 7); txt(String(left), 0, 6, { font: '900 80px Inter', fill: INK }); X.restore(); }
SHOTS = [
  { t0: 0, t1: S('l7') - .15, draw: (t) => { X.save(); const z = t < S('l2') ? 1 + .02 * t : 1.04; X.translate(540, 960); X.scale(z, z); X.translate(-540, -960); prof(t); X.restore(); timer(t); } },
  SH(S('l7') - .15, TE, [[S('l7') - .15, 540, 1000, 1.6], [TE, 540, 990, 1.75]], (t) => { room('#fef6e4', 1180, '#ddbea9', '#d4b49f', true); sign('Sweet Crumbs', 540, 180, 560, 110, '#e76f51', '#fff'); cakeDraw(820, 1180, .8, t, ['', '', ''], 1e9, -1); person({ ...OWN, x: 480, y: FY, s: .88, t, m: env('own', t), ex: 'sad', look: [.6, -.2], armL: 'hold', armR: 'up' }); }),
  { t0: TE, t1: 99, punch: false, draw: (t) => commentEnd(t, TE, () => { X.save(); prof(t); X.restore(); }, ['How many did', '*you spot?'], '5', null) },
];
CAP.skip.add('e1'); CAP.skip.add('l1'); CAP.topY = 215;
OVER = (t) => { hookCard(['Spot the mistakes', '*before the timer ends'], t, S('l2') - .1); };
