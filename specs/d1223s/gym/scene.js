const DEM = ['sodat', 'watch', 'coffee', 'fashion']; loadDemos(DEM);
TLX = TL; TOTAL = +(TL.total + .7).toFixed(2);
const SAM = { coat: '#3fa7d6', kind: 'hoodie', hair: 'short', hairColor: '#3a2a20', seed: 1 };
const COACH = { coat: '#1d1d1f', kind: 'hoodie', hair: 'spiky', hat: 'band', hatColor: '#e63946', seed: 2 };
const FY = 1600, TE = S('e1') - .45;
const qA = E('l1') + .15, qB = E('l2') + .3, qC = E('l3') + .15, qD = E('l4') + .45, qF = E('l6') + .15, qG = E('l7') + .45, qH = S('l9') - .12, qI = E('l9') + .15;
function home(t) { room('#f6efe3'); windowBox(640, 380, 320, 360, '#bfe3f7'); rr(60, 900, 520, 230, 30); fs('#6c8ebf'); rr(90, 840, 460, 110, 26); fs('#7fa0cf'); }
function gym(t) { room('#e4e9ef', 1180, '#4a4e57', '#43474f'); sign('IRON KINGS GYM', 540, 200, 640, 120, '#111', '#ffd23f', 'Bal'); rr(620, 330, 400, 520, 8); fs('#d7ecf7', INK, 7); line(660, 360, 760, 800, 4, '#fff'); line(-40, 560, 420, 560, 8); for (let i = 0; i < 4; i++) dumbbell(30 + i * 110, 530, .55, ['#e63946', '#1d3557', '#f4a261', '#2a9d8f'][i]); line(-40, 760, 420, 760, 8); for (let i = 0; i < 4; i++) dumbbell(30 + i * 110, 730, .55, '#333'); rr(80, 880, 260, 60, 10); fs('#ffd23f'); txt('NO PAIN NO GAIN', 210, 912, { font: '800 24px Inter' }); }
SHOTS = [
  SH(0, qA, closeK(0, qA, 540, 940, 1.5), (t) => { home(t); person({ ...SAM, x: 540, y: FY, s: .9, t, m: env('sam', t), ex: 'happy', look: [.3, .6], armR: 'phone' }); }),
  SH(qA, qB, closeK(qA, qB), (t) => { gym(t); person({ ...COACH, x: 540, y: FY, s: .9, t, m: env('coach', t), ex: 'smug', look: [.5, .5], armR: 'phone', armL: 'up' }); }),
  SH(qB, qC, closeK(qB, qC, 540, 940, 1.6), (t) => { home(t); person({ ...SAM, x: 540, y: FY, s: .9, t, m: env('sam', t), ex: 'angry', look: [.3, .6], armR: 'phone', armL: 'shrug' }); }, { sk: qB + .05, amp: 10 }),
  SH(qC, qD, closeK(qC, qD), (t) => { gym(t); person({ ...COACH, x: 540, y: FY, s: .9, t, m: env('coach', t), ex: 'happy', look: [0, 0], armL: 'up', armR: 'up' }); }),
  SH(qD, qF, [[qD, 540, 1000, 1.15], [qF, 540, 980, 1.22]], (t) => { gym(t); person({ ...SAM, x: 300, y: FY, s: .85, t, m: env('sam', t), ex: t < S('l6') ? 'worried' : 'happy', look: [1, 0], walk: t < qD + .9 ? t * 9 : null }); person({ ...COACH, x: 790, y: FY, s: .92, t, m: env('coach', t), ex: 'happy', look: [-1, 0], armL: 'wave', flip: true }); }),
  SH(qF, qG, closeK(qF, qG, 560), (t) => { gym(t); person({ ...COACH, x: 560, y: FY, s: .9, t, m: env('coach', t), ex: 'smug', look: [-.6, .3], armR: 'point', armL: 'hip' }); }),
  SH(qG, qH, [[qG, 540, 1200, 1.15], [qH, 540, 1185, 1.22]], (t) => { gym(t); lying({ ...SAM, s: .66, t, m: env('sam', t), ex: 'sad', sweat: true, look: [0, -1] }, 990, 1400); person({ ...COACH, x: 200, y: FY, s: .9, t, ex: 'happy', look: [1, .5], armL: 'up' }); dumbbell(1050, 1440, 1.1, '#e63946'); }),
  SH(qH, qI, [[qH, 300, 900, 1.9], [qI, 300, 880, 2.05]], (t) => { gym(t); person({ ...COACH, x: 300, y: FY, s: .9, t, m: env('coach', t), ex: 'shock', look: [1, .5], armL: 'up', armR: 'up', sweat: true }); }, { sk: qH + .05 }),
  SH(qI, TE, [[qI, 700, 1360, 1.5], [TE, 700, 1350, 1.57]], (t) => { gym(t); lying({ ...SAM, s: .66, t, m: env('sam', t), ex: 'smug', sweat: true, look: [0, -1], armR: 'phone' }, 990, 1400); dumbbell(1050, 1440, 1.1, '#e63946'); }),
  { t0: TE, t1: 99, punch: false, draw: (t) => demoEnding(t, TE, DEM, () => { X.save(); cam(540, 960, 1.05); gym(t); person({ ...COACH, x: 540, y: FY, s: .9, t, ex: 'sad' }); X.restore(); }, S('e2') + .05) },
];
OVER = (t) => { hookCard(['POV: you asked a gym', '*"how much?"'], t); bubble(t, .3, 'How much is membership?', 520, '#2b7cf0', 660, 36, qA); card('NEXT DAY', t, qD, qD + 1.3, 250, 92); card('ONE LEG DAY LATER', t, qG, qG + 1.5, 250, 80); };
