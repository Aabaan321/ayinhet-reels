const DEM = ['autohotel', 'coffee', 'perfume']; loadDemos(DEM);
TLX = TL; TOTAL = +(TL.total + .5).toFixed(2);
const GST = { coat: '#2a9d8f', kind: 'coat', hair: 'short', hairColor: '#111', seed: 1 };
const REC = { coat: '#1d6f5f', kind: 'suit', tie: '#ffd23f', hair: 'bun', hairColor: '#3a2a20', seed: 2, who: 'rec' };
const FY = 1600, TE = S('e1') - .45, q = id => E(id) + .12;
const qA = q('l1'), qB = q('l2'), qC = q('l3'), qD = E('l4') + .3, qE = q('l5'), qF = q('l6');
function callG(t, ex, o = {}) { homeRoom(t); person({ ...GST, x: 420, y: FY, s: .88, t, m: env('gst', t), ex, look: [.6, .2], armR: 'phone', ...o }); }
function callR(t, ex, o = {}) { lobby(t); person({ ...REC, x: 540, y: FY - 120, s: .8, t, m: env('rec', t), ex, look: [0, .3], armR: 'phone', ...o }); rr(240, 1260, 600, 340, 16); fs('#5e3023'); rr(220, 1240, 640, 40, 10); fs('#3e1f16'); txt('RECEPTION', 540, 1400, { font: '900 48px Inter', fill: '#ffd23f' }); }
function inRoom(t, ex, o = {}) { hotelRoom(t, o.cur ?? 1); person({ ...GST, x: o.x ?? 540, y: FY, s: .86, t, m: env('gst', t), ex, look: o.look || [0, -.6], armL: o.armL || 'down', armR: o.armR || 'down' }); partyHat(o.x ?? 540, FY, .86, '#ffd23f'); }
SHOTS = [
  SH(0, qA, [[0, 540, 1040, 1.0], [qA, 470, 1010, 1.3]], (t) => { callG(t, 'happy', { armL: 'point' }); }),
  SH(qA, qB, closeK(qA, qB, 540, 1000, 1.55), (t) => { callR(t, 'happy', { armL: 'up' }); }),
  SH(qB, qC, closeK(qB, qC, 420, 990, 1.8), (t) => { callG(t, 'sus', { armL: 'hip' }); }),
  SH(qC, qD, closeK(qC, qD, 540, 980, 1.85), (t) => { callR(t, 'smug', { armL: 'hip' }); }),
  // 11:59 PM: he opens the curtains
  SH(qD, S('l5') + .2, [[qD, 540, 1040, 1.0], [S('l5') - .2, 540, 900, 1.25], [S('l5') + .2, 540, 880, 1.3]], (t) => { const c = 1 - eout((t - qD - .5) / .6); inRoom(t, t < qD + .9 ? 'happy' : 'shock', { cur: c, armL: 'up', armR: 'up' }); }, { sk: qD + 1.0, amp: 10 }),
  SH(S('l5') + .2, qE, [[S('l5') + .2, 540, 700, 2.0], [qE, 540, 690, 2.1]], (t) => { inRoom(t, 'sad', { cur: 0 }); }),
  // receptionist on the phone, he leans out of the window
  SH(qE, qF, [[qE, 540, 1000, 1.0], [qF, 540, 990, 1.05]], (t) => { hotelRoom(t, 0); const lean = clamp((t - S('l6')) / 1.2); X.save(); X.translate(540, FY); X.rotate(-lean * .5); person({ ...GST, x: 0, y: 0, s: .86, t, m: env('gst', t), ex: 'worried', look: [-1, -.5], armR: 'phone', armL: 'up' }); partyHat(0, 0, .86, '#ffd23f'); X.restore(); }),
  SH(qF, TE, [[qF, 540, 900, 1.1], [S('l7') + .8, 540, 700, 1.6], [TE, 540, 650, 1.9]], (t) => { gapView(t); X.save(); X.translate(560, 1500); X.rotate(-.35); person({ ...GST, x: 0, y: 0, s: .7, t, m: env('gst', t), ex: t < S('l7') + 1 ? 'happy' : 'smug', look: [-.2, -1], armL: 'point' }); partyHat(0, 0, .7, '#ffd23f'); X.restore(); }),
  { t0: TE, t1: 99, punch: false, draw: (t) => demoEnding(t, TE, DEM, () => { X.save(); cam(540, 900, 1.1); hotelRoom(t, 0); X.restore(); }, S('e2') + .05) },
];
OVER = (t) => { hookCard(['POV: you booked a', '*"fireworks view" room'], t, qA + .1); card('11:59 PM', t, qD + .05, qD + 1.1, 250, 110); if (t > qE && t < qF) pip(t, S('l6') - .2, qF, REC, 'HOTEL', 860, 430); if (t > qF && t < TE) card('1 FIREWORK', t, S('l7') + .9, TE, 250, 100); };
