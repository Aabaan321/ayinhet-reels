const DEM = ['fashion', 'perfume', 'coffee']; loadDemos(DEM);
TLX = TL; TOTAL = +(TL.total + .7).toFixed(2);
const OMAR = { coat: '#3a6ea5', kind: 'hoodie', hair: 'short', hairColor: '#1d1d1d', seed: 1 };
const SHOP = { coat: '#f4f1de', kind: 'apron', apron: '#e07a5f', hair: 'slick', hairColor: '#555', glasses: true, seed: 2 };
const LINA = { coat: '#2a9d8f', kind: 'dress', hair: 'bun', hairColor: '#3a2a20', seed: 3 };
const FY = 1600, TE = S('e1') - .45;
const qA = E('l1') + .15, qB = E('l2') + .35, qC = E('l3') + .35, qD = E('l4') + .15, qE = E('l5') + .35, qF = E('l6') + .2;
function home(t, tree) { room('#e9edc9'); windowBox(620, 360, 340, 380, '#1d3557'); for (let i = 0; i < 6; i++) { circ(660 + (i * 53) % 300, 400 + (i * 97) % 300, 6); fs('#fff', null); } if (tree) xmasTree(230, 1180, 1.05, t); else { rr(60, 960, 460, 210, 30); fs('#81b29a'); } }
function gshop(t) { room('#fde2e4', 1180, '#b56576', '#a85c6c'); sign('Gift Corner', 540, 190, 600, 120, '#6d597a', '#fff'); for (let r = 0; r < 2; r++) { line(560, 420 + r * 260, 1040, 420 + r * 260, 8); for (let i = 0; i < 4; i++) giftBox(620 + i * 120, 418 + r * 260, .45, ['#e63946', '#2a9d8f', '#f4a261', '#457b9d'][(i + r) % 4]); } rr(60, 980, 420, 190, 10); fs('#6d597a'); }
function street(t) { X.fillStyle = '#ffcb77'; X.fillRect(-300, -300, W + 600, 1400); for (let i = 0; i < 5; i++) { rr(-60 + i * 250, 520 - (i % 2) * 120, 200, 700, 6); fs(['#577590', '#43aa8b', '#f8961e', '#4d908e', '#90be6d'][i]); } X.fillStyle = '#555'; X.fillRect(-300, 1180, W + 600, 900); for (let i = 0; i < 6; i++) { X.fillStyle = '#ddd'; X.fillRect(-100 + i * 260, 1690, 150, 18); } }
SHOTS = [
  SH(0, qA, closeK(0, qA, 540, 1000, 1.6), (t) => { home(t); person({ ...OMAR, x: 540, y: FY, s: .88, t, m: env('omar', t), ex: 'worried', look: [.4, .2], armR: 'phone' }); }),
  SH(qA, qB, closeK(qA, qB, 560), (t) => { gshop(t); person({ ...SHOP, x: 560, y: FY, s: .88, t, m: env('shop', t), ex: 'smug', look: [-.4, .2], armR: 'phone', armL: 'hold', itemL: 'mug' }); }),
  SH(qB, qC, [[qB, 540, 1050, 1.15], [qC, 540, 1030, 1.25]], (t) => { street(t); car(-160, 1560, 1.1, '#f4a261'); person({ ...OMAR, x: 540, y: 1560, s: .78, t, m: env('omar', t), ex: 'angry', look: [.3, 0] }); car(540, 1560, 1.15, '#d62828'); car(1240, 1560, 1.1, '#457b9d', { flip: true }); for (let i = 0; i < 3; i++) { const k = (t * 3 + i) % 1; txt('BEEP', 200 + i * 340, 820 - k * 80, { font: '900 54px Inter', fill: '#fff', stroke: '#111', sw: 10, rot: -.1 }); } }, { sk: qB + .1, amp: 10 }),
  SH(qC, qD, [[qC, 540, 1000, 1.15], [qD, 540, 990, 1.25]], (t) => { gshop(t); clock(860, 760, 80, t, 5, 59); person({ ...OMAR, x: 420, y: FY, s: .88, t, m: env('omar', t), ex: 'shock', sweat: true, look: [.6, 0], armL: 'up', armR: 'up', walk: t < qC + .6 ? t * 12 : null }); }),
  SH(qD, qE, closeK(qD, qE, 560, 1000, 1.75), (t) => { gshop(t); person({ ...SHOP, x: 560, y: FY, s: .88, t, m: env('shop', t), ex: 'smug', look: [-.5, .2], armL: 'hip', armR: 'point' }); }),
  SH(qE, qF, [[qE, 600, 1000, 1.12], [qF, 620, 990, 1.2]], (t) => { home(t, true); person({ ...OMAR, x: 380, y: FY, s: .86, t, ex: t > S('l6') + 1.2 ? 'shock' : 'happy', look: [1, 0] }); person({ ...LINA, x: 760, y: FY, s: .86, t, m: env('lina', t), ex: 'happy', look: [-1, 0], flip: true, armR: { x: -230, y: -520 } }); scarf(760 - 230 * .86 + 10, FY - 520 * .86 + 60, 1.0); }),
  SH(qF, TE, closeK(qF, TE, 420, 1000, 1.8), (t) => { home(t, true); person({ ...OMAR, x: 420, y: FY, s: .86, t, m: env('omar', t), ex: 'worried', sweat: true, look: [.6, .2], armL: 'up', armR: 'up' }); }, { sk: qF + .4, amp: 6 }),
  { t0: TE, t1: 99, punch: false, draw: (t) => demoEnding(t, TE, DEM, () => { X.save(); cam(540, 960, 1.05); gshop(t); person({ ...SHOP, x: 540, y: FY, s: .88, t, ex: 'sad' }); X.restore(); }, S('e2') + .05) },
];
OVER = (t) => { hookCard(['POV: Christmas Eve,', '*you need a gift by 6 PM'], t); card('4:30 PM · TRAFFIC', t, qB, qB + 1.3, 250, 84); card('5:59 PM', t, qC, qC + 1.3, 250, 100); card('CHRISTMAS MORNING', t, qE, qE + 1.4, 250, 84); };
