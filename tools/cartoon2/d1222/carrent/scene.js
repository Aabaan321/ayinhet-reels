// Car rental: tourist asks "Is the SUV free tomorrow?" -> "Let me check with my manager" -> 3 hours later he books the one that replied instantly -> next morning: "Good news, the SUV is free!" "I know. I'm driving one."
const T_B = S('l2') - .3;           // WhatsApp chat
const T_C = S('l4') - .2;           // 3 hours later -> next company (real automation demo)
const T_D = S('l6') - .2;           // next morning, driving
const T_F = S('l9') - .2;           // verdict
const T_G = S('l10') - .25;         // ending
const DAN = o => person({ body: 'slim', skin: '#f1c9a5', top: '#2f8a86', hair: 'short', hairC: '#6b4a2b', legs: '#3b4660', seed: 4, ...o });
const bD = t => blinkAt(t, .8);

function airport(t) {
  return `<rect x="-400" y="-300" width="1880" height="2600" fill="${lin([[0, '#cfe6f5'], [1, '#e9f1f6']])}"/>
   <rect x="-400" y="300" width="1880" height="820" fill="${lin([[0, '#8fc6ee'], [1, '#d8eefb']])}"/>
   ${Array.from({ length: 9 }, (_, i) => `<rect x="${-400 + i * 220}" y="300" width="18" height="820" fill="#7a8a99"/>`).join('')}
   <g transform="translate(${f2(1300 - ((t * 120) % 1900))} 560)"><path d="M0 0 L260 -10 Q300 0 260 10 L0 20 Z" fill="#fff"/><path d="M110 0 L60 -90 L90 -90 L170 0Z M110 10 L60 90 L90 90 L170 10Z" fill="#e6eef5"/><path d="M10 0 L-20 -50 L10 -50 L40 0Z" fill="#e84a5f"/></g>
   <rect x="-400" y="1110" width="1880" height="30" fill="#5d6b7a"/>
   <g transform="translate(540 430)"><rect x="-300" y="-60" width="600" height="120" rx="16" fill="#1d2633"/><text x="0" y="22" font-family="Archivo Black" font-size="60" fill="#ffd84d" text-anchor="middle">ARRIVALS</text></g>
   <rect x="-400" y="1500" width="1880" height="900" fill="${lin([[0, '#c3cbd3'], [1, '#9aa5b0']])}"/>
   ${Array.from({ length: 10 }, (_, i) => `<line x1="${-400 + i * 220}" y1="1500" x2="${-700 + i * 300}" y2="2300" stroke="#8b96a1" stroke-width="5" opacity=".5"/>`).join('')}`;
}
function suitcase(x, y) { return `<g transform="translate(${x} ${y})"><rect x="-90" y="-260" width="180" height="250" rx="26" fill="#e84a5f"/><rect x="-40" y="-300" width="80" height="50" rx="14" fill="none" stroke="#333" stroke-width="12"/><line x1="-40" y1="-240" x2="-40" y2="-30" stroke="#c23b4f" stroke-width="10"/><line x1="40" y1="-240" x2="40" y2="-30" stroke="#c23b4f" stroke-width="10"/><circle cx="-60" cy="0" r="14" fill="#222"/><circle cx="60" cy="0" r="14" fill="#222"/></g>`; }
function shotA(t) {
  const d = env('dan', t);
  const z = 1.04 + .07 * seg(t, 0, T_B);
  return `<g transform="${camT(540, 1080, z)}">${airport(t)}${suitcase(820, 1560)}
    ${DAN({ x: 470, y: 1560, s: .88, t, talk: d, mood: 'happy', blink: bD(t), look: [.2, .5], armL: [-150, -60], armR: [14, -10], prop: (A, B) => phoneProp(B.hx, B.hy - 60, 110, 190, 0, '#dff7e6', 1) })}</g>
   ${banner('WAIT FOR THE REPLY', 1080, sp(t, -.25, .4), { size: 66 })}
   ${chip(t, .3, 'CAR RENTAL', 820, 360, '#7dffb0')}`;
}
function waHeader(name, sub) {
  return `<rect width="600" height="150" fill="#075e54"/><path d="M40 95 l-18 -18 l18 -18" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>
   <circle cx="110" cy="80" r="40" fill="#25d366"/><text x="110" y="95" font-family="Archivo Black" font-size="38" fill="#fff" text-anchor="middle">${name[0]}</text>
   <text x="168" y="74" font-family="Inter" font-weight="800" font-size="32" fill="#fff">${esc(name)}</text><text x="168" y="112" font-family="Inter" font-weight="400" font-size="24" fill="#cfe9e4">${esc(sub)}</text>`;
}
function chat(t, tt) {   // the slow rental's chat
  const msgs = [{ at: S('l2') + .1, me: 1, text: 'Hi! Is the SUV free\ntomorrow?' }, { at: S('l3'), me: 0, text: 'Let me check with\nmy manager.' }];
  return dmScreen(tt ?? t, { name: 'x' }, msgs) + `<rect width="600" height="151" fill="#ece5dd" opacity="0"/>` + waHeader('Car Rental', t > S('l3') + 1.0 ? 'last seen 3 hours ago' : 'online');
}
function shotB(t) {
  const k = E.out(seg(t, T_B, T_B + .35));
  const d = env('dan', t);
  const inner = DAN({ x: 0, y: 830, s: .8, t, talk: d, mood: t > S('l3') + .4 ? 'annoyed' : 'happy', blink: bD(t), look: [-.3, .2] });
  return blobBg(t, ['#25d366', '#6c4cf5', '#ffc57a'], ['#14302c', '#23394a'])
    + bigPhone(t, chat(t), { s: lerp(1.35, 1.22, k), y: 1010 })
    + react(t, T_B + .3, inner, 'DAN', { col: '#2f8a86' })
    + (t > S('l3') + .7 ? sticker('MANAGER?', 520, 1050, sp(t, S('l3') + .7, .35), { bg: '#ffd84d', rot: -5, size: 60 }) : '');
}
function shotC(t) {   // 3 hours later, still nothing -> next company replies instantly (real automation demo)
  const at2 = S('l5') + .3;
  const sw = E.io(seg(t, at2 - .2, at2 + .25));
  const d = env('dan', t);
  const demo = `<rect width="600" height="1200" fill="#0d0b16"/><image href="${demoFrame('autocar', Math.max(0, t - at2) * 1.7 + 3.0)}" x="0" y="0" width="600" height="1200" preserveAspectRatio="xMidYMin slice"/>`;
  const content = sw <= 0 ? chat(t) : `<g transform="translate(${f2(-600 * sw)} 0)">${chat(t)}</g><g transform="translate(${f2(600 - 600 * sw)} 0)">${demo}</g>`;
  const mood = t < at2 ? 'angry' : t < at2 + 1.2 ? 'neutral' : 'happy';
  const inner = DAN({ x: 0, y: 830, s: .8, t, talk: d, mood, blink: bD(t), look: [-.3, .2] });
  return blobBg(t, ['#25d366', '#6c4cf5', '#ffc57a'], ['#14302c', '#23394a'])
    + bigPhone(t, content, { s: 1.0, y: 900 })
    + chip(t, t < at2 ? T_C + .05 : at2, t < at2 ? '3 HOURS LATER' : 'NEXT COMPANY', 800, 250, t < at2 ? '#ff8a8a' : '#7dffb0')
    + react(t, T_C + .1, inner, 'DAN', { col: '#2f8a86', x: 190, y: 1400 })
    + (t > at2 + .9 ? sticker('INSTANT REPLY', 700, 1560, sp(t, at2 + .9, .35), { bg: '#7dffb0', rot: 4, size: 56 }) : '');
}
function road(t, speed) {
  const off = (t * speed) % 240;
  return `<rect x="-400" y="-300" width="1880" height="2600" fill="${lin([[0, '#ffd9a8'], [.5, '#ffeccc'], [1, '#bfe3f5']])}"/>
   <circle cx="820" cy="520" r="110" fill="#fff4cf"/>
   ${[[0, 700, 120, 420], [140, 620, 90, 500], [250, 760, 140, 360], [420, 540, 70, 580], [520, 720, 130, 400], [700, 650, 100, 470], [820, 780, 150, 340], [990, 600, 80, 520]].map(([x, y, w, h], i) => `<rect x="${f2(((x - t * 30) % 1300 + 1300) % 1300 - 120)}" y="${y}" width="${w}" height="${h}" fill="${['#9fb3c8', '#8aa0b8', '#b3c4d6'][i % 3]}"/>`).join('')}
   <rect x="-400" y="1120" width="1880" height="1200" fill="#4a4f5a"/><rect x="-400" y="1100" width="1880" height="24" fill="#c9ccd3"/>
   ${Array.from({ length: 12 }, (_, i) => `<rect x="${f2(-400 + i * 240 - off)}" y="1520" width="140" height="22" rx="8" fill="#fff"/>`).join('')}
   <rect x="-400" y="1880" width="1880" height="30" fill="#ffd84d"/>`;
}
function suv(t, d) {   // SUV with Dan at the wheel
  const sp_ = t * 18;
  const wheel = x => `<g transform="translate(${x} 1440) rotate(${f2(sp_ * 57)})"><circle r="92" fill="#1b1b22"/><circle r="50" fill="#b9bfc8"/><rect x="-8" y="-46" width="16" height="92" fill="#7d848e"/><rect x="-46" y="-8" width="92" height="16" fill="#7d848e"/></g>`;
  const win = clip('<path d="M330 1000 L470 880 L700 880 L700 1110 L330 1110Z"/>');
  return `<g transform="translate(0 ${f2(Math.sin(t * 14) * 3)})">
   <path d="M120 1400 L120 1150 Q140 1110 300 1100 L450 870 Q470 850 520 850 L860 850 Q900 850 920 880 L980 1100 Q1010 1120 1010 1160 L1010 1400Z" fill="#1f6feb"/>
   <path d="M120 1300 L1010 1300 L1010 1400 L120 1400Z" fill="#1858bd"/>
   <g clip-path="${win}"><rect x="320" y="870" width="400" height="260" fill="#cfe8ff"/>${DAN({ x: 560, y: 1700, s: .62, t, talk: d, mood: t > S('l8') ? 'smug' : 'happy', blink: bD(t), look: [.5, 0], seated: true, noShadow: true })}</g>
   <path d="M730 880 L880 880 L950 1110 L730 1110Z" fill="#cfe8ff" opacity=".9"/><rect x="712" y="870" width="20" height="250" fill="#1f6feb"/>
   <rect x="960" y="1160" width="50" height="40" rx="10" fill="#ffd84d"/>${wheel(300)}${wheel(830)}</g>`;
}
function shotD(t) {
  const d = env('dan', t);
  return `<g transform="${camT(560, 1080, 1.02)}">${road(t, 900)}${suv(t, d)}</g>
   ${chip(t, T_D + .05, 'NEXT MORNING', 800, 250, '#ffd84d')}
   ${notifBanner(t, S('l7') - .1, 'Car Rental', 'Good news sir!\nThe SUV is free!', { col: '#25d366', letter: 'S', y: 470, h: 230 })}
   ${t > S('l8') + .6 ? sticker('TOO LATE', 540, 760, sp(t, S('l8') + .6, .35), { bg: '#e84a5f', fg: '#fff', rot: -4, size: 70 }) : ''}`;
}
function shotF(t) {
  const bg = blobBg(t, ['#25d366', '#6c4cf5', '#ffc57a'], ['#14302c', '#23394a']) + bigPhone(T_F, chat(T_F, T_F), { s: 1.22, y: 1010 });
  return verdict(t, T_F, 'REPLIED NEXT DAY.', 'CUSTOMER GONE.', bg);
}
function frame(t) {
  let s;
  if (t < T_B) s = shotA(t);
  else if (t < T_C) s = shotB(t);
  else if (t < T_D) s = shotC(t);
  else if (t < T_F) s = shotD(t);
  else if (t < T_G) s = shotF(t);
  else s = endLead(t, { T0: T_G, spreadAt: S('l10') + .9, boxAt: En('l10') - 1.7, main: ['autocar', 'Instant replies'], left: ['hotel', 'Hotel'], right: ['clinic', 'Clinic'] });
  return finish(t, s, { liveEnd: T_F, capEnd: T_G, cuts: [T_B, T_C, T_D, T_F], accent: ['manager.', 'three', 'hours', 'driving', 'first.', 'free!', 'reply.'], endNoCap: ['l10'], capY: t => (t >= T_B && t < T_D) ? 1700 : 1500 });
}
