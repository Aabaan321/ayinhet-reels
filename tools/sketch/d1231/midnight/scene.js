TLX = TL; TOTAL = +(TL.total + 1.6).toFixed(2);
const OWN = { coat: '#6d597a', kind: 'suit', tie: '#ffd23f', hair: 'short', hairColor: '#111', seed: 2 };
const WIFE = { coat: '#ef476f', kind: 'dress', hair: 'long', hairColor: '#1b1b1b', seed: 1 };
const FY = 1640, TE = S('e1') - .45;
const tC = E('l1') + .05, tN = S('l3') - .1, step = (tN - tC) / 10; // countdown 10..1
const MS = ['Hi', 'Are you open tomorrow?', 'Price?', 'New Year discount??', 'Hello???', '🎤 Voice note · 4:32', 'Can you deliver NOW?', 'Is this the shop?', 'Hi', 'Hi'];
const msgs = MS.map((m, i) => [false, m, tC + i * step + .05]);
function num(t) { return 10 - Math.floor((t - tC) / step); }
function scene(t, o = {}) { nyeHome(t, !!o.fw); person({ ...WIFE, x: 280, y: FY, s: .82, t, m: env('wife', t), ex: o.wex || 'happy', look: o.wlook || [0, -1], armL: o.warm || 'up', armR: o.warmR || 'up' }); partyHat(280, FY, .82, '#3a86ff');
  person({ ...OWN, x: 740, y: FY, s: .82, t, m: env('own', t), ex: o.oex || 'worried', look: o.olook || [-.3, .9], armR: 'phone', armL: o.oarm || 'phone' }); partyHat(740, FY, .82, '#ffd23f'); if (o.sweat) { circ(820, FY - 812 * .82 - 60, 12); fs('#8ecae6', INK, 3); } }
function chatShot(t, t0) { phoneBig(t, t0, bigChat(msgs.filter(m => m[2] <= t).slice(-6).map((m, i) => m), t, false), '#2b2d5c'); }
const shots = [];
for (let i = 0; i < 5; i++) { const a = tC + i * 2 * step, b = a + 2 * step; if (i % 2 === 0) shots.push({ t0: a, t1: b, draw: (t) => chatShot(t, a) }); else shots.push(SH(a, b, [[a, 740, 1000, 1.7], [b, 740, 990, 1.8]], (t) => scene(t, { oex: 'worried', sweat: true, oarm: 'phone' }), { sk: a + .1, amp: 6 })); }
SHOTS = [
  SH(0, tC, [[0, 540, 1080, 1.0], [tC, 560, 1060, 1.1]], (t) => { scene(t, { oex: 'happy', olook: [0, -1], oarm: 'up' }); }),
  ...shots,
  SH(tN, S('l4') - .1, [[tN, 540, 1000, 1.0], [S('l4') - .1, 540, 980, 1.08]], (t) => { scene(t, { fw: true, wex: 'happy', wlook: [0, -1], oex: 'n', olook: [-.3, .9] }); }, { sk: tN + .1, amp: 10 }),
  SH(S('l4') - .1, E('l4') + .2, closeK(S('l4') - .1, E('l4') + .2, 740, 1000, 1.7), (t) => { scene(t, { oex: 'shock', olook: [0, -1], oarm: 'down' }); smoke(540, 700, t, .6); }),
  SH(E('l4') + .2, TE, [[E('l4') + .2, 540, 1040, 1.0], [TE, 540, 1030, 1.05]], (t) => { scene(t, { wex: 'smug', wlook: [1, 0], warm: 'hip', warmR: 'down', oex: 'sad', olook: [-1, 0], oarm: 'down' }); smoke(540, 700, t, .4); }),
  { t0: TE, t1: 99, punch: false, draw: (t) => commentEnd(t, TE, () => { X.save(); cam(540, 1000, 1.05); scene(t, { wex: 'smug', oex: 'sad', oarm: 'down' }); X.restore(); }, ['Is this you?', '*Comment 2027'], '2027', null) },
];
CAP.skip.add('e1'); CAP.skip.add('l1');
OVER = (t) => { hookCard(['POV: midnight on New Year\'s Eve', '*and you run a business'], t, tC - .05);
  if (t >= tC && t < tN) { const n = num(t), k = back(((t - tC) % step) / .18); X.save(); X.translate(W / 2, 420); X.scale(k, k); circ(0, -80, 120); fs('#ffd23f', INK, 9); txt(String(n), 0, -72, { font: '900 140px Inter', fill: INK }); X.restore(); }
  if (t >= tN && t < S('l4')) card('HAPPY NEW YEAR!', t, tN, S('l4') - .1, 300, 100);
  card('12:15 AM', t, S('l5') - .1, TE, 300, 110); };
