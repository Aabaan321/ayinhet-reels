// Salon: "She called three times" -> call three is Mama, who booked across the street
const L = {}; TL.lines.forEach(l => L[l.id] = l);
const TOTAL = TL.total;
const S = id => L[id].start, En = id => L[id].end;
const env = envK;
const T_B = S('l3') - .25;          // call two
const T_C = S('l5') - .3;           // title: call three
const T_D = S('l6') - .25;          // Nadia answers, Mama pip
const T_E = S('l7') + 2.35;         // street reveal (on "so I booked")
const T_F = En('l8') + .25;         // verdict
const T_G = S('l9') + 1.05;         // ending (on "your website takes the booking")

const NADIA = o => person({ body: 'slim', skin: '#e0a87e', top: '#24242e', topD: '#17171f', hair: 'bun', hairC: '#3a1f16', lashes: true, earrings: true, lip: '#b0334f', legs: '#3b2a4a', seed: 2, ...o });
const MAMA = o => person({ body: 'round', skin: '#d39a72', top: '#7b3fa0', hair: 'bun', hairC: '#b9b2a6', glasses: true, earrings: true, necklace: true, lip: '#a03a4a', seed: 4, ...o });
const RIVAL = o => person({ body: 'slim', skin: '#f0c7a3', top: '#ff8fb5', hair: 'long', hairC: '#c46a2a', lashes: true, seed: 6, ...o });
const bN = t => blinkAt(t, .6), bM = t => blinkAt(t, 1.9);

