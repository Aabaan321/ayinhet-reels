TLX = TL; TOTAL = +(TL.total + .7).toFixed(2);
const OMAR = { coat: '#2e9e5b', kind: 'hoodie', hair: 'short', hairColor: '#1d1d1f', seed: 1 };
const LINA = { coat: '#d94f86', kind: 'apron', apron: '#fff3f7', hair: 'bun', hairColor: '#5a3a26', seed: 2 };
const WIFE = { coat: '#8e44ad', kind: 'dress', hair: 'long', hairColor: '#2a1a14', seed: 3 };
const FY = 1600, TE = S('l10') - .45, TC1 = E('l1') + .15, TC2 = S('l2') + .9, TC3 = E('l2') + .15, TC4 = E('l3') + .15, TEVE = E('l4') + .3, TCARD = S('l6') - .25, TANG = S('l7') - .2, TPALM = S('l8') - .15, TCALL = S('l9') - .6;
function florist(t) {
  X.fillStyle = '#f7d9e3'; X.fillRect(-400, -400, W + 800, 1560); X.fillStyle = '#f2c9d7'; for (let x = -400; x < W + 400; x += 120) X.fillRect(x, -400, 60, 1560);
  sign('Bloom & Co', 540, 210, 520, 120, '#2f7d4f');
  for (const sy of [520, 820]) { rr(40, sy, 1000, 26, 6); fs('#b07b4f');
    for (let i = 0; i < 7; i++) { const bx = 100 + i * 140, cols = ['#d72638', '#f4a259', '#f7d046', '#c86bfa', '#ff7aa8', '#f2f2f2', '#d72638'];
      rr(bx - 40, sy - 90, 80, 90, 10); fs('#7a8c99'); for (let j = 0; j < 5; j++) { circ(bx - 30 + j * 15, sy - 110 - (j % 2) * 26, 20); fs(cols[(i + j) % 7], INK, 4); } } }
  floor(1180, '#c9a27e', '#bf9773', true);
}
function counter() { rr(-60, 1190, 1200, 420, 10); fs('#8d5b3c'); rr(-60, 1170, 1200, 50, 10); fs('#a86e4a'); X.fillStyle = 'rgba(0,0,0,.12)'; X.fillRect(-60, 1220, 1200, 20); }
function home(t, night = true) {
  X.fillStyle = '#f2e1c6'; X.fillRect(-400, -400, W + 800, 1560);
  windowBox(620, 360, 340, 380, night ? '#2b3a67' : '#bfe3f7'); if (night) { circ(880, 430, 30); fs('#f7f1c8', null); }
  // door
  rr(90, 380, 330, 800, 8); fs('#9a6a46'); rr(130, 430, 250, 300, 6); fs(null, shade('#9a6a46', -.3), 5); rr(130, 780, 250, 330, 6); fs(null, shade('#9a6a46', -.3), 5); circ(380, 800, 16); fs('#e0b84a');
  // lamp
  line(1000, 1180, 1000, 820, 8); X.beginPath(); X.moveTo(930, 820); X.lineTo(1070, 820); X.lineTo(1040, 720); X.lineTo(960, 720); X.closePath(); fs('#ffe9a8');
  floor(1180, '#b98a5e', '#b0815a', false);
}
function notepad(t, lines, tStart, perChar = .07) {
  X.fillStyle = '#f7d9e3'; X.fillRect(0, 0, W, H);
  X.save(); X.translate(540, 960); X.rotate(-.05); rr(-380, -520, 760, 980, 22); fs('#fff7c2', INK, 9);
  for (let i = 0; i < 12; i++) line(-330, -380 + i * 72, 330, -380 + i * 72, 4, '#d8c873');
  for (let i = 0; i < 7; i++) { circ(-260 + i * 87, -520, 18); fs('#c9c9c9', INK, 5); }
  let n = Math.floor((t - tStart) / perChar), yy = -330, xEnd = -300, yEnd = -330;
  for (const [s, col] of lines) { const k = clamp(n, 0, s.length); const sub = s.slice(0, k); X.font = '96px Hand'; X.textAlign = 'left'; X.textBaseline = 'alphabetic'; X.fillStyle = col || '#22325e'; X.fillText(sub, -300, yy); xEnd = -300 + X.measureText(sub).width; yEnd = yy; n -= s.length; yy += 150; if (n < 0) break; }
  // pen + arm
  const px = xEnd + 10, py = yEnd - 10 + Math.sin(t * 30) * 6;
  X.save(); X.translate(px, py); X.rotate(.6); rr(-8, -150, 16, 160, 6); fs('#2f7d4f', INK, 5); X.restore();
  X.beginPath(); X.moveTo(px + 60, py - 110); X.quadraticCurveTo(px + 300, py + 50, 600, 700); X.lineWidth = 12; X.strokeStyle = INK; X.stroke();
  X.restore();
}
SHOTS = [
  { t0: 0, t1: TC1, draw: (t) => { X.save(); cam(...camShot(t, [[0, 540, 960, 1.45], [TC1, 540, 940, 1.55]])); home(t, false); person({ ...OMAR, x: 560, y: FY, s: .9, t, m: env('omar', t), ex: 'happy', look: [.5, 0], armR: 'phone' }); X.restore(); } },
  { t0: TC1, t1: TC2, draw: (t) => { X.save(); cam(...camShot(t, [[TC1, 540, 930, 1.5], [TC2, 540, 910, 1.6]])); florist(t); person({ ...LINA, x: 540, y: FY, s: .85, t, m: env('lina', t), ex: 'n', look: [0, .6], armR: 'phone', armL: 'hold', itemL: 'notepad' }); counter(); X.restore(); pip(t, TC1, TC2, { ...OMAR, who: 'omar', ex: 'happy' }, 'Omar', 200, 470); } },
  { t0: TC2, t1: TC3, draw: (t) => notepad(t, [['12 Pam St.', '#22325e']], TC2 + .1, .09) },
  { t0: TC3, t1: TC4, draw: (t) => { X.save(); cam(...camShot(t, [[TC3, 540, 940, 1.55], [TC4, 540, 930, 1.6]])); home(t, false); person({ ...OMAR, x: 560, y: FY, s: .9, t, m: env('omar', t), ex: 'happy', look: [.5, -.2], armR: 'phone', armL: 'up' }); X.restore(); } },
  { t0: TC4, t1: TEVE, draw: (t) => notepad(t, [['12 Pam St.', '#22325e'], ['Card: To Pam', '#22325e'], ['love, Omar ♥', '#c0392b']], TC4 - 1.0, .06) },
  { t0: TEVE, t1: TCARD, draw: (t, lt) => { X.save(); cam(...camShot(t, [[TEVE, 420, 980, 1.25], [TCARD, 420, 960, 1.4]])); home(t, true);
      const op = eout(ramp(t, TEVE + .35, TEVE + .8)); X.save(); rr(90, 380, 330, 800, 8); X.clip(); X.fillStyle = '#1a2340'; X.fillRect(90, 380, 330, 800); X.restore();
      if (op < 1) { X.save(); X.translate(90, 0); X.scale(1 - op * .85, 1); rr(0, 380, 330, 800, 8); fs('#9a6a46'); X.restore(); }
      person({ ...WIFE, x: 420, y: FY, s: .9, t, m: env('wife', t), ex: t > S('l5') ? 'happy' : 'n', look: [-1, 0], armR: 'hold', itemR: t > S('l5') - .2 ? 'roses' : null, armL: 'hold' }); X.restore(); } },
  { t0: TCARD, t1: TANG, draw: (t) => { X.save(); cam(...camShot(t, [[TCARD, 460, 860, 1.7], [TANG, 460, 840, 1.85]])); home(t, true); person({ ...WIFE, x: 420, y: FY, s: .9, t, m: env('wife', t), ex: 'sus', look: [.6, .8], armR: 'hold', itemR: 'roses' }); X.restore();
      const k = back((t - TCARD - .1) / .35); X.save(); X.translate(560, 1180); X.scale(k, k); X.rotate(-.06); rr(-330, -170, 660, 340, 18); fs('#fff', INK, 9); txt('To Pam ♥', 0, -55, { font: '110px Hand', fill: '#c0392b' }); txt('love, Omar', 0, 80, { font: '96px Hand', fill: '#22325e' }); X.restore(); } },
  { t0: TANG, t1: TPALM, draw: (t) => { X.save(); shake(t, S('l7') + .9, 16, .5); cam(...camShot(t, [[TANG, 540, 900, 1.45], [TPALM, 540, 880, 1.5]])); home(t, true); X.fillStyle = `rgba(220,40,40,${.18 * ramp(t, S('l7') + .8, S('l7') + 1.1)})`; X.fillRect(-400, -400, W + 800, H + 800);
      person({ ...OMAR, x: 300, y: FY, s: .82, t, ex: 'worried', sweat: true, look: [1, 0] }); person({ ...WIFE, x: 760, y: FY, s: .9, t, m: env('wife', t), ex: 'angry', look: [-1, 0], armR: 'hold', itemR: 'roses', armL: 'point' }); X.restore(); } },
  { t0: TPALM, t1: TCALL, draw: (t) => { X.save(); cam(...camShot(t, [[TPALM, 330, 900, 1.65], [TCALL, 330, 890, 1.7]])); home(t, true); person({ ...WIFE, x: 760, y: FY, s: .9, t, ex: 'angry', look: [-1, 0], armR: 'hold', itemR: 'roses' }); person({ ...OMAR, x: 300, y: FY, s: .82, t, m: env('omar', t), ex: 'shock', sweat: true, look: [1, -.2], armL: 'up', armR: 'up' }); X.restore(); } },
  { t0: TCALL, t1: TE, draw: (t) => { X.save(); cam(...camShot(t, [[TCALL, 540, 960, 1.3], [TE, 540, 940, 1.4]])); home(t, true); person({ ...OMAR, x: 300, y: FY, s: .82, t, ex: 'worried', sweat: true, look: [0, -.4], armR: 'phone' }); person({ ...WIFE, x: 760, y: FY, s: .9, t, ex: 'angry', look: [-1, 0], armR: 'hold', itemR: 'roses', armL: 'hip' }); X.restore();
      pip(t, TCALL + .05, TE, { ...LINA, who: 'lina', ex: 'happy' }, 'Bloom & Co', 540, 470); } },
  { t0: TE, t1: 99, punch: false, draw: (t) => {
      X.save(); cam(540, 960, 1.05); florist(t); person({ ...LINA, x: 540, y: FY, s: .85, t, ex: 'n' }); counter(); X.restore(); dim(.62);
      const k = eout((t - TE - .05) / .45); X.save(); X.translate(0, (1 - k) * 900);
      const T0 = TE + .6;
      phone(540, 1010, 560, 1060, (w, h, tt) => {
        X.fillStyle = '#2f7d4f'; X.fillRect(0, 0, w, 170); txt('Bloom & Co', w / 2, 100, { font: '48px Pac', fill: '#fff' });
        txt('Send flowers', 36, 222, { font: '800 32px Inter', fill: '#1b1b1f', align: 'left' });
        uiField(36, 262, w - 72, 'Flowers', '12 red roses', tt, T0, { type: .5 });
        uiField(36, 372, w - 72, 'Deliver to', '12 Palm Street', tt, T0 + .6, { type: .6, fill: '#effaf3', stroke: '#22a861' });
        uiField(36, 482, w - 72, 'Card message', 'To my wife ♥ love, Omar', tt, T0 + 1.3, { type: .8 });
        uiField(36, 592, w - 72, 'When', 'Today, 6–8 PM', tt, T0 + 2.2, { type: .4 });
        txt('You check it before you pay', w / 2, 735, { font: '600 22px Inter', fill: '#6b6b76' });
        uiButton(36, 780, w - 72, 'Place order', tt, S('l11') - .4, 'Order placed ✓');
      }, t); X.restore();
      if (t > T0 + 2.6 && t < S('l11') + .4) tapper(540, 1010 - 530 + 18 + 780 + 36, t, S('l11') - .4);
      dmPill(t, S('l11') + 1.55);
    } },
];
OVER = (t) => { card('THAT EVENING', t, TEVE, TEVE + 1.3, 250, 92); card('IT GETS WORSE', t, TCALL - .05, TCALL + 1.0, 250, 92); };
