const DEM = ['autovenue', 'coffee', 'fashion']; loadDemos(DEM);
TLX = TL; TOTAL = +(TL.total + .5).toFixed(2);
const BRI = { coat: '#ef476f', kind: 'dress', hair: 'long', hairColor: '#1b1b1b', seed: 1 };
const MGR = { coat: '#b5838d', kind: 'suit', tie: '#264653', hair: 'short', hairColor: '#111', seed: 2 };
const GRM = { coat: '#222', kind: 'suit', tie: '#fff', hair: 'slick', hairColor: '#111', seed: 3 };
const FY = 1600, TE = S('e1') - .45;
const q = id => E(id) + .15;
const qA = q('l1'), qB = E('l2') + .2, qC = q('l3'), qD = E('l4') + .25, qE = q('l5');
const sp1 = 1.4;
function talkBri(t, ex, o = {}) { homeRoom(t); person({ ...BRI, x: 420, y: FY, s: .88, t, m: env('bri', t), ex, look: [.6, .2], armR: 'phone', ...o }); }
function talkMgr(t, ex, o = {}) { hallOffice(t); person({ ...MGR, x: 380, y: FY, s: .88, t, m: env('mgr', t), ex, look: [.5, .2], armR: 'phone', ...o }); }
function veil(x, y, s) { const hy = y - 812 * s; X.save(); X.globalAlpha = .75; X.beginPath(); X.moveTo(x - 60 * s, hy - 90 * s); X.quadraticCurveTo(x - 190 * s, hy + 200 * s, x - 150 * s, hy + 420 * s); X.lineTo(x + 150 * s, hy + 420 * s); X.quadraticCurveTo(x + 190 * s, hy + 200 * s, x + 60 * s, hy - 90 * s); X.closePath(); fs('#fff', '#ddd', 4); X.restore(); circ(x, hy - 95 * s, 20 * s); fs('#ffd23f', INK, 3); }
function wed(t, bex, o = {}) { wedding(t); person({ ...GRM, x: 300, y: FY, s: .84, t, ex: o.gex || 'happy', look: [1, 0] }); veil(720, FY, .84); person({ ...BRI, coat: '#fff', x: 720, y: FY, s: .84, t, m: env('bri', t), ex: bex, look: [-1, 0], flip: true, armR: o.phone ? 'phone' : 'hold', itemR: o.phone ? null : 'roses' }); circ(720, FY - 812 * .84 - 95 * .84, 17); fs('#ffd23f', INK, 3); }
SHOTS = [
  SH(0, sp1, [[0, 540, 1040, 1.0], [sp1, 540, 1030, 1.12]], (t) => { talkBri(t, 'happy'); }),
  SH(sp1, qA, closeK(sp1, qA, 420, 1000, 1.7), (t) => { talkBri(t, 'happy', { armL: 'point' }); }),
  SH(qA, qB, closeK(qA, qB, 480, 1000, 1.45), (t) => { talkMgr(t, 'smug', { armL: 'hip' }); }),
  SH(qB, qC, closeK(qB, qC, 420, 1000, 1.8), (t) => { talkBri(t, 'sus', { armL: 'hip' }); }),
  SH(qC, qD, closeK(qC, qD, 480, 980, 1.8), (t) => { talkMgr(t, 'happy', { armL: 'shrug' }); }),
  SH(qD, TE, [[qD, 540, 1040, 1.0], [S('l6') - .2, 560, 1020, 1.12], [S('l6') + .6, 720, 1000, 1.5], [TE, 720, 990, 1.6]], (t) => { wed(t, t < S('l6') ? 'n' : 'smug', { phone: true }); }),
  { t0: TE, t1: 99, punch: false, draw: (t) => demoEnding(t, TE, DEM, () => { X.save(); cam(540, 960, 1.05); wed(t, 'happy'); X.restore(); }, S('e2') + .05) },
];
OVER = (t) => { hookCard(['POV: you asked a wedding', '*hall "is it free?"'], t, qA + .2); card('DAY 3', t, qB + .05, qB + 1.1, 250, 110); card('THE 14TH', t, qD + .05, qD + 1.2, 250, 110); if (t > S('l5') - .2 && t < E('l5') + .2) pip(t, S('l5') - .2, qE + .3, { ...MGR, who: 'mgr' }, 'GRAND HALL', 220, 560); };
