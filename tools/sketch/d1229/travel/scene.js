const DEM = ['autotravel', 'coffee', 'watch']; loadDemos(DEM);
TLX = TL; TOTAL = +(TL.total + .5).toFixed(2);
const CUS = { coat: '#2a9d8f', kind: 'coat', hair: 'bun', hairColor: '#3a2a20', seed: 1 };
const AGT = { coat: '#ee6c4d', kind: 'suit', tie: '#293241', hair: 'slick', hairColor: '#111', seed: 2 };
const FY = 1600, TE = S('e1') - .45;
const q = id => E(id) + .15;
const qA = q('l1'), qB = q('l2'), qC = q('l3'), qD = E('l4') + .3, qE = q('l5'), qF = q('l6'), qG = q('l7');
const sp1 = 1.4;
function talkCus(t, ex, o = {}) { homeRoom(t); person({ ...CUS, x: 420, y: FY, s: .88, t, m: env('cus', t), ex, look: [.6, .2], armR: 'phone', ...o }); }
function talkAgt(t, ex, o = {}) { agency(t); person({ ...AGT, x: 420, y: FY, s: .88, t, m: env('agt', t), ex, look: [.5, .2], armR: 'phone', ...o }); }
function drink(x, y) { X.beginPath(); X.moveTo(x - 26, y - 70); X.lineTo(x + 26, y - 70); X.lineTo(x + 16, y); X.lineTo(x - 16, y); X.closePath(); fs('#ff9f1c', INK, 4); line(x + 6, y - 70, x + 24, y - 110, 4, '#e63946'); circ(x - 22, y - 72, 12); fs('#8ac926', INK, 3); }
function beachScene(t, aEx, cEx, cusIn, o = {}) { beach(t); lounger(330, FY - 20, '#e76f51'); lounger(800, FY - 20, '#457b9d');
  person({ ...AGT, coat: '#f4a261', kind: 'hoodie', x: 300, y: FY - 60, s: .7, t, m: env('agt', t), ex: aEx, look: [1, 0], glasses: o.agtGlasses === false ? null : 'sun', armL: o.agtArm || 'down' });
  if (cusIn) { person({ ...CUS, coat: '#ffafcc', kind: 'dress', x: 770, y: FY - 60, s: .7, t, m: env('cus', t), ex: cEx, look: [-1, 0], flip: true, glasses: o.cusGlasses ? 'sun' : null, armR: o.cusArm || 'hold', armL: 'down' }); if (!o.cusArm) drink(700, FY - 300); } }
SHOTS = [
  SH(0, sp1, [[0, 540, 1040, 1.0], [sp1, 540, 1030, 1.12]], (t) => { talkCus(t, 'happy'); }),
  SH(sp1, qA, closeK(sp1, qA, 420, 1000, 1.7), (t) => { talkCus(t, 'happy', { armL: 'point' }); }),
  SH(qA, qB, closeK(qA, qB, 520, 1000, 1.45), (t) => { talkAgt(t, 'smug', { armL: 'hip' }); }),
  SH(qB, qC, closeK(qB, qC, 420, 1000, 1.8), (t) => { talkCus(t, 'sus', { armL: 'hip' }); }),
  SH(qC, qD, closeK(qC, qD, 440, 980, 1.8), (t) => { talkAgt(t, 'happy', { armL: 'shrug' }); }),
  SH(qD, qE, [[qD, 540, 1040, 1.0], [qE, 400, 1080, 1.35]], (t) => { beachScene(t, 'happy', 'n', false, { agtArm: 'up' }); }),
  SH(qE, qF, [[qE, 700, 1080, 1.45], [qF, 720, 1070, 1.55]], (t) => { beachScene(t, 'happy', 'happy', true, { cusArm: 'wave', cusGlasses: true }); }),
  SH(qF, qG, closeK(qF, qG, 320, 1000, 1.9), (t) => { beachScene(t, 'shock', 'happy', true, { agtGlasses: false }); }, { sk: qF + .05, amp: 14 }),
  SH(qG, TE, [[qG, 540, 1060, 1.1], [TE, 560, 1040, 1.2]], (t) => { beachScene(t, 'sad', 'smug', true, { agtGlasses: false, cusGlasses: true }); }),
  { t0: TE, t1: 99, punch: false, draw: (t) => demoEnding(t, TE, DEM, () => { X.save(); cam(540, 960, 1.05); beachScene(t, 'sad', 'smug', true, { agtGlasses: false, cusGlasses: true }); X.restore(); }, S('e2') + .05) },
];
OVER = (t) => { hookCard(['POV: you asked a travel', '*agent "is it available?"'], t, qA + .2); card('DAY 3', t, qB + .05, qB + 1.1, 250, 110); card('FEBRUARY', t, qD + .05, qD + 1.2, 250, 110); };
