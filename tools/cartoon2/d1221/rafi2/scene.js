// Series: Rafi's Café, Part 2/5. Website (option A). Recap -> A won (went with / you picked) -> site builds -> Maya finds it -> walks in -> Part 3 choice: A order ahead / B loyalty card
const L = {}; TL.lines.forEach(l => L[l.id] = l);
const TOTAL = TL.total;
const S = id => L[id].start, En = id => L[id].end;
const env = envK;
const VOTED = /picked/i.test(L.l1.say);
const T_R = S('l2') - .25;          // Rafi reacts
const T_W = S('l3') - .2;           // website builds
const T_M = S('l4') - .2;           // Maya searches
const T_IN = S('l6') - .25;         // she walks in
const T_K = S('l7') - .2;           // at the counter
const T_D = S('l8') - .2;           // PART 3 IS YOURS
const T_A = S('l9') - .15, T_Bo = S('l10') - .15, T_E = S('l11') - .2;
const bR = t => blinkAt(t, 0), bM = t => blinkAt(t, 2.1);
const wordAt = (id, w) => { const x = L[id].words.find(o => o.w.toLowerCase().startsWith(w)); return x ? x.s : L[id].start; };

function badge(t) {
  const k = sp(t, -.2, .3);
  return `<g transform="translate(540 120) scale(${f2(k)})"><rect x="-330" y="-50" width="660" height="100" rx="50" fill="#160f24" fill-opacity=".9" stroke="#ffd84d" stroke-width="5"/>
   <text x="-160" y="18" font-family="Archivo Black" font-size="50" fill="#ffd84d" text-anchor="middle">PART 2/5</text>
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
// Rafi's website; parts appear at given times (photo, menu, open)
function site(t, tp = -1, tm = -1, to = -1) {
  const kp = tp < 0 ? 1 : sp(t, tp, .4), km = tm < 0 ? 1 : sp(t, tm, .4), ko = to < 0 ? 1 : sp(t, to, .4);
  return `<rect width="600" height="1200" fill="#f6efe6"/><text x="40" y="80" font-family="DM Serif" font-size="46" fill="#2b1a12">Rafi's Café</text><text x="560" y="76" font-family="Inter" font-weight="600" font-size="24" fill="#2b1a12" text-anchor="end">Menu  Visit</text>
   ${kp > 0 ? `<g transform="translate(300 330) scale(${f2(kp)}) translate(-300 -330)">${cupPic(30, 120, 540, 420, '#c98b5a', '#5e3a24')}</g>` : `<rect x="30" y="120" width="540" height="420" rx="18" fill="#e9e1d6" stroke="#cbbfae" stroke-width="4" stroke-dasharray="16 12"/>`}
   ${ko > 0 ? `<g transform="translate(470 170) scale(${f2(ko)})"><rect x="-90" y="-30" width="180" height="60" rx="30" fill="#1f8a4c"/><text x="0" y="11" font-family="Inter" font-weight="800" font-size="28" fill="#fff" text-anchor="middle">Open now</text></g>` : ''}
   <g opacity="${f2(clamp(km))}" transform="translate(0 ${f2(40 * (1 - clamp(km)))})"><text x="40" y="620" font-family="DM Serif" font-size="54" fill="#2b1a12">The menu</text>
   ${[['Karak', 'AED 8'], ['Latte', 'AED 14'], ['Cappuccino', 'AED 15'], ['Croissant', 'AED 9']].map(([a, b], i) => `<text x="40" y="${700 + i * 70}" font-family="Inter" font-weight="600" font-size="34" fill="#2b1a12">${a}</text><text x="560" y="${700 + i * 70}" font-family="Inter" font-weight="800" font-size="34" fill="#b5763f" text-anchor="end">${b}</text>`).join('')}</g>
   <rect x="40" y="1000" width="520" height="100" rx="50" fill="#2b1a12"/><text x="300" y="1064" font-family="Inter" font-weight="800" font-size="38" fill="#fff" text-anchor="middle">Find us</text>`;
}
function searchScreen(t) {
  const typed = 'coffee near me'.slice(0, Math.floor(seg(t, S('l5') - .1, S('l5') + .9) * 14));
  const res = sp(t, S('l5') + 1.0, .35);
  const open = E.io(seg(t, En('l5') - .5, En('l5') - .1));
  const row = (y, name, stars, sub, pic, hl) => `<g transform="translate(0 ${y})"><rect x="24" y="0" width="552" height="230" rx="24" fill="#fff" stroke="${hl ? '#1f8a4c' : '#e6e6e6'}" stroke-width="${hl ? 6 : 2}"/>
     ${cupPic(44, 20, 190, 190, pic[0], pic[1])}
     <text x="260" y="70" font-family="Inter" font-weight="800" font-size="34" fill="#1a0dab">${name}</text>
     <text x="260" y="116" font-family="Inter" font-weight="600" font-size="26" fill="${hl ? '#1f8a4c' : '#e37400'}">${stars}</text>
     <text x="260" y="160" font-family="Inter" font-weight="400" font-size="24" fill="#5f6368">${sub}</text></g>`;
  const list = `<rect width="600" height="1200" fill="#f7f7fa"/>
   <rect x="24" y="70" width="552" height="86" rx="43" fill="#fff" stroke="#ddd" stroke-width="2"/><circle cx="76" cy="113" r="16" fill="none" stroke="#5f6368" stroke-width="5"/><path d="M88 125 l14 14" stroke="#5f6368" stroke-width="5"/>
   <text x="118" y="125" font-family="Inter" font-weight="600" font-size="34" fill="#202124">${esc(typed)}${Math.floor(t * 3) % 2 && res === 0 ? '|' : ''}</text>
   ${res > 0 ? `<g opacity="${f2(res)}">${row(190, 'Bean There', '2 min', 'Menu · Photos', ['#c98b5a', '#5e3a24'])}${row(440, "Rafi's Café", 'Open now · 2 min', 'Menu · Photos · Website', ['#d9a15b', '#7d4a2b'], true)}${row(690, 'Cup &amp; Co', '3 min', 'Menu · Photos', ['#b5763f', '#3a2a20'])}</g>` : ''}
   ${tap(300, 555, t, En('l5') - .7)}`;
  return open <= 0 ? list : `<g transform="translate(${f2(-600 * open)} 0)">${list}</g><g transform="translate(${f2(600 - 600 * open)} 0)">${site(t)}</g>`;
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
function innerSite(t) { return phoneBig(site(t), { x: 0, y: 0, s: .78 }); }
function innerInsta() {
  return `<rect x="-330" y="-520" width="660" height="1040" rx="40" fill="${lin([[0, '#ff7aa6'], [1, '#7c5cff']])}"/>
   <text x="0" y="0" font-family="Archivo Black" font-size="90" fill="#fff" text-anchor="middle">INSTA</text>
   <g transform="translate(0 420)"><rect x="-260" y="-44" width="520" height="88" rx="22" fill="#0d0a12"/><text x="0" y="16" font-family="Archivo Black" font-size="40" fill="#fff" text-anchor="middle">NEPHEW'S INSTAGRAM</text></g>`;
}
function orderScreen(t) {
  return `<rect width="600" height="1200" fill="#f6efe6"/><text x="40" y="80" font-family="DM Serif" font-size="46" fill="#2b1a12">Order ahead</text>
   ${cupPic(40, 130, 520, 300, '#d9a15b', '#7d4a2b')}
   <text x="40" y="510" font-family="Inter" font-weight="800" font-size="40" fill="#2b1a12">Karak</text><text x="560" y="510" font-family="Inter" font-weight="800" font-size="40" fill="#b5763f" text-anchor="end">AED 8</text>
   <rect x="40" y="560" width="520" height="90" rx="20" fill="#fff"/><text x="70" y="618" font-family="Inter" font-weight="600" font-size="30" fill="#2b1a12">Pick up at</text><text x="530" y="618" font-family="Inter" font-weight="800" font-size="30" fill="#2b1a12" text-anchor="end">8:15 AM</text>
   <rect x="40" y="690" width="520" height="110" rx="55" fill="#1f8a4c"/><text x="300" y="760" font-family="Inter" font-weight="800" font-size="40" fill="#fff" text-anchor="middle">Order · skip the line</text>`;
}
function cardScreen(t) {
  const n = 3 + (Math.floor(t * 1.5) % 2);
  return `<rect width="600" height="1200" fill="#111"/><text x="40" y="90" font-family="Inter" font-weight="800" font-size="42" fill="#fff">Wallet</text>
   <g transform="translate(40 150)"><rect width="520" height="330" rx="30" fill="${lin([[0, '#c98b5a'], [1, '#5e3a24']])}"/><text x="36" y="70" font-family="DM Serif" font-size="46" fill="#fff">Rafi's Café</text><text x="36" y="112" font-family="Inter" font-weight="600" font-size="24" fill="#ffe2b8">LOYALTY CARD</text>
    ${Array.from({ length: 8 }, (_, i) => `<circle cx="${70 + (i % 4) * 125}" cy="${190 + Math.floor(i / 4) * 90}" r="34" fill="${i < n ? '#ffd84d' : 'none'}" stroke="#ffe2b8" stroke-width="5"/>${i < n ? `<text x="${70 + (i % 4) * 125}" y="${202 + Math.floor(i / 4) * 90}" font-family="Archivo Black" font-size="30" fill="#5e3a24" text-anchor="middle">☕</text>` : ''}`).join('')}</g>
   <text x="300" y="560" font-family="Inter" font-weight="600" font-size="30" fill="#ccc" text-anchor="middle">A stamp every cup</text>`;
}

