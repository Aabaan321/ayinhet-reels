const DEM = ['autodog', 'coffee', 'fashion']; loadDemos(DEM);
TLX = TL; TOTAL = +(TL.total + .45).toFixed(2);
const CUS = { coat: '#e76f51', kind: 'coat', hair: 'long', hairColor: '#3a2a20', seed: 1 };
const GRM = { coat: '#4cc9f0', kind: 'apron', apron: '#ffffff', hat: 'cap', hatColor: '#3a0ca3', hair: 'short', seed: 2 };
const FY = 1600, TE = S('e1') - .45;
const qA = E('l1') + .15, qB = E('l2') + .15, qC = E('l3') + .15, qD = E('l4') + .15, qE = E('l5') + .3, qF = E('l6') + .15, qG = E('l7') + .15, qH = E('l8') + .15;
const sp1 = 1.8, rev = S('l6') + .75;
function home(t) { room('#fde4cf', 1180, '#b08968', '#a47e5f'); windowBox(620, 330, 340, 340, '#bfe3f7'); plant(150, 1180, 1.1); }
function salon(t, on = true) { room('#e0fbfc', 1180, '#98c1d9', '#8fb8d0', true); sign('Paws & Bubbles', 540, 180, 640, 110, '#3a0ca3', '#fff'); dryer(150, 760, t, on); rr(560, 1060, 460, 40, 10); fs('#adb5bd'); line(600, 1100, 600, 1180, 8); line(980, 1100, 980, 1180, 8); }
function talkCus(t, ex, o = {}) { home(t); person({ ...CUS, x: 420, y: FY, s: .88, t, m: env('cust', t), ex, look: [.5, .3], armR: 'phone', ...o }); }
function talkGrm(t, ex, o = {}) { salon(t, t < qD); person({ ...GRM, x: 640, y: FY, s: .88, t, m: env('grm', t), ex, look: [-.4, .2], armR: 'phone', ...o }); }
SHOTS = [
  SH(0, sp1, [[0, 560, 1080, 1.05], [sp1, 560, 1070, 1.18]], (t) => { home(t); person({ ...CUS, x: 360, y: FY, s: .86, t, m: env('cust', t), ex: 'happy', look: [.8, .3], armR: 'phone' }); dogDraw(800, FY, .85, t, 0, { bow: true }); }),
  SH(sp1, qA, [[sp1, 760, 1330, 1.9], [qA, 760, 1320, 2.05]], (t) => { home(t); dogDraw(800, FY, .85, t, 0, { bow: true }); }),
  SH(qA, qB, closeK(qA, qB, 600, 1000, 1.6), (t) => { talkGrm(t, 'shock', { sweat: true }); }, { sk: qA + .05, amp: 9 }),
  SH(qB, qC, closeK(qB, qC, 440, 1000, 1.75), (t) => { talkCus(t, 'angry', { armL: 'up' }); }, { sk: qB + .1, amp: 10 }),
  SH(qC, qD, closeK(qC, qD, 640, 980, 1.8), (t) => { talkGrm(t, 'happy', { armL: 'up' }); }),
  SH(qD, qE, closeK(qD, qE, 420, 1000, 1.85), (t) => { talkCus(t, 'shock'); }),
  SH(qE, rev, closeK(qE, rev, 640, 1000, 1.6), (t) => { talkGrm(t, 'happy', { armR: 'point', armL: 'hip' }); }),
  SH(rev, qF, [[rev, 740, 900, 1.45], [qF, 740, 890, 1.65]], (t) => { salon(t, false); dogDraw(780, 1060, .9, t, 1, { ex: 'sad', shiver: true, bow: true }); }, { sk: rev, amp: 12 }),
  SH(qF, qG, closeK(qF, qG, 420, 1000, 2.0), (t) => { talkCus(t, 'shock', { armR: 'down' }); }),
  SH(qG, qH, closeK(qG, qH, 640, 1000, 1.75), (t) => { talkGrm(t, 'smug', { armR: 'point', armL: 'hip' }); }),
  SH(qH, TE, [[qH, 560, 1080, 1.1], [TE, 560, 1060, 1.22]], (t) => { home(t); person({ ...CUS, x: 360, y: FY, s: .86, t, m: env('cust', t), ex: 'sad', look: [.8, .5] }); dogDraw(800, FY, .85, t, 1, { ex: 'sad', shiver: true, bow: true }); }),
  { t0: TE, t1: 99, punch: false, draw: (t) => demoEnding(t, TE, DEM, () => { X.save(); cam(540, 960, 1.05); home(t); person({ ...CUS, x: 360, y: FY, s: .86, t, ex: 'sad' }); dogDraw(800, FY, .85, t, 1, { ex: 'sad', shiver: true, bow: true }); X.restore(); }, S('e2') + .05) },
];
OVER = (t) => { hookCard(['POV: you booked a dog', '*groomer by phone'], t); card('3 HOURS LATER', t, qE - .1, qE + 1.2, 250, 92); };
