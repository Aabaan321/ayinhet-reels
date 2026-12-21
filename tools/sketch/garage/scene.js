TLX = TL; TOTAL = +(TL.total + .7).toFixed(2);
const SAM = { coat: '#2f6fd6', kind: 'hoodie', hat: 'cap', hatColor: '#1f1f1f', seed: 1 };
const TONY = { coat: '#55606e', kind: 'overalls', apron: '#7f93a8', hat: 'beanie', hatColor: '#b8322a', seed: 2 };
const FY = 1600;
function garage(t, carOn = true) {
  X.fillStyle = '#dfe5ea'; X.fillRect(-400, -400, W + 800, 1560);
  // roll-up door
  rr(590, 390, 460, 790, 6); fs('#b9c2cb'); for (let y = 420; y < 1170; y += 42) line(590, y, 1050, y, 4, '#8d98a4');
  rr(590, 390, 460, 26, 4); fs('#6f7a86');
  // sign
  sign('Fix-It Garage', 540, 210, 560, 120, '#c0392b');
  // pegboard
  rr(40, 380, 360, 300, 10); fs('#c9a46a'); for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { circ(80 + i * 56, 420 + j * 66, 5); fs('#8a6a3a', null); }
  drawItem('wrench', 120, 560, 1); drawItem('wrench', 220, 600, -1);
  rr(300, 470, 60, 140, 8); fs('#e2b33a', INK, 5);
  // clock
  clock(500, 520, 60, t, 4, 10);
  floor(1180, '#8f959c', '#868c93', false);
  X.fillStyle = 'rgba(0,0,0,.18)'; X.beginPath(); X.ellipse(740, 1420, 160, 30, 0, 0, Math.PI * 2); X.fill();
  // tires
  for (let i = 0; i < 3; i++) { X.beginPath(); X.ellipse(980, 1330 - i * 70, 90, 38, 0, 0, Math.PI * 2); fs('#2b2b2b'); X.beginPath(); X.ellipse(980, 1330 - i * 70, 40, 14, 0, 0, Math.PI * 2); fs('#555', INK, 4); }
  if (carOn) { car(250, 1330, .78, '#d63a2f'); // hood up
    X.save(); X.translate(250, 1330); X.scale(.78, .78); X.beginPath(); X.moveTo(220, -190); X.lineTo(330, -330); X.lineTo(360, -310); X.lineTo(300, -175); X.closePath(); fs('#c43328'); X.restore(); }
}
function street(t) {
  X.fillStyle = '#9fd3f2'; X.fillRect(-400, -400, W + 800, 1300);
  circ(900, 260, 70); fs('#ffe066', '#f2b632', 6);
  for (const [cx, cy] of [[200, 300], [650, 200]]) { X.fillStyle = '#fff'; for (const [dx, r] of [[-50, 40], [0, 58], [55, 42]]) { circ(cx + dx, cy, r); X.fill(); } }
  // houses
  rr(60, 560, 380, 380, 4); fs('#f1e3c6'); X.beginPath(); X.moveTo(30, 570); X.lineTo(250, 400); X.lineTo(470, 570); X.closePath(); fs('#d9534f'); windowBox(110, 640, 110, 100); rr(290, 760, 90, 180, 4); fs('#8a5a3b');
  rr(640, 600, 340, 340, 4); fs('#cfe0ef'); X.beginPath(); X.moveTo(610, 610); X.lineTo(810, 470); X.lineTo(1010, 610); X.closePath(); fs('#5b6b7a'); windowBox(690, 680, 100, 90); windowBox(840, 680, 100, 90);
  bush(520, 930, 60); bush(1030, 930, 50);
  X.fillStyle = '#cfd3d6'; X.fillRect(-400, 940, W + 800, 180); line(-400, 940, W + 400, 940, 6); line(-400, 1120, W + 400, 1120, 6);
  X.fillStyle = '#4a4f55'; X.fillRect(-400, 1120, W + 800, 1200);
  for (let x = -400; x < W + 400; x += 220) { X.fillStyle = '#f3f3f3'; X.fillRect(x, 1420, 120, 18); }
}
SHOTS = [
  { t0: 0, t1: 1.42, draw: (t) => { X.save(); cam(...camShot(t, [[0, 520, 1080, 1.22], [1.4, 500, 1060, 1.28]])); garage(t); person({ ...TONY, x: 760, y: FY, s: .82, t, m: env('tony', t), ex: 'n', look: [-1, 0], armR: 'hold', itemR: 'wrench' }); person({ ...SAM, x: 330, y: FY + 20, s: .86, t, m: env('sam', t), ex: 'happy', look: [1, 0], armL: 'down', armR: 'wave', flip: false }); X.restore(); } },
  { t0: 1.42, t1: 4.05, draw: (t) => { X.save(); cam(...camShot(t, [[1.42, 740, 900, 1.55], [4, 740, 880, 1.62]])); garage(t); person({ ...SAM, x: 330, y: FY + 20, s: .86, t, ex: 'n', look: [1, 0] }); const shifty = Math.sin(t * 5) > .3; person({ ...TONY, x: 760, y: FY, s: .82, t, m: env('tony', t), ex: 'smug', look: shifty ? [-1, -.2] : [-.6, 0], armR: 'hold', itemR: 'wrench', armL: 'hip' }); X.restore(); } },
  { t0: 4.05, t1: 7.6, draw: (t) => { X.save(); cam(...camShot(t, [[4.05, 640, 1000, 1.25], [7.5, 660, 960, 1.34]])); garage(t); person({ ...TONY, x: 760, y: FY, s: .82, t, m: env('tony', t), ex: t > S('l4') ? 'smug' : 'n', look: [-.6, -.2], armR: 'phone', armL: 'hold', itemL: 'wrench' }); X.restore(); pip(t, 4.1, E('l3') + .4, { ...SAM, who: 'sam', ex: 'n' }, 'Calling...', 200, 470); } },
  { t0: 7.6, t1: 8.5, draw: (t) => { X.save(); cam(...camShot(t, [[7.6, 340, 900, 1.6], [8.5, 340, 890, 1.66]])); garage(t); person({ ...SAM, x: 330, y: FY + 20, s: .86, t, m: env('sam', t), ex: 'angry', look: [1, 0], armL: 'hip', armR: 'hip' }); person({ ...TONY, x: 760, y: FY, s: .82, t, ex: 'n', look: [-1, 0], armR: 'hold', itemR: 'wrench' }); X.restore(); } },
  { t0: 8.5, t1: 10.6, draw: (t) => { X.save(); shake(t, S('l6') + 1.0, 10); cam(...camShot(t, [[8.5, 740, 860, 1.7], [10.6, 740, 840, 1.85]])); garage(t); person({ ...SAM, x: 330, y: FY + 20, s: .86, t, ex: 'angry', look: [1, 0], armL: 'hip', armR: 'hip' }); person({ ...TONY, x: 760, y: FY, s: .82, t, m: env('tony', t), ex: 'worried', sweat: true, look: [-1, -.4], armR: 'hold', itemR: 'wrench', armL: 'shrug' }); X.restore(); } },
  { t0: 10.6, t1: 12.95, draw: (t) => { X.save(); cam(...camShot(t, [[10.6, 340, 880, 1.75], [12.9, 340, 860, 2.0]])); garage(t); person({ ...TONY, x: 760, y: FY, s: .82, t, ex: 'n', look: [-1, 0], armR: 'hold', itemR: 'wrench' }); person({ ...SAM, x: 330, y: FY + 20, s: .86, t, m: env('sam', t), ex: 'sus', look: [1, -.1], armL: 'down', armR: { x: 60, y: -660 } }); X.restore(); } },
  { t0: 12.95, t1: 15.05, draw: (t) => { // street: car arrives and stops
      X.save(); cam(...camShot(t, [[12.95, 560, 1080, 1.2], [15, 560, 1090, 1.28]])); street(t);
      const k = eout(ramp(t, 13.0, 13.75)); const cx = lerp(1700, 640, k);
      person({ ...SAM, x: 230, y: 1110, s: .66, t, m: env('sam', t), ex: t > 13.6 ? 'shock' : 'n', look: [1, 0], armR: t > S('l8') + .3 ? 'point' : 'down' });
      if (t < 13.8) for (let i = 0; i < 4; i++) line(cx + 300 + i * 40, 1340 - i * 50, cx + 480 + i * 70, 1340 - i * 50, 6, 'rgba(255,255,255,.8)');
      car(cx, 1560, 1.2, '#d63a2f', { flip: true, driver: () => { person({ ...TONY, x: -55, y: 190, s: .5, t, ex: 'smug', glasses: 'sun', bob: false }); } });
      X.restore(); whip(t, 12.95); } },
  { t0: 15.05, t1: 17.3, draw: (t) => {
      const go = ramp(t, E('l9') + .05, E('l9') + .45); X.save(); cam(...camShot(t, [[15.05, 700, 1330, 2.3], [16.9, 700, 1320, 2.45]])); street(t);
      const cx = 640 - eout(go) * 1600;
      car(cx, 1560, .95, '#d63a2f', { flip: true, driver: () => { person({ ...TONY, x: -55, y: 190, s: .5, t, m: env('tony', t), ex: 'smug', glasses: 'sun', bob: false, armL: { x: -260, y: -380 } }); } });
      if (go > 0) { for (let i = 0; i < 4; i++) line(cx + 360 + i * 30, 1420 - i * 45, cx + 600 + i * 60, 1420 - i * 45, 7, 'rgba(255,255,255,.8)'); X.globalAlpha = go; for (let i = 0; i < 5; i++) { circ(cx + 420 + i * 70, 1500 - i * 8, 30 + i * 10); fs('rgba(200,200,200,.6)', null); } X.globalAlpha = 1; }
      X.restore(); } },
  { t0: 17.3, t1: 99, punch: false, draw: (t) => { // ending
      X.save(); cam(540, 960, 1.05); garage(t); person({ ...TONY, x: 760, y: FY, s: .82, t, ex: 'n' }); X.restore(); dim(.62);
      const k = eout((t - 17.35) / .45); X.save(); X.translate(0, (1 - k) * 900);
      phone(540, 1010, 560, 1060, (w, h, tt) => {
        X.fillStyle = '#c0392b'; X.fillRect(0, 0, w, 170); txt('Fix-It Garage', w / 2, 100, { font: '46px Pac', fill: '#fff' });
        txt('Your car · Red hatchback', 36, 225, { font: '800 30px Inter', fill: '#1b1b1f', align: 'left' });
        txt('Live repair status', 36, 265, { font: '600 24px Inter', fill: '#6b6b76', align: 'left' });
        const steps = [['Car checked in', 'Mon 9:10'], ['Engine fixed', 'Tue 2:40'], ['Brakes fixed', 'Wed 11:05'], ['Test drive done', 'Wed 4:30']];
        steps.forEach(([a, b], i) => { const ti = 17.9 + i * .55; const on = tt > ti; const yy = 320 + i * 118;
          rr(30, yy, w - 60, 98, 20); fs(on ? '#effaf3' : '#f4f4f8', on ? '#22a861' : '#e0e0ea', 3);
          circ(80, yy + 49, 24); fs(on ? '#22a861' : '#d0d0da', null); if (on) { X.beginPath(); X.moveTo(68, yy + 50); X.lineTo(78, yy + 60); X.lineTo(94, yy + 40); fs(null, '#fff', 6); }
          txt(a, 122, yy + 40, { font: '800 28px Inter', fill: '#1b1b1f', align: 'left' }); txt(b, 122, yy + 72, { font: '600 22px Inter', fill: '#6b6b76', align: 'left' }); });
        uiButton(30, 820, w - 60, 'Ready for pickup 5 PM', tt, S('l11') - .4, 'Ready for pickup ✓');
      }, t); X.restore();
      if (t > 19.8 && t < S('l11') + .4) tapper(540, 1010 - 530 + 18 + 820 + 36, t, S('l11') - .4);
      dmPill(t, S('l11') + 1.55);
    } },
];
CAP.yFor = (l, t) => 1440;
OVER = (t) => { card('DAY 1', t, .05, 1.4); card('DAY 2', t, 4.05, 5.4); card('DAY 5', t, 7.6, 8.9); };
