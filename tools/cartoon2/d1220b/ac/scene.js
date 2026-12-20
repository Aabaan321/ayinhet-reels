// AC: "between 9 and 6"... he waits at the door all day, melts, and at 6:01 gets "came by, nobody home"
const T_B = S('l2') - .2;    // 9 AM
const T_C = S('l4') - .2;    // 1 PM heat
const T_D = S('l6') - .2;    // 5:59 melted at the door
const T_E = S('l8') - .2;    // 6:01 notification
const T_H = S('l10') - .15;  // hallway: tech walking off
const T_F = En('l10') + .3;  // verdict
const T_G = S('l11') + 1.0;  // ending
const SAMI = o => person({ body: 'slim', skin: '#d9a273', top: '#ff8a3d', topD: '#e06a20', sleeve: 'short', hair: 'short', hairC: '#2a1b14', legs: '#2d3a5a', seed: 1, ...o });
const TECH = o => person({ body: 'round', skin: '#c98a5e', top: '#2b7cff', topD: '#1f5fcc', hair: 'short', hairC: '#1d120c', mustache: true, legs: '#2a3550', seed: 7, ...o });
const bS = t => blinkAt(t, .9);
const heatK = t => t < T_C ? 0 : t < T_D ? seg(t, T_C, T_C + .6) : 1;

