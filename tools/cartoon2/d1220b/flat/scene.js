// Flat: "spacious" listing -> the door hits the bed, the kitchen is a kettle, he touches both walls. "We call that cozy."
const T_B = S('l3') - .45;   // door opens inside
const T_C = S('l5') - .2;    // kitchen
const T_D = S('l7') - .2;    // both walls
const T_F = En('l8') + .3;   // verdict
const T_G = S('l9') + 1.1;   // ending
const ALI = o => person({ body: 'slim', skin: '#e0b08a', top: '#3fae7a', topD: '#2f8a5f', hair: 'quiff', hairC: '#3a2414', legs: '#3a3550', seed: 4, ...o });
const AGENT = o => person({ body: 'slim', skin: '#c98e68', top: '#ffffff', blazer: '#24305e', tie: '#e84a5f', hair: 'short', hairC: '#111111', legs: '#24305e', seed: 6, ...o });
const bA = t => blinkAt(t, .7), bG = t => blinkAt(t, 2.2);

function corridor(t) {
  return `<rect x="-400" y="-300" width="1880" height="2600" fill="${lin([[0, '#efe8dc'], [1, '#ddd2c0']])}"/>
   ${Array.from({ length: 4 }, (_, i) => `<rect x="${-200 + i * 450}" y="180" width="180" height="50" rx="20" fill="#fff" filter="${glowF(14, '#fff', .8)}"/>`).join('')}
   <rect x="380" y="560" width="330" height="930" rx="10" fill="#4a3426"/><rect x="400" y="580" width="290" height="910" rx="6" fill="#6b4a34"/>
   <rect x="470" y="630" width="150" height="60" rx="8" fill="#d9b25a"/><text x="545" y="672" font-family="Archivo Black" font-size="36" fill="#4a3420" text-anchor="middle">808</text>
   <circle cx="665" cy="1060" r="20" fill="#d9b25a"/>
   <rect x="-400" y="1490" width="1880" height="900" fill="${lin([[0, '#a68a6a'], [1, '#86694c']])}"/><rect x="-400" y="1490" width="1880" height="20" fill="#c9b08a"/>`;
}
function listing(k) {   // the dream listing card
  if (k <= 0) return '';
  return `<g transform="translate(540 470) rotate(-3) scale(${f2(k)})"><rect x="-330" y="-230" width="660" height="460" rx="30" fill="#fff" filter="${shadowF(14, 20, .4)}"/>
   <g clip-path="${clip('<rect x="-310" y="-210" width="620" height="290" rx="20"/>')}"><rect x="-310" y="-210" width="620" height="290" fill="${lin([[0, '#bfe4ff'], [1, '#e9f6ff']])}"/>
    <rect x="-310" y="-10" width="620" height="90" fill="#e7dccb"/><rect x="-200" y="-120" width="300" height="120" rx="30" fill="#c9b8a0"/><rect x="140" y="-180" width="150" height="170" fill="#7fc6ff"/>
    <path d="M-310 80 L-150 -40 L150 -40 L310 80Z" fill="#000" opacity=".06"/><text x="250" y="60" font-family="Inter" font-weight="800" font-size="22" fill="#fff">0.5x</text></g>
   <text x="-300" y="130" font-family="Inter" font-weight="800" font-size="38" fill="#111">Spacious 1BR. Sea view.</text>
   <text x="-300" y="185" font-family="Inter" font-weight="800" font-size="34" fill="#2fbf71">AED 95,000 / year</text></g>`;
}
function room(t, squeeze = 0) {   // the tiny flat. walls at wl / wr
  const wl = lerp(150, 330, squeeze), wr = lerp(930, 750, squeeze);
  return `<rect x="-400" y="-300" width="1880" height="2600" fill="#2a2430"/>
   <rect x="${f2(wl)}" y="300" width="${f2(wr - wl)}" height="1300" fill="${lin([[0, '#f1e6d6'], [1, '#e4d4bd']])}"/>
   <rect x="${f2(wl + (wr - wl) / 2 - 90)}" y="420" width="180" height="150" rx="8" fill="#fff" stroke="#c9b9a0" stroke-width="8"/>
   <rect x="${f2(wl + (wr - wl) / 2 - 78)}" y="432" width="156" height="126" fill="${lin([[0, '#7fc6ff'], [1, '#2b7cff']])}"/><path d="M${f2(wl + (wr - wl) / 2 - 78)} 520 q40 -20 78 0 t78 0 L${f2(wl + (wr - wl) / 2 + 78)} 558 L${f2(wl + (wr - wl) / 2 - 78)} 558Z" fill="#1f5fcc"/>
   <text x="${f2(wl + (wr - wl) / 2)}" y="600" font-family="Inter" font-weight="800" font-size="20" fill="#8a7a6a" text-anchor="middle">(poster)</text>
   <rect x="${f2(wl)}" y="1600" width="${f2(wr - wl)}" height="700" fill="${lin([[0, '#b89a74'], [1, '#9a7c58']])}"/>
   <rect x="${f2(wl - 40)}" y="300" width="40" height="2000" fill="#cbbba4"/><rect x="${f2(wr)}" y="300" width="40" height="2000" fill="#cbbba4"/>`;
}
function bed(x, y, w) {
  return `<g transform="translate(${x} ${y})"><rect x="${-w / 2}" y="-160" width="${w}" height="200" rx="20" fill="#f7f4ef"/><rect x="${-w / 2}" y="-60" width="${w}" height="100" rx="16" fill="#7c5cff"/>
   <rect x="${-w / 2 + 20}" y="-150" width="180" height="80" rx="30" fill="#fff" stroke="#ddd" stroke-width="4"/><rect x="${-w / 2}" y="40" width="${w}" height="40" fill="#6b4a34"/>
   <rect x="${-w / 2 - 20}" y="-300" width="30" height="380" rx="10" fill="#6b4a34"/></g>`;
}
function kitchen(x, y) {   // kettle + hotplate + mini fridge
  return `<g transform="translate(${x} ${y})"><rect x="-90" y="-200" width="180" height="200" rx="16" fill="#e9eef3" stroke="#bfc8d2" stroke-width="5"/><rect x="-70" y="-120" width="10" height="60" rx="5" fill="#9aa6b2"/>
   <rect x="-80" y="-250" width="160" height="50" rx="10" fill="#2a2a33"/><circle cx="-35" cy="-225" r="16" fill="#e84a5f"/><circle cx="35" cy="-225" r="16" fill="#555"/>
   <g transform="translate(0 -300)"><path d="M-45 50 L-35 -30 Q0 -50 35 -30 L45 50Z" fill="#ff8a3d"/><path d="M35 -20 q40 10 30 50" stroke="#ff8a3d" stroke-width="12" fill="none"/><rect x="-14" y="-50" width="28" height="16" rx="6" fill="#333"/></g></g>`;
}
function doorLeaf(x, y, ang) {   // door seen from inside, swinging (ang 0 closed .. 1 open)
  const w = 300 * Math.cos(ang * 1.2);
  return `<g transform="translate(${x} ${y})"><path d="M0 -900 L${f2(w)} ${f2(-900 + 60 * ang)} L${f2(w)} ${f2(-20 - 30 * ang)} L0 0Z" fill="#6b4a34" stroke="#4a3426" stroke-width="8"/>
   <circle cx="${f2(w * .85)}" cy="-440" r="16" fill="#d9b25a"/></g>`;
}
function shotA(t) {   // corridor: the listing, the agent
  const g = env('agent', t), z = 1.05 + .06 * seg(t, 0, T_B);
  return `<g transform="${camT(540, 1080, z)}">${corridor(t)}
    ${AGENT({ x: 250, y: 1780, s: .72, t, talk: g, mood: 'happy', blink: bG(t), look: [.6, 0], headRot: -3, armR: [-150, -30], prop: (A, B) => `<g transform="translate(${f2(B.hx)} ${f2(B.hy - 20)})"><circle r="22" fill="none" stroke="#d9b25a" stroke-width="8"/><rect x="-6" y="14" width="12" height="44" fill="#d9b25a"/></g>` })}
    ${ALI({ x: 830, y: 1800, s: .72, t, talk: 0, mood: 'happy', blink: bA(t), look: [-.6, 0], headRot: 3 })}</g>
   ${listing(sp(t, .3, .45) * (1 - seg(t, S('l2') - .3, S('l2'))))}
   ${banner('WAIT TILL HE OPENS THE DOOR', 1150, sp(t, .15, .4), { size: 50 })}
   ${t > S('l2') ? sticker('VERY SPACIOUS', 540, 470, sp(t, S('l2') + .2, .35), { bg: '#ffd84d', rot: -3 }) : ''}`;
}
function shotB(t) {   // inside: the door hits the bed
  const a = t - T_B, x = env('ali', t), g = env('agent', t);
  const ang = Math.min(E.out(seg(t, T_B + .1, T_B + .4)), .55) - (t > T_B + .4 && t < T_B + .55 ? .08 * Math.sin((t - T_B - .4) * 40) : 0);
  const [sx, sy] = shake(t, T_B + .35, 26, .35);
  const z = 1.15 + .05 * seg(t, T_B, T_C);
  const agentIn = t > S('l4') - .2;
  return `<g transform="translate(${f2(sx)} ${f2(sy)})"><g transform="${camT(540, 1300, z)}">${room(t)}
    ${bed(600, 1640, 700)}
    ${agentIn ? AGENT({ x: 200, y: 1700, s: .6, t, talk: g, mood: 'happy', blink: bG(t), look: [.7, 0], headRot: -6, armR: [-170, -40] }) : ''}
    ${doorLeaf(150, 1640, ang)}
    ${ALI({ x: 330, y: 1720, s: .62, t, talk: x, mood: 'shock', blink: 0, look: [.6, .2], headRot: 6 })}</g></g>
   ${t > T_B + .35 ? sticker('BONK', 720, 900, sp(t, T_B + .35, .3), { bg: '#fff', rot: 8, size: 70 }) : ''}
   ${agentIn ? sticker('BED INCLUDED!', 540, 340, sp(t, S('l4') + .3, .35), { bg: '#7c5cff', fg: '#fff', rot: -3 }) : ''}`;
}
function shotC(t) {   // the kitchen
  const x = env('ali', t), g = env('agent', t);
  const k = E.io(seg(t, T_C, T_C + .5)), z = lerp(1.25, 1.4, k);
  const reveal = t > S('l6') + .3;
  const arrow = reveal ? `<g transform="translate(830 820) scale(${f2(sp(t, S('l6') + .3, .35))})"><rect x="-150" y="-50" width="300" height="100" rx="24" fill="#ffd84d" stroke="#0d0a12" stroke-width="6"/><text x="0" y="18" font-family="Archivo Black" font-size="48" fill="#0d0a12" text-anchor="middle">KITCHEN</text><path d="M-40 60 L0 140 L40 60Z" fill="#ffd84d" stroke="#0d0a12" stroke-width="6"/></g>` : '';
  return `<g transform="${camT(600, 1250, z)}">${room(t)}${bed(560, 1620, 760)}
    ${kitchen(760, 1500)}
    ${ALI({ x: 500, y: 1560, s: .62, t, talk: x, mood: reveal ? 'shock' : 'nervous', blink: bA(t), look: reveal ? [.8, .4] : [-.3, -.2], headRot: 4 })}</g>
   ${arrow}
   ${pipCall(t, S('l6') - .2, T_D, AGENT({ x: 0, y: 930, s: .85, t, talk: g, mood: 'happy', blink: bG(t), look: [.3, 0] }), 'AGENT', { x: 820, y: 470, bg: '#e6e9ff', bg2: '#b9c2ff', col: '#24305e' })}`;
}
function shotD(t) {   // touches both walls
  const x = env('ali', t), g = env('agent', t);
  const sq = E.io(seg(t, S('l7') + .1, S('l7') + .7));
  const arms = { armL: [lerp(14, -95, sq), lerp(-10, -5, sq)], armR: [lerp(-14, 95, sq), lerp(10, 5, sq)] };
  const [sx, sy] = shake(t, S('l7') + .7, 16, .3);
  return `<g transform="translate(${f2(sx)} ${f2(sy)})"><g transform="${camT(540, 1150, 1.2)}">${room(t, sq)}
    ${ALI({ x: 540, y: 1700, s: .66, t, talk: x, mood: sq > .9 ? 'sad' : 'nervous', blink: bA(t), look: [0, -.1], ...arms })}</g></g>
   ${pipCall(t, S('l8') - .2, T_F, AGENT({ x: 0, y: 930, s: .85, t, talk: g, mood: 'smug', blink: bG(t), look: [.3, 0] }), 'AGENT', { x: 820, y: 470, bg: '#e6e9ff', bg2: '#b9c2ff', col: '#24305e' })}
   ${t > S('l8') + .4 ? sticker('"COZY"', 300, 440, sp(t, S('l8') + .4, .35), { bg: '#ff5d8f', fg: '#fff', rot: 4, size: 64 }) : ''}`;
}
function shotF(t) {
  const bg = `<g transform="${camT(540, 1150, 1.2)}">${room(T_F, 1)}${ALI({ x: 540, y: 1700, s: .66, t: T_F, talk: 0, mood: 'sad', blink: 0, look: [0, -.1], armL: [-95, -5], armR: [95, 5] })}</g>`;
  return verdict(t, T_F, 'LISTING: SPACIOUS.', 'REALITY: COZY.', bg);
}
function frame(t) {
  let s;
  if (t < T_B) s = shotA(t);
  else if (t < T_C) s = shotB(t);
  else if (t < T_D) s = shotC(t);
  else if (t < T_F) s = shotD(t);
  else if (t < T_G) s = shotF(t);
  else s = endLead(t, { T0: T_G, spreadAt: S('l10') + .4, boxAt: En('l10') - 1.6, main: ['tour', '360 tour'], left: ['estate', '3D tower'], right: ['clinic', 'Booking'] });
  return finish(t, s, { liveEnd: T_F, capEnd: T_G, cuts: [T_B, T_C, T_D], accent: ['spacious', 'door', 'bed', 'kitchen', 'walls', 'cozy', 'standing'], endNoCap: ['l10'] });
}
