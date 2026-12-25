const DEM = ['autolaund', 'fashion', 'perfume']; loadDemos(DEM);
TLX = TL; TOTAL = +(TL.total + .5).toFixed(2);
const CUS = { coat: '#f4f4f4', kind: 'coat', hair: 'short', hairColor: '#1b1b1b', seed: 1 };
const CUSc = { coat: '#2a9d8f', kind: 'hoodie', hair: 'short', hairColor: '#1b1b1b', seed: 1 };
const LDY = { coat: '#ffb703', kind: 'apron', apron: '#e0f2fe', hair: 'spiky', seed: 2 };
const GRM = { coat: '#111111', kind: 'suit', tie: '#e8a0b4', hair: 'slick', hairColor: '#222', seed: 3 };
const KID = { coat: '#f4f4f4', kind: 'coat', hair: 'short', hairColor: '#6b4226', seed: 4 };
const FY = 1600, TE = S('e1') - .45;
const qA = E('l1') + .15, qB = E('l2') + .15, qC = E('l3') + .15, qD = E('l4') + .3, qE = E('l5') + .15, qF = E('l6') + .2, qG = E('l7') + .15;
const sp1 = 1.6, sp4 = S('l4') + 1.1;
function omarTiny(t, x, s, o = {}) { person({ ...CUS, x, y: FY, s, t, ...o }); tinySuit(x, FY, s, t); }
function kid(t, x, s = .5) { const bob = Math.abs(Math.sin(t * 8)) * 10; X.save(); X.translate(0, -bob); bigSuit(x, FY + 20 + bob, s, t); X.save(); X.translate(x, FY); X.scale(s, s); const hy = -812; circ(0, hy, 105); fs('#fbfbfb'); X.beginPath(); X.arc(0, hy, 105, Math.PI * 1.1, Math.PI * 1.9); X.quadraticCurveTo(0, hy - 78, -100, hy - 32); X.closePath(); fs('#6b4226'); for (const sd of [-1, 1]) { X.beginPath(); X.ellipse(sd * 38 - 10, hy - 6, 22, 26, 0, 0, Math.PI * 2); fs('#fff', INK, 5); circ(sd * 38 - 19, hy - 4, 10); fs(INK, null); } X.beginPath(); X.moveTo(-40, hy + 40); X.quadraticCurveTo(-6, hy + 90, 28, hy + 40); X.closePath(); fs('#3b0d0d', INK, 5); X.restore(); X.restore(); }
SHOTS = [
  SH(0, sp1, [[0, 540, 1060, 1.05], [sp1, 540, 1050, 1.15]], (t) => { laundry(t); person({ ...CUSc, x: 330, y: FY, s: .86, t, m: env('cust', t), ex: 'happy', look: [1, 0], armR: 'hold', itemR: 'card' }); person({ ...LDY, x: 790, y: FY, s: .86, t, ex: 'n', look: [-1, 0], flip: true }); }),
  SH(sp1, qA, [[sp1, 400, 1260, 2.0], [qA, 400, 1250, 2.15]], (t) => { laundry(t); person({ ...CUSc, x: 330, y: FY, s: .86, t, m: env('cust', t), ex: 'happy', look: [1, 0] }); ticket(420, 1260, '42', 1); }),
  SH(qA, qB, closeK(qA, qB, 790, 1000, 1.75), (t) => { laundry(t); person({ ...LDY, x: 790, y: FY, s: .86, t, m: env('ldy', t), ex: 'happy', look: [-1, 0], flip: true, armL: 'up' }); }),
  SH(qB, qC, closeK(qB, qC, 330, 1000, 1.85), (t) => { laundry(t); person({ ...CUSc, x: 330, y: FY, s: .86, t, m: env('cust', t), ex: 'angry', look: [1, 0], armR: 'point' }); }, { sk: qB + .1, amp: 10 }),
  SH(qC, sp4, closeK(qC, sp4, 790, 1000, 1.7), (t) => { laundry(t); person({ ...LDY, x: 790, y: FY, s: .86, t, m: env('ldy', t), ex: 'happy', look: [-1, 0], flip: true, armR: 'hold' }); suitHanger(640, 1180, .55, '#2c3e66'); }),
  SH(sp4, qD, [[sp4, 540, 1100, 1.25], [qD, 540, 1090, 1.35]], (t) => { laundry(t); person({ ...CUSc, x: 330, y: FY, s: .86, t, ex: 'happy', look: [1, 0], armR: 'hold' }); suitHanger(480, 1240, .55, '#2c3e66'); person({ ...LDY, x: 790, y: FY, s: .86, t, m: env('ldy', t), ex: 'happy', look: [-1, 0], flip: true, armL: 'wave' }); }),
  SH(qD, qE, closeK(qD, qE, 760, 1000, 1.6), (t) => { wedding(t); person({ ...GRM, x: 760, y: FY, s: .88, t, m: env('grm', t), ex: 'shock', look: [-1, .3], flip: true }); }),
  SH(qE, qF, [[qE, 420, 1000, 1.35], [qF, 420, 1060, 1.2]], (t) => { wedding(t); omarTiny(t, 400, .9, { m: env('cust', t), ex: 'smug', look: [.6, 0], armL: 'hip', armR: 'hip' }); if (t > S('l6') + .3) { const k = (t - S('l6') - .3) * 1.6; circ(400 + 120 * k, FY - 560 * .9 - 300 * k + 400 * k * k, 9); fs('#ffd23f', INK, 3); } }, { sk: S('l6') + .3, amp: 8 }),
  SH(qF, qG, [[qF, 540, 1060, 1.05], [qG, 640, 1100, 1.25]], (t) => { wedding(t); person({ ...GRM, x: 260, y: FY, s: .86, t, m: env('grm', t), ex: 'sus', armR: 'point', look: [1, .3] }); kid(t, 700 + (t - qF) * 60, .5); }),
  SH(qG, TE, [[qG, 520, 1080, 1.1], [TE, 520, 1060, 1.2]], (t) => { wedding(t); omarTiny(t, 330, .86, { m: env('cust', t), ex: 'sad', look: [1, .4], armR: 'point' }); kid(t, 800, .5); }),
  { t0: TE, t1: 99, punch: false, draw: (t) => demoEnding(t, TE, DEM, () => { X.save(); cam(540, 960, 1.05); wedding(t); omarTiny(t, 330, .86, { ex: 'sad' }); kid(t, 800, .5); X.restore(); }, S('e2') + .05) },
];
OVER = (t) => { hookCard(['POV: you picked up your', '*suit for a wedding'], t); card('THE WEDDING', t, qD - .1, qD + 1.2, 250, 100); card('TICKET 24', t, S('l6') - .1, qF, 250, 100); card('TICKET 42', t, qF + .2, qG + .6, 250, 100); };