// ---------- props ----------
function dryer(x, y, rot, on, t) {
  const air = on ? Array.from({ length: 5 }, (_, i) => { const a = (t * 2.4 + i / 5) % 1; return `<path d="M${f2(-150 - a * 160)} ${f2(-30 + i * 14 - 30)} q-30 ${f2(Math.sin(t * 9 + i) * 14)} -60 0" stroke="#fff" stroke-width="${f2(8 * (1 - a))}" fill="none" stroke-linecap="round" opacity="${f2(.8 * (1 - a))}"/>`; }).join('') : '';
  return `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(rot + (on ? Math.sin(t * 40) * 1.5 : 0))})">${air}
   <rect x="-20" y="-6" width="44" height="120" rx="18" fill="#ff5d8f"/><path d="M-150 -70 L40 -70 Q90 -70 90 -20 Q90 30 40 30 L-150 30Z" fill="#ff7aa6"/>
   <rect x="-178" y="-60" width="40" height="80" rx="10" fill="#d94d7a"/><circle cx="40" cy="-20" r="30" fill="#ffd1e0"/><circle cx="40" cy="-20" r="14" fill="#ff5d8f"/></g>`;
}
function foilBrush(x, y, rot) {
  return `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(rot)})"><rect x="-12" y="-150" width="24" height="170" rx="10" fill="#2a2a38"/><rect x="-26" y="-210" width="52" height="80" rx="12" fill="#7c5cff"/>
   <path d="M-90 30 L60 -20 L80 40 L-70 90Z" fill="#d9dde6" stroke="#aab1c0" stroke-width="4"/><path d="M-60 40 L50 4" stroke="#fff" stroke-width="5" opacity=".7"/></g>`;
}
function salonChair(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-26" y="-240" width="52" height="200" fill="#9aa0ad"/><ellipse cx="0" cy="-30" rx="170" ry="34" fill="#7e8494"/>
   <rect x="-170" y="-520" width="340" height="300" rx="70" fill="#2fb39b"/><rect x="-150" y="-760" width="300" height="300" rx="80" fill="#2fb39b"/><rect x="-196" y="-470" width="56" height="150" rx="24" fill="#23907d"/><rect x="140" y="-470" width="56" height="150" rx="24" fill="#23907d"/></g>`;
}
function seated(t, x, y, s, o = {}) {   // client under a cape, head wet / foils
  const foils = o.foils ? Array.from({ length: 7 }, (_, i) => `<rect x="${-110 + i * 32}" y="${-790 + Math.abs(i - 3) * 14}" width="34" height="90" rx="6" fill="#d9dde6" stroke="#aab1c0" stroke-width="3" transform="rotate(${(i - 3) * 14} ${-94 + i * 32} -700)"/>`).join('') : '';
  return `<g transform="translate(${x} ${y}) scale(${s})">
   <ellipse cx="0" cy="-640" rx="120" ry="130" fill="${o.skin || '#c98a5e'}"/>
   <path d="M-128 -630 C-150 -780 150 -790 128 -630 C110 -720 -110 -720 -128 -630Z" fill="${o.hair || '#2a1712'}"/>${foils}
   <path d="M-70 -650 q20 -12 40 0 M30 -650 q20 -12 40 0" stroke="#3a2214" stroke-width="8" fill="none" stroke-linecap="round"/>
   <path d="M-30 -585 q30 16 60 0" stroke="#7a3324" stroke-width="8" fill="none" stroke-linecap="round"/>
   <path d="M-230 -520 Q0 -600 230 -520 L280 -120 Q0 -80 -280 -120Z" fill="#f1e9f3"/><path d="M-230 -520 Q0 -600 230 -520" stroke="#d9c7de" stroke-width="10" fill="none"/></g>`;
}

// ---------- backgrounds ----------
function salon(t, dim = 0) {
  const k = 1 - dim;
  const bottle = (x, y, h, c) => `<rect x="${x}" y="${y - h}" width="34" height="${h}" rx="10" fill="${c}"/><rect x="${x + 9}" y="${y - h - 18}" width="16" height="22" rx="4" fill="#2a2a38"/>`;
  return `<rect x="-400" y="-300" width="1880" height="2600" fill="${lin([[0, '#f7d6df'], [1, '#efc1cf']])}"/>
   ${Array.from({ length: 16 }, (_, i) => `<rect x="${-400 + i * 120}" y="-300" width="60" height="1500" fill="#f3c9d5" opacity=".5"/>`).join('')}
   <g transform="translate(540 330)" filter="${k > .3 ? glowF(14, '#ff4f9a', .9 * k) : 'none'}"><text x="0" y="0" font-family="DM Serif" font-size="100" fill="${k > .3 ? '#fff0f6' : '#a58a93'}" text-anchor="middle">Salon Nadia</text></g>
   <ellipse cx="320" cy="760" rx="230" ry="280" fill="#d9a441"/><ellipse cx="320" cy="760" rx="205" ry="255" fill="${lin([[0, '#e9f4ff'], [1, '#b9d3ea']])}"/>
   <path d="M200 600 L300 560 L240 900Z" fill="#fff" opacity=".35"/>
   <ellipse cx="870" cy="760" rx="200" ry="250" fill="#d9a441"/><ellipse cx="870" cy="760" rx="178" ry="226" fill="${lin([[0, '#e9f4ff'], [1, '#b9d3ea']])}"/>
   <rect x="-400" y="1060" width="1880" height="40" fill="#fbe9ee"/>
   <rect x="-400" y="1100" width="1880" height="380" fill="#e6a9bb"/>
   ${Array.from({ length: 12 }, (_, i) => bottle(-60 + i * 110, 1060, 60 + (i * 37) % 50, ['#7c5cff', '#2fb39b', '#ffd84d', '#ff7aa6'][i % 4])).join('')}
   <rect x="-400" y="1480" width="1880" height="900" fill="${lin([[0, '#fdf3f6'], [1, '#e9d5dc']])}"/>
   ${Array.from({ length: 12 }, (_, i) => `<path d="M${-400 + i * 180} 1480 L${-700 + i * 260} 2400" stroke="#e2c6cf" stroke-width="5"/>`).join('')}
   <path d="M1020 1480 q-60 -120 -20 -260 q40 80 50 260Z M1070 1480 q30 -170 110 -230 q-40 120 -60 230Z" fill="#3f7a4c"/><path d="M970 1480 L1130 1480 L1110 1600 L990 1600Z" fill="#c86b3c"/>
   ${dim > 0 ? `<rect x="-400" y="-300" width="1880" height="2600" fill="#1c2236" opacity="${f2(.55 * dim)}"/>` : ''}`;
}
function street(t) {
  const shop = (x, name, col, awn, glow) => `<g transform="translate(${x} 0)"><rect x="0" y="420" width="500" height="1060" fill="${col}"/>
    ${Array.from({ length: 6 }, (_, i) => `<path d="M${i * 84} 600 L${i * 84 + 84} 600 L${i * 84 + 84} 680 Q${i * 84 + 42} 720 ${i * 84} 680Z" fill="${i % 2 ? '#fff' : awn}"/>`).join('')}
    <rect x="0" y="560" width="500" height="44" fill="${awn}"/>
    <text x="250" y="520" font-family="DM Serif" font-size="68" fill="#fff" text-anchor="middle" filter="${glow ? glowF(10, '#fff', .7) : 'none'}">${name}</text>
    <rect x="40" y="760" width="420" height="520" rx="14" fill="${lin([[0, '#fff6e9'], [1, '#ffd9c2']])}"/><rect x="40" y="760" width="420" height="520" rx="14" fill="none" stroke="#3a2a33" stroke-width="12"/></g>`;
  return `<rect x="-400" y="-300" width="1880" height="2600" fill="${lin([[0, '#9fd4ff'], [1, '#d9efff']])}"/>
   <circle cx="900" cy="200" r="80" fill="#fff4c2"/>
   ${shop(20, 'Salon Nadia', '#c77d93', '#ff7aa6', false)}${shop(560, 'Glow Studio', '#6b5bd6', '#ffd84d', true)}
   <rect x="-400" y="1480" width="1880" height="900" fill="#8a8f9c"/><rect x="-400" y="1480" width="1880" height="30" fill="#c9ccd4"/>
   ${Array.from({ length: 8 }, (_, i) => `<rect x="${-300 + i * 200}" y="1700" width="110" height="18" rx="6" fill="#fff" opacity=".8"/>`).join('')}`;
}

// ---------- shots ----------
function shotA(t) {   // call one + call two in the salon
  const two = t >= T_B;
  const ring1 = t > .25 && t < En('l2') + .15, ring2 = t > T_B + .1 && t < En('l4') + .15;
  const ring = ring1 || ring2;
  const missed = t > En('l4') + .15 ? 2 : t > En('l2') + .15 ? 1 : 0;
  const n = env('nadia', t);
  const shout = (t > S('l2') - .1 && t < En('l2') + .3) || (t > S('l4') - .1 && t < En('l4') + .3);
  let z = 1.05 + .06 * seg(t, 0, T_B), cx = 560, cy = 1010;
  if (two) { const k = E.io(seg(t, T_B, T_B + .5)); z = lerp(1.25, 1.18, seg(t, T_B, T_C)); cx = lerp(560, 600, k); cy = 1000; }
  const [sx, sy] = shake(t, S('l4'), 14, .3);
  const mood = shout ? (two ? 'shock' : 'annoyed') : 'happy';
  const look = shout ? [.9, 0] : [-.3, .5];
  const arms = two ? { armL: [-150, -40], armR: [150, 30] } : { armL: [-30, 120], armR: [140, 40] };
  const prop = two ? (A, B) => foilBrush(A.hx, A.hy, -20) + foilBrush(B.hx, B.hy, 30) : (A, B) => dryer(B.hx + 40, B.hy - 30, 0, true, t) + `<circle cx="${f2(A.hx)}" cy="${f2(A.hy)}" r="10" fill="none"/>`;
  const nd = NADIA({ x: 600, y: 1800, s: .8, t, talk: n, mood, blink: shout ? 0 : bN(t), look, headRot: shout ? 6 : -4, ...arms, prop });
  return `<g transform="translate(${f2(sx)} ${f2(sy)})"><g transform="${camT(cx, cy, z)}">${salon(t)}${salonChair(330, 1800, .8)}${seated(t, 330, 1600, .72, { foils: two })}${nd}
    <rect x="780" y="1290" width="420" height="40" rx="10" fill="#fbe9ee"/>${ringingPhone(930, 1215, t, ring, { s: .8, name: 'CALLING', missed })}</g></g>
   ${banner('WAIT FOR CALL 3', 600, sp(t, .2, .4) * (1 - seg(t, S('l2') - .3, S('l2'))), { size: 66 })}
   ${chip(t, .3, two ? 'CALL 2' : 'CALL 1')}
   ${missed === 1 && !two ? sticker('MISSED CALL', 540, 330, sp(t, En('l2') + .15, .35), { bg: '#e84a5f', fg: '#fff', rot: 4 }) : ''}
   ${missed === 2 ? sticker('MISSED AGAIN', 540, 330, sp(t, En('l4') + .15, .35), { bg: '#e84a5f', fg: '#fff', rot: -4 }) : ''}`;
}
function shotB(t) {   // title card: call three
  const z = 1.1 + .1 * seg(t, T_C, T_D);
  return `<g transform="${camT(600, 1000, z)}">${salon(t, .6)}${salonChair(330, 1800, .8)}${seated(t, 330, 1600, .72, { foils: true })}
   ${NADIA({ x: 600, y: 1800, s: .8, t, talk: 0, mood: 'nervous', blink: bN(t), look: [.9, 0], armL: [-150, -40], armR: [150, 30] })}
   ${ringingPhone(930, 1215, t, true, { s: .8, name: 'CALL 3' })}</g>${titleCard(t, T_C + .05, 'CALL THREE.', 'SHE ANSWERS')}`;
}
function shotD(t) {   // Nadia on the phone, Mama in a call bubble
  const n = env('nadia', t), m = env('mama', t);
  const z = 1.55 + .1 * seg(t, T_D, T_E), cx = 600, cy = 930;
  const mood = t > S('l7') + 1.3 ? 'shock' : 'happy';
  const nd = NADIA({ x: 600, y: 1800, s: .8, t, talk: n, mood, blink: mood === 'shock' ? 0 : bN(t), look: [.6, 0], headRot: 4, armL: [-30, 120], armR: [-150, -30],
    prop: (A, B) => phoneProp(B.hx - 10, B.hy - 30, 60, 110, -20, '#2fbf71') });
  const inner = MAMA({ x: 0, y: 790, s: .85, t, talk: m, mood: t > S('l7') + 1.2 ? 'smug' : 'happy', blink: bM(t), look: [.3, 0], noShadow: true });
  return `<g transform="${camT(cx, cy, z)}">${salon(t)}${salonChair(330, 1800, .8)}${seated(t, 330, 1600, .72, { foils: true })}${nd}</g>
   ${pipCall(t, S('l7') - .3, T_E + .2, inner, 'MAMA', { x: 790, y: 470, bg: '#efe1ff', bg2: '#cdb5ff', col: '#7c5cff' })}`;
}
function shotE(t) {   // street reveal: Mama in the rival salon window, waving
  const a = t - T_E, m = env('mama', t), n = env('nadia', t);
  const k = E.io(seg(t, T_E, T_E + .8));
  const z = lerp(1.6, 1.0, k), cx = lerp(810, 540, k), cy = lerp(1000, 1000, k);
  const wave = Math.sin(t * 9) * 30;
  const mama = MAMA({ x: 810, y: 1380, s: .5, t, talk: m, mood: 'happy', blink: bM(t), look: [-.6, 0], armR: [-160 + wave * .3, -30], armL: [-20, 60] });
  const rival = RIVAL({ x: 980, y: 1420, s: .5, t, talk: 0, mood: 'happy', blink: blinkAt(t, 2.7), look: [-.5, .3], armL: [-40, 100], armR: [10, 10], flip: true });
  const shock = t > S('l8') - .2;
  const nd = NADIA({ x: 250, y: 1830, s: .62, t, talk: n, mood: shock ? 'shock' : 'nervous', blink: 0, look: [.9, -.1], headRot: shock ? 8 : 0, armL: shock ? [-160, -20] : [-30, 120], armR: shock ? [160, 20] : [30, -120] });
  const [sx, sy] = shake(t, S('l8'), 20, .35);
  return `<g transform="translate(${f2(sx)} ${f2(sy)})"><g transform="${camT(cx, cy, z)}">${street(t)}
    <g clip-path="${clip('<rect x="600" y="760" width="420" height="520" rx="14"/>')}">${salonChair(810, 1400, .5)}${mama}${rival}</g>
    ${sticker('BOOK ONLINE', 810, 720, 1, { bg: '#ffd84d', size: 34, rot: 0 })}
    ${nd}</g></g>
   ${sticker('EVEN MAMA BOOKED ONLINE', 540, 330, sp(t, T_E + .6, .4), { bg: '#7c5cff', fg: '#fff', rot: -3, size: 48 })}`;
}
function shotF(t) {
  const bg = `<g transform="${camT(250, 1000, 1.7 + .1 * (t - T_F))}">${street(t)}${NADIA({ x: 250, y: 1830, s: .62, t: T_F, talk: 0, mood: 'shock', blink: 0, look: [.9, -.1], headRot: 8, armL: [-160, -20], armR: [160, 20] })}</g>`;
  return verdict(t, T_F, 'HANDS FULL?', 'BOOKING MISSED.', bg);
}
function frame(t) {
  let s;
  if (t < T_C) s = shotA(t);
  else if (t < T_D) s = shotB(t);
  else if (t < T_E) s = shotD(t);
  else if (t < T_F) s = shotE(t);
  else if (t < T_G) s = shotF(t);
  else s = endLead(t, { T0: T_G, spreadAt: S('l10') + .9, boxAt: En('l10') - 1.7, main: ['clinic', 'Booking'], left: ['coffee', 'Café'], right: ['hotel', 'Hotel'] });
  return finish(t, s, { liveEnd: T_F, capEnd: T_G, cuts: [T_B, T_C, T_D, T_E], accent: ['three', 'mama', 'street', 'full', 'answers'], endNoCap: ['l10'] });
}
