const DEM = ['autocat', 'coffee', 'fashion']; loadDemos(DEM);
TLX = TL; TOTAL = +(TL.total + .5).toFixed(2);
const CUS = { coat: '#8338ec', kind: 'coat', hair: 'bun', hairColor: '#2b2118', seed: 1 };
const CAT = { coat: '#f4a261', kind: 'apron', apron: '#fff', hat: 'chef', hair: 'short', seed: 2 };
const BOS = { coat: '#343a40', kind: 'suit', hair: 'slick', hairColor: '#555', seed: 3 };
const FY = 1600, TE = S('e1') - .45;
const qA = E('l1') + .15, qB = E('l2') + .15, qC = E('l3') + .15, qD = E('l4') + .15, qE = E('l5') + .3, qF = E('l6') + .15, qG = E('l7') + .15;
const sp1 = 1.5, pileT = S('l6') + .9;
function kitch(t) { room('#fff1e6', 1180, '#c9ada7', '#bfa39d', true); sign('Spice Box', 540, 180, 520, 110, '#c0392b', '#fff'); rr(560, 1000, 480, 180, 10); fs('#adb5bd'); for (let i = 0; i < 5; i++) samosa(620 + i * 90, 980, .6, Math.sin(i) * .3); for (let i = 0; i < 6; i++) { const k = (t * .8 + i * .17) % 1; circ(700 + Math.sin(i * 3 + t) * 60, 900 - k * 300, 18 + k * 30); X.fillStyle = `rgba(255,255,255,${.6 * (1 - k)})`; X.fill(); } }
function talkCus(t, ex, o = {}) { office(t); desk(760, 1040); person({ ...CUS, x: 380, y: FY, s: .88, t, m: env('cust', t), ex, look: [.5, .3], armR: 'phone', ...o }); }
function talkCat(t, ex, o = {}) { kitch(t); person({ ...CAT, x: 400, y: FY, s: .88, t, m: env('cat', t), ex, look: [.4, .2], armR: 'phone', ...o }); }
SHOTS = [
  SH(0, sp1, [[0, 540, 1060, 1.05], [sp1, 540, 1050, 1.15]], (t) => { talkCus(t, 'happy'); }),
  SH(sp1, qA, closeK(sp1, qA, 400, 1000, 1.75), (t) => { talkCus(t, 'happy', { armL: 'point' }); }),
  SH(qA, qB, closeK(qA, qB, 420, 1000, 1.8), (t) => { talkCat(t, 'sus', { sweat: false }); }),
  SH(qB, qC, closeK(qB, qC, 400, 1000, 1.85), (t) => { talkCus(t, 'angry', { armL: 'up' }); }, { sk: qB + .1, amp: 10 }),
  SH(qC, qD, closeK(qC, qD, 420, 980, 1.75), (t) => { talkCat(t, 'happy', { armL: 'up' }); }),
  SH(qD, qE, closeK(qD, qE, 400, 1000, 1.9), (t) => { talkCus(t, 'shock'); }),
  SH(qE, pileT, [[qE, 540, 1000, 1.0], [pileT, 560, 1000, 1.08]], (t) => { street(t); van(560 + (1 - eout((t - qE) / .6)) * -900, 1300, 1); person({ ...CAT, x: 900, y: FY, s: .8, t, m: env('cat', t), ex: 'happy', armL: 'hold', look: [-1, 0], flip: true }); sBox(880, 1360, .9); }),
  SH(pileT, qF, [[pileT, 540, 1000, 1.0], [qF, 540, 980, 1.05]], (t) => { office(t); desk(760, 1040); person({ ...BOS, x: 760, y: FY, s: .8, t, ex: 'shock', look: [0, -.5] }); boxPile(Math.floor(ramp(t, pileT, qF - .1) * 42), 1180); }, { sk: pileT + .3, amp: 8 }),
  SH(qF, qG, [[qF, 540, 560, 1.45], [qG, 540, 540, 1.6]], (t) => { office(t); person({ ...BOS, x: 560, y: 860, s: .8, t, m: env('boss', t), ex: 'angry', look: [0, .2] }); boxPile(42, 1180); }, { sk: qF + .05, amp: 6 }),
  SH(qG, TE, closeK(qG, TE, 400, 1000, 1.7), (t) => { office(t); boxPile(24, 1180); person({ ...CUS, x: 400, y: FY, s: .88, t, m: env('cust', t), ex: 'smug', look: [.4, .2], armL: 'hold', armR: 'up' }); samosa(400 + 260 * .88, FY - 790 * .88, .9, .3); }),
  { t0: TE, t1: 99, punch: false, draw: (t) => demoEnding(t, TE, DEM, () => { X.save(); cam(540, 960, 1.05); office(t); boxPile(42, 1180); X.restore(); }, S('e2') + .05) },
];
OVER = (t) => { hookCard(['POV: you ordered samosas', '*for the office by phone'], t); card('THURSDAY, 1 PM', t, qE - .1, qE + 1.3, 250, 92); card('500 SAMOSAS', t, pileT + .2, qF, 250, 104); };