function shotRecap(t) {   // frame 1: last time she walked past -> A won
  const kA = sp(t, -.18, .25), kB = sp(t, -.14, .25);
  const win = wordAt('l1', 'a:') || S('l1') + 1;
  const fadeB = E.io(seg(t, win - .2, win + .3));
  const s = bgDark() + optCard('A', '#2bd9ff', innerSite(t), kA, lerp(290, 540, fadeB), lerp(960, 900, fadeB), lerp(.62, .8, fadeB))
    + (fadeB < 1 ? optCard('B', '#ff7aa6', innerInsta(), kB, lerp(790, 1100, fadeB), 960, .62, { op: 1 - fadeB }) : '');
  const st = t > win ? sticker(VOTED ? 'YOU PICKED A' : 'WE WENT WITH A', 540, 1560, sp(t, win, .35), { bg: '#ffd84d', rot: -3 }) : '';
  return s + st + chip(t, -.2, 'LAST TIME: SHE WALKED PAST', 540, 270, '#ff8a8a');
}
function shotRafi(t) {
  const r = env('rafi', t);
  return `<g transform="${camT(540, 1080, 1.1 + .05 * seg(t, T_R, T_W))}">${cafe(t, .25)}
    ${rafi({ x: 540, y: 1800, s: .84, t, talk: r, mood: 'shock', blink: bR(t), look: [0, 0], armL: [-120, -40], armR: [120, 40] })}</g>${cafeFG(t, 0, .25)}
   ${sticker('A WEBSITE?!', 540, 360, sp(t, S('l2') + .2, .3), { bg: '#ffd84d', rot: 4 })}`;
}
function shotBuild(t) {
  const k = E.out(seg(t, T_W, T_W + .35));
  return bgDark() + phoneBig(site(t, wordAt('l3', 'photos'), wordAt('l3', 'menu'), wordAt('l3', 'open')), { s: lerp(1.05, .92, k), y: 900 })
    + chip(t, T_W + .1, 'BUILDING IT', 820, 250, '#7dffb0');
}
function shotSearch(t) {
  const k = E.out(seg(t, T_M, T_M + .4));
  const m = env('maya', t);
  const react = `<g transform="translate(870 1390) scale(${f2(sp(t, T_M + .2, .4))})"><circle r="150" fill="#3c2c55" stroke="#fff" stroke-width="10"/>
     <g clip-path="${clip('<circle r="140"/>')}">${maya({ x: 0, y: 575, s: .95, t, talk: m, mood: t > S('l5') + 1.2 ? 'happy' : 'neutral', blink: bM(t), look: [-.3, .2] })}</g>
     <rect x="-90" y="120" width="180" height="56" rx="28" fill="#e84a5f"/><text x="0" y="160" font-family="Archivo Black" font-size="32" fill="#fff" text-anchor="middle">MAYA</text></g>`;
  return bgDark() + phoneBig(searchScreen(t), { s: lerp(1.05, .9, k), y: 860 }) + react + chip(t, T_M + .1, 'NEXT DAY', 820, 250, '#ffd84d');
}
function shotIn(t) {   // Rafi at the window, Maya walks toward the door
  const r = env('rafi', t);
  const px = lerp(1150, 640, E.out(seg(t, T_IN + .1, T_K)));
  const outside = `<g clip-path="${clip('<rect x="580" y="490" width="440" height="600" rx="12"/>')}"><rect x="560" y="470" width="480" height="640" fill="${lin([[0, '#9fd4ff'], [1, '#d9efff']])}"/>
     <rect x="560" y="900" width="480" height="210" fill="#b9bcc6"/>${maya({ x: px, y: 1250, s: .62, t, talk: 0, mood: 'happy', blink: bM(t), look: [-.8, 0] })}</g>`;
  return `<g transform="${camT(600, 1050, 1.08)}">${cafe(t, .1)}<rect x="560" y="470" width="480" height="640" rx="20" fill="#6b4630"/>${outside}
    ${rafi({ x: 330, y: 1800, s: .84, t, talk: r, mood: 'happy', blink: bR(t), look: [.9, -.2], headRot: 6, armL: [-150, -50], armR: [150, 50] })}</g>
   ${sticker("SHE'S COMING IN", 540, 330, sp(t, S('l6') + .3, .35), { bg: '#7dffb0', rot: 3 })}`;
}
function shotCounter(t) {
  const m = env('maya', t), r = env('rafi', t);
  return `<g transform="${camT(540, 1100, 1.0)}">${cafe(t, 0)}
    ${rafi({ x: 760, y: 1780, s: .74, t, talk: r, mood: 'happy', blink: bR(t), look: [-.6, 0], armL: [-20, 60], armR: [22, -20] })}
    <rect x="-400" y="1330" width="1880" height="1000" fill="#5e3a24"/><rect x="-400" y="1310" width="1880" height="40" rx="10" fill="#8f5c40"/>
    ${maya({ x: 330, y: 1980, s: .78, t, talk: m, mood: 'happy', blink: bM(t), look: [.6, 0] })}</g>${cafeFG(t, 0, 0)}
   ${sticker('CUSTOMERS: 1', 540, 330, sp(t, S('l7') + .5, .35), { bg: '#1f8a4c', fg: '#fff', rot: -4 })}`;
}
function shotChoice(t) {
  const a = t - T_D;
  let s = endStage(a);
  if (t < T_A) {
    s += `<g transform="${camT(540, 1100, 1.0)}">${cafe(t, .6)}${rafi({ x: 760, y: 1780, s: .74, t, talk: 0, mood: 'happy', blink: bR(t), look: [-.6, 0], armL: [-20, 60], armR: [22, -20] })}</g>`;
    s += titleCard(t, T_D + .05, 'PART 3', 'YOU PICK', '#ffd84d');
  } else if (t < T_E) {
    const isA = t < T_Bo, k = sp(t, isA ? T_A : T_Bo, .4);
    s += isA ? optCard('A', '#2bd9ff', phoneBig(orderScreen(t), { x: 0, y: 0, s: .78 }), k) : optCard('B', '#ff7aa6', phoneBig(cardScreen(t), { x: 0, y: 0, s: .78 }), k);
    s += `<text x="540" y="1560" font-family="Archivo Black" font-size="58" fill="#fff" text-anchor="middle" opacity="${f2(k)}">${isA ? 'ORDER AHEAD ONLINE' : 'LOYALTY CARD ON HER PHONE'}</text>`;
  } else {
    const k = sp(t, T_E, .45);
    s += `<text x="540" y="300" font-family="Archivo Black" font-size="64" fill="#fff" text-anchor="middle" opacity="${f2(k)}">Comment A or B.</text><text x="540" y="380" font-family="Archivo Black" font-size="56" fill="#ffd84d" text-anchor="middle" opacity="${f2(k)}">We build the winner.</text>`;
    s += optCard('A', '#2bd9ff', phoneBig(orderScreen(t), { x: 0, y: 0, s: .78 }), k, 290, 880 + Math.sin(t * 2.2) * 16, .62 * (1 + .05 * (Math.floor(t / .6) % 2 === 0)))
      + optCard('B', '#ff7aa6', phoneBig(cardScreen(t), { x: 0, y: 0, s: .78 }), k, 790, 880 + Math.sin(t * 2.2 + 2) * 16, .62 * (1 + .05 * (Math.floor(t / .6) % 2 === 1)));
    s += commentBox(t, sp(t, T_E + .35, .45), 'A or B', 'Part 3 is built from your comments', 1460);
  }
  return s;
}
function frame(t) {
  let s;
  if (t < T_R) s = shotRecap(t);
  else if (t < T_W) s = shotRafi(t);
  else if (t < T_M) s = shotBuild(t);
  else if (t < T_IN) s = shotSearch(t);
  else if (t < T_K) s = shotIn(t);
  else if (t < T_D) s = shotCounter(t);
  else s = shotChoice(t);
  const out = finish(t, s, { liveEnd: T_D, capEnd: T_D, cuts: [T_R, T_W, T_M, T_IN, T_K, T_D, T_A, T_Bo, T_E], pill: false, accent: ['website', 'website?', 'photos.', 'menu.', 'open', 'now!', 'karak,', 'coming'], endNoCap: ['l9', 'l10', 'l11'], capY: t => (t >= T_W && t < T_IN) ? 1660 : (t < T_R ? 1720 : 1500) });
  return out + (t < T_E ? badge(t) : '');
}
