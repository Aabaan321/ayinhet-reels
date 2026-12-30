const DEM = ['autowash', 'coffee', 'perfume']; loadDemos(DEM);
TLX = TL; TOTAL = +(TL.total + .5).toFixed(2);
const CUS = { coat: '#3a86ff', kind: 'suit', tie: '#ffd23f', hair: 'slick', hairColor: '#111', seed: 1 };
const WSH = { coat: '#0077b6', kind: 'overalls', apron: '#48cae4', hair: 'short', hairColor: '#222', seed: 2 };
const FRD = { coat: '#ff006e', kind: 'dress', hair: 'long', hairColor: '#3a2a20', seed: 3 };
const FY = 1600, TE = S('e1') - .45, q = id => E(id) + .12;
const qA = q('l1'), qB = q('l2'), qC = q('l3'), qD = q('l4'), qE = E('l5') + .35;
function bay(t, cex, wex, o = {}) { washBay(t); car(560, 1400, 1.05, '#e63946'); foam(600, 1090, 120, t, 8); person({ ...WSH, x: 880, y: FY, s: .82, t, m: env('wsh', t), ex: wex, look: [-1, 0], flip: true, armL: o.warm || 'hold' }); sprayGun(800, 1080, t, -1, o.spray !== false); person({ ...CUS, x: 180, y: FY, s: .82, t, m: env('cus', t), ex: cex, look: [1, 0], armL: o.carm || 'down', armR: o.carmR || 'down' }); if (o.noise !== false) for (let i = 0; i < 3; i++) { X.save(); X.globalAlpha = .7; txt(['BRRR', 'SHHH', 'BRRR'][i], 760 + i * 70, 820 - ((t * 2 + i * .3) % 1) * 160, { font: '900 44px Inter', fill: '#48cae4', stroke: INK, sw: 6 }); X.restore(); } }
// party: night street, car arrives, door opens, foam + water pours out
function partyNight(t, o = {}) { nyeHome(t, true); bunting(500, t); const k = clamp((t - o.t0) / .9); const cx = lerp(1500, 520, eout(k)); const pour = clamp((t - o.t0 - 1.2) / .6);
  car(cx, 1500, 1.05, '#e63946'); if (pour > 0) { X.save(); X.globalAlpha = .85; X.beginPath(); X.ellipse(cx - 60, 1520, 300 + pour * 300, 40 + pour * 30, 0, 0, Math.PI * 2); fs('#8ecae6', '#219ebc', 5); X.restore(); foam(cx - 20, 1160, 180 + pour * 80, t, 14); foam(cx - 300 * pour, 1440, 120, t, 8, 2); duck(cx - 350 * pour - 40, 1480, .9); }
  person({ ...FRD, x: 880, y: 1640, s: .8, t, m: env('frd', t), ex: o.fex || 'happy', look: [-1, 0], flip: true, armL: o.farm || 'down' }); partyHat(880, 1640, .8, '#ffd23f');
  if (pour > .5) { person({ ...CUS, x: cx - 330, y: 1640, s: .8, t, m: env('cus', t), ex: o.cex || 'sad', look: [1, 0], armL: 'shrug', armR: 'shrug' }); foam(cx - 330, 1640 - 812 * .8 - 120, 110, t, 9, 1); } }
const tP = qE - .1;
SHOTS = [
  SH(0, qA, [[0, 540, 1040, 1.0], [qA, 420, 1020, 1.2]], (t) => { bay(t, 'happy', 'happy', { carm: 'point', spray: false, noise: false }); }),
  SH(qA, qB, closeK(qA, qB, 260, 1000, 1.7), (t) => { bay(t, 'happy', 'happy', { carm: 'up' }); }, { sk: S('l2'), amp: 6 }),
  SH(qB, qC, closeK(qB, qC, 820, 1000, 1.7), (t) => { bay(t, 'n', 'worried', { warm: 'shrug' }); }, { sk: S('l3'), amp: 10 }),
  SH(qC, qD, closeK(qC, qD, 260, 990, 1.9), (t) => { bay(t, 'angry', 'n', { carm: 'up', carmR: 'up' }); }, { sk: S('l4'), amp: 12 }),
  SH(qD, tP, [[qD, 540, 1040, 1.0], [tP, 700, 1000, 1.35]], (t) => { bay(t, 'happy', 'happy', { warm: 'up' }); const k = clamp((t - S('l5') - .4) / .6); if (k > 0) { X.save(); X.translate(560, 1100); X.rotate(-.1); rr(-210, -56, 420, 112, 20); fs('#fff', INK, 6); txt('INSIDE ✔', 0, 6, { font: '900 64px Inter', fill: '#e63946' }); X.restore(); } }),
  SH(tP, TE, [[tP, 540, 1060, 1.0], [tP + 1.4, 540, 1060, 1.0], [S('l6') - .1, 540, 1150, 1.25], [TE, 540, 1140, 1.32]], (t) => { partyNight(t, { t0: tP + .1, fex: t > tP + 1.3 ? 'shock' : 'happy', farm: t > tP + 1.3 ? 'point' : 'down', cex: t > S('l6') ? 'worried' : 'sad' }); }, { sk: tP + 1.3, amp: 14 }),
  { t0: TE, t1: 99, punch: false, draw: (t) => demoEnding(t, TE, DEM, () => { X.save(); cam(540, 1060, 1.0); partyNight(t, { t0: -9 }); X.restore(); }, S('e2') + .05) },
];
OVER = (t) => { hookCard(['POV: you booked a', '*car wash by phone'], t, qA + .1); card('THE PARTY, 9 PM', t, tP + .05, tP + 1.2, 250, 96); };
