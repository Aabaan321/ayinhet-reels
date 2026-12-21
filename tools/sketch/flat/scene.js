TLX = TL; TOTAL = +(TL.total + .7).toFixed(2);
const NADIA = { coat: '#f2b632', kind: 'coat', hair: 'long', hairColor: '#4a2c1d', seed: 1 };
const NADIA2 = { coat: '#f4a6c1', kind: 'robe', hair: 'long', hairColor: '#4a2c1d', seed: 1 };
const RAMI = { coat: '#2c3e66', kind: 'suit', hair: 'slick', hairColor: '#151515', tie: '#c0392b', seed: 2 };
const FY = 1600, TE = S('l10') - .45;
const TB = E('l1') + .15, TC = E('l2') + .3, TD = E('l3') + .15, TE5 = E('l4') + .3, TF = E('l5') + .35, TG = S('l7') - .25, TH = S('l8') - .12, TI = E('l8') + .15;
function office(t) {
  X.fillStyle = '#dfe7f1'; X.fillRect(-400, -400, W + 800, 1560);
  sign('Prime Homes', 540, 210, 540, 120, '#1f2d4d', '#f2c14e');
  windowBox(600, 360, 400, 420, '#a9d4f5', false);
  X.save(); rr(600, 360, 400, 420, 6); X.clip(); X.fillStyle = '#7d9bb8'; for (const [bx, bw, bh] of [[610, 70, 260], [690, 60, 330], [760, 90, 200], [860, 60, 300], [930, 70, 240]]) X.fillRect(bx, 780 - bh, bw, bh); X.restore(); rr(600, 360, 400, 420, 6); fs(null, INK, 7);
  rr(80, 420, 320, 230, 8); fs('#fff'); txt('FOR SALE', 240, 470, { font: '800 34px Inter', fill: '#c0392b' }); X.beginPath(); X.moveTo(150, 600); X.lineTo(240, 520); X.lineTo(330, 600); X.closePath(); fs('#9fc3e6', INK, 5);
  plant(80, 1180, 1.1);
  floor(1180, '#9a8a7a', '#918172', false);
}
function desk(t, buzz) {
  rr(120, 1150, 840, 70, 10); fs('#8a5a3b'); rr(160, 1220, 760, 420, 4); fs('#7a4e33');
  // laptop
  X.beginPath(); X.moveTo(560, 1150); X.lineTo(600, 1010); X.lineTo(800, 1010); X.lineTo(820, 1150); X.closePath(); fs('#c7ccd3');
  // phone with badge
  const bz = buzz ? Math.sin(t * 60) * 5 : 0; X.save(); X.translate(330 + bz, 1120); rr(-40, -26, 80, 44, 10); fs('#222'); X.restore();
  if (buzz) { circ(375 + bz, 1092, 30); fs('#e53935', INK, 4); txt('99+', 375 + bz, 1094, { font: '800 22px Inter', fill: '#fff' }); }
}
function hallway(t, open = 0) {
  X.fillStyle = '#efe3cf'; X.fillRect(-400, -400, W + 800, 1560); X.fillStyle = '#e6d7bf'; X.fillRect(-400, 900, W + 800, 280); line(-400, 900, W + 400, 900, 5);
  // door frame
  rr(330, 300, 420, 880, 6); fs('#5d4634');
  X.save(); rr(345, 315, 390, 865, 4); X.clip(); X.fillStyle = '#ffe7b8'; X.fillRect(345, 315, 390, 865);
  X.fillStyle = '#f7d38f'; X.fillRect(560, 420, 160, 200); windowBox(570, 430, 140, 180, '#bfe3f7');
  X.restore();
  // door leaf
  const k = eout(open); X.save(); X.translate(345, 0); X.scale(1 - k * .82, 1); rr(0, 315, 390, 865, 4); fs('#2f8f8a'); rr(40, 360, 310, 340, 6); fs(null, '#246f6b', 6); rr(40, 760, 310, 360, 6); fs(null, '#246f6b', 6); X.restore();
  if (k < .5) { txt('12', 540, 500, { font: '800 80px Inter', fill: '#f2c14e', stroke: INK, sw: 8 }); circ(690, 780, 18); fs('#f2c14e'); }
  rr(380, 1180, 320, 40, 10); fs('#a66b3f'); txt('HOME', 540, 1202, { font: '800 26px Inter', fill: '#f6e2c4' });
  plant(900, 1180, 1.1);
  floor(1180, '#c9b49a', '#c0ab91', false);
}
function homePhone(t) { X.fillStyle = '#f6efe3'; X.fillRect(-400, -400, W + 800, 1560); windowBox(640, 380, 320, 360, '#bfe3f7'); rr(60, 900, 520, 230, 30); fs('#e07a5f'); rr(90, 840, 460, 110, 26); fs('#e9917a'); floor(1180, '#cdb89f', '#c4af96', false); }
SHOTS = [
  { t0: 0, t1: TB, draw: (t) => { X.save(); cam(...camShot(t, [[0, 540, 940, 1.5], [TB, 540, 920, 1.58]])); homePhone(t); person({ ...NADIA, x: 540, y: FY, s: .9, t, m: env('nadia', t), ex: 'happy', look: [.3, .6], armR: 'phone' }); X.restore();
      const k = back((t - .3) / .3); X.save(); X.translate(540, 520); X.scale(k, k); rr(-330, -70, 660, 140, 40); fs('#2b7cf0', INK, 6); txt('Is the 2-bed still available?', 0, 4, { font: '700 36px Inter', fill: '#fff' }); X.restore(); } },
  { t0: TB, t1: TC, draw: (t) => { X.save(); cam(...camShot(t, [[TB, 540, 1000, 1.75], [TC, 540, 990, 1.82]])); office(t); person({ ...RAMI, x: 540, y: FY, s: .85, t, m: env('rami', t), ex: 'smug', look: [-.4, .6], armL: 'hip', armR: { x: 160, y: -560 } }); desk(t, true); X.restore(); } },
  { t0: TC, t1: TD, draw: (t) => { X.save(); cam(...camShot(t, [[TC, 540, 940, 1.55], [TD, 540, 920, 1.6]])); homePhone(t); person({ ...NADIA, x: 540, y: FY, s: .9, t, m: env('nadia', t), ex: 'n', look: [.3, .6], armR: 'phone' }); X.restore(); } },
  { t0: TD, t1: TE5, draw: (t) => { X.save(); cam(...camShot(t, [[TD, 540, 1000, 1.75], [TE5, 540, 990, 1.82]])); office(t); person({ ...RAMI, x: 540, y: FY, s: .85, t, m: env('rami', t), ex: 'smug', look: [1, -.3], armR: 'phone', armL: 'hold', itemL: 'mug' }); desk(t, true); X.restore(); } },
  { t0: TE5, t1: TF, draw: (t) => { X.save(); cam(...camShot(t, [[TE5, 540, 1010, 1.6], [TF, 540, 980, 1.75]])); office(t); person({ ...RAMI, x: 540, y: FY, s: .85, t, m: env('rami', t), ex: 'happy', look: [0, 0], armR: 'phone', armL: 'up' }); desk(t, false); X.restore(); } },
  { t0: TF, t1: TG, draw: (t) => { X.save(); cam(...camShot(t, [[TF, 560, 1000, 1.18], [TG, 560, 980, 1.25]])); hallway(t, 0); person({ ...RAMI, x: 840, y: FY, s: .85, t, m: env('rami', t), ex: 'happy', look: [-1, 0], armL: t < S('l6') ? 'knock' : 'down', armR: 'hold', itemR: 'keys', flip: true }); X.restore(); } },
  { t0: TG, t1: TH, draw: (t) => { X.save(); cam(...camShot(t, [[TG, 600, 1000, 1.2], [TH, 600, 980, 1.3]])); hallway(t, ramp(t, TG, TG + .4)); person({ ...NADIA2, x: 540, y: FY, s: .86, t, m: env('nadia', t), ex: 'smug', look: [1, 0], armR: 'hold', itemR: 'mug' }); person({ ...RAMI, x: 880, y: FY, s: .85, t, ex: t > S('l7') + .8 ? 'shock' : 'happy', look: [-1, 0], armR: 'hold', itemR: 'keys', flip: true }); X.restore(); } },
  { t0: TH, t1: TI, draw: (t) => { X.save(); shake(t, TH + .05, 14); cam(...camShot(t, [[TH, 880, 880, 1.9], [TI, 880, 860, 2.05]])); hallway(t, 1); person({ ...NADIA2, x: 540, y: FY, s: .86, t, ex: 'smug', armR: 'hold', itemR: 'mug' }); person({ ...RAMI, x: 880, y: FY, s: .85, t, m: env('rami', t), ex: 'shock', sweat: true, look: [-1, 0], armL: 'up', armR: 'up', flip: true }); X.restore(); } },
  { t0: TI, t1: TE, draw: (t) => { X.save(); cam(...camShot(t, [[TI, 560, 900, 1.6], [TE, 560, 880, 1.7]])); hallway(t, 1); person({ ...RAMI, x: 880, y: FY, s: .85, t, ex: 'sad', look: [-1, 0], flip: true }); person({ ...NADIA2, x: 540, y: FY, s: .86, t, m: env('nadia', t), ex: 'smug', look: [1, 0], armR: 'hold', itemR: 'mug', armL: 'shrug' }); X.restore(); } },
  { t0: TE, t1: 99, punch: false, draw: (t) => {
      X.save(); cam(540, 960, 1.05); office(t); person({ ...RAMI, x: 540, y: FY, s: .85, t, ex: 'sad' }); desk(t, false); X.restore(); dim(.62);
      const k = eout((t - TE - .05) / .45); const T0 = TE + .6; X.save(); X.translate(0, (1 - k) * 900);
      phone(540, 1010, 560, 1060, (w, h, tt) => {
        X.fillStyle = '#1f2d4d'; X.fillRect(0, 0, w, 150); txt('Prime Homes', w / 2, 92, { font: '44px Pac', fill: '#f2c14e' });
        // listing image
        X.save(); X.translate(0, 150); X.fillStyle = '#f3e6d3'; X.fillRect(0, 0, w, 300); windowBox(w - 200, 40, 160, 170, '#8fc7f0'); rr(30, 160, 260, 90, 20); fs('#5b7fa6'); rr(50, 120, 220, 60, 18); fs('#6f93ba'); X.fillStyle = '#b48a64'; X.fillRect(0, 250, w, 50); line(0, 250, w, 250, 4);
        const pl = .5 + .5 * Math.sin(tt * 5); rr(w / 2 - 120, 110, 240, 64, 32); fs(`rgba(20,20,30,${.7 + .2 * pl})`, '#fff', 3); txt('▶ 3D tour', w / 2, 144, { font: '800 30px Inter', fill: '#fff' }); X.restore();
        txt('2-bed flat · Book a viewing', 30, 495, { font: '800 30px Inter', fill: '#1b1b1f', align: 'left' });
        txt('Pick a time, any time of day', 30, 535, { font: '600 22px Inter', fill: '#6b6b76', align: 'left' });
        const slots = ['Tonight 9:00 PM', 'Tomorrow 10:00 AM', 'Sat 12:30 PM']; const tPick = T0 + 2.0;
        slots.forEach((s, i) => { const yy = 570 + i * 86; const on = i === 0 && tt > tPick; rr(30, yy, w - 60, 70, 18); fs(on ? '#effaf3' : '#f4f4f8', on ? '#22a861' : '#d6d6e0', 3); txt(s, 60, yy + 37, { font: '700 28px Inter', fill: '#1b1b1f', align: 'left' }); txt(on ? 'Selected' : 'Free', w - 60, yy + 37, { font: '700 22px Inter', fill: on ? '#22a861' : '#6b6b76', align: 'right' }); });
        uiButton(30, 840, w - 60, 'Confirm viewing', tt, S('l11') - .4, 'Viewing booked ✓');
      }, t); X.restore();
      if (t > T0 + 1.4 && t < T0 + 2.4) tapper(540, 1010 - 530 + 18 + 570 + 35, t, T0 + 2.0);
      else if (t > T0 + 2.4 && t < S('l11') + .4) tapper(540, 1010 - 530 + 18 + 840 + 36, t, S('l11') - .4);
      dmPill(t, S('l11') + 1.55);
    } },
];
OVER = (t) => { card('DAY 2', t, TC, TC + 1.2); card('DAY 6', t, TE5, TE5 + 1.2); card('NEXT MORNING', t, TF, TF + 1.4, 250, 92); };
