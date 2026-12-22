const DEM = ['fashion', 'coffee', 'watch', 'sodat']; loadDemos(DEM);
TLX = TL; TOTAL = +(TL.total + .7).toFixed(2);
const MIA = { coat: '#f4a6c1', kind: 'coat', hair: 'bun', hairColor: '#4a2c1d', seed: 1 };
const DANA = { coat: '#6d597a', kind: 'dress', hair: 'long', hairColor: '#e9c46a', seed: 2, glasses: true };
const FY = 1600, TE = S('e1') - .45;
const qA = E('l1') + .15, qB = E('l2') + .3, qC = E('l3') + .15, qD = E('l4') + .45, qF = E('l5') + .15, qG = E('l6') + .2, qH = E('l7') + .15, qI = E('l8') + .3;
function home(t) { room('#eef3f8'); windowBox(640, 380, 320, 360, '#bfe3f7'); rr(60, 900, 520, 230, 30); fs('#e9c46a'); rr(90, 840, 460, 110, 26); fs('#f1d78a'); }
function shop(t) { room('#fbeff2', 1180, '#d9c3b0', '#cfb8a4', true); sign("Dana's Closet", 540, 200, 560, 130, '#6d597a', '#fff'); rack(220, 420, ['#e94e77', '#2a9d8f', '#f4a261', '#264653', '#e9c46a']); rack(860, 420, ['#8ecae6', '#e94e77', '#ffb703', '#6d597a', '#e76f51']); rr(380, 1050, 320, 160, 10); fs('#fff', INK, 5); }
function chatScr(t) { return screenChat("Dana's Closet", [[1, 'Do you have this in medium?', .5], [0, 'Which dress?', S('l2')], [1, 'The one I just sent 🙄', S('l3')], [0, 'Come see in store 😊', S('l4')]], t); }
SHOTS = [
  SH(0, qA, closeK(0, qA, 540, 960, 1.55), (t) => { home(t); person({ ...MIA, x: 540, y: FY, s: .88, t, m: env('mia', t), ex: 'happy', look: [.3, .6], armR: 'phone' }); }),
  SH(qA, qB, closeK(qA, qB), (t) => { shop(t); person({ ...DANA, x: 540, y: FY, s: .86, t, m: env('dana', t), ex: 'sus', look: [.4, .6], armR: 'phone' }); }),
  { t0: qB, t1: qC, draw: (t) => phoneBig(t, qB, chatScr(t), '#eef3f8') },
  SH(qC, qD, closeK(qC, qD), (t) => { shop(t); person({ ...DANA, x: 540, y: FY, s: .86, t, m: env('dana', t), ex: 'smug', look: [.4, .6], armR: 'phone', armL: 'hip' }); }),
  SH(qD, qF, [[qD, 540, 1000, 1.12], [qF, 540, 990, 1.2]], (t) => { shop(t); person({ ...DANA, x: 540, y: FY, s: .84, t, ex: 'happy', look: [-1, 0] }); person({ ...MIA, x: 250, y: FY, s: .86, t, m: env('mia', t), ex: 'worried', sweat: true, look: [1, 0], walk: t < qD + .8 ? t * 9 : null, armR: 'phone' }); }),
  SH(qF, qG, closeK(qF, qG), (t) => { shop(t); person({ ...DANA, x: 540, y: FY, s: .86, t, m: env('dana', t), ex: 'happy', look: [-.6, .2], armL: 'shrug', armR: 'shrug' }); }),
  SH(qG, qH, closeK(qG, qH, 250, 1000, 1.85), (t) => { shop(t); person({ ...MIA, x: 250, y: FY, s: .86, t, m: env('mia', t), ex: 'angry', look: [1, 0], armL: 'up', armR: 'up' }); }, { sk: qG + .1 }),
  SH(qH, qI, closeK(qH, qI), (t) => { shop(t); person({ ...DANA, x: 540, y: FY, s: .86, t, m: env('dana', t), ex: 'happy', look: [-.6, .2], armR: { x: 250, y: -560 } }); tinyDress(540 + 250 * .86, FY - 560 * .86 + 90, .9, '#e94e77'); }),
  SH(qI, TE, [[qI, 540, 1000, 1.15], [TE, 600, 990, 1.25]], (t) => { shop(t); person({ ...DANA, x: 740, y: FY, s: .84, t, ex: 'shock', look: [-1, 0], armR: 'up' }); person({ ...MIA, x: 330 - (t - qI) * 60, y: FY, s: .86, t, m: env('mia', t), ex: 'smug', look: [-1, 0], flip: true, armR: 'phone', walk: t * 7 }); }),
  { t0: TE, t1: 99, punch: false, draw: (t) => demoEnding(t, TE, DEM, () => { X.save(); cam(540, 960, 1.05); shop(t); person({ ...DANA, x: 540, y: FY, s: .86, t, ex: 'sad' }); X.restore(); }, S('e2') + .05) },
];
OVER = (t) => { hookCard(['POV: you asked a shop', '*"in medium?"'], t); bubble(t, .3, 'Do you have this in medium?', 520, '#e94e77', 700, 36, qA); card('1 HOUR IN TRAFFIC', t, qD, qD + 1.4, 250, 80); };
