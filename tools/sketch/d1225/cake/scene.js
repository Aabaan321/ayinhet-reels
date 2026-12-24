const DEM = ['coffee', 'perfume', 'fashion']; loadDemos(DEM);
TLX = TL; TOTAL = +(TL.total + .45).toFixed(2);
const CUS = { coat: '#219ebc', kind: 'hoodie', hair: 'short', hairColor: '#222', seed: 1 };
const BAK = { coat: '#f8f9fa', kind: 'apron', apron: '#ffafcc', hat: 'chef', hair: 'short', seed: 2 };
const MUM = { coat: '#9d4edd', kind: 'coat', hair: 'bun', hairColor: '#bbb', seed: 3 };
const FY = 1600, TE = S('e1') - .45;
const qA = E('l1') + .15, qB = E('l2') + .15, qC = E('l3') + .15, qD = E('l4') + .15, qE = E('l5') + .15, qF = E('l6') + .3, qG = E('l7') + .15, qH = E('l8') + .2;
const ROWS = ['HAPPY BIRTHDAY MUM', 'M - U - M !', "THAT'S IT !", 'BYE !'];
const NCH = ROWS.join('').length;
function home(t) { room('#e9edc9', 1180, '#b5a48b', '#ab9a82'); windowBox(640, 380, 320, 360, '#bfe3f7'); calendar(250, 560, 'MAR', '14', '#e76f8a'); plant(900, 1180, 1.1); }
function bakery(t, on = true) { room('#fde2e4', 1180, '#cdb4a0', '#c4ab98', true); sign('Sweet Crumbs', 540, 190, 600, 120, '#c9184a', '#fff'); loaves(470); mixer(250, 1130, t, on); }
function party(t) { room('#e0f7fa', 1180, '#b8c0c8', '#aeb6be'); bunting(140, t); balloons(t, 5, 380); table(540, 1180, 820, '#ffd6e0'); }
function talkBaker(t, ex, arm = 'phone', o = {}) { bakery(t); person({ ...BAK, x: 620, y: FY, s: .88, t, m: env('baker', t), ex, look: [-.4, .2], armR: arm, ...o }); counterTop(1290, '#c9a27e'); }
SHOTS = [
  SH(0, qA, closeK(0, qA, 540, 1000, 1.6), (t) => { home(t); person({ ...CUS, x: 540, y: FY, s: .88, t, m: env('cust', t), ex: 'happy', look: [.4, .2], armR: 'phone' }); }),
  SH(qA, qB, closeK(qA, qB, 560, 1000, 1.55), (t) => { talkBaker(t, 'shock', 'phone', { sweat: true }); }, { sk: qA + .05, amp: 9 }),
  SH(qB, qC, closeK(qB, qC, 540, 1000, 1.7), (t) => { home(t); person({ ...CUS, x: 540, y: FY, s: .88, t, m: env('cust', t), ex: 'happy', look: [.4, .2], armR: 'phone', armL: 'point' }); }),
  SH(qC, qD, closeK(qC, qD, 600, 980, 1.75), (t) => { talkBaker(t, 'sus', 'phone', { armL: 'hold', itemL: 'notepad' }); }),
  SH(qD, qE, closeK(qD, qE, 540, 1000, 1.85), (t) => { home(t); person({ ...CUS, x: 540, y: FY, s: .88, t, m: env('cust', t), ex: 'angry', look: [.4, .2], armR: 'phone', armL: 'up' }); }, { sk: qD + .1, amp: 14 }),
  SH(qE, qF, [[qE, 540, 820, 1.25], [qF, 540, 800, 1.4]], (t) => { bakery(t, false); counterTop(1000, '#c9a27e'); cakeDraw(540, 1010, 1.05, t, ROWS, Math.floor(ramp(t, qE + .1, qF - .1) * NCH)); person({ ...BAK, x: 900, y: 1500, s: .7, t, m: env('baker', t), ex: 'happy', look: [-.6, .5], armL: 'point' }); }),
  SH(qF, qG, [[qF, 540, 1000, 1.05], [qG, 540, 990, 1.15]], (t) => { party(t); cakeDraw(540, 1170, .62, t, ROWS); person({ ...MUM, x: 260, y: FY, s: .82, t, m: env('mum', t), ex: 'happy', look: [1, .3], armL: 'up' }); person({ ...CUS, x: 840, y: FY, s: .82, t, ex: 'smug', look: [-1, .3], flip: true }); }),
  SH(qG, qH, [[qG, 540, 900, 1.45], [qH, 540, 880, 1.62]], (t) => { party(t); const lt = t - qG, per = (qH - qG - .3) / 4; cakeDraw(540, 1170, 1.0, t, ROWS, 1e9, Math.min(3, Math.floor(lt / per))); }),
  SH(qH, TE, closeK(qH, TE, 800, 1000, 1.6), (t) => { party(t); cakeDraw(540, 1170, .62, t, ROWS); person({ ...MUM, x: 260, y: FY, s: .82, t, ex: 'sus', look: [1, 0] }); person({ ...CUS, x: 840, y: FY, s: .82, t, m: env('cust', t), ex: 'sad', look: [-1, .5], flip: true, armR: { x: 60, y: -820 } }); }, { sk: qH + .05, amp: 8 }),
  { t0: TE, t1: 99, punch: false, draw: (t) => demoEnding(t, TE, DEM, () => { X.save(); cam(540, 960, 1.05); party(t); cakeDraw(540, 1170, .62, t, ROWS); X.restore(); }, S('e2') + .05) },
];
OVER = (t) => { hookCard(['POV: you ordered a birthday', 'cake *by phone'], t); card('THE NEXT DAY', t, qF, qF + 1.3, 250, 92); };
