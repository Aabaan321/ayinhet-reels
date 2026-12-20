// Back in 5: the sign says back in 5 minutes. Minute 50. Day 2. "Sorry! I was answering DMs." "One of them was mine!"
const T_B = S('l2') - .2;    // minute 5
const T_C = S('l3') - .2;    // minute 50
const T_D = S('l5') - .2;    // day 2
const T_E = S('l6') - .25;   // owner runs in
const T_X = S('l7') - .15;   // her phone: seen
const T_F = En('l7') + .3;   // verdict
const T_G = S('l8') + 1.0;   // ending
const NOUR = o => person({ body: 'slim', skin: '#a8714f', top: '#f0805e', topD: '#d4653f', hair: 'bun', hairC: '#2a1712', lashes: true, lip: '#a8344a', legs: '#3a3550', seed: 3, ...o });
const OWN = o => person({ body: 'round', skin: '#e6b08a', top: '#7c5cff', topD: '#5f43d6', hair: 'bald', hairC: '#3a2414', mustache: true, legs: '#3a3a48', seed: 8, ...o });
const bN = t => blinkAt(t, 1.3);

function shopFront(t, o = {}) {
  const web = o.web || 0, day = o.day || 0;
  const sky = o.day ? lin([[0, '#ffd7a8'], [1, '#ffeacc']]) : lin([[0, '#9fd4ff'], [1, '#d9efff']]);
  const swing = Math.sin(t * 2.4) * 4;
  return `<rect x="-400" y="-300" width="1880" height="2600" fill="${sky}"/>
   <rect x="40" y="380" width="1000" height="1110" fill="#2f8a86"/>
   ${Array.from({ length: 12 }, (_, i) => `<path d="M${40 + i * 84} 520 L${124 + i * 84} 520 L${124 + i * 84} 600 Q${82 + i * 84} 640 ${40 + i * 84} 600Z" fill="${i % 2 ? '#fff' : '#ff8a3d'}"/>`).join('')}
   <rect x="40" y="480" width="1000" height="44" fill="#ff8a3d"/>
   <text x="540" y="455" font-family="DM Serif" font-size="80" fill="#fff" text-anchor="middle">Karak House</text>
   <rect x="90" y="700" width="380" height="520" rx="14" fill="${lin([[0, '#cfe9f5'], [1, '#9fc8dc']])}"/><rect x="90" y="700" width="380" height="520" rx="14" fill="none" stroke="#1f5c59" stroke-width="12"/>
   <path d="M140 760 L260 760 L180 900Z" fill="#fff" opacity=".35"/><text x="280" y="1000" font-family="Archivo Black" font-size="44" fill="#1f5c59" text-anchor="middle" opacity=".55">CLOSED</text>
   <rect x="560" y="660" width="420" height="830" rx="12" fill="#1f5c59"/><rect x="590" y="690" width="360" height="800" rx="8" fill="#246e6a"/>
   <circle cx="900" cy="1100" r="18" fill="#e8c46a"/>
   <g transform="translate(770 860) rotate(${f2(swing)})"><line x1="-90" y1="-120" x2="0" y2="-200" stroke="#5a3a20" stroke-width="5"/><line x1="90" y1="-120" x2="0" y2="-200" stroke="#5a3a20" stroke-width="5"/>
    <rect x="-150" y="-120" width="300" height="190" rx="14" fill="#fff6dc" stroke="#5a3a20" stroke-width="8"/>
    <text x="0" y="-48" font-family="Archivo Black" font-size="44" fill="#e84a5f" text-anchor="middle">BACK IN</text><text x="0" y="28" font-family="Archivo Black" font-size="56" fill="#0d0a12" text-anchor="middle">5 MIN</text>
    ${web ? `<g opacity="${f2(web)}" stroke="#ffffff" stroke-width="3" fill="none"><path d="M150 -120 L60 -30 M150 -120 L150 0 M150 -120 L40 -110"/><path d="M110 -120 Q120 -90 150 -80 M80 -120 Q100 -60 150 -50 M150 -40 Q100 -50 70 -60"/></g>` : ''}</g>
   <rect x="-400" y="1490" width="1880" height="900" fill="#9a9fab"/><rect x="-400" y="1490" width="1880" height="34" fill="#c9ccd4"/>
   ${Array.from({ length: 8 }, (_, i) => `<rect x="${-300 + i * 200}" y="1760" width="110" height="16" rx="6" fill="#fff" opacity=".6"/>`).join('')}
   ${day ? `<rect x="-400" y="-300" width="1880" height="2600" fill="#ff9a5a" opacity=".08"/>` : ''}`;
}
function watch(A, t) { return `<g transform="translate(${f2(A.hx)} ${f2(A.hy)})"><circle r="30" fill="#fff" stroke="#333" stroke-width="7"/><line x1="0" y1="0" x2="0" y2="-20" stroke="#333" stroke-width="5" transform="rotate(${f2(t * 360)})"/></g>`; }
function tumble(t, at) {
  const a = t - at; if (a < 0) return '';
  const x = -200 + a * 520;
  return `<g transform="translate(${f2(x)} ${f2(1560 - Math.abs(Math.sin(a * 6)) * 60)}) rotate(${f2(a * 400)})"><circle r="70" fill="none" stroke="#a07a4a" stroke-width="8"/><path d="M-60 -20 Q0 40 60 -20 M-40 50 Q0 -60 40 50 M-70 10 L70 0" stroke="#8a6a3a" stroke-width="6" fill="none"/></g>`;
}
function shotA(t) {   // she arrives, the sign
  const z = 1.05 + .06 * seg(t, 0, T_B);
  const walk = E.out(seg(t, .1, 1.3)), x = lerp(-150, 300, walk), bob = Math.abs(Math.sin(t * 10)) * 14 * (1 - walk);
  return `<g transform="${camT(540, 1080, z)}">${shopFront(t)}
    ${NOUR({ x, y: 1780 - bob, s: .72, t, talk: 0, mood: 'happy', blink: bN(t), look: [.7, -.3], headRot: 3 })}</g>
   ${banner('WAIT FOR WHERE HE WENT', 1180, sp(t, .15, .4), { size: 56 })}`;
}
function shotB(t) {   // minute 5: tapping
  const z = 1.2 + .05 * seg(t, T_B, T_C);
  const tapF = Math.abs(Math.sin(t * 14)) * 10;
  return `<g transform="${camT(500, 1150, z)}">${shopFront(t)}
    ${NOUR({ x: 300, y: 1780 - tapF * .3, s: .72, t, talk: 0, mood: 'annoyed', blink: bN(t), look: [.4, .4], headRot: 6, armL: [-60, 160], prop: (A) => watch(A, t) })}</g>
   ${clockChip(t, T_B + .05, 'MINUTE 5')}`;
}
function shotC(t) {   // minute 50: sitting on the step
  const n = env('nour', t), z = 1.25 + .05 * seg(t, T_C, T_D);
  return `<g transform="${camT(560, 1250, z)}">${shopFront(t)}
    <g transform="translate(-60 180)">${maya({ x: 420, y: 1500, s: .72, t, talk: n, mood: 'annoyed', blink: bN(t), look: [.6, -.4], headRot: 6, glow: 0, armR: [-30, 110], armL: [30, -110] })}</g></g>
   ${clockChip(t, T_C + .05, 'MINUTE 50', '#ff8a3d')}`;
}
function shotD(t) {   // day 2: cobweb, asleep, tumbleweed
  const z = 1.15;
  return `<g transform="${camT(560, 1200, z)}">${shopFront(t, { web: 1, day: 1 })}
    <g transform="translate(-60 180)">${maya({ x: 420, y: 1500, s: .72, t, talk: 0, mood: 'sad', blink: 1, look: [0, .5], headRot: 14, glow: 0 })}
    <text x="560" y="${f2(780 - ((t * 60) % 60))}" font-family="Archivo Black" font-size="60" fill="#fff" stroke="#0d0a12" stroke-width="6" paint-order="stroke">z</text>
    <text x="610" y="${f2(700 - ((t * 60 + 30) % 60))}" font-family="Archivo Black" font-size="44" fill="#fff" stroke="#0d0a12" stroke-width="6" paint-order="stroke">z</text></g>
    ${tumble(t, T_D + .2)}</g>
   ${clockChip(t, T_D + .05, 'DAY 2', '#e84a5f')}`;
}
function shotE(t) {   // the owner runs in, phone buzzing with DMs
  const o = env('owner', t), a = t - T_E;
  const run = E.out(seg(t, T_E, T_E + .6)), ox = lerp(1300, 780, run), bob = Math.abs(Math.sin(t * 14)) * 18 * (1 - run);
  const badge = (A, B) => `<g transform="translate(${f2(B.hx)} ${f2(B.hy - 40)}) rotate(-10)">${phoneProp(0, 0, 90, 160, 0, '#ffffff')}<circle cx="40" cy="-75" r="36" fill="#e84a5f"/><text x="40" y="-62" font-family="Archivo Black" font-size="30" fill="#fff" text-anchor="middle">99+</text></g>`;
  return `<g transform="${camT(600, 1200, 1.12)}">${shopFront(t, { web: 1, day: 1 })}
    <g transform="translate(-60 180)">${maya({ x: 420, y: 1500, s: .72, t, talk: 0, mood: 'shock', blink: 0, look: [.9, -.3], headRot: 4, glow: 0 })}</g>
    ${OWN({ x: ox, y: 1790 - bob, s: .66, t, talk: o, mood: 'nervous', blink: blinkAt(t, 2), look: [-.7, 0], sweat: true, armR: [-150, -40], prop: badge })}</g>
   ${sticker('99+ DMs', 330, 380, sp(t, T_E + .5, .35), { bg: '#e84a5f', fg: '#fff', rot: 4 })}`;
}
function shotX(t) {   // her DM: "are you open?" seen 2 days ago
  const n = env('nour', t);
  const dm = dmScreen(t, { name: 'karak.house', sub: 'Active now', col: '#2f8a86', letter: 'K' }, [{ at: 0, me: true, text: 'Hi! Are you open?' }, { at: 0, me: true, text: 'Hello??' }, { at: 0, me: true, text: "I'm outside" }]);
  const seen = `<text x="560" y="${200 + 3 * 106 + 20}" font-family="Inter" font-weight="600" font-size="24" fill="#888" text-anchor="end">Seen 2 days ago</text>`;
  const [sx, sy] = shake(t, S('l7') + .3, 16, .3);
  const face = NOUR({ x: 0, y: 930, s: .85, t, talk: n, mood: 'angry', blink: 0, look: [-.3, .1], noShadow: true });
  return `<g transform="translate(${f2(sx)} ${f2(sy)})">${blobBg(t, ['#2f8a86', '#e84a5f', '#ffd84d'])}
   ${bigPhone(t, dm + seen, { s: lerp(1.05, .9, E.out(seg(t, T_X, T_X + .35))), y: 830 })}
   ${react(t, T_X + .1, face, 'NOUR')}</g>
   ${sticker('SEEN 2 DAYS AGO', 420, 1290, sp(t, S('l7') + .3, .35), { bg: '#ffd84d', rot: -4 })}`;
}
function shotF(t) {
  const bg = `<g transform="${camT(600, 1200, 1.12)}">${shopFront(T_F, { web: 1, day: 1 })}${OWN({ x: 780, y: 1790, s: .66, t: T_F, talk: 0, mood: 'nervous', blink: 0, look: [-.7, 0] })}</g>`;
  return verdict(t, T_F, 'OWNER: IN THE DMs.', 'SHOP: CLOSED.', bg);
}
function frame(t) {
  let s;
  if (t < T_B) s = shotA(t);
  else if (t < T_C) s = shotB(t);
  else if (t < T_D) s = shotC(t);
  else if (t < T_E) s = shotD(t);
  else if (t < T_X) s = shotE(t);
  else if (t < T_F) s = shotX(t);
  else if (t < T_G) s = shotF(t);
  else s = endLead(t, { T0: T_G, spreadAt: S('l9') + .4, boxAt: En('l9') - 1.6, main: ['auto', 'Auto replies'], left: ['coffee', 'Order ahead'], right: ['clinic', 'Booking'] });
  return finish(t, s, { liveEnd: T_F, capEnd: T_G, cuts: [T_B, T_C, T_D, T_E, T_X], accent: ['five', 'fifty', 'two', 'dms', 'mine', 'seriously'], endNoCap: ['l9'], capY: t => (t >= T_X && t < T_F) ? 1660 : 1500 });
}
