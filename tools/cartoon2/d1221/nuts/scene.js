// Nuts: guest asks about nuts, waiter runs to the kitchen again and again, guest asks for the bill. Menu website shows ingredients.
const L = {}; TL.lines.forEach(l => L[l.id] = l);
const TOTAL = TL.total;
const S = id => L[id].start, En = id => L[id].end;
const env = envK;
const T_F = S('l9') - .2;           // verdict
const T_G = S('l10') - .25;         // ending
const GUEST = o => person({ body: 'slim', skin: '#e9b48e', top: '#e85d8a', hair: 'long', hairC: '#5a2e1a', lashes: true, earrings: true, seed: 3, ...o });
const WAITER = o => person({ body: 'slim', skin: '#b97a52', top: '#f7f4ef', topD: '#ddd6cb', blazer: '#1d1d24', tie: '#e84a5f', hair: 'quiff', hairC: '#1b120e', mustache: true, legs: '#1d1d24', seed: 7, ...o });
const bG = t => blinkAt(t, 1.1), bW = t => blinkAt(t, .3);
const TABLE = 760, DOOR = 1180, OFF = 1500;
// waiter x over time: keyframes [t, x]
const K = [[0, TABLE], [S('l3') + .25, TABLE], [S('l3') + .85, OFF], [S('l4') - .7, OFF], [S('l4') - .1, TABLE], [S('l6') + .2, TABLE], [S('l6') + .75, OFF], [S('l7') - .35, OFF], [S('l7') + .15, TABLE - 60], [S('l7') + .35, TABLE - 60], [S('l7') + .8, OFF], [S('l8') + .2, OFF], [S('l8') + .75, TABLE + 40], [99, TABLE + 40]];
function wx(t) { for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const [t0, x0] = K[i - 1], [t1, x1] = K[i]; return lerp(x0, x1, E.io(seg(t, t0, t1))); } return K[K.length - 1][1]; }
function wv(t) { return (wx(t + .02) - wx(t - .02)) / .04; }
function trips(t) { return t < S('l3') + .3 ? 0 : t < S('l6') + .25 ? 1 : t < S('l7') - .3 ? 2 : 3; }

