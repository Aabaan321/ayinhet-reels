// Interior: she asks to see her room before it's built; designer 1 sends a mood board of beige squares, designer 2 sends a link where she switches styles. Hired.
const L = {}; TL.lines.forEach(l => L[l.id] = l);
const TOTAL = TL.total;
const S = id => L[id].start, En = id => L[id].end;
const env = envK;
const T_B = S('l3') - .25;          // phone: mood board
const T_C = S('l6') - .25;          // the other designer's link (real demo)
const T_F = S('l8') - .2;           // verdict
const T_G = S('l9') - .25;          // ending
const CLIENT = o => person({ body: 'slim', skin: '#a8714f', top: '#2fb39b', hair: 'long', hairC: '#1b120e', lashes: true, earrings: true, necklace: true, seed: 4, ...o });
const DES = o => person({ body: 'slim', skin: '#f0c7a3', top: '#1d1d24', hair: 'quiff', hairC: '#c46a2a', glasses: true, beard: true, seed: 8, collar: '#ffffff', ...o });
const bC = t => blinkAt(t, 1.4), bD = t => blinkAt(t, .2);

function emptyFlat(t) {
  return `<rect x="-400" y="-300" width="1880" height="2600" fill="${lin([[0, '#f1ece4'], [1, '#e2dacd']])}"/>
   <rect x="620" y="330" width="420" height="640" rx="10" fill="#d8e9f5" stroke="#c9bfae" stroke-width="18"/><rect x="820" y="330" width="16" height="640" fill="#c9bfae"/>
   <rect x="640" y="760" width="380" height="200" fill="#b9d6e8"/>${[[660, 640, 80, 330], [760, 700, 60, 270], [840, 600, 90, 370], [950, 680, 70, 290]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#a9c4d8"/>`).join('')}
   <line x1="300" y1="-200" x2="300" y2="300" stroke="#555" stroke-width="4"/><circle cx="300" cy="320" r="26" fill="#fff8d6"/><ellipse cx="300" cy="420" rx="260" ry="260" fill="${rad([[0, '#fff3c4', .35], [1, '#fff3c4', 0]])}"/>
   <rect x="-400" y="1440" width="1880" height="900" fill="${lin([[0, '#cdb79a'], [1, '#a88e6c']])}"/>
   <g transform="translate(160 1440)"><rect x="-110" y="-180" width="220" height="180" fill="#c69a63"/><path d="M-110 -180 L0 -150 L110 -180" stroke="#a87c48" stroke-width="6" fill="none"/><rect x="-30" y="-130" width="60" height="40" fill="#fff" opacity=".6"/></g>
   <g transform="translate(330 1440)"><rect x="-80" y="-120" width="160" height="120" fill="#b88a55"/></g>
   <g transform="translate(980 1440) rotate(-20)"><rect x="-10" y="-200" width="20" height="200" fill="#777"/><rect x="-70" y="-250" width="140" height="60" rx="20" fill="#f2c14e"/></g>`;
}
function bigPhone(t, content, o = {}) {
  const pw = 600, ph = 1200, sc = o.s || .9;
  const scr = clip(`<rect x="0" y="0" width="600" height="1200" rx="44"/>`);
  return `<g transform="translate(${o.x || 540} ${o.y || 860}) scale(${f2(sc)}) rotate(${f2(o.rot || 0)})">
   <rect x="${-pw / 2 - 18}" y="${-ph / 2 - 18}" width="${pw + 36}" height="${ph + 36}" rx="70" fill="#0e0e14" filter="${shadowF(30, 40, .55)}"/>
   <g transform="translate(${-pw / 2} ${-ph / 2})"><g clip-path="${scr}">${content}</g></g>
   <rect x="-70" y="${-ph / 2 + 8}" width="140" height="34" rx="17" fill="#0e0e14"/></g>`;
}
function moodBoard(t) {
  const k = sp(t, S('l3') + .5, .4);
  const sq = ['#e9e0d2', '#ddd2c0', '#e4dccd', '#d6cab6'];
  return `<rect width="600" height="1200" fill="#525659"/>
   <rect width="600" height="110" fill="#323639"/><text x="40" y="70" font-family="Inter" font-weight="600" font-size="30" fill="#fff">moodboard_FINAL_v2.pdf</text>
   <g transform="translate(300 620) scale(${f2(k)})"><rect x="-250" y="-380" width="500" height="760" fill="#fff"/>
    <text x="0" y="-300" font-family="DM Serif" font-size="44" fill="#333" text-anchor="middle">Living room</text>
    ${sq.map((c, i) => `<rect x="${-200 + (i % 2) * 210}" y="${-240 + Math.floor(i / 2) * 270}" width="190" height="240" fill="${c}"/>`).join('')}
    <text x="0" y="330" font-family="Inter" font-weight="400" font-size="22" fill="#999" text-anchor="middle">Page 1 of 1</text></g>`;
}
function demoScreen(t) {   // real interior-design demo capture inside the phone
  return `<image href="${demoFrame('interior', (t - T_C) * 1.15 + .2)}" x="0" y="0" width="600" height="1200" preserveAspectRatio="xMidYMin slice"/>`;
}
function shotA(t) {   // empty flat, she asks
  const c = env('client', t);
  const z = 1.0 + .07 * seg(t, 0, T_B);
  return `<g transform="${camT(540, 1080, z)}">${emptyFlat(t)}
    ${CLIENT({ x: 480, y: 1760, s: .82, t, talk: c, mood: t > S('l2') ? 'happy' : 'neutral', blink: bC(t), look: [.3, .4], headRot: 3, prop: (A, B) => phoneProp(B.hx, B.hy - 60, 110, 190, 0, '#dfefff', 1) })}</g>
   ${banner('WATCH WHAT HE SENDS', 560, sp(t, -.25, .4) * (1 - seg(t, S('l2') - .3, S('l2'))), { size: 62 })}
   ${chip(t, .35, 'EMPTY FLAT', 820, 250, '#ffd84d')}`;
}
function shotB(t) {   // the mood board, then "just imagine it"
  const k = E.out(seg(t, T_B, T_B + .35));
  const c = env('client', t), d = env('designer', t);
  const imagine = t > S('l5') - .15;
  const react = `<g transform="translate(870 1380) scale(${f2(sp(t, T_B + .3, .4))})"><circle r="150" fill="#3c2c55" stroke="#fff" stroke-width="10"/>
     <g clip-path="${clip('<circle r="140"/>')}">${CLIENT({ x: 0, y: 830, s: .8, t, talk: c, mood: t > S('l4') - .1 ? 'annoyed' : 'happy', blink: bC(t), look: [-.3, .2] })}</g>
     <rect x="-90" y="120" width="180" height="56" rx="28" fill="#2fb39b"/><text x="0" y="160" font-family="Archivo Black" font-size="32" fill="#fff" text-anchor="middle">LAYLA</text></g>`;
  const des = `<g transform="translate(210 1380) scale(${f2(sp(t, T_B + .1, .4))})"><circle r="150" fill="#2a2a38" stroke="#fff" stroke-width="10"/>
     <g clip-path="${clip('<circle r="140"/>')}">${DES({ x: 0, y: 830, s: .8, t, talk: d, mood: 'happy', blink: bD(t), look: [.3, .2] })}</g>
     <rect x="-110" y="120" width="220" height="56" rx="28" fill="#e84a5f"/><text x="0" y="160" font-family="Archivo Black" font-size="28" fill="#fff" text-anchor="middle">DESIGNER</text></g>`;
  if (imagine) {   // full-screen designer doing jazz hands
    const z = lerp(1.25, 1.1, E.out(seg(t, S('l5') - .15, S('l5') + .5)));
    const jazz = Math.sin(t * 20) * 14;
    return `<rect width="1080" height="1920" fill="${rad([[0, '#ffe7b0'], [1, '#e6a95c']])}"/>
      ${Array.from({ length: 14 }, (_, i) => `<path d="M540 900 L${f2(540 + Math.cos(i / 14 * Math.PI * 2 + t) * 1400)} ${f2(900 + Math.sin(i / 14 * Math.PI * 2 + t) * 1400)} L${f2(540 + Math.cos((i + .5) / 14 * Math.PI * 2 + t) * 1400)} ${f2(900 + Math.sin((i + .5) / 14 * Math.PI * 2 + t) * 1400)}Z" fill="#fff" opacity=".18"/>`).join('')}
      <g transform="${camT(540, 1100, z)}">${DES({ x: 540, y: 1900, s: .85, t, talk: d, mood: 'happy', blink: bD(t), look: [0, .1], armL: [-130 + jazz, -150], armR: [130 - jazz, 150] })}</g>
      ${sticker('IMAGINE IT ✨', 540, 380, sp(t, S('l5'), .3), { bg: '#ffd84d', rot: -4 })}`;
  }
  return `<rect width="1080" height="1920" fill="${lin([[0, '#2a2350'], [1, '#43305e']])}"/>
   ${Array.from({ length: 9 }, (_, i) => `<circle cx="${(i * 233) % 1080}" cy="${(i * 397) % 1920}" r="${70 + (i % 3) * 40}" fill="${['#ffc57a', '#6c4cf5', '#2f8a86'][i % 3]}" opacity=".18" filter="${blurF(30)}"/>`).join('')}
   ${bigPhone(t, moodBoard(t), { s: lerp(1.05, .9, k), y: 830 })}${des}${react}
   ${t > S('l4') + .3 ? sticker('4 BEIGE SQUARES', 540, 260, sp(t, S('l4') + .3, .35), { bg: '#e84a5f', fg: '#fff', rot: -4 }) : chip(t, T_B + .1, 'DESIGNER 1', 830, 250, '#ff8a8a')}`;
}
function shotC(t) {   // the other designer's link: real demo, styles switching
  const k = E.out(seg(t, T_C, T_C + .35));
  const c = env('client', t);
  const hired = t > S('l7') + 1.3;
  const react = `<g transform="translate(870 1400) scale(${f2(sp(t, T_C + .3, .4))})"><circle r="150" fill="#3c2c55" stroke="#fff" stroke-width="10"/>
     <g clip-path="${clip('<circle r="140"/>')}">${CLIENT({ x: 0, y: 830, s: .8, t, talk: c, mood: hired ? 'smug' : 'shock', blink: bC(t), look: [-.3, .2] })}</g>
     <rect x="-90" y="120" width="180" height="56" rx="28" fill="#2fb39b"/><text x="0" y="160" font-family="Archivo Black" font-size="32" fill="#fff" text-anchor="middle">LAYLA</text></g>`;
  const stamp = hired ? (() => { const s2 = 1.6 - .6 * E.out(seg(t, S('l7') + 1.3, S('l7') + 1.55)); return `<g transform="translate(540 820) rotate(-12) scale(${f2(s2)})" opacity="${f2(clamp((t - S('l7') - 1.3) * 6))}"><rect x="-250" y="-90" width="500" height="180" rx="20" fill="none" stroke="#1f8a4c" stroke-width="16"/><text x="0" y="40" font-family="Archivo Black" font-size="120" fill="#1f8a4c" text-anchor="middle">HIRED</text></g>`; })() : '';
  return `<rect width="1080" height="1920" fill="${lin([[0, '#1d3a3a'], [1, '#2f5e57']])}"/>
   ${Array.from({ length: 9 }, (_, i) => `<circle cx="${(i * 233) % 1080}" cy="${(i * 397) % 1920}" r="${70 + (i % 3) * 40}" fill="${['#ffc57a', '#7dffb0', '#2bd9ff'][i % 3]}" opacity=".16" filter="${blurF(30)}"/>`).join('')}
   ${bigPhone(t, demoScreen(t), { s: lerp(1.05, .9, k), y: 830 })}${react}${stamp}
   ${chip(t, T_C + .1, 'DESIGNER 2', 830, 250, '#7dffb0')}
