TLX = TL; TOTAL = +(TL.total + .7).toFixed(2);
const ADAM = { coat: '#2e9e5b', kind: 'hoodie', hat: 'cap', hatColor: '#222', seed: 1 };
const SARA = { coat: '#1f4e79', kind: 'suit', hair: 'bun', hairColor: '#3a2416', tie: '#f2c14e', seed: 2 };
const FY = 1600, TE = S('l9') - .45;
const TB = E('l1') + .15, TC = E('l2') + .15, TD = E('l3') + .25, TE2 = S('l5') - .3, TF = E('l5') + .15, TG = E('l6') + .2, TH = S('l8') - .3;
const GUESTS = [['#e67e22', 'cap', '#c0392b'], ['#8e44ad', 'none'], ['#c0392b', 'beanie', '#222'], ['#16a085', 'cap', '#f2b632'], ['#f2b632', 'none'], ['#2c3e66', 'beanie', '#c0392b'], ['#d94f86', 'none'], ['#7f8c8d', 'cap', '#2e9e5b']];
function lobby(t) {
  X.fillStyle = '#efe6d6'; X.fillRect(-400, -400, W + 800, 1560);
  for (let x = -400; x < W + 400; x += 90) line(x, -400, x, 1180, 3, '#e3d6c0');
  sign('Seaside Inn', 380, 210, 520, 120, '#1f4e79', '#f2c14e');
  // key board
  rr(100, 420, 300, 230, 10); fs('#8a5a3b'); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { circ(150 + i * 66, 470 + j * 66, 8); fs('#c9a227', null); line(150 + i * 66, 478 + j * 66, 150 + i * 66, 505 + j * 66, 5, '#c9a227'); }
  // glass entrance
  rr(760, 330, 300, 850, 6); fs('#bfe3f7'); line(910, 330, 910, 1180, 7); X.fillStyle = 'rgba(255,255,255,.4)'; X.beginPath(); X.moveTo(790, 1180); X.lineTo(880, 330); X.lineTo(920, 330); X.lineTo(830, 1180); X.fill();
  plant(680, 1180, 1);
  floor(1180, '#c9b49a', '#c0ab91', true);
}
function frontDesk() { rr(-40, 1150, 620, 70, 10); fs('#7a4e33'); rr(-20, 1220, 580, 420, 4); fs('#6b4329'); circ(470, 1135, 24); fs('#e0b84a'); line(470, 1110, 470, 1100, 6); rr(40, 1040, 200, 110, 8); fs('#c7ccd3'); }
function inbox(t, t0, speed = 900) {
  X.fillStyle = '#efe6d6'; X.fillRect(0, 0, W, H);
  phone(540, 1000, 700, 1360, (w, h) => {
    X.fillStyle = '#fff'; X.fillRect(0, 0, w, h);
    const off = Math.max(0, t - t0) * speed; const names = ['Adam', 'Lina', 'Omar', 'Priya', 'Karim', 'Sofia', 'Jake', 'Mei', 'Yusuf', 'Hana', 'Leo', 'Nour'];
    for (let i = 0; i < 60; i++) { const y = 210 + i * 130 - (off % (130 * 12)); if (y < 140 || y > h) continue; const n = names[i % 12];
      circ(80, y + 50, 44); fs(['#f4a259', '#5b8def', '#d94f86', '#2e9e5b', '#8e44ad'][i % 5], null);
      txt(n, 150, y + 32, { font: '800 32px Inter', fill: '#1b1b1f', align: 'left' }); txt('Hi, can I book a room for...', 150, y + 72, { font: '600 26px Inter', fill: '#6b6b76', align: 'left' }); circ(w - 50, y + 50, 12); fs('#2b7cf0', null); }
    X.fillStyle = '#fff'; X.fillRect(0, 0, w, 150); line(0, 150, w, 150, 3, '#e5e5ec');
    txt('Messages', 40, 96, { font: '800 44px Inter', fill: '#1b1b1f', align: 'left' }); rr(w - 230, 62, 190, 60, 30); fs('#e53935', null); txt('412 unread', w - 135, 94, { font: '800 28px Inter', fill: '#fff' });
  }, t);
}
SHOTS = [
  { t0: 0, t1: TB, draw: (t) => { X.save(); cam(...camShot(t, [[0, 520, 960, 1.3], [TB, 540, 950, 1.38]])); lobby(t); person({ ...SARA, x: 270, y: FY, s: .82, t, ex: 'n', look: [1, 0] }); frontDesk(); person({ ...ADAM, x: 760, y: FY, s: .88, t, m: env('adam', t), ex: 'happy', look: [-1, 0], armR: 'hold', itemR: 'suitcase', armL: 'wave', flip: true }); X.restore(); } },
  { t0: TB, t1: TC, draw: (t) => { X.save(); cam(...camShot(t, [[TB, 300, 930, 1.75], [TC, 300, 910, 1.85]])); lobby(t); person({ ...SARA, x: 270, y: FY, s: .82, t, m: env('sara', t), ex: 'worried', look: [1, .2], armL: 'shrug' }); frontDesk(); X.restore(); } },
  { t0: TC, t1: TD, draw: (t) => { X.save(); shake(t, S('l3') + .4, 8, .6); cam(...camShot(t, [[TC, 740, 900, 1.75], [TD, 740, 880, 1.9]])); lobby(t); frontDesk(); person({ ...ADAM, x: 760, y: FY, s: .88, t, m: env('adam', t), ex: 'angry', look: [-1, 0], armR: 'hold', itemR: 'suitcase', armL: 'phone', flip: true }); X.restore(); } },
  { t0: TD, t1: TE2, draw: (t) => inbox(t, TD + .3, 1100) },
  { t0: TE2, t1: TF, draw: (t) => { X.save(); cam(...camShot(t, [[TE2, 300, 930, 1.75], [TF, 300, 910, 1.85]])); lobby(t); person({ ...SARA, x: 270, y: FY, s: .82, t, m: env('sara', t), ex: 'happy', look: [1, 0], armR: 'phone', armL: 'up' }); frontDesk(); X.restore(); } },
  { t0: TF, t1: TG, draw: (t) => { X.save(); cam(...camShot(t, [[TF, 740, 900, 1.8], [TG, 740, 890, 1.85]])); lobby(t); frontDesk(); person({ ...ADAM, x: 760, y: FY, s: .88, t, m: env('adam', t), ex: 'sad', look: [-1, 0], armR: 'hold', itemR: 'suitcase', flip: true }); X.restore(); } },
  { t0: TG, t1: TH, draw: (t) => { X.save(); cam(...camShot(t, [[TG, 300, 930, 1.8], [TH, 300, 900, 2.0]])); lobby(t); person({ ...SARA, x: 270, y: FY, s: .82, t, m: env('sara', t), ex: 'shock', sweat: true, look: [0, .8], armR: 'phone' }); frontDesk(); X.restore(); } },
  { t0: TH, t1: TE, draw: (t) => { X.save(); shake(t, S('l8') + .1, 12, .6); cam(...camShot(t, [[TH, 600, 1000, 1.05], [TE, 600, 990, 1.1]])); lobby(t);
      person({ ...SARA, x: 270, y: FY, s: .82, t, ex: 'shock', sweat: true, look: [1, 0], armR: 'phone' }); frontDesk();
      const k = eout(ramp(t, TH, TH + 1.2));
      GUESTS.forEach(([c, hat, hc], i) => { const gx = lerp(1300 + i * 120, 700 + (i % 4) * 120, k), gy = FY + 60 + Math.floor(i / 4) * -120; person({ coat: c, kind: 'hoodie', hat, hatColor: hc, hair: hat === 'none' ? (i % 2 ? 'long' : 'short') : null, x: gx, y: gy, s: .6, t: t + i, seed: i, m: env('crowd', t), ex: 'happy', look: [-1, 0], armR: 'hold', itemR: 'suitcase', walk: k < 1 ? t * 14 + i : null, flip: true }); });
      person({ ...ADAM, x: 600, y: FY + 40, s: .88, t, ex: 'shock', look: [1, 0], armR: 'hold', itemR: 'suitcase' });
      X.restore(); } },
  { t0: TE, t1: 99, punch: false, draw: (t) => {
      X.save(); cam(540, 960, 1.05); lobby(t); person({ ...SARA, x: 270, y: FY, s: .82, t, ex: 'sad' }); frontDesk(); X.restore(); dim(.62);
      const T0 = TE + .6; const k = eout((t - TE - .05) / .45); X.save(); X.translate(0, (1 - k) * 900);
      phone(540, 1010, 560, 1060, (w, h, tt) => {
        X.fillStyle = '#1f4e79'; X.fillRect(0, 0, w, 150); txt('Seaside Inn', w / 2, 92, { font: '46px Pac', fill: '#f2c14e' });
        X.save(); X.translate(0, 150); X.fillStyle = '#9fd3f2'; X.fillRect(0, 0, w, 220); X.fillStyle = '#4a9fd8'; X.fillRect(0, 140, w, 80); circ(w - 90, 60, 36); fs('#ffe066', null); X.fillStyle = '#f1e3c6'; X.fillRect(0, 190, w, 30); X.restore();
        txt('Sea view room', 30, 420, { font: '800 32px Inter', fill: '#1b1b1f', align: 'left' });
        uiField(30, 450, w - 60, 'Guest', 'Adam', tt, T0, { type: .3 });
        uiField(30, 560, w - 60, 'Dates', '2 nights · Fri to Sun', tt, T0 + .5, { type: .5 });
        txt('Instant confirmation by email', w / 2, 700, { font: '600 22px Inter', fill: '#6b6b76' });
        uiButton(30, 760, w - 60, 'Book now', tt, S('l10') - .4, 'Booked ✓ Confirmed');
      }, t); X.restore();
      if (t > T0 + 1.4 && t < S('l10') + .4) tapper(540, 1010 - 530 + 18 + 760 + 36, t, S('l10') - .4);
      dmPill(t, S('l10') + 1.55);
    } },
];
OVER = (t) => { card('SCROLLING...', t, TD + 1.2, TE2, 250, 92); card('2 HOURS LATER', t, TE2, TE2 + 1.2, 250, 92); };
