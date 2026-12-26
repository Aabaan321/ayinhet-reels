const DEM = ['autoprint', 'coffee', 'fashion']; loadDemos(DEM);
TLX = TL; TOTAL = +(TL.total + .5).toFixed(2);
const CUS = { coat: '#264653', kind: 'suit', tie: '#e63946', hair: 'short', hairColor: '#2b2118', seed: 1 };
const SHP = { coat: '#f4a261', kind: 'apron', apron: '#fff', hat: 'cap', hatColor: '#e63946', hair: 'short', seed: 2 };
const CLI = { coat: '#6d597a', kind: 'suit', tie: '#ffd23f', hair: 'slick', hairColor: '#111', seed: 3 };
const FY = 1600, TE = S('e1') - .45;
const qA = E('l1') + .15, qB = E('l2') + .15, qC = E('l3') + .15, qD = E('l4') + .15, qE = E('l5') + .3, qF = E('l6') + .15, qG = E('l7') + .15, qH = E('l8') + .15;
const sp1 = 1.4;
function off(t) { office(t); desk(760, 1180); }
function talkCus(t, ex, o = {}) { off(t); person({ ...CUS, x: 400, y: FY, s: .88, t, m: env('cust', t), ex, look: [.6, .2], armR: 'phone', ...o }); }
function talkShp(t, ex, o = {}) { printShop(t, t < qE); person({ ...SHP, x: 700, y: FY, s: .88, t, m: env('shp', t), ex, look: [-.5, .2], armR: 'phone', ...o }); }
function bin(x, y) { X.beginPath(); X.moveTo(x - 80, y - 200); X.lineTo(x + 80, y - 200); X.lineTo(x + 60, y); X.lineTo(x - 60, y); X.closePath(); fs('#adb5bd'); line(x - 30, y - 170, x - 24, y - 30, 4, '#868e96'); line(x + 30, y - 170, x + 24, y - 30, 4, '#868e96'); }
SHOTS = [
  SH(0, sp1, [[0, 560, 1040, 1.0], [sp1, 560, 1030, 1.12]], (t) => { talkCus(t, 'happy'); }),
  SH(sp1, qA, closeK(sp1, qA, 420, 1000, 1.7), (t) => { talkCus(t, 'happy', { armL: 'point' }); }),
  SH(qA, qB, closeK(qA, qB, 600, 1000, 1.45), (t) => { talkShp(t, 'shock', { sweat: true }); }, { sk: qA + .05, amp: 10 }),
  SH(qB, qC, closeK(qB, qC, 420, 1000, 1.8), (t) => { talkCus(t, 'angry', { armL: 'up' }); }, { sk: qB + .1, amp: 10 }),
  SH(qC, qD, closeK(qC, qD, 680, 980, 1.8), (t) => { talkShp(t, 'happy', { armL: 'hold', itemL: 'notepad' }); }),
  SH(qD, qE, closeK(qD, qE, 400, 1000, 1.9), (t) => { talkCus(t, 'shock'); }),
  SH(qE, qF, [[qE, 560, 1000, 1.05], [qF, 600, 990, 1.2]], (t) => { printShop(t, false); person({ ...SHP, x: 840, y: FY, s: .84, t, m: env('shp', t), ex: 'happy', look: [-1, 0], armL: 'point', flip: true }); person({ ...CUS, x: 230, y: FY, s: .84, t, ex: 'happy', look: [1, .4], walk: t < qE + .8 ? t * 9 : null }); rr(360, 1300, 440, 40, 8); fs('#8d6e63'); rr(380, 1340, 400, 260, 4); fs('#6d4c41'); cardPile(580, 1290, 8, t); }),
  SH(qF, qG, [[qF, 540, 960, 1.0], [qG, 540, 950, 1.08]], (t) => { X.fillStyle = '#fff3b0'; X.fillRect(-200, -200, W + 400, H + 400); bizCard(540, 960, 1.35, 'SPAM', 'C.E.O.', -.05, true); }, { sk: qF + .05, amp: 16 }),
  SH(qG, qH, closeK(qG, qH, 700, 980, 1.75), (t) => { talkShp(t, 'smug', { armR: 'point', armL: 'hip' }); }),
  SH(qH, TE, [[qH, 560, 1040, 1.05], [TE, 560, 1020, 1.18]], (t) => { off(t); bin(560, 1600); person({ ...CUS, x: 260, y: FY, s: .84, t, m: env('cust', t), ex: 'sad', look: [1, 0] }); person({ ...CLI, x: 840, y: FY, s: .84, t, ex: 'sus', look: [-1, .5], flip: true, armR: t < qH + .9 ? 'hold' : 'down', itemR: t < qH + .9 ? 'card' : null });
    if (t > qH + .9) { const k = clamp((t - qH - .9) / .5); X.save(); X.translate(lerp(760, 560, k), lerp(1080, 1440, k) - Math.sin(k * 3.1) * 160); X.rotate(k * 6); rr(-60, -36, 120, 72, 6); fs('#fff', INK, 4); txt('SPAM', 0, 2, { font: '900 26px Inter' }); X.restore(); } }),
  { t0: TE, t1: 99, punch: false, draw: (t) => demoEnding(t, TE, DEM, () => { X.save(); cam(540, 960, 1.05); off(t); bin(560, 1600); person({ ...CUS, x: 260, y: FY, s: .84, t, ex: 'sad' }); person({ ...CLI, x: 840, y: FY, s: .84, t, ex: 'sus', flip: true }); X.restore(); }, S('e2') + .05) },
];
OVER = (t) => { hookCard(['POV: you ordered business', '*cards by phone'], t, qA + .2); card('MONDAY', t, qE - .1, qE + 1.1, 250, 110); };