`;
}
function shotF(t) {
  const bg = `<g transform="${camT(540, 1080, 1.07)}">${emptyFlat(T_F)}${CLIENT({ x: 480, y: 1760, s: .82, t: T_F, talk: 0, mood: 'smug', blink: 0, look: [.3, .4], headRot: 3, prop: (A, B) => phoneProp(B.hx, B.hy - 60, 110, 190, 0, '#dfefff', 1) })}</g>`;
  return verdict(t, T_F, 'SENT A MOOD BOARD.', 'SHE HIRED THE LINK.', bg);
}
function frame(t) {
  let s;
  if (t < T_B) s = shotA(t);
  else if (t < T_C) s = shotB(t);
  else if (t < T_F) s = shotC(t);
  else if (t < T_G) s = shotF(t);
  else s = endLead(t, { T0: T_G, spreadAt: S('l9') + .9, boxAt: En('l9') - 1.7, main: ['interior', 'Room planner'], left: ['hotel', 'Hotel'], right: ['menu', 'Restaurant'] });
  return finish(t, s, { liveEnd: T_F, capEnd: T_G, cuts: [T_B, T_C, T_F, S('l5') - .15], accent: ['before', 'beige', 'imagine', 'link.', 'hired.', 'see.'], endNoCap: ['l9'], capY: t => (t >= T_B && t < T_F && !(t > S('l5') - .15 && t < T_C)) ? 1660 : 1500 });
}
