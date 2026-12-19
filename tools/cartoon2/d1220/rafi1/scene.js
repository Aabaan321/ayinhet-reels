// Series: Rafi's Café, Part 1/5. Empty café -> Maya can't see it online -> walks past. You pick Part 2: A website / B nephew's Instagram
const L = {}; TL.lines.forEach(l => L[l.id] = l);
const TOTAL = TL.total;
const S = id => L[id].start, En = id => L[id].end;
const env = envK;
const T_B = S('l3') - .3;           // Maya's phone search
const T_C = S('l6') - .3;           // Rafi at the window, she walks past
const T_D = S('l7') - .2;           // PART 2 IS YOURS
const T_A = S('l8') - .15;          // option A beat
const T_Bo = S('l9') - .15;         // option B beat
const T_E = S('l10') - .2;          // A or B comment end
const SW = 600, SH = 1200;
const bR = t => blinkAt(t, 0), bZ = t => blinkAt(t, 1.3), bM = t => blinkAt(t, 2.1);

function badge(t) {   // series badge, on screen from frame 0
  const k = sp(t, 0, .3);
  return `<g transform="translate(540 120) scale(${f2(k)})"><rect x="-330" y="-50" width="660" height="100" rx="50" fill="#160f24" fill-opacity=".9" stroke="#ffd84d" stroke-width="5"/>
   <text x="-160" y="18" font-family="Archivo Black" font-size="50" fill="#ffd84d" text-anchor="middle">PART 1/5</text>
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
function searchScreen(t) {
  const typed = 'coffee near me'.slice(0, Math.floor(seg(t, S('l4') - .1, En('l4')) * 14));
  const res = sp(t, En('l4') + .05, .35);
  const scroll = E.io(seg(t, S('l5') + 1.2, S('l5') + 1.8)) * 300;
  const row = (y, name, stars, sub, pic, dim) => `<g transform="translate(0 ${y})" opacity="${dim ? .75 : 1}"><rect x="24" y="0" width="552" height="230" rx="24" fill="#fff" stroke="#e6e6e6" stroke-width="2"/>
     ${pic ? cupPic(44, 20, 190, 190, pic[0], pic[1]) : `<rect x="44" y="20" width="190" height="190" rx="18" fill="#e9e9ee"/><text x="139" y="125" font-family="Inter" font-weight="800" font-size="22" fill="#9a9aa6" text-anchor="middle">NO PHOTO</text>`}
     <text x="260" y="70" font-family="Inter" font-weight="800" font-size="34" fill="#1a0dab">${name}</text>
     <text x="260" y="116" font-family="Inter" font-weight="600" font-size="26" fill="#e37400">${stars}</text>
     <text x="260" y="160" font-family="Inter" font-weight="400" font-size="24" fill="#5f6368">${sub}</text></g>`;
  return `<rect width="600" height="1200" fill="#f7f7fa"/>
   <rect x="24" y="70" width="552" height="86" rx="43" fill="#fff" stroke="#ddd" stroke-width="2"/><circle cx="76" cy="113" r="16" fill="none" stroke="#5f6368" stroke-width="5"/><path d="M88 125 l14 14" stroke="#5f6368" stroke-width="5"/>
   <text x="118" y="125" font-family="Inter" font-weight="600" font-size="34" fill="#202124">${esc(typed)}${Math.floor(t * 3) % 2 && res === 0 ? '|' : ''}</text>
   ${res < 1 ? `<g opacity="${f2(1 - res)}"><rect x="24" y="190" width="552" height="760" rx="28" fill="#e8f0e4"/>
     ${[260, 420, 600, 780].map((y, i) => `<path d="M24 ${y} L576 ${y + (i % 2 ? 40 : -30)}" stroke="#fff" stroke-width="26"/>`).join('')}${[150, 330, 470].map((x, i) => `<path d="M${x} 190 L${x + (i % 2 ? 60 : -40)} 950" stroke="#fff" stroke-width="22"/>`).join('')}
     ${[[160, 330, '#e84a5f'], [430, 470, '#e84a5f'], [250, 700, '#e84a5f'], [470, 820, '#e84a5f']].map(([x, y, c], i) => { const b = sp(t, T_B + .4 + i * .3, .35); return b > 0 ? `<g transform="translate(${x} ${y}) scale(${f2(b)})"><path d="M0 0 C-30 -40 -30 -70 0 -70 C30 -70 30 -40 0 0Z" fill="${c}"/><circle cx="0" cy="-48" r="11" fill="#fff"/></g>` : ''; }).join('')}
     <circle cx="300" cy="560" r="${f2(18 + 10 * Math.abs(Math.sin(t * 4)))}" fill="#2b7cff" opacity=".35"/><circle cx="300" cy="560" r="16" fill="#2b7cff" stroke="#fff" stroke-width="6"/></g>` : ''}
   ${res > 0 ? `<g opacity="${f2(res)}" transform="translate(0 ${f2(-scroll)})">
     ${row(190, 'Bean There', '★★★★½  2 min', 'Menu · Photos · Order', ['#c98b5a', '#5e3a24'])}
     ${row(440, "Rafi's Café", 'no reviews yet', 'No menu · No photos', null, true)}
     ${row(690, 'Cup &amp; Co', '★★★★  3 min', 'Menu · Photos · Order', ['#d9a15b', '#7d4a2b'])}
     ${row(940, 'Daily Grind', '★★★★  4 min', 'Menu · Photos', ['#b5763f', '#3a2a20'])}</g>` : ''}
   ${tap(300, 540 - 0, t, S('l5') + .2)}${tap(300, 300, t, S('l5') + 2.0)}`;
}
function siteA(t) {   // option A preview: Rafi's website with the menu
  return `<rect width="600" height="1200" fill="#f6efe6"/><text x="40" y="80" font-family="DM Serif" font-size="46" fill="#2b1a12">Rafi's Café</text><text x="560" y="76" font-family="Inter" font-weight="600" font-size="24" fill="#2b1a12" text-anchor="end">Menu  Visit</text>
   ${cupPic(30, 120, 540, 420, '#c98b5a', '#5e3a24')}
   <text x="40" y="620" font-family="DM Serif" font-size="54" fill="#2b1a12">The menu</text>
   ${[['Karak', 'AED 8'], ['Latte', 'AED 14'], ['Cappuccino', 'AED 15'], ['Croissant', 'AED 9']].map(([a, b], i) => `<text x="40" y="${700 + i * 70}" font-family="Inter" font-weight="600" font-size="34" fill="#2b1a12">${a}</text><text x="560" y="${700 + i * 70}" font-family="Inter" font-weight="800" font-size="34" fill="#b5763f" text-anchor="end">${b}</text>`).join('')}
   <rect x="40" y="1000" width="520" height="100" rx="50" fill="#2b1a12"/><text x="300" y="1064" font-family="Inter" font-weight="800" font-size="38" fill="#fff" text-anchor="middle">Order ahead</text>`;
}

function shotA(t) {   // empty café
  const r = env('rafi', t);
  const z = 1.08 + .06 * seg(t, 0, T_B);
  const tumble = `<g transform="translate(${f2(-200 + t * 260)} 1640) rotate(${f2(t * 220)})">${Array.from({ length: 9 }, (_, i) => `<circle cx="0" cy="0" r="${70 - i * 6}" fill="none" stroke="#9b7a4a" stroke-width="6" stroke-dasharray="40 26" transform="rotate(${i * 40})"/>`).join('')}</g>`;
  const dust = Array.from({ length: 24 }, (_, i) => `<circle cx="${f2((i * 151 + t * 20) % 1080)}" cy="${f2((i * 263 + Math.sin(t + i) * 30) % 1500 + 200)}" r="${3 + i % 3}" fill="#fff" opacity=".25"/>`).join('');
  return `<g transform="${camT(540, 1080, z)}">${cafe(t, .35)}${dust}
    ${rafi({ x: 540, y: 1800, s: .84, t, talk: r, mood: t > S('l2') + 1.4 ? 'sad' : 'happy', blink: bR(t), look: [Math.sin(t * 1.6) * .8, 0], armL: [-20, 60 + Math.sin(t * 6) * 10], armR: [22, -20] })}${tumble}</g>${cafeFG(t, 0, .4)}
   ${banner('YOU DECIDE HOW WE FIX IT', 560, sp(t, .15, .4) * (1 - seg(t, S('l2') - .3, S('l2'))), { size: 56 })}
   ${t > S('l2') + 1.5 ? sticker('CUSTOMERS: 0', 540, 330, sp(t, S('l2') + 1.5, .35), { bg: '#e84a5f', fg: '#fff', rot: -4 }) : ''}`;
}
function shotB(t) {   // Maya searches, scrolls past Rafi's
  const k = E.out(seg(t, T_B, T_B + .4));
  const m = env('maya', t);
  const mood = t < S('l5') ? 'happy' : t < S('l5') + 1.6 ? 'annoyed' : 'happy';
  const react = `<g transform="translate(870 1390) scale(${f2(sp(t, T_B + .2, .4))})"><circle r="150" fill="#3c2c55" stroke="#fff" stroke-width="10"/>
     <g clip-path="${clip('<circle r="140"/>')}">${maya({ x: 0, y: 575, s: .95, t, talk: m, mood, blink: bM(t), look: [-.3, .2] })}</g>
     <rect x="-90" y="120" width="180" height="56" rx="28" fill="#e84a5f"/><text x="0" y="160" font-family="Archivo Black" font-size="32" fill="#fff" text-anchor="middle">MAYA</text></g>`;
  return `<rect width="1080" height="1920" fill="${lin([[0, '#2a2350'], [1, '#43305e']])}"/>
   ${Array.from({ length: 9 }, (_, i) => `<circle cx="${(i * 233) % 1080}" cy="${(i * 397) % 1920}" r="${70 + (i % 3) * 40}" fill="${['#ffc57a', '#6c4cf5', '#2f8a86'][i % 3]}" opacity=".18" filter="${blurF(30)}"/>`).join('')}
   ${phoneBig(searchScreen(t), { s: lerp(1.05, .9, k), y: 860 })}${react}
   ${t < S('l4') ? sticker('2 MIN AWAY', 540, 300, sp(t, S('l3') + .9, .35), { bg: '#ffd84d', rot: 3 }) : ''}
   ${t > S('l5') + 1.7 ? sticker('SKIPPED', 540, 300, sp(t, S('l5') + 1.7, .3), { bg: '#e84a5f', fg: '#fff', rot: -4 }) : ''}`;
}
function shotC(t) {   // Rafi at the window, Maya walks past with someone else's cup
  const r = env('rafi', t);
  const px = lerp(1150, 420, seg(t, T_C + .1, T_D));
  const win = `<rect x="560" y="470" width="480" height="640" rx="20" fill="#6b4630"/>`;
  const outside = `<g clip-path="${clip('<rect x="580" y="490" width="440" height="600" rx="12"/>')}"><rect x="560" y="470" width="480" height="640" fill="${lin([[0, '#9fd4ff'], [1, '#d9efff']])}"/>
     <rect x="560" y="900" width="480" height="210" fill="#b9bcc6"/>
     ${maya({ x: px, y: 1250, s: .62, t, talk: 0, mood: 'happy', blink: bM(t), look: [-.6, 0], glow: 0, armL: [-12, 128], armR: [40, -150], prop: (A, B) => `<g transform="translate(${f2(B.hx)} ${f2(B.hy - 40)})"><path d="M-30 -60 L30 -60 L24 20 L-24 20Z" fill="#fff"/><rect x="-32" y="-74" width="64" height="18" rx="6" fill="#5e3a24"/><text x="0" y="-12" font-family="Archivo Black" font-size="16" fill="#5e3a24" text-anchor="middle">BEAN</text></g>` })}</g>`;
  return `<g transform="${camT(600, 1050, 1.08)}">${cafe(t, .35)}${win}${outside}
    ${rafi({ x: 330, y: 1800, s: .84, t, talk: r, mood: 'shock', blink: 0, look: [.9, -.2], headRot: 6, armL: [-18, 20], armR: [100, 12] })}</g>
   ${sticker('WALKED RIGHT PAST', 540, 330, sp(t, S('l6') + .5, .35), { bg: '#ffd84d', rot: 3 })}`;
}
function optCard(letter, col, inner, k, x = 540, y = 860, s = 1) {
  if (k <= 0) return '';
  return `<g transform="translate(${x} ${y}) scale(${f2(k * s)})">${inner}
   <g transform="translate(-300 -560)"><circle r="96" fill="${col}" stroke="#0d0a12" stroke-width="8"/><text x="0" y="34" font-family="Archivo Black" font-size="100" fill="#0d0a12" text-anchor="middle">${letter}</text></g></g>`;
}
function innerA(t) { return phoneBig(siteA(t), { x: 0, y: 0, s: .78 }); }
function innerB(t) {
  const z = zaid({ x: 0, y: 560, s: .85, t, talk: 0, mood: 'smug', blink: bZ(t), look: [0, .3], armL: [-150, -30], armR: [150, 30], headset: false,
    prop: (A, B) => `<g transform="translate(${f2(A.hx)} ${f2(A.hy - 60)})"><circle r="70" fill="none" stroke="#fff6d8" stroke-width="18"/><circle r="70" fill="none" stroke="#ffd84d" stroke-width="4"/></g>${phoneProp(B.hx, B.hy - 50, 80, 140, 10, '#ff4fd8', .6)}` });
  return `<rect x="-330" y="-520" width="660" height="1040" rx="40" fill="${lin([[0, '#ff7aa6'], [1, '#7c5cff']])}"/>${z}
   <g transform="translate(0 420)"><rect x="-260" y="-44" width="520" height="88" rx="22" fill="#0d0a12"/><text x="0" y="16" font-family="Archivo Black" font-size="40" fill="#fff" text-anchor="middle">NEPHEW'S INSTAGRAM</text></g>`;
}
function shotD(t) {   // PART 2 IS YOURS -> A beat -> B beat -> both + comment box
  const a = t - T_D;
  let s = endStage(a);
  if (t < T_A) {
    s += `<g transform="${camT(540, 1050, 1.08)}">${cafe(t, .7)}${rafi({ x: 540, y: 1800, s: .84, t, talk: 0, mood: 'happy', blink: bR(t), look: [0, 0], armL: [-20, 60], armR: [22, -20] })}</g>`;
    s += titleCard(t, T_D + .05, 'PART 2', 'YOU PICK', '#ffd84d');
  } else if (t < T_E) {
    const isA = t < T_Bo;
    const k = sp(t, isA ? T_A : T_Bo, .4);
    s += isA ? optCard('A', '#2bd9ff', innerA(t), k) : optCard('B', '#ff7aa6', innerB(t), k);
    s += `<text x="540" y="1560" font-family="Archivo Black" font-size="58" fill="#fff" text-anchor="middle" opacity="${f2(k)}">${isA ? 'A WEBSITE WITH THE MENU' : 'THE NEPHEW DOES INSTAGRAM'}</text>`;
  } else {
    const k = sp(t, T_E, .45);
    s += `<text x="540" y="300" font-family="Archivo Black" font-size="64" fill="#fff" text-anchor="middle" opacity="${f2(k)}">Comment A or B.</text><text x="540" y="380" font-family="Archivo Black" font-size="56" fill="#ffd84d" text-anchor="middle" opacity="${f2(k)}">We build the winner.</text>`;
    s += optCard('A', '#2bd9ff', innerA(t), k, 290, 880 + Math.sin(t * 2.2) * 16, .62 * (1 + .05 * (Math.floor(t / .6) % 2 === 0))) + optCard('B', '#ff7aa6', innerB(t), k, 790, 880 + Math.sin(t * 2.2 + 2) * 16, .62 * (1 + .05 * (Math.floor(t / .6) % 2 === 1)));
    s += commentBox(t, sp(t, T_E + .35, .45), 'A or B', 'Part 2 is built from your comments', 1460);
  }
  return s;
}
function frame(t) {
  let s;
  if (t < T_B) s = shotA(t);
  else if (t < T_C) s = shotB(t);
  else if (t < T_D) s = shotC(t);
  else s = shotD(t);
  const out = finish(t, s, { liveEnd: T_D, capEnd: T_D, cuts: [T_B, T_C, T_D, T_A, T_Bo, T_E], pill: false, accent: ['zero', 'next', 'past', 'decide', 'menu', 'photos'], endNoCap: ['l8', 'l9', 'l10'], capY: t => (t >= T_B && t < T_C) ? 1640 : 1500 });
  return out + (t < T_E ? badge(t) : '');
}
