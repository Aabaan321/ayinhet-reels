// Reach: "What your page says, versus what customers read." 4 rounds, comment 1-4 (which one are you guilty of?)
const L = {}; TL.lines.forEach(l => L[l.id] = l);
const TOTAL = TL.total;
const S = id => L[id].start, En = id => L[id].end;
const env = envK;
const R = [['l2', 'l3', 'c1'], ['l4', 'l5', 'c2'], ['l6', 'l7', 'c3'], ['l8', 'l9', 'c4']].map(([a, b, c]) => ({ at: S(a) - .2, say: b, who: c }));
const T_E = S('l10') - .2;
const COLS = ['#ffd84d', '#2bd9ff', '#ff7aa6', '#7dffb0'];
const CUST = [
  o => person({ body: 'slim', skin: '#c98a5e', top: '#4a6fd1', hair: 'short', hairC: '#2a1b14', beard: true, seed: 3, ...o }),
  o => person({ body: 'slim', skin: '#f0c7a3', top: '#7d5bd6', hair: 'bun', hairC: '#c46a2a', glasses: true, lashes: true, earrings: true, seed: 4, ...o }),
  o => person({ body: 'round', skin: '#e6b08a', top: '#e8784a', hair: 'bald', hairC: '#5a3a26', mustache: true, seed: 6, ...o }),
  o => person({ body: 'slim', skin: '#a8714f', top: '#2fb39b', hair: 'pigtails', hairC: '#1b120e', lashes: true, seed: 9, ...o }),
];
const POSTS = [
  { text: 'DM for price 💬', pic: (k) => `<rect width="560" height="420" fill="${lin([[0, '#f6d6c8'], [1, '#e7a98f']])}"/><path d="M200 330 L230 170 Q280 130 330 170 L360 330Z" fill="#8a3b2a"/><path d="M240 170 Q280 80 320 170" stroke="#5a2418" stroke-width="12" fill="none"/>` },
  { text: 'Link in bio 🔗', pic: (k) => `<rect width="560" height="420" fill="${lin([[0, '#d6e8ff'], [1, '#9fc2f5']])}"/><rect x="180" y="110" width="200" height="200" rx="30" fill="#fff"/><path d="M230 210 l40 40 l70 -80" stroke="#4a6fd1" stroke-width="20" fill="none" stroke-linecap="round"/>` },
  { text: 'Open daily ☀️', pic: (k) => `<rect width="560" height="420" fill="${lin([[0, '#fff1c4'], [1, '#ffd27a']])}"/><rect x="150" y="160" width="260" height="200" fill="#c86b3c"/><path d="M130 160 L280 70 L430 160Z" fill="#8a3b2a"/><rect x="250" y="260" width="60" height="100" fill="#3a2014"/><rect x="180" y="200" width="50" height="50" fill="#ffe9b8"/><rect x="330" y="200" width="50" height="50" fill="#ffe9b8"/>` },
  { text: 'Call to order 📞', pic: (k) => `<rect width="560" height="420" fill="${lin([[0, '#e2f7e9'], [1, '#a8e0bd']])}"/><circle cx="280" cy="220" r="120" fill="#f4eadf"/><circle cx="280" cy="220" r="90" fill="#e8a54b"/><circle cx="250" cy="190" r="14" fill="#c4452f"/><circle cx="310" cy="240" r="14" fill="#c4452f"/><circle cx="270" cy="260" r="14" fill="#c4452f"/>` },
];
function post(i, k) {
  const p = POSTS[i];
  return `<g transform="translate(540 600) scale(${f2(k)})"><rect x="-300" y="-330" width="600" height="660" rx="30" fill="#fff" filter="${shadowF(20, 26, .45)}"/>
   <circle cx="-250" cy="-280" r="26" fill="${lin([[0, '#ffb35c'], [1, '#e84a76']])}"/><text x="-212" y="-270" font-family="Inter" font-weight="800" font-size="26" fill="#111">your.business</text><text x="250" y="-270" font-family="Inter" font-weight="800" font-size="30" fill="#111" text-anchor="end">···</text>
   <g transform="translate(-280 -240)">${p.pic(k)}</g>
   <text x="-270" y="250" font-family="Inter" font-weight="800" font-size="46" fill="#111">${esc(p.text)}</text>
   <text x="-270" y="296" font-family="Inter" font-weight="400" font-size="24" fill="#8e8e8e">View all comments</text></g>`;
}
function label(txt, x, y, col, k) { if (k <= 0) return ''; const w = measure(txt, 34) + 50; return `<g transform="translate(${x} ${y}) scale(${f2(k)})"><rect x="${f2(-w / 2)}" y="-30" width="${f2(w)}" height="60" rx="30" fill="${col}"/><text x="0" y="12" font-family="Archivo Black" font-size="34" fill="#0d0a12" text-anchor="middle">${txt}</text></g>`; }
function bubble(text, k, y = 1060) {
  if (k <= 0) return '';
  const size = measure(text, 56) > 860 ? 46 : 56, w = Math.min(980, measure(text, size) + 90);
  return `<g transform="translate(540 ${y}) scale(${f2(k)})"><rect x="${f2(-w / 2)}" y="-64" width="${f2(w)}" height="128" rx="40" fill="#fff" stroke="#0d0a12" stroke-width="7"/><path d="M-30 62 L0 110 L30 62Z" fill="#fff" stroke="#0d0a12" stroke-width="7"/><rect x="-34" y="52" width="68" height="16" fill="#fff"/>
   <text x="0" y="${f2(size * .36)}" font-family="Archivo Black" font-size="${size}" fill="#0d0a12" text-anchor="middle">${esc(text)}</text></g>`;
}
function numTag(n, x, y, k, col) {
  if (k <= 0) return '';
  return `<g transform="translate(${x} ${y}) scale(${f2(k)})"><circle r="80" fill="${col}" stroke="#0d0a12" stroke-width="9"/><text x="0" y="36" font-family="Archivo Black" font-size="104" fill="#0d0a12" text-anchor="middle">${n}</text></g>`;
}
function bg(t, col) {
  return `<rect width="1080" height="1920" fill="${lin([[0, '#211a3a'], [1, '#3a2856']])}"/>
   ${Array.from({ length: 10 }, (_, i) => `<circle cx="${f2((i * 233 + t * 14) % 1080)}" cy="${(i * 397) % 1920}" r="${70 + (i % 3) * 40}" fill="${col}" opacity=".12" filter="${blurF(30)}"/>`).join('')}
   <path d="M0 1000 L1080 940 L1080 1920 L0 1920Z" fill="#000" opacity=".22"/>`;
}
function round(t, i) {
  const r = R[i], col = COLS[i], a = t - r.at;
  const kIn = E.out(seg(t, r.at, r.at + .35));
  const cAt = S(r.say);
  const talk = env(r.who, t);
  const reading = t > cAt - .15;
  const moods = ['annoyed', 'nervous', 'neutral', 'shock'];
  let s = bg(t, col);
  s += `<g transform="translate(${f2(600 * (1 - kIn))} 0)">${post(i, 1)}</g>`;
  s += label('YOUR PAGE SAYS', 540, 220, '#ffffff', sp(t, r.at + .05, .3));
  s += numTag(i + 1, 140, 250, sp(t, r.at + .1, .35), col);
  // customer bust from the bottom
  const up = E.out(seg(t, cAt - .4, cAt));
  const cy = lerp(3200, i === 2 ? 2400 : 2560, up);
  if (up > 0) {
    let extra = '';
    if (i === 1 && t > cAt + .9) extra = `<g transform="translate(840 1560) scale(${f2(sp(t, cAt + .9, .3))})"><rect x="-150" y="-60" width="300" height="120" rx="20" fill="#e84a5f"/><text x="0" y="16" font-family="Archivo Black" font-size="46" fill="#fff" text-anchor="middle">ERROR</text></g>`;
    if (i === 3 && t > cAt + .3) extra = `<g transform="translate(850 1560) rotate(${f2(Math.sin(t * 30) * 8)}) scale(${f2(sp(t, cAt + .3, .3))})"><rect x="-60" y="-110" width="120" height="220" rx="24" fill="#16161e"/><rect x="-50" y="-100" width="100" height="200" rx="18" fill="#2fbf71"/><text x="0" y="10" font-family="Archivo Black" font-size="60" fill="#fff" text-anchor="middle">📞</text></g>`;
    s += CUST[i]({ x: 540, y: cy, s: 1.05, t, talk, mood: reading ? moods[i] : 'neutral', blink: blinkAt(t, i), look: [0, -.2], headRot: i === 3 ? -6 : 3 }) + extra;
    s += label('WHAT THEY READ', 540, 985, col, sp(t, cAt - .2, .3));
  }
  s += bubble(L[r.say].say, sp(t, cAt + .05, .35), 1120);
  return s;
}
function shotIntro(t) {
  const k1 = sp(t, -.2, .3), k2 = sp(t, .35, .3);
  let s = bg(t, '#ffd84d');
  s += `<g transform="translate(540 600) rotate(-4) scale(${f2(k1)})"><rect x="-420" y="-110" width="840" height="220" rx="30" fill="#fff" stroke="#0d0a12" stroke-width="8"/><text x="0" y="-12" font-family="Archivo Black" font-size="64" fill="#0d0a12" text-anchor="middle">WHAT YOUR PAGE SAYS</text><text x="0" y="66" font-family="Inter" font-weight="800" font-size="44" fill="#666" text-anchor="middle">"DM for price 💬"</text></g>`;
  s += `<text x="540" y="890" font-family="Archivo Black" font-size="80" fill="#ffd84d" text-anchor="middle" opacity="${f2(k2)}">VS</text>`;
  s += `<g transform="translate(540 1150) rotate(3) scale(${f2(k2)})"><rect x="-420" y="-110" width="840" height="220" rx="30" fill="#ffd84d" stroke="#0d0a12" stroke-width="8"/><text x="0" y="-12" font-family="Archivo Black" font-size="64" fill="#0d0a12" text-anchor="middle">WHAT THEY READ</text><text x="0" y="66" font-family="Inter" font-weight="800" font-size="44" fill="#0d0a12" text-anchor="middle">"...it's expensive."</text></g>`;
  return s;
}
function shotEnd(t) {
  const k = sp(t, T_E, .45);
  let s = endStage(t - T_E);
  s += `<text x="540" y="300" font-family="Archivo Black" font-size="62" fill="#fff" text-anchor="middle" opacity="${f2(k)}">Which one are you</text><text x="540" y="380" font-family="Archivo Black" font-size="62" fill="#ffd84d" text-anchor="middle" opacity="${f2(k)}">guilty of?</text>`;
  POSTS.forEach((p, i) => {
    const kk = sp(t, T_E + .1 + i * .12, .35), x = 290 + (i % 2) * 500, y = 640 + Math.floor(i / 2) * 330 + Math.sin(t * 2 + i) * 8;
    if (kk <= 0) return;
    s += `<g transform="translate(${x} ${y}) scale(${f2(kk)})"><rect x="-220" y="-120" width="440" height="240" rx="28" fill="#fff"/><text x="0" y="18" font-family="Inter" font-weight="800" font-size="38" fill="#111" text-anchor="middle">${esc(p.text)}</text></g>` + numTag(i + 1, x - 200, y - 110, kk * .7, COLS[i]);
  });
  s += commentBox(t, sp(t, T_E + .6, .45), '1, 2, 3 or 4', 'be honest', 1420);
  return s;
}
function frame(t) {
  let s;
  if (t < R[0].at) s = shotIntro(t);
  else if (t < T_E) { let i = 0; for (let j = 0; j < 4; j++) if (t >= R[j].at) i = j; s = round(t, i); }
  else s = shotEnd(t);
  const custLines = ['l3', 'l5', 'l7', 'l9'];
  return finish(t, s, { liveEnd: T_E, capEnd: T_E, cuts: [R[0].at, R[1].at, R[2].at, R[3].at, T_E], noCap: custLines, endNoCap: ['l10'], accent: ['read.', 'price.', 'bio.', 'daily.', 'order.', 'customers'], capY: t => t < R[0].at ? 1500 : 1700 });
}
