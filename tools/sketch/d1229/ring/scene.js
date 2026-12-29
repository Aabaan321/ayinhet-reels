const DEM = ['autoring', 'watch', 'fashion']; loadDemos(DEM);
TLX = TL; TOTAL = +(TL.total + .5).toFixed(2);
const HUS = { coat: '#264653', kind: 'suit', tie: '#e9c46a', hair: 'short', hairColor: '#2b2118', seed: 1 };
const JEW = { coat: '#6d597a', kind: 'apron', apron: '#f8edeb', hair: 'slick', hairColor: '#888', glasses: null, seed: 2 };
const WIF = { coat: '#e63946', kind: 'dress', hair: 'long', hairColor: '#1b1b1b', seed: 3 };
const FY = 1600, TE = S('e1') - .45;
const q = id => E(id) + .15;
const qA = q('l1'), qB = q('l2'), qC = q('l3'), qD = q('l4'), qE = E('l5') + .3, qF = q('l6'), qG = q('l7'), qH = q('l8');
const sp1 = 1.4;
function street0(t) { room('#cde7f6', 1180, '#adb5bd', '#a4acb4'); windowBox(620, 330, 360, 300, '#fff8e1', false); }
function talkHus(t, ex, o = {}) { street0(t); person({ ...HUS, x: 400, y: FY, s: .88, t, m: env('hus', t), ex, look: [.6, .2], armR: 'phone', ...o }); }
function talkJew(t, ex, o = {}) { jewelShop(t, t < qE); person({ ...JEW, x: 420, y: FY, s: .88, t, m: env('jew', t), ex, look: [.5, .2], armR: 'phone', ...o }); }
function engr(t, x, y, s, name, hi) { X.save(); X.translate(x, y); X.scale(s, s); X.fillStyle = '#fff3b0'; X.fillRect(-900, -1400, 1800, 2800); X.beginPath(); X.ellipse(0, 0, 420, 300, 0, 0, Math.PI * 2); fs(null, '#e9c46a', 90); X.beginPath(); X.ellipse(0, 0, 465, 345, 0, 0, Math.PI * 2); fs(null, INK, 6); X.beginPath(); X.ellipse(0, 0, 375, 255, 0, 0, Math.PI * 2); fs(null, INK, 6); txt('Forever yours,', 0, -40, { font: '72px Pac', fill: '#5a3e00' }); txt(name, 0, 70, { font: '900 110px Inter', fill: hi ? '#e63946' : '#5a3e00', stroke: '#fff', sw: 10 }); X.restore(); }
SHOTS = [
  SH(0, sp1, [[0, 540, 1040, 1.0], [sp1, 540, 1030, 1.12]], (t) => { talkHus(t, 'happy', { armL: 'hold', itemL: 'card' }); }),
  SH(sp1, qA, closeK(sp1, qA, 420, 1000, 1.7), (t) => { talkHus(t, 'happy', { armL: 'point' }); }),
  SH(qA, qB, closeK(qA, qB, 520, 1000, 1.45), (t) => { talkJew(t, 'shock', { sweat: true }); }, { sk: qA + .05, amp: 10 }),
  SH(qB, qC, closeK(qB, qC, 420, 1000, 1.8), (t) => { talkHus(t, 'angry', { armL: 'up' }); }, { sk: qB + .1, amp: 10 }),
  SH(qC, qD, closeK(qC, qD, 440, 980, 1.8), (t) => { talkJew(t, 'happy', { armL: 'hold', itemL: 'notepad' }); }),
  SH(qD, qE, closeK(qD, qE, 400, 1000, 1.9), (t) => { talkHus(t, 'shock'); }),
  SH(qE, qF, [[qE, 540, 1040, 1.05], [qF, 560, 1000, 1.25]], (t) => { homeNight(t); person({ ...HUS, x: 780, y: FY, s: .84, t, ex: 'happy', look: [-1, 0], flip: true, armR: 'hold' }); person({ ...WIF, x: 380, y: FY, s: .84, t, m: env('wif', t), ex: 'happy', look: [1, 0], armR: 'hold' }); ringBox(560, 1160, .45, null, clamp((t - qE - .4) / .5)); }),
  SH(qF, qG, [[qF, 540, 960, 1.0], [qG, 540, 950, 1.1]], (t) => { engr(t, 540, 980, 1, 'TINA', true); }, { sk: qF + .05, amp: 16 }),
  SH(qG, qH, closeK(qG, qH, 760, 1000, 1.75), (t) => { homeNight(t); person({ ...HUS, x: 780, y: FY, s: .84, t, m: env('hus', t), ex: 'shock', look: [-1, 0], flip: true, sweat: true, armL: 'shrug', armR: 'shrug' }); person({ ...WIF, x: 380, y: FY, s: .84, t, ex: 'angry', look: [1, 0] }); }),
  SH(qH, TE, [[qH, 380, 1000, 1.7], [TE, 380, 990, 1.85]], (t) => { homeNight(t); person({ ...HUS, x: 780, y: FY, s: .84, t, ex: 'worried', look: [-1, 0], flip: true, sweat: true }); person({ ...WIF, x: 380, y: FY, s: .84, t, m: env('wif', t), ex: 'angry', look: [1, 0], armL: 'hip', armR: 'point' }); }, { sk: S('l9') + .1, amp: 10 }),
  { t0: TE, t1: 99, punch: false, draw: (t) => demoEnding(t, TE, DEM, () => { X.save(); cam(540, 960, 1.05); homeNight(t); person({ ...HUS, x: 780, y: FY, s: .84, t, ex: 'worried', flip: true, sweat: true }); person({ ...WIF, x: 380, y: FY, s: .84, t, ex: 'angry' }); X.restore(); }, S('e2') + .05) },
];
OVER = (t) => { hookCard(['POV: you ordered', '*a ring engraving by phone'], t, qA + .2); card('ANNIVERSARY', t, qE + .05, qE + 1.1, 250, 100); };