function acUnit(x, y, t, dead) {
  const drip = dead ? `<ellipse cx="${x + 120}" cy="${f2(y + 60 + ((t * 120) % 140))}" rx="8" ry="12" fill="#7fc6ff"/>` : '';
  return `<g><rect x="${x - 200}" y="${y - 70}" width="400" height="140" rx="26" fill="#f4f6f8" stroke="#c9d0d8" stroke-width="6"/>
   <rect x="${x - 170}" y="${y + 20}" width="340" height="16" rx="8" fill="#c9d0d8"/><circle cx="${x + 160}" cy="${y - 36}" r="10" fill="${dead ? '#e84a5f' : '#2fbf71'}"/>${drip}
   ${dead ? `<text x="${x}" y="${y - 6}" font-family="Archivo Black" font-size="40" fill="#e84a5f" text-anchor="middle">ERROR</text>` : ''}</g>`;
}
function apt(t) {
  const h = heatK(t);
  const sunY = lerp(520, 470, h);
  return `<rect x="-400" y="-300" width="1880" height="2600" fill="${lin([[0, '#f5e6d3'], [1, '#e9d2b8']])}"/>
   <rect x="40" y="420" width="420" height="520" rx="14" fill="#5a4a3a"/><rect x="58" y="438" width="384" height="484" fill="${lin([[0, '#ffd27a'], [1, '#ff9a5a']])}"/>
   <circle cx="250" cy="${sunY}" r="${f2(70 + 30 * h)}" fill="#fff3b0" filter="${glowF(24 + 30 * h, '#ffde7a', 1)}"/>
   ${[[60, 760, 70, 160], [140, 690, 60, 230], [210, 740, 80, 180], [300, 640, 50, 280], [360, 720, 82, 200]].map(([x, y, w, hh]) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="#c0704a" opacity=".85"/>`).join('')}
   <rect x="244" y="438" width="12" height="484" fill="#5a4a3a"/>
   <g transform="translate(580 420) scale(.62) translate(-580 -420)">${acUnit(580, 420, t, true)}</g>
   <rect x="700" y="560" width="330" height="930" rx="10" fill="#7a4a2c"/><rect x="720" y="580" width="290" height="910" rx="6" fill="#9a6038"/>
   <rect x="745" y="610" width="240" height="380" rx="8" fill="#8a5432"/><rect x="745" y="1030" width="240" height="420" rx="8" fill="#8a5432"/>
   <circle cx="755" cy="1060" r="20" fill="#e8c46a"/><circle cx="865" cy="700" r="18" fill="#2a1a12"/><circle cx="865" cy="700" r="8" fill="#6a8aaa"/>
   <rect x="-400" y="1490" width="1880" height="900" fill="${lin([[0, '#c9a27a'], [1, '#a57f5a']])}"/>
   <rect x="740" y="1470" width="260" height="40" rx="10" fill="#6b8f5e"/><text x="870" y="1500" font-family="Archivo Black" font-size="24" fill="#e9f5df" text-anchor="middle">WELCOME</text>
   ${h > 0 ? `<rect x="-400" y="-300" width="1880" height="2600" fill="#ff7a2a" opacity="${f2(.18 * h)}"/>` : ''}`;
}
function heatWaves(t, k) {
  if (k <= 0) return '';
  return Array.from({ length: 7 }, (_, i) => { const y = ((i * 300 - t * 260) % 1920 + 1920) % 1920; return `<path d="M${80 + i * 140} ${f2(y)} q20 -40 0 -80 q-20 -40 0 -80" stroke="#fff" stroke-width="8" fill="none" opacity="${f2(.25 * k)}" stroke-linecap="round"/>`; }).join('');
}
function chair(x, y) { return `<g transform="translate(${x} ${y})"><rect x="-130" y="-300" width="30" height="300" fill="#4a3a2a"/><rect x="100" y="-300" width="30" height="300" fill="#4a3a2a"/><rect x="-150" y="-330" width="300" height="40" rx="10" fill="#6a5240"/><rect x="-150" y="-620" width="40" height="320" rx="10" fill="#6a5240"/></g>`; }
function puddle(x, y, w, t) { return `<ellipse cx="${x}" cy="${y}" rx="${f2(w + Math.sin(t * 3) * 6)}" ry="${f2(w * .18)}" fill="#e8c09a" opacity=".9"/><ellipse cx="${x - w * .3}" cy="${y - 4}" rx="${f2(w * .25)}" ry="${f2(w * .05)}" fill="#fff" opacity=".4"/>`; }
function shotA(t) {   // the promise on the phone
  const z = 1.08 + .06 * seg(t, 0, T_B);
  const ph = SAMI({ x: 420, y: 1780, s: .78, t, talk: 0, mood: 'happy', blink: bS(t), look: [.5, -.2], headRot: 4, armR: [-150, -30], prop: (A, B) => phoneProp(B.hx - 10, B.hy - 30, 60, 110, -20, '#2fbf71') });
  const inner = TECH({ x: 0, y: 790, s: .85, t, talk: 0, mood: 'happy', blink: blinkAt(t, 3), look: [.3, 0], noShadow: true });
  return `<g transform="${camT(560, 1050, z)}">${apt(t)}${ph}</g>
   ${banner('WAIT FOR 6:01', 1180, sp(t, .15, .4), { size: 72 })}
   ${pipCall(t, .4, T_B, inner, 'COOLFIX AC', { x: 820, y: 640, bg: '#dbe9ff', bg2: '#a9c8ff', col: '#2b7cff' })}
   ${sticker('AC: BROKEN', 300, 420, sp(t, 1.0, .4), { bg: '#e84a5f', fg: '#fff', rot: -5, size: 44 })}`;
}
function shotB(t) {   // 9 AM: fine
  const s_ = env('sami', t), z = 1.12 + .05 * seg(t, T_B, T_C);
  return `<g transform="${camT(560, 1080, z)}">${apt(t)}${chair(560, 1600)}
    ${SAMI({ x: 560, y: 1560, s: .74, t, talk: s_, mood: 'happy', blink: bS(t), look: [.6, 0], headRot: -3, seated: true })}</g>
   ${clockChip(t, T_B + .05, '9:00 AM')}`;
}
function shotC(t) {   // 1 PM: not fine
  const s_ = env('sami', t), z = 1.3 + .08 * seg(t, T_C, T_D);
  const [sx, sy] = shake(t, S('l5'), 12, .3);
  const ice = (A, B) => `<g transform="translate(${f2(B.hx - 20)} ${f2(B.hy - 40)}) rotate(-20)"><rect x="-70" y="-50" width="140" height="100" rx="30" fill="#bfe6ff" stroke="#7fb8e0" stroke-width="6"/><text x="0" y="14" font-family="Archivo Black" font-size="30" fill="#3a7ab0" text-anchor="middle">ICE</text></g>`;
  return `<g transform="translate(${f2(sx)} ${f2(sy)})"><g transform="${camT(560, 1080, z)}">${apt(t)}${chair(560, 1600)}
    ${SAMI({ x: 560, y: 1560, s: .74, t, talk: s_, mood: t > S('l5') - .1 ? 'sad' : 'nervous', blink: bS(t), look: [.6, 0], headRot: -6, seated: true, sweat: true, armR: [-170, -60], prop: ice })}</g></g>
   ${heatWaves(t, 1)}${clockChip(t, T_C + .05, '1:00 PM', '#ff8a3d')}
   ${sticker('48°C INSIDE', 540, 340, sp(t, T_C + .4, .35), { bg: '#e84a5f', fg: '#fff', rot: -4 })}`;
}
function melted(t, x, y, s, o = {}) {   // squashed Sami melting into a puddle
  const sq = o.sq ?? .72;
  return `${puddle(x, y + 10, 260 * s / .74, t)}<g transform="translate(${x} ${y}) scale(${f2(1 + (1 - sq) * .5)} ${f2(sq)}) translate(${-x} ${-y})">${SAMI({ x, y, s, t, talk: o.talk || 0, mood: o.mood || 'sad', blink: o.blink ?? bS(t), look: o.look || [.8, -.2], headRot: o.rot || 4, sweat: true, armR: o.armR || [-150, -10], armL: o.armL || [14, -10] })}</g>`;
}
function shotD(t) {   // 5:59: melted, glued to the door
  const s_ = env('sami', t), z = 1.35 + .06 * seg(t, T_D, T_E);
  return `<g transform="${camT(760, 1100, z)}">${apt(t)}${melted(t, 640, 1500, .72, { talk: s_, mood: 'nervous', look: [.9, -.3] })}</g>
   ${heatWaves(t, 1)}${clockChip(t, T_D + .05, '5:59 PM', '#ff8a3d')}
   ${sticker('ANY SECOND...', 540, 340, sp(t, S('l7') + .2, .35), { bg: '#ffd84d', rot: 3 })}`;
}
function shotE(t) {   // 6:01: the message
  const z = 1.35;
  const shock = t > S('l9') + .3;
  return `<g transform="${camT(760, 1100, z)}">${apt(t)}${melted(t, 640, 1500, .72, { mood: shock ? 'shock' : 'nervous', blink: 0, look: [0, -.8], armR: [-120, -60], rot: 0 })}</g>
   ${heatWaves(t, 1)}${clockChip(t, T_E + .05, '6:01 PM', '#e84a5f')}
   ${notifBanner(t, S('l9') - .1, 'CoolFix AC', 'Came by. Nobody home.\nSee you next week.', { col: '#2b7cff', letter: 'C', y: 420, h: 230 })}`;
}
function hall(t) {
  return `<rect x="-400" y="-300" width="1880" height="2600" fill="${lin([[0, '#dfe3ea'], [1, '#c9ced8']])}"/>
   ${Array.from({ length: 5 }, (_, i) => `<rect x="${-300 + i * 420}" y="200" width="160" height="60" rx="20" fill="#fff" filter="${glowF(14, '#fff', .8)}"/>`).join('')}
   <rect x="160" y="560" width="330" height="930" rx="10" fill="#7a4a2c"/><rect x="180" y="580" width="290" height="910" rx="6" fill="#9a6038"/>
   <rect x="250" y="620" width="150" height="60" rx="8" fill="#e8c46a"/><text x="325" y="662" font-family="Archivo Black" font-size="36" fill="#5a3a20" text-anchor="middle">1204</text>
   <circle cx="445" cy="1060" r="20" fill="#e8c46a"/>
   <g transform="translate(330 900) rotate(-4)"><rect x="-110" y="-70" width="220" height="140" fill="#fff59a"/><text x="0" y="-12" font-family="Inter" font-weight="800" font-size="26" fill="#333" text-anchor="middle">Came by.</text><text x="0" y="28" font-family="Inter" font-weight="800" font-size="26" fill="#333" text-anchor="middle">Nobody home.</text></g>
   <rect x="-400" y="1490" width="1880" height="900" fill="${lin([[0, '#9aa3b2'], [1, '#7c8596']])}"/>`;
}
function shotH(t) {   // hallway: the shout through the door, tech strolling away
  const s_ = env('sami', t), a = t - T_H;
  const [sx, sy] = shake(t, S('l10') + .1, 22, .5);
  const tx = 760 + a * 160;
  const walk = Math.sin(t * 12) * 6;
  const shout = s_ > .05 ? `<g transform="translate(330 1200) scale(${f2(sp(t, S('l10'), .3))})"><path d="M-260 -90 L260 -90 L260 60 L60 60 L0 120 L-20 60 L-260 60Z" fill="#fff" stroke="#0d0a12" stroke-width="8"/><text x="0" y="0" font-family="Archivo Black" font-size="46" fill="#e84a5f" text-anchor="middle">I WAS RIGHT</text><text x="0" y="46" font-family="Archivo Black" font-size="46" fill="#e84a5f" text-anchor="middle">HERE!!</text></g>` : '';
  return `<g transform="translate(${f2(sx)} ${f2(sy)})"><g transform="${camT(540, 1100, 1.05)}">${hall(t)}
    ${TECH({ x: tx, y: 1760 + walk, s: .62, t, talk: 0, mood: 'happy', blink: blinkAt(t, 3), look: [.6, 0], flip: true, armL: [-30, 120], prop: (A, B) => `<rect x="${f2(A.hx - 60)}" y="${f2(A.hy)}" width="120" height="80" rx="10" fill="#e84a5f"/>` })}</g>${shout}</g>
   ${sticker("HE DIDN'T KNOCK", 540, 340, sp(t, T_H + .5, .35), { bg: '#e84a5f', fg: '#fff', rot: -3 })}`;
}
function shotF(t) {
  const bg = `<g transform="${camT(540, 1100, 1.05)}">${hall(T_F)}</g>`;
  return verdict(t, T_F, '"BETWEEN 9 AND 6"', 'A WHOLE DAY GONE.', bg);
}
function frame(t) {
  let s;
  if (t < T_B) s = shotA(t);
  else if (t < T_C) s = shotB(t);
  else if (t < T_D) s = shotC(t);
  else if (t < T_E) s = shotD(t);
  else if (t < T_H) s = shotE(t);
  else if (t < T_F) s = shotH(t);
  else if (t < T_G) s = shotF(t);
  else s = endLead(t, { T0: T_G, spreadAt: S('l12') + .4, boxAt: En('l12') - 1.6, main: ['clinic', 'Time slots'], left: ['auto', 'Instant reply'], right: ['coffee', 'Café'] });
  return finish(t, s, { liveEnd: T_F, capEnd: T_G, cuts: [T_B, T_C, T_D, T_E, T_H], accent: ['six', 'nine', 'fine', 'nobody', 'door', 'day', 'one'], endNoCap: ['l12'], noCap: ['l9'] });
}