function room(t) {
  const swing = Math.max(0, ...[S('l3') + .7, S('l4') - .6, S('l6') + .6, S('l7') - .3, S('l7') + .65, S('l8') + .2].map(a => { const k = seg(t, a, a + .6); return k > 0 && k < 1 ? Math.sin(k * Math.PI * 3) * (1 - k) : 0; }));
  const lamp = x => `<line x1="${x}" y1="-200" x2="${x}" y2="380" stroke="#2b1a12" stroke-width="5"/><ellipse cx="${x}" cy="520" rx="330" ry="330" fill="${rad([[0, '#ffd59a', .5], [1, '#ffd59a', 0]])}"/><path d="M${x - 80} 440 Q${x} 340 ${x + 80} 440Z" fill="#b5452f"/>`;
  return `<rect x="-400" y="-300" width="1880" height="2600" fill="${lin([[0, '#7a2f2a'], [1, '#5a2220']])}"/>
   ${Array.from({ length: 16 }, (_, i) => `<rect x="${-400 + i * 120}" y="900" width="100" height="560" rx="10" fill="#4a1c1a" opacity=".6"/>`).join('')}
   <rect x="-400" y="880" width="1880" height="24" fill="#c99a5b"/>
   ${lamp(380)}
   <text x="460" y="430" font-family="DM Serif" font-size="92" fill="#ffe2b8" text-anchor="middle">Trattoria Lina</text>
   <g transform="translate(140 600) rotate(-3)"><rect x="-110" y="-150" width="220" height="300" rx="10" fill="#c99a5b"/><rect x="-96" y="-136" width="192" height="272" fill="#2a3a2f"/><text x="0" y="-80" font-family="DM Serif" font-size="40" fill="#f2efe6" text-anchor="middle">Dolci</text>
    ${['Carrot cake', 'Brownie', 'Tiramisu'].map((d, i) => `<text x="0" y="${-20 + i * 50}" font-family="Inter" font-weight="600" font-size="26" fill="#e9e5da" text-anchor="middle">${d}</text>`).join('')}</g>
   <g transform="translate(${DOOR} 1460)"><rect x="-190" y="-760" width="380" height="770" rx="10" fill="#3a1614"/>
    <g transform="scale(${f2(1 - .35 * swing)} 1)"><rect x="-170" y="-740" width="340" height="740" rx="8" fill="#b9bcc6"/><circle cx="0" cy="-520" r="70" fill="#ffe9b8" stroke="#7d808b" stroke-width="12"/><rect x="-90" y="-330" width="180" height="40" rx="8" fill="#7d808b"/></g>
    <rect x="-150" y="-840" width="300" height="70" rx="12" fill="#0d0a12"/><text x="0" y="-792" font-family="Archivo Black" font-size="40" fill="#ffd84d" text-anchor="middle">KITCHEN</text></g>
   <rect x="-400" y="1460" width="1880" height="900" fill="${lin([[0, '#8a5a3c'], [1, '#5c3520']])}"/>
   ${Array.from({ length: 12 }, (_, i) => `<line x1="${-400 + i * 180}" y1="1460" x2="${-700 + i * 240}" y2="2300" stroke="#4a2a18" stroke-width="5" opacity=".5"/>`).join('')}`;
}
function tableFG(t, cakeK) {
  return `<g transform="translate(330 1450)"><ellipse cx="0" cy="0" rx="330" ry="60" fill="#f7f1e6"/><rect x="-330" y="0" width="660" height="140" fill="#f7f1e6"/><path d="M-330 140 Q-250 170 -170 140 Q-90 170 -10 140 Q70 170 150 140 Q230 170 330 140 L330 0 L-330 0Z" fill="#efe6d6"/>
   <rect x="-20" y="140" width="40" height="300" fill="#3a2014"/>
   <ellipse cx="-120" cy="-10" rx="80" ry="20" fill="#fff" stroke="#ddd" stroke-width="3"/><rect x="120" y="-90" width="24" height="80" rx="8" fill="#9fd8ff" opacity=".7"/>
   <g transform="translate(60 -30) rotate(-8)"><rect x="-70" y="-50" width="140" height="100" rx="8" fill="#5a2e1a"/><text x="0" y="12" font-family="DM Serif" font-size="30" fill="#ffe2b8" text-anchor="middle">Menu</text></g></g>`;
}
function scene(t) {
  const g = env('guest', t), w = env('waiter', t);
  const x = wx(t), v = wv(t), running = Math.abs(v) > 150;
  const leaving = t > S('l8') - .2;
  const gMood = t < S('l3') ? 'happy' : t < S('l5') ? 'neutral' : t < S('l7') ? 'annoyed' : leaving ? 'smug' : 'annoyed';
  const wMood = trips(t) >= 3 ? (t > S('l8') + .6 ? 'shock' : 'nervous') : running ? 'nervous' : 'happy';
  const lean = running ? (v > 0 ? 10 : -10) : 0, bob = running ? Math.abs(Math.sin(t * 22)) * -30 : 0;
  const guest = leaving
    ? GUEST({ x: 260, y: 1760, s: .66, t, talk: g, mood: gMood, blink: bG(t), look: [.6, 0], armL: [-14, 10], armR: [40, -150], prop: (A, B) => `<g transform="translate(${f2(B.hx)} ${f2(B.hy)})"><rect x="-60" y="-10" width="120" height="100" rx="14" fill="#2a1b14"/><path d="M-30 -10 Q0 -60 30 -10" stroke="#2a1b14" stroke-width="10" fill="none"/></g>` })
    : GUEST({ x: 250, y: 1700, s: .66, t, talk: g, mood: gMood, blink: bG(t), look: [.7, 0], seated: true, armL: [-14, 10], armR: t > S('l2') && t < En('l2') + .3 ? [-120, -40] : [-14, 10] });
  const waiter = x < 1400 ? WAITER({ x, y: 1760 + bob, s: .7, t, talk: w, mood: wMood, blink: bW(t), look: [-.7, 0], flip: v > 150, lean, sweat: trips(t) >= 2, armL: running ? [40 * Math.sin(t * 22), 30] : [-20, 70], armR: running ? [-40 * Math.sin(t * 22), -30] : [22, -60] }) : '';
  const lines = running ? Array.from({ length: 6 }, (_, i) => `<line x1="${f2(x - Math.sign(v) * (160 + i * 30))}" y1="${1100 + i * 90}" x2="${f2(x - Math.sign(v) * (360 + i * 50))}" y2="${1100 + i * 90}" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".5"/>`).join('') : '';
  return room(t) + guest + tableFG(t) + lines + waiter;
}
function tripChip(t) {
  const n = trips(t); if (n === 0) return '';
  const at = [0, S('l3') + .3, S('l6') + .25, S('l7') - .3][n];
  const k = 1 + .25 * (1 - E.out(seg(t, at, at + .3)));
  return `<g transform="translate(830 330) rotate(4) scale(${f2(k)})"><rect x="-190" y="-62" width="380" height="124" rx="24" fill="#0d0a12"/><text x="0" y="24" font-family="Archivo Black" font-size="66" fill="${n >= 3 ? '#ff5d6c' : '#ffd84d'}" text-anchor="middle">TRIP ${n}</text></g>`;
}
function live(t) {
  const z = .84 + .03 * Math.sin(t * .3) + (t > S('l8') - .2 ? .14 * E.io(seg(t, S('l8') - .2, S('l8') + .4)) : 0);
  const cx = t > S('l8') - .2 ? lerp(640, 520, E.io(seg(t, S('l8') - .2, S('l8') + .4))) : 640;
  const [sx, sy] = shake(t, S('l7') - .3, 20);
  let s = `<g transform="translate(${f2(sx)} ${f2(sy)}) ${camT(cx, 1150, z)}">${scene(t)}</g>`;
  s += banner('COUNT THE TRIPS', 600, sp(t, -.25, .4) * (1 - seg(t, S('l2') - .3, S('l2'))), { size: 70 });
  s += tripChip(t);
  if (t > S('l4') + .2 && t < S('l5')) s += sticker('MAYBE?!', 330, 560, sp(t, S('l4') + .2, .3), { bg: '#ffd84d', rot: -5 });
  if (t > S('l8') + .9) s += sticker('TABLE LOST', 540, 560, sp(t, S('l8') + .9, .35), { bg: '#e84a5f', fg: '#fff', rot: -4 });
  return s;
}
function shotF(t) {
  const bg = `<g transform="${camT(520, 1150, .98)}">${scene(T_F - .01)}</g>`;
  return verdict(t, T_F, '2 QUESTIONS. 3 TRIPS.', 'NO DESSERT SOLD.', bg);
}
function frame(t) {
  let s;
  if (t < T_F) s = live(t);
  else if (t < T_G) s = shotF(t);
  else s = endLead(t, { T0: T_G, spreadAt: S('l10') + .9, boxAt: En('l10') - 1.7, main: ['menu', 'Menu + ingredients'], left: ['coffee', 'Café'], right: ['clinic', 'Booking'] });
  return finish(t, s, { liveEnd: T_F, capEnd: T_G, cuts: [T_F], accent: ['nuts', 'trips', 'check!', 'maybe.', 'three.', 'bill,', 'ingredient.'], endNoCap: ['l10'] });
}
