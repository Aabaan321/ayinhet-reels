// Reach: "Every café has these three customers. Which one are you?" comment 1, 2 or 3
const L = {}; TL.lines.forEach(l => L[l.id] = l);
const TOTAL = TL.total;
const S = id => L[id].start, En = id => L[id].end;
const env = envK;
const T_1 = S('l2') - .25, T_2 = S('l4') - .2, T_3 = S('l6') - .2, T_E = En('l8') + .3;
const C1 = o => person({ body: 'slim', skin: '#c98a5e', top: '#4a6fd1', hair: 'short', hairC: '#2a1b14', beard: true, seed: 3, ...o });
const C2 = o => person({ body: 'slim', skin: '#f0c7a3', top: '#7d5bd6', hair: 'bun', hairC: '#c46a2a', glasses: true, lashes: true, earrings: true, seed: 4, ...o });
const C3 = o => person({ body: 'slim', skin: '#d9a273', top: '#2fb39b', hair: 'quiff', hairC: '#1b120e', seed: 6, ...o });
const bR = t => blinkAt(t, 0);

function counter() {
  return `<rect x="-400" y="1330" width="1880" height="1000" fill="#5e3a24"/><rect x="-400" y="1310" width="1880" height="40" rx="10" fill="#8f5c40"/>
   ${Array.from({ length: 14 }, (_, i) => `<rect x="${-380 + i * 140}" y="1370" width="110" height="900" rx="10" fill="#6e432d"/>`).join('')}
   <g transform="translate(980 1310)"><rect x="-70" y="-200" width="140" height="200" rx="14" fill="#c8ccd6"/><rect x="-50" y="-170" width="100" height="40" rx="8" fill="#2a2a38"/><circle cx="0" cy="-70" r="24" fill="#2a2a38"/></g>`;
}
function numTag(n, x, y, k, col = '#ffd84d') {
  if (k <= 0) return '';
  return `<g transform="translate(${x} ${y}) scale(${f2(k)})"><circle r="90" fill="${col}" stroke="#0d0a12" stroke-width="10"/><text x="0" y="40" font-family="Archivo Black" font-size="120" fill="#0d0a12" text-anchor="middle">${n}</text></g>`;
}
function scene(t, cust, rafiO = {}, dim = 0) {
  return `${cafe(t, dim)}${rafi({ x: 760, y: 1780, s: .74, t, talk: 0, mood: 'happy', blink: bR(t), look: [-.6, 0], armL: [-20, 60], armR: [22, -20], ...rafiO })}${counter()}${cust}`;
}
function shotA(t) {   // the line-up
  const z = 1.0 + .05 * seg(t, 0, T_1);
  const ks = [0, 1, 2].map(i => sp(t, .9 + i * .35, .35));
  const cust = C1({ x: 160, y: 1960, s: .62, t, mood: 'neutral', blink: blinkAt(t, 1), look: [.6, 0] })
    + C2({ x: 420, y: 1990, s: .62, t, mood: 'nervous', blink: blinkAt(t, 2), look: [.6, 0] })
    + C3({ x: 680, y: 2020, s: .62, t, mood: 'happy', blink: blinkAt(t, 3), look: [.6, 0] });
  return `<g transform="${camT(540, 1150, z)}">${scene(t, cust, { look: [-.8, .1] })}</g>
   ${numTag(1, 160, 900, ks[0])}${numTag(2, 430, 880, ks[1], '#2bd9ff')}${numTag(3, 700, 860, ks[2], '#ff7aa6')}
   ${banner('WHICH ONE ARE YOU?', 560, sp(t, .15, .4), { size: 70 })}`;
}
function shotB(t) {   // 1: asks for a menu under a giant menu board
  const c = env('c1', t);
  const k = E.io(seg(t, S('l3') + .6, En('l3') + .2));
  const z = lerp(1.2, 1.0, k), cx = lerp(560, 400, k), cy = lerp(1080, 900, k);
  const point = t > S('l3') + .7;
  const cust = C1({ x: 320, y: 1900, s: .8, t, talk: c, mood: 'neutral', blink: blinkAt(t, 1), look: [.7, 0], headRot: 3, armL: [-14, 10], armR: [-14, 10] });
  return `<g transform="${camT(cx, cy, z)}">${scene(t, cust, point ? { mood: 'annoyed', armR: [-100, -40], look: [-.9, -.4], headRot: -6 } : {})}</g>
   ${numTag(1, 150, 360, sp(t, T_1 + .05, .35))}
   ${point ? `<g opacity="${f2(sp(t, S('l3') + .8, .3))}"><path d="M640 820 Q560 640 420 600" stroke="#ffd84d" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M470 560 L410 600 L480 640" stroke="#ffd84d" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>` : ''}
   ${t > En('l3') ? sticker("IT'S RIGHT THERE", 540, 330, sp(t, En('l3'), .3), { bg: '#ffd84d', rot: 3 }) : ''}`;
}
function shotC(t) {   // 2: can't decide, the line grows
  const c = env('c2', t);
  const a = t - T_2;
  const q = Math.min(6, Math.floor(seg(t, S('l5') + .3, En('l5')) * 7));
  const queue = Array.from({ length: q }, (_, i) => `<g transform="translate(${1000 - i * 0} ${0})">${person({ body: 'slim', skin: ['#c98a5e', '#f0c7a3', '#a8714f'][i % 3], top: ['#e84a5f', '#ffd84d', '#4a6fd1', '#2fb39b'][i % 4], hair: ['short', 'long', 'quiff', 'bun'][i % 4], hairC: '#2a1b14', x: 880 + i * 110, y: 1980 + (i % 2) * 20, s: .5, t, mood: 'annoyed', blink: blinkAt(t, i), look: [-.8, 0], noShadow: true })}</g>`).join('');
  const z = 1.15 - .15 * E.io(seg(t, S('l5') + .5, En('l5'))), cx = 540 + 160 * E.io(seg(t, S('l5') + .5, En('l5'))), cy = 1080;
  const dots = [0, 1, 2].map(i => `<circle cx="${560 + i * 50}" cy="740" r="16" fill="#fff" opacity="${f2(.3 + .7 * ((Math.floor(t * 4) + i) % 3 === 0 ? 1 : 0))}"/>`).join('');
  const cust = C2({ x: 340, y: 1900, s: .8, t, talk: c, mood: 'nervous', blink: blinkAt(t, 2), look: [.5, -.6], headRot: 8 + Math.sin(t * 2) * 4, armL: [-14, 10], armR: [-150, -60] });
  return `<g transform="${camT(cx, cy, z)}">${scene(t, cust + queue, { mood: t > S('l5') + 1.2 ? 'annoyed' : 'happy', look: [-.8, 0] })}
    <g transform="translate(-60 0)"><rect x="480" y="680" width="220" height="120" rx="60" fill="#0d0a12" opacity=".8"/>${dots}</g></g>
   ${numTag(2, 150, 360, sp(t, T_2 + .05, .35), '#2bd9ff')}
   ${t > S('l5') + 1.0 ? chip(t, S('l5') + 1.0, `${Math.floor(1 + seg(t, S('l5') + 1, En('l5') + .3) * 14)} MIN LATER`, 760, 360, '#ffd84d') : ''}`;
}
function shotD(t) {   // 3: surprise me -> doesn't like surprises
  const c = env('c3', t);
  const give = sp(t, S('l7') + .9, .35);
  const sip = t > S('l8') - .2;
  const z = 1.12 + .08 * seg(t, T_3, T_E);
  const cup = (x, y) => `<g transform="translate(${f2(x)} ${f2(y)})"><path d="M-40 -90 L40 -90 L32 20 L-32 20Z" fill="${lin([[0, '#ff7aa6'], [.5, '#ffd84d'], [1, '#2bd9ff']])}"/><rect x="-44" y="-104" width="88" height="20" rx="8" fill="#fff"/><path d="M10 -104 L30 -170" stroke="#e84a5f" stroke-width="10"/>
     ${[0, 1, 2, 3].map(i => `<path d="M${-60 + i * 40} ${-130 - (i % 2) * 30} l8 -16 l8 16 l-8 16z" fill="#ffd84d" opacity="${f2(.5 + .5 * Math.sin(t * 8 + i))}"/>`).join('')}</g>`;
  const cust = C3({ x: 330, y: 1900, s: .8, t, talk: c, mood: sip ? 'annoyed' : 'happy', blink: sip ? 0 : blinkAt(t, 3), look: [.6, 0], headRot: sip ? -4 : 4,
    armL: [-14, 10], armR: give > .5 ? [-25, -95] : [-14, 10], prop: (A, B) => give > .5 ? cup(B.hx, B.hy + 10) : '' });
  const rafiO = { mood: sip ? 'shock' : 'happy', look: [-.8, 0], armL: give > 0 && give <= .5 ? [-120, -20] : [-20, 60], armR: [22, -20] };
  return `<g transform="${camT(560, 1080, z)}">${scene(t, cust, rafiO)}${give > 0 && give <= .5 ? cup(560, 1240) : ''}</g>
   ${numTag(3, 150, 360, sp(t, T_3 + .05, .35), '#ff7aa6')}
   ${t > S('l7') + .9 && !sip ? sticker('SURPRISE!', 540, 330, sp(t, S('l7') + .9, .3), { bg: '#2bd9ff', rot: -4 }) : ''}
   ${sip ? sticker('...', 540, 330, sp(t, S('l8') + .2, .3), { bg: '#e84a5f', fg: '#fff', rot: 3 }) : ''}`;
}
function headDisc(fn, x, y, n, col, t, k) {
  if (k <= 0) return '';
  const hi = Math.floor((t - T_E) / .7) % 3 === n - 1 ? 1 : 0;
  return `<g transform="translate(${x} ${f2(y + Math.sin(t * 2.4 + n) * 14)}) rotate(${f2(Math.sin(t * 1.8 + n) * 4)}) scale(${f2(k * (1 + .08 * hi))})">${hi ? `<circle r="172" fill="none" stroke="${col}" stroke-width="12"/>` : ''}<circle r="150" fill="#3c2c55" stroke="#fff" stroke-width="10"/>
   <g clip-path="${clip('<circle r="140"/>')}">${fn({ x: 0, y: 1060 * .95, s: .95, t, mood: 'happy', blink: blinkAt(t, n), look: [0, 0], noShadow: true })}</g>
   <g transform="translate(-110 -110)"><circle r="56" fill="${col}" stroke="#0d0a12" stroke-width="7"/><text x="0" y="24" font-family="Archivo Black" font-size="66" fill="#0d0a12" text-anchor="middle">${n}</text></g></g>`;
}
function shotE(t) {
  const a = t - T_E, k = sp(t, T_E + .1, .4);
  const flash = 1 - seg(t, T_E, T_E + .25);
  let s = endStage(a);
  s += `<text x="540" y="330" font-family="Archivo Black" font-size="80" fill="#fff" text-anchor="middle" opacity="${f2(k)}">Which one</text><text x="540" y="430" font-family="Archivo Black" font-size="80" fill="#ffd84d" text-anchor="middle" opacity="${f2(k)}">are you?</text>`;
  s += headDisc(C1, 230, 760, 1, '#ffd84d', t, sp(t, T_E + .2, .4)) + headDisc(C2, 540, 1000, 2, '#2bd9ff', t, sp(t, T_E + .35, .4)) + headDisc(C3, 850, 760, 3, '#ff7aa6', t, sp(t, T_E + .5, .4));
  const typed = t > T_E + 1.4 ? '2' : '';
  s += commentBox(t, sp(t, T_E + .8, .45), typed, 'Comment 1, 2 or 3. Be honest.', 1330);
  s += `<text x="540" y="1720" font-family="Inter" font-weight="800" font-size="34" fill="#b9a8e8" text-anchor="middle" opacity="${f2(k)}">Follow @ayinhet for more</text>`;
  return s + (flash > 0 ? `<rect width="1080" height="1920" fill="#fff" opacity="${f2(flash)}"/>` : '');
}
function frame(t) {
  let s;
  if (t < T_1) s = shotA(t);
  else if (t < T_2) s = shotB(t);
  else if (t < T_3) s = shotC(t);
  else if (t < T_E) s = shotD(t);
  else s = shotE(t);
  return finish(t, s, { liveEnd: T_E, capEnd: T_E, cuts: [T_1, T_2, T_3, T_E], accent: ['three', 'menu', 'good', 'surprise', 'surprises', 'one', 'two'], endNoCap: ['l9'], capY: () => 1560 });
}
