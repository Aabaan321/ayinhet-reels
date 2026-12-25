TLX = TL; TOTAL = +(TL.total + 1.6).toFixed(2);
const CUS = { coat: '#457b9d', kind: 'hoodie', hair: 'short', hairColor: '#222', seed: 1 };
const RST = { coat: '#e63946', kind: 'apron', apron: '#fff', hat: 'cap', hatColor: '#111', hair: 'short', seed: 2 };
const FF = { coat: '#3d3d3d', kind: 'coat', hair: 'short', seed: 3 };
const FY = 1600, TE = S('e1') - .45;
const W4 = L('l4').words; const tA = W4[0].s, tB = W4[3].s, tC = W4[8].s;
const qA = E('l1') + .1, qB = E('l2') + .15, qC = E('l3') + .15, qD = S('l4') - .15, qE = E('l5') + .1, qF = S('l6') - .2, qG = E('l6') + .15;
const tp1 = qC + .55, tp2 = qC + 1.1;
function couch(t, ex, o = {}) { flat(t, true); person({ ...CUS, x: 330, y: FY, s: .86, t, m: env('cust', t), ex, look: [.6, .4], armR: 'phone', ...o }); }
function rest(t) { room('#ffe8d6', 1180, '#cb997e', '#c18f74', true); sign('Shawarma Stop', 540, 180, 620, 110, '#e63946', '#fff'); rr(40, 1000, 520, 180, 10); fs('#8d6e63'); rr(700, 400, 70, 480, 30); fs('#d4a373'); line(735, 360, 735, 920, 8); }
function chat(t, msgs) { return screenChat('Shawarma Stop', msgs, t); }
function kitchenSmoke(t, k = 1) { kitchen(t); pan(540, 930, 1); smoke(540, 900, t, k); }
SHOTS = [
  SH(0, qA, [[0, 540, 1020, 1.02], [qA, 540, 1010, 1.1]], (t) => { couch(t, 'sad', { armL: 'hold' }); }),
  SH(qA, qB, [[qA, 540, 980, 1.0], [qB, 540, 960, 1.06]], (t) => { X.fillStyle = '#3d405b'; X.fillRect(-200, -200, W + 400, H + 400); phone(540, 1000, 700, 1300, chat(t, [[true, 'Do you deliver to JLT?', qA + .3]]), t); }),
  SH(qB, qC, closeK(qB, qC, 520, 1000, 1.75), (t) => { rest(t); person({ ...RST, x: 520, y: FY, s: .88, t, m: env('rst', t), ex: 'smug', look: [0, .3], armR: 'phone' }); }),
  SH(qC, tp1, closeK(qC, tp1, 330, 1000, 1.7), (t) => { couch(t, 'n'); clock(860, 300, 70, t, 9, 45); }),
  SH(tp1, qD, closeK(tp1, qD, 330, 1000, 1.9), (t) => { couch(t, 'sad', { armR: 'down', armL: 'hold' }); clock(860, 300, 70, t, 10, 30); for (let i = 0; i < 3; i++) { const k = (t * 2 + i * .3) % 1; X.save(); X.globalAlpha = 1 - k; txt('grrr', 420 + i * 30, 1060 - k * 80, { font: '900 44px Inter', fill: '#fff', stroke: INK, sw: 8 }); X.restore(); } }),
  SH(qD, S('l5'), [[qD, 540, 980, 1.0], [S('l5'), 540, 970, 1.04]], (t) => { X.save(); couch(t, 'sad'); X.restore(); dim(.6); txt('WHAT DOES HE DO?', 540, 560, { font: '900 74px Inter', fill: '#ffd23f', stroke: '#111', sw: 14 }); optionChips(t, tA, ['He keeps waiting', 'He orders elsewhere', 'He cooks']); }),
  SH(S('l5'), qE, [[S('l5'), 540, 980, 1.04], [qE, 540, 970, 1.08]], (t) => { couch(t, 'sad'); dim(.6); txt('WHAT DOES HE DO?', 540, 560, { font: '900 74px Inter', fill: '#ffd23f', stroke: '#111', sw: 14 }); optionChips(t, -9, ['He keeps waiting', 'He orders elsewhere', 'He cooks'], 2); }),
  SH(qE, qF, [[qE, 540, 960, 1.0], [qF, 540, 940, 1.15]], (t) => { kitchenSmoke(t, ramp(t, qE, qE + .5)); person({ ...CUS, x: 280, y: FY, s: .86, t, ex: 'shock', look: [1, -.4], armL: 'up', armR: 'up' }); alarmFlash(t, qE + .3); }, { sk: qE + .3, amp: 10 }),
  SH(qF, qG, [[qF, 540, 980, 1.0], [qG, 540, 960, 1.06]], (t) => { X.fillStyle = '#5c5c66'; X.fillRect(-200, -200, W + 400, H + 400); phone(540, 1000, 700, 1300, chat(t, [[true, 'Do you deliver to JLT?', -1], [false, 'Good news! We deliver to JLT!', qF + .3]]), t); alarmFlash(t, qF); }),
  SH(qG, TE, [[qG, 560, 1000, 1.2], [TE, 640, 990, 1.4]], (t) => { kitchenSmoke(t, .7); person({ ...CUS, x: 280, y: FY, s: .86, t, ex: 'sad', look: [1, 0] }); person({ ...FF, x: 760, y: FY, s: .9, t, m: env('ff', t), ex: 'happy', look: [-.5, .3], armR: 'phone', flip: true }); helmet(760, FY, .9); alarmFlash(t, qG); }),
  { t0: TE, t1: 99, punch: false, draw: (t) => commentEnd(t, TE, () => { X.save(); cam(540, 960, 1.05); kitchenSmoke(t, .5); person({ ...CUS, x: 280, y: FY, s: .86, t, ex: 'sad' }); person({ ...FF, x: 760, y: FY, s: .9, t, ex: 'happy', flip: true }); helmet(760, FY, .9); X.restore(); }, ['Did you guess it?', '*Comment A, B or C'], 'C', null) },
];
CAP.skip.add('e1'); CAP.skip.add('l1'); CAP.skip.add('l4'); CAP.skip.add('l5');
OVER = (t) => { hookCard(['Guess the ending.', '*Comment A, B or C'], t, qA + .4); card('9:45 PM', t, qC, tp1, 250, 110); card('10:30 PM', t, tp1, qD, 250, 110); card('IT WAS C', t, S('l5'), qE + .6, 330, 110); };
