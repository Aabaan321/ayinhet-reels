const DEM = ['fashion', 'watch', 'skyt', 'coffee']; loadDemos(DEM);
TLX = TL; TOTAL = +(TL.total + .7).toFixed(2);
const ALI = { coat: '#8d99ae', kind: 'hoodie', hair: 'short', hairColor: '#151515', seed: 1 };
const ALI2 = { coat: '#1d3557', kind: 'suit', hair: 'slick', hairColor: '#151515', tie: '#e9c46a', seed: 1 };
const TAI = { coat: '#e9e2d0', kind: 'apron', apron: '#c9a227', hair: 'short', hairColor: '#bbb', glasses: true, seed: 2 };
const BABY = { coat: '#8ecae6', kind: 'hoodie', seed: 5 };
const FY = 1600, TE = S('e1') - .45;
const qA = E('l1') + .1, qB = E('l2') + .5, qC = E('l3') + .1, qD = E('l4') + .5, qF = E('l5') + .1, qG = E('l6') + .55, qH = E('l7') + .2, qI = E('l8') + .3;
function shop(t, day, suit) { room('#efe6d6', 1180, '#8d5b3c', '#83543a'); sign('Sharp Stitch Tailors', 540, 190, 720, 120, '#264653', '#fff'); calendar(790, 560, 'DEC', day); mannequin(200, 1180, suit, '#1d3557'); rr(420, 1060, 300, 110, 8); fs('#5d4634'); }
SHOTS = [
  SH(0, qA, closeK(0, qA, 540, 1000, 1.65), (t) => { shop(t, '1', 0); person({ ...ALI, x: 540, y: FY, s: .86, t, m: env('ali', t), ex: 'worried', look: [.5, 0], armR: 'point' }); }),
  SH(qA, qB, closeK(qA, qB, 600), (t) => { shop(t, '1', 0); person({ ...TAI, x: 600, y: FY, s: .86, t, m: env('tailor', t), ex: 'smug', look: [-.6, .2], armL: 'hip', armR: 'shrug' }); }),
  SH(qB, qC, closeK(qB, qC, 540, 1000, 1.65), (t) => { shop(t, '2', .2); person({ ...ALI, x: 540, y: FY, s: .86, t, m: env('ali', t), ex: 'n', look: [.5, 0] }); }),
  SH(qC, qD, closeK(qC, qD, 600), (t) => { shop(t, '2', .2); person({ ...TAI, x: 600, y: FY, s: .86, t, m: env('tailor', t), ex: 'smug', look: [-.6, .2], armL: 'hip', armR: 'hold', itemR: 'mug' }); }),
  SH(qD, qF, closeK(qD, qF, 540, 1000, 1.8), (t) => { shop(t, '5', .3); person({ ...ALI, x: 540, y: FY, s: .86, t, m: env('ali', t), ex: 'angry', look: [.5, 0], armL: 'up', armR: 'up' }); }, { sk: qD + .1, amp: 10 }),
  SH(qF, qG, closeK(qF, qG, 600), (t) => { shop(t, '5', .3); person({ ...TAI, x: 600, y: FY, s: .86, t, m: env('tailor', t), ex: 'happy', look: [-.6, .2], armL: 'wave' }); }),
  SH(qG, qH, closeK(qG, qH, 600, 1000, 1.5), (t) => { shop(t, '1', 1); person({ ...TAI, x: 600, y: FY, s: .86, t, m: env('tailor', t), ex: 'happy', look: [-.6, .2], armL: 'up' }); suitHanger(600 - 200 * .86, FY - 900 * .86 + 160, .9); }),
  SH(qH, qI, [[qH, 540, 1000, 1.12], [qI, 520, 980, 1.2]], (t) => { shop(t, '1', 1); person({ ...TAI, x: 800, y: FY, s: .84, t, ex: t > S('l8') + 1.2 ? 'shock' : 'happy', look: [-1, 0], flip: true }); suitHanger(800 + 190 * .84, FY - 900 * .84 + 160, .8); person({ ...ALI2, x: 300, y: FY, s: .86, t, m: env('ali', t), ex: 'smug', look: [1, 0], armR: 'hold', armL: 'hold' }); person({ ...BABY, x: 330, y: FY - 250, s: .36, t, ex: 'happy', look: [1, 0] }); }),
  SH(qI, TE, closeK(qI, TE, 800, 1000, 1.85), (t) => { shop(t, '1', 1); person({ ...TAI, x: 800, y: FY, s: .84, t, m: env('tailor', t), ex: 'happy', sweat: true, look: [-1, 0], flip: true, armR: { x: -260, y: -560 } }); suitHanger(800 - 250 * .84, FY - 560 * .84 + 110, .4, '#8ecae6'); }),
  { t0: TE, t1: 99, punch: false, draw: (t) => demoEnding(t, TE, DEM, () => { X.save(); cam(540, 960, 1.05); shop(t, '1', 1); person({ ...TAI, x: 600, y: FY, s: .86, t, ex: 'sad' }); X.restore(); }, S('e2') + .05) },
];
OVER = (t) => { hookCard(['POV: your tailor says', '*"ready tomorrow"'], t); card('TOMORROW', t, qB, qB + 1.2, 250, 100); card('TOMORROW (AGAIN)', t, qD, qD + 1.2, 250, 84); card('1 YEAR LATER', t, qG, qG + 1.4, 250, 92); };
