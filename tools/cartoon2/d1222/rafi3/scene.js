// Series: Rafi's Café, Part 3/5. Order ahead (option A). Recap -> 8 AM line out the door -> Maya orders ahead -> "Karak for Maya!" -> the whole line orders -> Part 4 choice: A WhatsApp order pings / B loyalty card
const VOTED = /picked/i.test(L.l1.say);
const T_L = S('l2') - .2;           // the line
const T_P = S('l4') - .2;           // she orders on the website
const T_K = S('l5') - .2;           // counter: karak for Maya
const T_W = S('l6') - .2;           // the line saw that
const T_D = S('l8') - .2;           // PART 4 IS YOURS
const T_A = S('l9') - .15, T_Bo = S('l10') - .15, T_E = S('l11') - .2;
const bR = t => blinkAt(t, 0), bM = t => blinkAt(t, 2.1);
const wordAt = (id, w) => { const x = L[id].words.find(o => o.w.toLowerCase().startsWith(w)); return x ? x.s : L[id].start; };

function badge(t) {
  const k = sp(t, -.2, .3);
  return `<g transform="translate(540 120) scale(${f2(k)})"><rect x="-330" y="-50" width="660" height="100" rx="50" fill="#160f24" fill-opacity=".9" stroke="#ffd84d" stroke-width="5"/>
   <text x="-160" y="18" font-family="Archivo Black" font-size="50" fill="#ffd84d" text-anchor="middle">PART 3/5</text>
   <text x="130" y="16" font-family="Archivo Black" font-size="38" fill="#fff" text-anchor="middle">RAFI'S CAFÉ</text></g>`;
}
function phoneBig(content, o = {}) {
  const pw = 600, ph = 1200, sc = o.s || .9;
  const scr = clip(`<rect x="0" y="0" width="600" height="1200" rx="44"/>`);
  return `<g transform="translate(${o.x ?? 540} ${o.y ?? 860}) scale(${f2(sc)}) rotate(${f2(o.rot || 0)})">
   <rect x="${-pw / 2 - 18}" y="${-ph / 2 - 18}" width="${pw + 36}" height="${ph + 36}" rx="70" fill="#0e0e14" filter="${shadowF(30, 40, .55)}"/>
   <g transform="translate(${-pw / 2} ${-ph / 2})"><g clip-path="${scr}">${content}</g></g>
   <rect x="-70" y="${-ph / 2 + 8}" width="140" height="34" rx="17" fill="#0e0e14"/></g>`;
}
function cupPic(x, y, w, h, c1, c2) { return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${lin([[0, c1], [1, c2]])}"/><circle cx="${x + w / 2}" cy="${y + h / 2}" r="${h * .3}" fill="#f4eadf"/><circle cx="${x + w / 2}" cy="${y + h / 2}" r="${h * .23}" fill="#b5763f"/><path d="M${x + w / 2} ${y + h * .36} q-18 14 0 30 q18 -16 0 -30Z" fill="#f4eadf"/>`; }
function orderScreen(t, tSel = -1, tOrd = -1) {
  const sel = tSel >= 0 && t > tSel, done = tOrd >= 0 && t > tOrd;
  return `<rect width="600" height="1200" fill="#f6efe6"/><text x="40" y="80" font-family="DM Serif" font-size="46" fill="#2b1a12">Rafi's Café</text><text x="560" y="76" font-family="Inter" font-weight="800" font-size="26" fill="#1f8a4c" text-anchor="end">Order ahead</text>
   ${cupPic(40, 130, 520, 300, '#d9a15b', '#7d4a2b')}
   <text x="40" y="510" font-family="Inter" font-weight="800" font-size="40" fill="#2b1a12">Karak</text><text x="560" y="510" font-family="Inter" font-weight="800" font-size="40" fill="#b5763f" text-anchor="end">AED 8</text>
   <text x="40" y="590" font-family="Inter" font-weight="800" font-size="30" fill="#2b1a12">Pick up at</text>
   ${['8:05', '8:15', '8:30'].map((s, i) => { const on = (tSel < 0 && i === 1) || (sel && i === 1); return `<rect x="${40 + i * 180}" y="615" width="160" height="80" rx="20" fill="${on ? '#2b1a12' : '#fff'}" stroke="#d9cbb8" stroke-width="3"/><text x="${120 + i * 180}" y="668" font-family="Inter" font-weight="800" font-size="32" fill="${on ? '#fff' : '#2b1a12'}" text-anchor="middle">${s}</text>`; }).join('')}
   <rect x="40" y="740" width="520" height="110" rx="55" fill="#1f8a4c"/><text x="300" y="810" font-family="Inter" font-weight="800" font-size="40" fill="#fff" text-anchor="middle">${done ? 'Ordered ✓ 8:15 AM' : 'Order · skip the line'}</text>
   ${done ? `<g transform="translate(300 1000) scale(${f2(sp(t, tOrd, .35))})"><circle r="95" fill="#1f8a4c"/><path d="M-42 0 l30 30 l56 -60" stroke="#fff" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>` : ''}
   ${tSel >= 0 ? tap(300, 655, t, tSel - .1) + tap(300, 795, t, tOrd - .15) : ''}`;
}
function waScreen(t) {   // option A for Part 4: orders land on Rafi's WhatsApp
  const n = 1 + Math.floor(((t * 1.6) % 3));
  const row = (i, name, item) => `<g transform="translate(30 ${190 + i * 150})"><rect width="540" height="125" rx="24" fill="#dcf8c6"/><text x="26" y="50" font-family="Inter" font-weight="800" font-size="30" fill="#075e54">New order · ${name}</text><text x="26" y="96" font-family="Inter" font-weight="600" font-size="28" fill="#222">${item}</text></g>`;
  const items = [['Maya', 'Karak · pick up 8:15'], ['Omar', 'Latte · pick up 8:20'], ['Sara', 'Croissant + karak · 8:25']];
  return `<rect width="600" height="1200" fill="#ece5dd"/><rect width="600" height="150" fill="#075e54"/><circle cx="90" cy="80" r="40" fill="#25d366"/><text x="90" y="95" font-family="Archivo Black" font-size="38" fill="#fff" text-anchor="middle">R</text>
   <text x="150" y="74" font-family="Inter" font-weight="800" font-size="32" fill="#fff">Rafi's Café orders</text><text x="150" y="112" font-family="Inter" font-weight="400" font-size="24" fill="#cfe9e4">WhatsApp</text>
   ${items.slice(0, n).map((x, i) => row(i, x[0], x[1])).join('')}`;
}
function cardScreen(t) {
  const n = 3 + (Math.floor(t * 1.5) % 2);
  return `<rect width="600" height="1200" fill="#111"/><text x="40" y="90" font-family="Inter" font-weight="800" font-size="42" fill="#fff">Wallet</text>
   <g transform="translate(40 150)"><rect width="520" height="330" rx="30" fill="${lin([[0, '#c98b5a'], [1, '#5e3a24']])}"/><text x="36" y="70" font-family="DM Serif" font-size="46" fill="#fff">Rafi's Café</text><text x="36" y="112" font-family="Inter" font-weight="600" font-size="24" fill="#ffe2b8">LOYALTY CARD</text>
    ${Array.from({ length: 8 }, (_, i) => `<circle cx="${70 + (i % 4) * 125}" cy="${190 + Math.floor(i / 4) * 90}" r="34" fill="${i < n ? '#ffd84d' : 'none'}" stroke="#ffe2b8" stroke-width="5"/>`).join('')}</g>
   <text x="300" y="560" font-family="Inter" font-weight="600" font-size="30" fill="#ccc" text-anchor="middle">A stamp every cup</text>`;
}
function bgDark() {
  return `<rect width="1080" height="1920" fill="${lin([[0, '#2a2350'], [1, '#43305e']])}"/>
   ${Array.from({ length: 9 }, (_, i) => `<circle cx="${(i * 233) % 1080}" cy="${(i * 397) % 1920}" r="${70 + (i % 3) * 40}" fill="${['#ffc57a', '#6c4cf5', '#2f8a86'][i % 3]}" opacity=".18" filter="${blurF(30)}"/>`).join('')}`;
}
function optCard(letter, col, inner, k, x = 540, y = 860, s = 1, o = {}) {
  if (k <= 0) return '';
  return `<g transform="translate(${x} ${y}) scale(${f2(k * s)})" opacity="${f2(o.op ?? 1)}">${inner}
   <g transform="translate(-300 -560)"><circle r="96" fill="${col}" stroke="#0d0a12" stroke-width="8"/><text x="0" y="34" font-family="Archivo Black" font-size="100" fill="#0d0a12" text-anchor="middle">${letter}</text></g></g>`;
}
// street outside the café, line of customers
const Q = [
  o => person({ body: 'slim', skin: '#e3b48c', top: '#5b7cfa', hair: 'short', hairC: '#2a1b14', seed: 1, ...o }),
  o => person({ body: 'round', skin: '#c98a5e', top: '#e84a5f', hair: 'bald', hairC: '#2a1b14', mustache: true, seed: 2, ...o }),
  o => person({ body: 'slim', skin: '#f1c9a5', top: '#2f8a86', hair: 'bun', hairC: '#6b4a2b', lashes: true, seed: 3, ...o }),
  o => person({ body: 'slim', skin: '#8d5b3e', top: '#f2c14e', hair: 'quiff', hairC: '#1d140f', glasses: true, seed: 4, ...o }),
  o => person({ body: 'slim', skin: '#d9a273', top: '#8b6cff', hair: 'long', hairC: '#3a2418', lashes: true, seed: 5, ...o }),
];
function street(t) {
  return `<rect x="-400" y="-300" width="1880" height="2600" fill="${lin([[0, '#ffe0b5'], [1, '#ffd0a0']])}"/>
   <rect x="-200" y="250" width="1100" height="1100" fill="#7a4b33"/><rect x="-200" y="250" width="1100" height="40" fill="#5e3a24"/>
   <g transform="translate(350 380)" filter="${glowF(12, '#ff6fa8', .8)}"><text x="0" y="0" font-family="DM Serif" font-size="90" fill="#ffe3ef" text-anchor="middle">Rafi's Café</text></g>
   <rect x="-160" y="470" width="520" height="560" rx="14" fill="#2c3431"/><rect x="-140" y="490" width="480" height="520" rx="8" fill="${lin([[0, '#ffd59a'], [1, '#e7a35b']])}" opacity=".85"/>
   <rect x="460" y="520" width="300" height="830" rx="14" fill="#3a2418"/><rect x="480" y="540" width="260" height="400" rx="8" fill="#ffd59a" opacity=".7"/>
   <text x="610" y="1000" font-family="Inter" font-weight="800" font-size="30" fill="#ffd27a" text-anchor="middle">OPEN</text>
   <rect x="-400" y="1350" width="1880" height="1000" fill="${lin([[0, '#c9c2b8'], [1, '#a59c91']])}"/>
   ${Array.from({ length: 12 }, (_, i) => `<line x1="${-400 + i * 200}" y1="1350" x2="${-700 + i * 280}" y2="2300" stroke="#958c80" stroke-width="5" opacity=".5"/>`).join('')}`;
}
function hedge(y = 1560) {
  return `<rect x="-400" y="${y}" width="1880" height="900" fill="#6e4430"/><rect x="-400" y="${y - 10}" width="1880" height="30" fill="#8f5c40"/>
   ${Array.from({ length: 16 }, (_, i) => `<circle cx="${-400 + i * 130}" cy="${y - 20}" r="90" fill="${i % 2 ? '#3f7a4c' : '#4f8a5b'}"/>`).join('')}`;
}
function shotRecap(t) {
  const kA = sp(t, -.18, .25), kB = sp(t, -.14, .25);
  const win = wordAt('l1', 'a:') || S('l1') + 1;
  const fadeB = E.io(seg(t, win - .2, win + .3));
  const s = bgDark() + optCard('A', '#2bd9ff', phoneBig(orderScreen(t), { x: 0, y: 0, s: .78 }), kA, lerp(290, 540, fadeB), lerp(960, 900, fadeB), lerp(.62, .8, fadeB))
    + (fadeB < 1 ? optCard('B', '#ff7aa6', phoneBig(cardScreen(t), { x: 0, y: 0, s: .78 }), kB, lerp(790, 1100, fadeB), 960, .62, { op: 1 - fadeB }) : '');
  const st = t > win ? sticker(VOTED ? 'YOU PICKED A' : 'WE WENT WITH A', 540, 1560, sp(t, win, .35), { bg: '#ffd84d', rot: -3 }) : '';
  return s + st + chip(t, -.2, 'LAST TIME: SHE WALKED IN', 540, 270, '#7dffb0');
}
function shotLine(t) {
  const m = env('maya', t);
  const z = 1.0 + .05 * seg(t, T_L, T_P);
  const tap_ = Math.sin(t * 12) * 3;
  const people = Q.map((f, i) => f({ x: 150 + i * 150, y: 1640, s: .5, t, talk: 0, mood: i === 1 ? 'annoyed' : 'neutral', blink: blinkAt(t, i * .7), look: [-.8, 0], flip: false })).join('');
  return `<g transform="${camT(560, 1080, z)}">${street(t)}${people}
    ${maya({ x: 940, y: 1530, s: .62, t, talk: m, mood: t > S('l3') ? 'sad' : 'neutral', blink: bM(t), look: [-.8, .1] })}
    ${hedge(1580)}</g>
   ${chip(t, T_L + .05, '8:00 AM', 860, 250, '#ffd84d')}
   ${t > S('l2') + 1.2 ? sticker('THE LINE', 300, 420, sp(t, S('l2') + 1.2, .3), { bg: '#fff', rot: -5 }) : ''}
   ${t > S('l3') + .2 ? sticker('LATE!', 820, 700, sp(t, S('l3') + .2, .3), { bg: '#e84a5f', fg: '#fff', rot: 5, size: 64 }) : ''}`;
}
function shotPhone(t) {
  const k = E.out(seg(t, T_P, T_P + .35));
  const m = env('maya', t);
  const tSel = wordAt('l4', 'eight'), tOrd = wordAt('l4', 'done');
  const inner = maya({ x: 0, y: 575, s: .95, t, talk: m, mood: t > tOrd ? 'happy' : 'neutral', blink: bM(t), look: [-.3, .2] });
  return bgDark() + phoneBig(orderScreen(t, tSel, tOrd), { s: lerp(1.25, 1.12, k), y: 960 })
    + react(t, T_P + .2, inner, 'MAYA', { col: '#f0805e' })
    + chip(t, T_P + .1, 'ON THE WEBSITE', 760, 250, '#7dffb0');
}
function shotCounter(t) {
  const r = env('rafi', t);
  const cup = `<g transform="translate(330 1270)"><path d="M-60 -150 L60 -150 L48 0 L-48 0Z" fill="#f6efe6" stroke="#2b1a12" stroke-width="5"/><rect x="-62" y="-170" width="124" height="26" rx="8" fill="#5e3a24"/><text x="0" y="-62" font-family="Archivo Black" font-size="30" fill="#e84a5f" text-anchor="middle">MAYA</text></g>`;
  return `<g transform="${camT(540, 1100, 1.0)}">${cafe(t, 0)}
    ${rafi({ x: 680, y: 1780, s: .74, t, talk: r, mood: 'happy', blink: bR(t), look: [-.6, 0], armL: [-120, -60], armR: [22, -20] })}
    <rect x="-400" y="1330" width="1880" height="1000" fill="#5e3a24"/><rect x="-400" y="1310" width="1880" height="40" rx="10" fill="#8f5c40"/>${cup}</g>${cafeFG(t, 0, 0)}
   ${t > S('l5') + .6 ? sticker('SKIPPED THE LINE', 540, 420, sp(t, S('l5') + .6, .35), { bg: '#7dffb0', rot: -4, size: 66 }) : ''}`;
}
function shotWave(t) {   // the line pulls out phones, orders flood in
  const r = env('rafi', t);
  const half = S('l7') - .25;
  if (t < half) {
    const people = Q.map((f, i) => f({ x: 150 + i * 150, y: 1640, s: .5, t, talk: 0, mood: 'happy', blink: blinkAt(t, i * .7), look: [0, .5], armL: [-150, -60], armR: [14, -10], prop: (A, B) => t > T_W + .2 + i * .18 ? phoneProp(B.hx, B.hy - 60, 110, 190, 0, '#dff7e6', 1) : '' })).join('');
    return `<g transform="${camT(560, 1080, 1.05)}">${street(t)}${people}${hedge(1580)}</g>
     ${[0, 1, 2, 3, 4].map(i => t > T_W + .3 + i * .18 ? sticker('ORDER', 260 + (i % 3) * 280, 520 + (i % 2) * 180 + Math.floor(i / 3) * 80, sp(t, T_W + .3 + i * .18, .25), { bg: '#7dffb0', rot: (i % 2 ? 6 : -6), size: 46 }) : '').join('')}`;
  }
  return `<g transform="${camT(540, 1100, 1.08)}">${cafe(t, 0)}
    ${rafi({ x: 540, y: 1780, s: .8, t, talk: r, mood: 'shock', blink: bR(t), look: [0, .2], armL: [-120, -40], armR: [120, 40] })}
    <rect x="-400" y="1330" width="1880" height="1000" fill="#5e3a24"/><rect x="-400" y="1310" width="1880" height="40" rx="10" fill="#8f5c40"/></g>
   ${[0, 1, 2].map(i => notifBanner(t, half + .1 + i * .3, "Rafi's Café", 'New order · pick up 8:' + (20 + i * 5), { col: '#1f8a4c', letter: 'R', y: 300 + i * 190, h: 160 })).join('')}`;
}
function shotChoice(t) {
  const a = t - T_D;
  let s = endStage(a);
  if (t < T_A) {
    s += `<g transform="${camT(540, 1100, 1.0)}">${cafe(t, .6)}${rafi({ x: 760, y: 1780, s: .74, t, talk: 0, mood: 'happy', blink: bR(t), look: [-.6, 0], armL: [-20, 60], armR: [22, -20] })}</g>`;
    s += titleCard(t, T_D + .05, 'PART 4', 'YOU PICK', '#ffd84d');
  } else if (t < T_E) {
    const isA = t < T_Bo, k = sp(t, isA ? T_A : T_Bo, .4);
    s += isA ? optCard('A', '#2bd9ff', phoneBig(waScreen(t), { x: 0, y: 0, s: .78 }), k) : optCard('B', '#ff7aa6', phoneBig(cardScreen(t), { x: 0, y: 0, s: .78 }), k);
    s += `<text x="540" y="1560" font-family="Archivo Black" font-size="58" fill="#fff" text-anchor="middle" opacity="${f2(k)}">${isA ? 'ORDERS PING HIS WHATSAPP' : 'LOYALTY CARD ON HER PHONE'}</text>`;
  } else {
    const k = sp(t, T_E, .45);
    s += `<text x="540" y="300" font-family="Archivo Black" font-size="64" fill="#fff" text-anchor="middle" opacity="${f2(k)}">Comment A or B.</text><text x="540" y="380" font-family="Archivo Black" font-size="56" fill="#ffd84d" text-anchor="middle" opacity="${f2(k)}">We build the winner.</text>`;
    s += optCard('A', '#2bd9ff', phoneBig(waScreen(t), { x: 0, y: 0, s: .78 }), k, 290, 880 + Math.sin(t * 2.2) * 16, .62 * (1 + .05 * (Math.floor(t / .6) % 2 === 0)))
      + optCard('B', '#ff7aa6', phoneBig(cardScreen(t), { x: 0, y: 0, s: .78 }), k, 790, 880 + Math.sin(t * 2.2 + 2) * 16, .62 * (1 + .05 * (Math.floor(t / .6) % 2 === 1)));
    s += commentBox(t, sp(t, T_E + .35, .45), 'A or B', 'Part 4 is built from your comments', 1460);
  }
  return s;
}
function frame(t) {
  let s;
  if (t < T_L) s = shotRecap(t);
  else if (t < T_P) s = shotLine(t);
  else if (t < T_K) s = shotPhone(t);
  else if (t < T_W) s = shotCounter(t);
  else if (t < T_D) s = shotWave(t);
  else s = shotChoice(t);
  const out = finish(t, s, { liveEnd: T_D, capEnd: T_D, cuts: [T_L, T_P, T_K, T_W, S('l7') - .25, T_D, T_A, T_Bo, T_E], pill: false, accent: ['order', 'ahead.', 'late', 'done.', 'maya!', 'kettle.', 'line'], endNoCap: ['l9', 'l10', 'l11'], capY: t => (t >= T_P && t < T_K) ? 1720 : (t < T_L ? 1720 : 1500) });
  return out + (t < T_E ? badge(t) : '');
}
