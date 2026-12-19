// Hotel: paid extra for sea view -> opens curtains -> a wall -> lean left to see a sliver
const L = {}; TL.lines.forEach(l => L[l.id] = l);
const TOTAL = TL.total;
const S = id => L[id].start, En = id => L[id].end;
const env = envK;
const T_B = S('l4') - .3;           // room, curtains closed
const T_C = S('l5') - .45;          // curtains open: wall
const T_D = S('l6') - .2;           // balcony lean
const T_F = En('l7') + .3;          // verdict
const T_G = S('l8') + 1.25;         // ending
const OPEN = S('l5') - .45;

const GUEST = o => person({ body: 'slim', skin: '#f0c7a3', top: '#ff9f43', topD: '#e0782a', hair: 'short', hairC: '#6b3e22', sleeve: 'short', legs: '#3e6ea8', seed: 3, ...o });
const CLERK = o => person({ body: 'slim', skin: '#c98a5e', top: '#2b2f3f', hair: 'quiff', hairC: '#1b120e', tie: '#c2263f', collar: '#ffffff', mustache: true, seed: 5, ...o });
const bG = t => blinkAt(t, .9), bC = t => blinkAt(t, 2.2);

function suitcase(x, y, s = 1) { return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-110" y="-260" width="220" height="250" rx="30" fill="#e84a5f"/><rect x="-110" y="-260" width="220" height="250" rx="30" fill="none" stroke="#b8323f" stroke-width="10"/><path d="M-50 -260 L-50 -320 L50 -320 L50 -260" stroke="#2a2a38" stroke-width="16" fill="none"/><rect x="-70" y="-200" width="140" height="60" rx="10" fill="#ffd84d"/><text x="0" y="-158" font-family="Archivo Black" font-size="30" text-anchor="middle" fill="#0d0a12">SEA!</text><circle cx="-70" cy="0" r="16" fill="#2a2a38"/><circle cx="70" cy="0" r="16" fill="#2a2a38"/></g>`; }
function seaPic(x, y, w, h, t) {
  return `<g transform="translate(${x} ${y})"><rect x="${-w / 2 - 14}" y="${-h / 2 - 14}" width="${w + 28}" height="${h + 28}" rx="8" fill="#d9a441"/>
   <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="${lin([[0, '#7fd1ff'], [.55, '#c9ecff'], [.56, '#1f8fd6'], [1, '#0f5c9c']])}"/>
   <circle cx="${w * .25}" cy="${-h * .2}" r="${h * .12}" fill="#fff2b3"/>
   ${[0, 1, 2].map(i => `<path d="M${-w / 2} ${f2(h * (.12 + i * .12))} q${w / 8} -12 ${w / 4} 0 t${w / 4} 0 t${w / 4} 0 t${w / 4} 0" stroke="#fff" stroke-width="5" fill="none" opacity=".6" transform="translate(${f2(Math.sin(t * 2 + i) * 10)} 0)"/>`).join('')}</g>`;
}
function lobby(t, dim = 0) {
  return `<rect x="-400" y="-300" width="1880" height="2600" fill="${lin([[0, '#f3e6cf'], [1, '#e6d2b0']])}"/>
   ${Array.from({ length: 10 }, (_, i) => `<rect x="${-400 + i * 200}" y="-300" width="12" height="1500" fill="#dcc59e"/>`).join('')}
   <text x="540" y="300" font-family="DM Serif" font-size="92" fill="#8a6a3a" text-anchor="middle">Hotel Azure</text>
   <text x="540" y="360" font-family="Inter" font-weight="800" font-size="30" fill="#b0905a" text-anchor="middle" letter-spacing="10">★ ★ ★ ★</text>
   ${seaPic(300, 640, 360, 240, t)}<rect x="210" y="790" width="180" height="44" rx="8" fill="#0d0a12"/><text x="300" y="822" font-family="Archivo Black" font-size="26" fill="#ffd84d" text-anchor="middle">SEA VIEW ROOMS</text>
   <rect x="700" y="500" width="300" height="300" rx="16" fill="#6b4630"/>${Array.from({ length: 12 }, (_, i) => `<circle cx="${740 + (i % 4) * 72}" cy="${550 + Math.floor(i / 4) * 90}" r="10" fill="#d9a441"/><rect x="${734 + (i % 4) * 72}" y="${560 + Math.floor(i / 4) * 90}" width="12" height="30" rx="4" fill="#d9a441"/>`).join('')}
   <rect x="-400" y="1480" width="1880" height="900" fill="${lin([[0, '#efe6da'], [1, '#d7c7b3']])}"/>${Array.from({ length: 10 }, (_, i) => `<path d="M${-400 + i * 220} 1480 L${-700 + i * 300} 2400" stroke="#cdbba3" stroke-width="5"/>`).join('')}
   ${dim ? `<rect x="-400" y="-300" width="1880" height="2600" fill="#1c2236" opacity="${f2(.55 * dim)}"/>` : ''}`;
}
function desk(t) {
  return `<rect x="420" y="1180" width="760" height="320" rx="20" fill="#f7f2ea"/><rect x="420" y="1180" width="760" height="50" rx="16" fill="#3a2a20"/>
   ${Array.from({ length: 5 }, (_, i) => `<path d="M${470 + i * 150} 1240 q40 120 -10 250" stroke="#e2d8c8" stroke-width="6" fill="none"/>`).join('')}
   <circle cx="560" cy="1168" r="22" fill="#d9a441"/><rect x="530" y="1168" width="60" height="12" rx="4" fill="#b88a2e"/>`;
}
function room(t, open, dim = 0) {   // open 0..1 curtains
  const cw = lerp(320, 40, open);
  const brick = open > 0 ? `<rect x="200" y="300" width="680" height="820" fill="#b5532f"/>${Array.from({ length: 22 }, (_, r) => Array.from({ length: 8 }, (_, c) => `<rect x="${200 + c * 90 + (r % 2 ? 45 : 0) - 45}" y="${300 + r * 38}" width="84" height="32" rx="3" fill="${['#c9653b', '#b85a33', '#d0703f'][(r * 3 + c) % 3]}"/>`).join('')).join('')}<rect x="200" y="300" width="680" height="820" fill="${lin([[0, '#000', .25], [.5, '#000', 0], [1, '#000', .3]], 0, 0, 1, 0)}"/>` : '';
  return `<rect x="-400" y="-300" width="1880" height="2600" fill="${lin([[0, '#f1e3d3'], [1, '#e4cfb6']])}"/>
   <rect x="170" y="270" width="740" height="880" rx="12" fill="#fff"/>
   <g clip-path="${clip('<rect x="200" y="300" width="680" height="820"/>')}">${open > 0 ? brick : `<rect x="200" y="300" width="680" height="820" fill="#fff6d8"/>`}</g>
   <rect x="534" y="300" width="12" height="820" fill="#fff"/><rect x="200" y="700" width="680" height="12" fill="#fff"/>
   <rect x="150" y="250" width="780" height="30" rx="10" fill="#8a6a3a"/>
   <path d="M200 280 L${200 + cw} 280 L${200 + cw - 20} 1160 L180 1160Z" fill="#2f8a86"/><path d="M880 280 L${880 - cw} 280 L${880 - cw + 20} 1160 L900 1160Z" fill="#2f8a86"/>
   ${Array.from({ length: 5 }, (_, i) => `<path d="M${200 + (i + .5) * cw / 5} 290 L${195 + (i + .5) * cw / 5} 1150" stroke="#26706d" stroke-width="10"/><path d="M${880 - (i + .5) * cw / 5} 290 L${885 - (i + .5) * cw / 5} 1150" stroke="#26706d" stroke-width="10"/>`).join('')}
   ${open < .05 ? `<rect x="${200 + cw - 6}" y="300" width="${f2(680 - 2 * cw + 12)}" height="820" fill="#fff8c9" opacity="${f2(.6 + .3 * Math.sin(t * 8))}" filter="${blurF(10)}"/>` : ''}
   <rect x="-400" y="1480" width="1880" height="900" fill="${lin([[0, '#b7895f'], [1, '#8a6240']])}"/>
   <rect x="-300" y="1260" width="520" height="260" rx="40" fill="#fbf7f0"/><rect x="-300" y="1200" width="200" height="120" rx="40" fill="#fff"/>
   ${dim ? `<rect x="-400" y="-300" width="1880" height="2600" fill="#1c2236" opacity="${f2(.55 * dim)}"/>` : ''}`;
}
function balcony(t) {   // wide exterior; the sea is only visible far to the left
  return `<rect x="-1400" y="-300" width="3600" height="2600" fill="${lin([[0, '#7fc8ff'], [1, '#d6efff']])}"/>
   <rect x="-1400" y="1000" width="1100" height="200" fill="#1f8fd6"/>${[0, 1].map(i => `<path d="M-1400 ${1040 + i * 60} q60 -12 120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0" stroke="#fff" stroke-width="6" fill="none" opacity=".6" transform="translate(${f2(Math.sin(t * 2 + i) * 20)} 0)"/>`).join('')}
   <path d="M-1400 1200 L-300 1200 L-300 2300 L-1400 2300Z" fill="#f2d49b"/>
   ${[0, 1, 2].map(i => { const a = (t * .8 + i / 3) % 1; return `<path d="M${-700 + i * 120} ${1010 + i * 30} l12 -12 l12 12 l-12 12z" fill="#fff" opacity="${f2(Math.sin(a * Math.PI))}"/>`; }).join('')}
   <rect x="-330" y="-300" width="1500" height="2600" fill="#b5532f"/>
   ${Array.from({ length: 60 }, (_, r) => Array.from({ length: 18 }, (_, c) => `<rect x="${-330 + c * 90 + (r % 2 ? 45 : 0) - 45}" y="${-300 + r * 44}" width="84" height="38" rx="3" fill="${['#c9653b', '#b85a33', '#d0703f'][(r * 3 + c) % 3]}"/>`).join('')).join('')}
   <rect x="-330" y="-300" width="60" height="2600" fill="#8f3f22"/>
   <rect x="-400" y="1620" width="1880" height="800" fill="#efe6da"/>
   <rect x="-400" y="1600" width="1880" height="30" fill="#cfc2b0"/>
   ${Array.from({ length: 24 }, (_, i) => `<rect x="${-400 + i * 80}" y="1300" width="14" height="320" fill="#6b6f7a"/>`).join('')}<rect x="-400" y="1290" width="1880" height="24" rx="10" fill="#6b6f7a"/>`;
}

function shotA(t) {   // lobby
  const g = env('guest', t), c = env('clerk', t);
  const z = 1.05 + .08 * E.io(seg(t, 0, T_B)), cx = 560 + 40 * seg(t, 0, T_B), cy = 1050;
  const gst = GUEST({ x: 260, y: 1800, s: .76, t, talk: g, mood: 'happy', blink: bG(t), look: [.6, 0], headRot: 3, armL: [-20, 40], armR: [40, -60] });
  const clk = CLERK({ x: 820, y: 1500, s: .7, t, talk: c, mood: t > S('l3') ? 'smug' : 'happy', blink: bC(t), look: [-.6, 0], headRot: -3, armL: [10, -20], armR: t > S('l3') + .3 ? [-120, -40] : [-10, 20] });
  return `<g transform="${camT(cx, cy, z)}">${lobby(t)}${clk}${desk(t)}${suitcase(60, 1800, .9)}${gst}</g>
   ${banner('WAIT FOR THE CURTAINS', 560, sp(t, .2, .4) * (1 - seg(t, S('l2') - .3, S('l2'))), { size: 60 })}
   ${t > S('l3') + .6 ? sticker('FULL SEA VIEW', 540, 330, sp(t, S('l3') + .6, .35), { bg: '#2bd9ff', rot: 3 }) : ''}
   ${t > S('l1') + 1.1 && t < S('l2') ? sticker('PAID EXTRA', 540, 330, sp(t, S('l1') + 1.1, .35), { rot: -5 }) : ''}`;
}
function shotB(t) {   // room: curtains, drumroll, open, wall
  const open = E.out(seg(t, OPEN, OPEN + .35));
  const g = env('guest', t);
  const z = open > 0 ? lerp(1.15, 1.0, E.io(seg(t, OPEN, OPEN + .6))) : 1.0 + .1 * seg(t, T_B, OPEN);
  const [sx, sy] = shake(t, OPEN + .05, 18, .3);
  const mood = open > 0 ? (t > S('l5') - .1 ? 'annoyed' : 'shock') : 'happy';
  const gst = GUEST({ x: 540, y: 1840, s: .74, t, talk: g, mood, blink: mood === 'annoyed' ? 0 : bG(t), look: open > 0 ? [0, 0] : [0, -.6], headRot: 0, armL: open > 0 ? [10, -10] : [-150, -20], armR: open > 0 ? [-10, 10] : [150, 20] });
  return `<g transform="translate(${f2(sx)} ${f2(sy)})"><g transform="${camT(540, 1000, z)}">${room(t, open)}${gst}</g></g>
   ${open > 0 ? sticker('SEA VIEW', 540, 330, sp(t, OPEN + .5, .35), { bg: '#2bd9ff', rot: -4 }) + (t > S('l5') + .4 ? `<line x1="330" y1="320" x2="750" y2="335" stroke="#e84a5f" stroke-width="16" stroke-linecap="round" opacity="${f2(sp(t, S('l5') + .4, .2))}"/>` : '') : ''}
   ${open <= 0 ? chip(t, T_B + .2, '3... 2... 1...', 540, 330) : ''}`;
}
function shotD(t) {   // balcony: lean left until a sliver of sea shows
  const g = env('guest', t), c = env('clerk', t);
  const lean = E.io(seg(t, S('l6') + .3, S('l7') - .1));
  const pan = E.io(seg(t, S('l7') - .3, S('l7') + .6));
  const z = lerp(1.0, .78, pan), cx = lerp(540, 120, pan), cy = 1050;
  const gst = GUEST({ x: 520 - 120 * lean, y: 1880, s: .7, t, talk: g, mood: t > S('l7') ? 'happy' : 'nervous', blink: bG(t), look: [-.9, 0], lean: -22 * lean, headRot: -8 * lean, armL: [-150, -20], armR: [-60, -20] });
  const clk = CLERK({ x: 900 + 60 * (1 - sp(t, T_D, .4)), y: 1880, s: .7, t, talk: c, mood: 'happy', blink: bC(t), look: [-.9, 0], armL: [-120, -10], armR: [-20, 20], flip: false });
  return `<g transform="${camT(cx, cy, z)}">${balcony(t)}${clk}${gst}</g>
   ${t > S('l7') + .3 ? sticker('*IF YOU LEAN', 540, 330, sp(t, S('l7') + .3, .35), { bg: '#ffd84d', rot: 4 }) : ''}
   ${pan > .5 ? `<g transform="translate(170 640)" opacity="${f2(sp(t, S('l7') + .1, .3))}"><path d="M0 0 L-40 110" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M-72 70 L-42 116 L-6 82" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/><text x="40" y="-24" font-family="Archivo Black" font-size="50" fill="#fff" stroke="#0d0a12" stroke-width="9" paint-order="stroke" text-anchor="middle">THE SEA</text></g>` : ''}`;
}
function shotF(t) {
  const bg = `<g transform="${camT(540, 1000, 1.25)}">${room(T_D, 1)}${GUEST({ x: 540, y: 1840, s: .74, t: T_D, talk: 0, mood: 'annoyed', blink: 0, look: [0, 0], armL: [10, -10], armR: [-10, 10] })}</g>`;
  return verdict(t, T_F, 'PAID FOR THE SEA.', 'GOT A WALL.', bg);
}
function frame(t) {
  let s;
  if (t < T_B) s = shotA(t);
  else if (t < T_D) s = shotB(t);
  else if (t < T_F) s = shotD(t);
  else if (t < T_G) s = shotF(t);
  else s = endLead(t, { T0: T_G, spreadAt: S('l9') + 1.0, boxAt: En('l9') - 1.7, main: ['hotel', 'Hotel view'], left: ['coffee', 'Café'], right: ['clinic', 'Booking'] });
  return finish(t, s, { liveEnd: T_F, capEnd: T_G, cuts: [T_B, T_D], accent: ['sea', 'wall', 'curtains', 'left', 'view', 'more'], endNoCap: ['l9'] });
}
