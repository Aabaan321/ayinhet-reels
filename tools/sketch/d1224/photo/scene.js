const DEM = ['coffee', 'perfume', 'fashion']; loadDemos(DEM);
TLX = TL; TOTAL = +(TL.total + .7).toFixed(2);
const BRIDE = { coat: '#e76f8a', kind: 'dress', hair: 'long', hairColor: '#2b1d14', seed: 1 };
const BRIDEW = { ...BRIDE, coat: '#ffffff' };
const PH = { coat: '#264653', kind: 'hoodie', hat: 'cap', hatColor: '#111', hair: 'short', glasses: true, seed: 2 };
const UNC = { coat: '#f1f1f1', kind: 'robe', hair: 'short', hairColor: '#999', seed: 3 };
const FY = 1600, TE = S('e1') - .45;
const qA = E('l1') + .15, qB = E('l2') + .3, qC = E('l3') + .15, qD = E('l4') + .3, qE = E('l5') + .15, qF = E('l6') + .35, qG = E('l7') + .2, qH = E('l8') + .2;
function home(t, cal) { room('#f7e1d7'); windowBox(640, 380, 320, 360, '#bfe3f7'); calendar(250, 560, 'JUN', cal || '1', '#e76f8a'); rr(40, 960, 460, 210, 30); fs('#b5838d'); rr(70, 900, 400, 100, 26); fs('#c9939d'); plant(900, 1180, 1.1); }
function studio(t) { room('#2b2d42', 1180, '#3d405b', '#353852'); sign('SNAP STUDIO', 540, 200, 620, 120, '#ffd23f', '#111', 'Bal'); line(780, 1180, 840, 820, 7); line(900, 1180, 840, 820, 7); line(840, 1180, 840, 820, 7); rr(770, 740, 140, 90, 14); fs('#111'); circ(840, 785, 30); fs('#555', '#fff', 5); rr(80, 380, 260, 300, 6); fs('#fff', INK, 7); rr(100, 400, 220, 200, 4); fs('#a8dadc', null); }
function hall(t) { room('#fdf0d5', 1180, '#e9c46a', '#e0bb5f'); for (let i = 0; i < 5; i++) { circ(140 + i * 200, 300, 40); fs(['#ffafcc', '#bde0fe', '#ffd23f', '#cdb4db', '#a2d2ff'][i]); line(140 + i * 200, 340, 140 + i * 200, 420, 3); } table(540, 1000, 600, '#ffffff'); }
SHOTS = [
  SH(0, qA, closeK(0, qA, 540, 1000, 1.6), (t) => { home(t); person({ ...BRIDE, x: 540, y: FY, s: .88, t, m: env('bride', t), ex: 'happy', look: [.4, .2], armR: 'phone' }); }),
  SH(qA, qB, closeK(qA, qB, 520), (t) => { studio(t); person({ ...PH, x: 520, y: FY, s: .88, t, m: env('ph', t), ex: 'smug', look: [-.4, .2], armR: 'phone', armL: 'hip' }); }),
  SH(qB, qC, closeK(qB, qC, 540, 1000, 1.7), (t) => { home(t); person({ ...BRIDE, x: 540, y: FY, s: .88, t, m: env('bride', t), ex: 'happy', look: [.4, .2], armR: 'phone' }); }),
  SH(qC, qD, closeK(qC, qD, 520), (t) => { studio(t); person({ ...PH, x: 520, y: FY, s: .88, t, m: env('ph', t), ex: 'smug', look: [-.4, .2], armR: 'phone', armL: 'hold', itemL: 'mug' }); }),
  SH(qD, qE, closeK(qD, qE, 540, 1000, 1.75), (t) => { home(t, '20'); person({ ...BRIDE, x: 540, y: FY, s: .88, t, m: env('bride', t), ex: 'worried', look: [.4, .2], armR: 'phone' }); }, { sk: qD + .05, amp: 8 }),
  SH(qE, qF, closeK(qE, qF, 520, 1000, 1.85), (t) => { studio(t); person({ ...PH, x: 520, y: FY, s: .88, t, m: env('ph', t), ex: 'smug', look: [-.4, .2], armR: 'phone', armL: 'up' }); }),
  SH(qF, qG, closeK(qF, qG, 540, 1000, 1.7), (t) => { home(t, '13'); person({ ...BRIDEW, x: 540, y: FY, s: .88, t, m: env('bride', t), ex: 'angry', look: [.4, .2], armR: 'phone', armL: 'hip' }); }, { sk: qF + .1, amp: 12 }),
  SH(qG, qH, [[qG, 540, 1000, 1.12], [qH, 560, 980, 1.2]], (t) => { hall(t); person({ ...BRIDEW, x: 300, y: FY, s: .86, t, ex: 'sus', look: [1, 0] }); person({ ...UNC, x: 780, y: FY, s: .9, t, m: env('uncle', t), ex: 'happy', look: [-1, 0], flip: true, armR: 'phone', armL: 'up', walk: t < qG + .7 ? t * 9 : null }); }),
  SH(qH, TE, [[qH, 540, 960, 1.0], [TE, 540, 950, 1.08]], (t) => { X.fillStyle = '#fdf0d5'; X.fillRect(-200, -200, W + 400, H + 400); phone(540, 1010, 640, 1100, (w, h) => { X.fillStyle = '#111'; X.fillRect(0, 0, w, h); X.save(); X.translate(w / 2, h / 2 - 40); thumbPhoto(0, 0, 1.08); X.restore(); txt('1 of 412 photos', w / 2, 120, { font: '700 32px Inter', fill: '#fff' }); }, t); }, { sk: qH + .05, amp: 8 }),
  { t0: TE, t1: 99, punch: false, draw: (t) => demoEnding(t, TE, DEM, () => { X.save(); cam(540, 960, 1.05); studio(t); person({ ...PH, x: 540, y: FY, s: .88, t, ex: 'sad' }); X.restore(); }, S('e2') + .05) },
];
OVER = (t) => { hookCard(['POV: you asked a wedding', 'photographer *"how much?"'], t); card('1 WEEK LATER', t, qC, qC + 1.3, 250, 92); card('1 MONTH LATER', t, qE, qE + 1.3, 250, 92); card('JUNE 13', t, qF, qF + 1.3, 250, 100); };
