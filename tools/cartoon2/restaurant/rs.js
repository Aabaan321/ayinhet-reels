// Restaurant no-show (Luigi's) — cartoon v2
const L = {}; TL.lines.forEach(l => L[l.id] = l);
const TOTAL = TL.total;
const S = id => L[id].start, En = id => L[id].end;
const env = (who, t) => { const e = TL.env[who]; if (!e) return 0; const i = Math.round(t * 30); return e[Math.max(0, Math.min(e.length - 1, i))] || 0; };
const speaking = t => TL.lines.find(l => t >= l.start - .05 && t <= l.end + .15);

const T_B = S('l2') - .25;   // phone booking at podium
const T_C = S('l4') - .3;    // night 1
const T_D = S('l6') - .25;   // night 2
const T_E = S('l9') - .3;    // phone rings again
const T_F = S('l12') - .4;   // reveal: sofa
const T_G = S('l13') - .15;  // verdict freeze
const T_H = S('l14') - .3;   // ending

function camT(x, y, z, rot = 0) { return `translate(540 960) rotate(${f2(rot)}) scale(${f2(z)}) translate(${f2(-x)} ${f2(-y)})`; }
function shake(t, at, amt = 18, dur = .35) { const k = seg(t, at, at + dur); if (k <= 0 || k >= 1) return [0, 0]; const d = amt * (1 - k); return [Math.sin(t * 90) * d, Math.cos(t * 77) * d]; }

// ---------- characters ----------
function host(c) {
  const skin = '#e3a978', skinD = '#c58a5a', shirt = '#fbf7f0', vest = '#1d1a22', hair = '#14100e', bow = '#c8283a';
  const t = c.t, br = Math.sin(t * 2.3) * 4, talk = c.talk || 0, mood = c.mood || 'neutral';
  const hb = talk * 6 * Math.sin(t * 17) + br * .5;
  const hx = c.headX || 0, hy = -1060 + hb + (c.headY || 0);
  const armL = c.armL || [12, -8], armR = c.armR || [-12, 8];
  const Lm = limb(-128, -840 + br, armL[0], armL[1], 190, 175, 62, shirt, skin, 32, { cuff: '#fff', shade: 'rgba(60,40,30,.15)' });
  const Rm = limb(128, -840 + br, armR[0], armR[1], 190, 175, 62, shirt, skin, 32, { cuff: '#fff', shade: 'rgba(60,40,30,.15)' });
  const body = `M${P(-110, -900 + br)} C${P(-160, -880 + br, -170, -640, -150, -430)} L${P(150, -430)} C${P(170, -640, 160, -880 + br, 110, -900 + br)}Z`;
  const eyeO = { look: c.look || [0, 0], blink: c.blink || 0, skin, lid: mood === 'annoyed' ? .45 : mood === 'smug' ? .35 : mood === 'sad' ? .3 : 0, wide: mood === 'shock' ? 1 : 0, iris: '#2d1d12' };
  const browA = { angry: .9, annoyed: .5, sad: -.7, shock: -.45, happy: -.25, smug: .3 }[mood] ?? 0;
  const browLift = { shock: 30, sad: 10, happy: 8 }[mood] ?? 0;
  const head = `<g transform="translate(${f2(hx)} ${f2(hy)}) rotate(${f2((c.headRot || 0) + talk * 2 * Math.sin(t * 8))})">
    <circle cx="-128" cy="18" r="28" fill="${skinD}"/><circle cx="128" cy="18" r="28" fill="${skinD}"/>
    <ellipse cx="0" cy="10" rx="132" ry="168" fill="${skin}"/>
    <ellipse cx="28" cy="60" rx="110" ry="130" fill="${skinD}" opacity=".2"/>
    <path d="M-136 -20 C-150 -150 -40 -200 40 -186 C120 -176 150 -110 138 -30 C120 -90 70 -120 0 -118 C-70 -120 -110 -90 -136 -20Z" fill="${hair}"/>
    <path d="M-40 -170 C20 -190 90 -170 120 -120" stroke="#4a4048" stroke-width="10" fill="none" opacity=".55"/>
    ${eye(-50, -4, 28, eyeO)}${eye(50, -4, 28, eyeO)}
    ${brow(-52, -50, 66, browA, browLift, hair, 13, -1)}${brow(52, -50, 66, browA, browLift + (mood === 'smug' ? 12 : 0), hair, 13, 1)}
    <path d="M-4 30 Q14 62 -8 72" stroke="${skinD}" stroke-width="10" fill="none" stroke-linecap="round"/>
    ${mouth(0, 116, 52, talk, mood)}
    <path d="M-6 92 C-30 80 -60 82 -82 96 C-92 102 -100 92 -92 80 C-80 64 -40 68 -4 84 C32 68 72 64 84 80 C92 92 84 102 74 96 C52 82 22 80 6 92Z" fill="${hair}"/>
    <ellipse cx="-70" cy="58" rx="20" ry="12" fill="#e8706a" opacity=".3"/><ellipse cx="70" cy="58" rx="20" ry="12" fill="#e8706a" opacity=".3"/>
  </g>`;
  return `<g transform="translate(${f2(c.x)} ${f2(c.y)}) scale(${f2((c.s || 1) * (c.flip ? -1 : 1))} ${f2(c.s || 1)}) rotate(${f2(c.lean || 0)})">
   ${shadow(0, 0, 190)}
   <path d="M-96 -440 L-24 -440 L-34 -24 L-100 -24Z" fill="#191720"/><path d="M96 -440 L24 -440 L34 -24 L100 -24Z" fill="#191720"/>
   <ellipse cx="-74" cy="-12" rx="62" ry="24" fill="#0b0a0d"/><ellipse cx="74" cy="-12" rx="62" ry="24" fill="#0b0a0d"/>
   <ellipse cx="-86" cy="-20" rx="20" ry="6" fill="#fff" opacity=".35"/><ellipse cx="62" cy="-20" rx="20" ry="6" fill="#fff" opacity=".35"/>
   <path d="${body}" fill="${shirt}"/>
   <path d="M-110 -880 L-40 -880 L0 -620 L40 -880 L110 -880 C150 -760 160 -600 150 -430 L-150 -430 C-160 -600 -150 -760 -110 -880Z" fill="${vest}"/>
   <path d="M-60 -880 L0 -620 L60 -880" stroke="#3a3542" stroke-width="6" fill="none"/>
   ${[-560, -500, -440].map(y => `<circle cx="0" cy="${y}" r="9" fill="#c9a85a"/>`).join('')}
   <path d="M-46 -900 L0 -880 L-46 -858Z M46 -900 L0 -880 L46 -858Z" fill="${bow}"/><circle cx="0" cy="-880" r="12" fill="#9e1d2c"/>
   <path d="M-40 -910 Q0 -880 40 -910 L30 -940 L-30 -940Z" fill="${skinD}"/>
   <rect x="68" y="-760" width="56" height="10" rx="5" fill="#fff"/>
   ${Lm.svg}${Rm.svg}
   ${c.prop ? c.prop(Lm, Rm) : ''}
   ${head}
  </g>`;
}
// generic standing person (couple, rival as bust)
function person(c) {
  const skin = c.skin || '#c98a5e', skinD = c.skinD || '#a8693f', top = c.top || '#2f7d5b', topD = c.topD || '#24624a', hair = c.hair || '#2a1a12';
  const t = c.t, br = Math.sin(t * 2.1 + (c.ph || 0)) * 4, talk = c.talk || 0, mood = c.mood || 'neutral';
  const hb = talk * 5 * Math.sin(t * 16) + br * .5;
  const hy = -980 + hb + (c.headY || 0);
  const armL = c.armL || [10, -6], armR = c.armR || [-10, 6];
  const Lm = limb(-118, -780 + br, armL[0], armL[1], 175, 165, 60, top, skin, 30, { cuff: topD });
  const Rm = limb(118, -780 + br, armR[0], armR[1], 175, 165, 60, top, skin, 30, { cuff: topD });
  const eyeO = { look: c.look || [0, 0], blink: c.blink || 0, skin, lid: mood === 'annoyed' ? .45 : 0, wide: mood === 'shock' ? 1 : 0, iris: '#2d1d12' };
  const browA = { angry: .8, annoyed: .5, sad: -.6, shock: -.45, happy: -.2 }[mood] ?? 0;
  const fem = c.fem;
  const dress = fem ? `<path d="M-110 -840 C-150 -700 -160 -520 -200 -330 L200 -330 C160 -520 150 -700 110 -840Z" fill="${top}"/><path d="M-200 -330 Q0 -300 200 -330 L196 -310 Q0 -280 -196 -310Z" fill="${topD}"/>`
    : `<path d="M-110 -840 C-150 -760 -150 -560 -140 -400 L140 -400 C150 -560 150 -760 110 -840Z" fill="${top}"/><path d="M-60 -840 L0 -770 L60 -840" stroke="${topD}" stroke-width="10" fill="none"/>`;
  const legs = fem ? `<rect x="-70" y="-340" width="44" height="320" rx="20" fill="${skin}"/><rect x="26" y="-340" width="44" height="320" rx="20" fill="${skin}"/><ellipse cx="-50" cy="-14" rx="48" ry="20" fill="#7a1f3d"/><ellipse cx="50" cy="-14" rx="48" ry="20" fill="#7a1f3d"/>`
    : `<path d="M-96 -410 L-24 -410 L-34 -24 L-100 -24Z" fill="${c.pants || '#3a3d52'}"/><path d="M96 -410 L24 -410 L34 -24 L100 -24Z" fill="${c.pants || '#3a3d52'}"/><ellipse cx="-72" cy="-12" rx="60" ry="24" fill="#2b1c14"/><ellipse cx="72" cy="-12" rx="60" ry="24" fill="#2b1c14"/>`;
  const hairBack = fem ? `<path d="M-150 -40 C-170 -200 -60 -230 0 -226 C60 -230 170 -200 150 -40 L160 200 Q0 240 -160 200Z" fill="${hair}"/>` : '';
  const hairFront = fem ? `<path d="M-140 -30 C-130 -170 -20 -190 40 -170 C110 -150 140 -100 140 -30 C100 -110 40 -120 -10 -110 C-60 -100 -110 -80 -140 -30Z" fill="${hair}"/>`
    : `<path d="M-130 -20 C-140 -150 -40 -190 30 -180 C110 -170 140 -110 130 -30 C100 -100 60 -120 0 -116 C-60 -112 -100 -80 -130 -20Z" fill="${hair}"/>${c.beard ? `<path d="M-124 30 C-120 150 -60 200 0 200 C60 200 120 150 124 30 C100 110 60 150 0 150 C-60 150 -100 110 -124 30Z" fill="${hair}" opacity=".85"/>` : ''}`;
  const head = `<g transform="translate(0 ${f2(hy)}) rotate(${f2((c.headRot || 0) + talk * 2 * Math.sin(t * 8))})">${hairBack}
    <circle cx="-128" cy="16" r="26" fill="${skinD}"/><circle cx="128" cy="16" r="26" fill="${skinD}"/>
    <ellipse cx="0" cy="10" rx="132" ry="150" fill="${skin}"/><ellipse cx="26" cy="50" rx="110" ry="120" fill="${skinD}" opacity=".18"/>
    ${hairFront}
    ${eye(-48, 4, 27, eyeO)}${eye(48, 4, 27, eyeO)}
    ${fem ? `<path d="M-78 -12 l-16 -9 M78 -12 l16 -9" stroke="#1a0d08" stroke-width="6" stroke-linecap="round"/>` : ''}
    ${brow(-50, -40, 60, browA, mood === 'shock' ? 24 : 0, hair, 12, -1)}${brow(50, -40, 60, browA, mood === 'shock' ? 24 : 0, hair, 12, 1)}
    <path d="M-2 34 Q12 58 -6 64" stroke="${skinD}" stroke-width="9" fill="none" stroke-linecap="round"/>
    ${mouth(0, 100, 50, talk, mood, { lip: fem ? '#9a2f45' : '#7a3324' })}
    <ellipse cx="-76" cy="60" rx="20" ry="12" fill="#e66a72" opacity=".3"/><ellipse cx="76" cy="60" rx="20" ry="12" fill="#e66a72" opacity=".3"/>
    ${c.hat ? c.hat : ''}
  </g>`;
  return `<g transform="translate(${f2(c.x)} ${f2(c.y)}) scale(${f2((c.s || 1) * (c.flip ? -1 : 1))} ${f2(c.s || 1)}) rotate(${f2(c.lean || 0)})" opacity="${f2(c.op ?? 1)}">
   ${shadow(0, 0, 170)}${legs}${dress}${Lm.svg}${Rm.svg}${c.prop ? c.prop(Lm, Rm) : ''}${head}</g>`;
}
const capHat = `<path d="M-134 -70 C-130 -190 130 -190 134 -70Z" fill="#d8323f"/><path d="M60 -80 Q180 -86 210 -60 Q150 -50 60 -60Z" fill="#b3202d"/><circle cx="0" cy="-168" r="12" fill="#b3202d"/><text x="0" y="-100" font-family="Archivo Black" font-size="34" fill="#fff" text-anchor="middle">8PM</text>`;
const chefHat = `<path d="M-120 -90 L120 -90 L112 -150 Q150 -230 80 -250 Q40 -320 -20 -270 Q-90 -300 -110 -230 Q-170 -200 -112 -150Z" fill="#fff"/><rect x="-122" y="-120" width="244" height="40" rx="8" fill="#f1ece4"/>`;

// guy seated on sofa (bust + arms), y = seat level
function guySeated(c) {
  return person({ ...c, top: '#4a6fd1', topD: '#3a58aa', skin: '#d29a6e', skinD: '#b47b50', hair: '#2a1a12', hat: capHat, beard: false });
}

// ---------- props ----------
function candle(x, y, s, burn, t) {
  const h = lerp(120, 22, burn);
  const fl = 1 + .12 * Math.sin(t * 23) + .08 * Math.sin(t * 37);
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(s)})">
   <ellipse cx="0" cy="${f2(-h - 30)}" rx="${f2(150 * fl)}" ry="${f2(150 * fl)}" fill="${rad([[0, '#ffd27a', .5], [1, '#ffd27a', 0]])}"/>
   <path d="M-34 0 L-26 -70 Q-30 -100 -12 -110 L12 -110 Q30 -100 26 -70 L34 0Z" fill="#2e5a3a"/><rect x="-14" y="-124" width="28" height="18" fill="#2e5a3a"/>
   <rect x="-12" y="${f2(-124 - h)}" width="24" height="${f2(h)}" rx="4" fill="#f6eedc"/>
   <path d="M-12 ${f2(-124 - h + 6)} q-6 14 -2 30" stroke="#e8dcc0" stroke-width="6" fill="none"/>
   <path d="M0 ${f2(-124 - h)} l0 -10" stroke="#222" stroke-width="3"/>
   <path d="M0 ${f2(-124 - h - 52 * fl)} Q14 ${f2(-124 - h - 24)} 0 ${f2(-124 - h - 6)} Q-14 ${f2(-124 - h - 24)} 0 ${f2(-124 - h - 52 * fl)}Z" fill="#ffb02e"/>
   <path d="M0 ${f2(-124 - h - 32 * fl)} Q7 ${f2(-124 - h - 18)} 0 ${f2(-124 - h - 8)} Q-7 ${f2(-124 - h - 18)} 0 ${f2(-124 - h - 32 * fl)}Z" fill="#fff6c8"/></g>`;
}
function bestTable(x, y, t, burn, o = {}) {
  const cloth = lin([[0, '#fff'], [1, '#efe6da']]);
  const checks = Array.from({ length: 9 }, (_, i) => `<rect x="${-300 + i * 70}" y="-170" width="35" height="230" fill="#c8283a" opacity=".85"/>`).join('');
  return `<g transform="translate(${f2(x)} ${f2(y)})">
   <ellipse cx="0" cy="40" rx="330" ry="50" fill="#1a0d06" opacity=".3" filter="${blurF(12)}"/>
   <g transform="translate(-300 -40)"><rect x="-30" y="-180" width="24" height="220" rx="8" fill="#5a2e1c"/><rect x="-70" y="-60" width="110" height="26" rx="8" fill="#6e3a22"/><rect x="-60" y="-40" width="16" height="80" fill="#5a2e1c"/></g>
   <g transform="translate(300 -40)"><rect x="6" y="-180" width="24" height="220" rx="8" fill="#5a2e1c"/><rect x="-40" y="-60" width="110" height="26" rx="8" fill="#6e3a22"/><rect x="44" y="-40" width="16" height="80" fill="#5a2e1c"/></g>
   <path d="M-260 -170 L260 -170 L300 50 L-300 50Z" fill="${cloth}"/>
   <g clip-path="${clip('<path d="M-260 -170 L260 -170 L300 50 L-300 50Z"/>')}">${checks}<g transform="rotate(90 0 -60)">${Array.from({ length: 9 }, (_, i) => `<rect x="${-300 + i * 70}" y="-370" width="35" height="620" fill="#c8283a" opacity=".45"/>`).join('')}</g></g>
   <ellipse cx="0" cy="-170" rx="260" ry="40" fill="#fffdf8"/>
   ${[-130, 130].map(px => `<ellipse cx="${px}" cy="-172" rx="70" ry="16" fill="#fff" stroke="#e2d7c6" stroke-width="4"/><path d="M${px + 80} -190 l0 28 M${px - 80} -190 l0 28" stroke="#b8b0a2" stroke-width="5"/>`).join('')}
   ${candle(0, -178, .9, burn, t)}
   <g transform="translate(80 -178)"><path d="M-14 0 Q-20 -40 -8 -60 L8 -60 Q20 -40 14 0Z" fill="#cfe7f2" opacity=".85"/><path d="M0 -60 Q4 -90 -4 -120" stroke="#3f7a4c" stroke-width="5" fill="none"/><circle cx="-4" cy="-126" r="16" fill="#c8283a"/><circle cx="2" cy="-130" r="9" fill="#e0465a"/></g>
   ${o.noSign ? '' : `<g transform="translate(-110 -178) scale(${f2(o.signK ?? 1)})"><path d="M-60 0 L-40 -64 L40 -64 L60 0Z" fill="#fbf4e4" stroke="#c9a85a" stroke-width="4"/><text x="0" y="-22" font-family="DM Serif" font-size="24" fill="#8a1d2a" text-anchor="middle">RESERVED</text></g>`}
  </g>`;
}
function wallClock(x, y, r, hh) {   // hh = hours float e.g. 20.0
  const m = (hh % 1) * 60, h = hh % 12;
  const ma = m / 60 * 360, ha = (h + m / 60) / 12 * 360;
  return `<g transform="translate(${f2(x)} ${f2(y)})"><circle r="${r + 14}" fill="#6b3a22"/><circle r="${r}" fill="#fbf3e2"/>
   ${Array.from({ length: 12 }, (_, i) => `<rect x="-3" y="${-r + 8}" width="6" height="${i % 3 ? 10 : 20}" fill="#3a2418" transform="rotate(${i * 30})"/>`).join('')}
   <rect x="-6" y="${f2(-r * .5)}" width="12" height="${f2(r * .5)}" rx="6" fill="#2a1a12" transform="rotate(${f2(ha)})"/>
   <rect x="-4" y="${f2(-r * .8)}" width="8" height="${f2(r * .8)}" rx="4" fill="#2a1a12" transform="rotate(${f2(ma)})"/>
   <circle r="9" fill="#c8283a"/></g>`;
}
function timeChip(hh, k, y = 300) {
  if (k <= 0) return '';
  const h = Math.floor(hh), m = Math.floor((hh % 1) * 60 / 5) * 5;
  const txt = `${h > 12 ? h - 12 : h}:${String(m).padStart(2, '0')} PM`;
  return `<g transform="translate(540 ${y}) scale(${f2(k)})"><rect x="-200" y="-62" width="400" height="124" rx="62" fill="#0d0a12" fill-opacity=".85" stroke="#ffd84d" stroke-width="5"/>
   <circle cx="-130" cy="0" r="34" fill="none" stroke="#ffd84d" stroke-width="7"/><path d="M-130 -18 L-130 0 L-116 10" stroke="#ffd84d" stroke-width="7" fill="none" stroke-linecap="round"/>
   <text x="30" y="22" font-family="Archivo Black" font-size="64" fill="#fff" text-anchor="middle">${txt}</text></g>`;
}
function nightCard(t, at, n) {
  const k = seg(t, at, at + .9); if (k <= 0 || k >= 1) return '';
  const a = k < .2 ? k / .2 : k > .8 ? (1 - k) / .2 : 1, sc = .8 + .2 * E.out(clamp(k * 3));
  return `<rect width="1080" height="1920" fill="#0b0d22" opacity="${f2(a * .92)}"/>
   <g opacity="${f2(a)}" transform="translate(540 960) scale(${f2(sc)})"><circle cx="0" cy="-200" r="90" fill="#fff4cf"/><circle cx="40" cy="-224" r="80" fill="#0b0d22"/>
   <text x="0" y="40" font-family="Archivo Black" font-size="170" fill="#fff" text-anchor="middle">NIGHT ${n}</text></g>`;
}
function bookingPad(x, y, t, a0) {
  const k = seg(t, a0, a0 + 1.4);
  const txt = '8 PM · 2 ppl · best table'; const n = Math.floor(k * txt.length);
  return `<g transform="translate(${f2(x)} ${f2(y)})"><rect x="-150" y="-90" width="300" height="180" rx="10" fill="#fbf4e4" stroke="#7a4a2c" stroke-width="6"/>
   <text x="-130" y="-46" font-family="DM Serif" font-size="30" fill="#8a1d2a">Bookings</text>
   <text x="-130" y="10" font-family="Playfair" font-style="italic" font-size="28" fill="#1d2a6b">${esc(txt.slice(0, n))}</text>
   <path d="M-130 30 L130 30 M-130 66 L130 66" stroke="#d8c9b0" stroke-width="3"/></g>`;
}

// ---------- background ----------
function restaurant(t, o = {}) {
  const dim = o.dim || 0;
  const bulbs = Array.from({ length: 15 }, (_, i) => { const x = -160 + i * 100, y = 170 + Math.sin(i / 14 * Math.PI) * 90; return [x, y]; });
  const sl = `<path d="M${bulbs.map(([x, y]) => `${x} ${y - 14}`).join(' L')}" stroke="#2a1a12" stroke-width="4" fill="none"/>` +
    bulbs.map(([x, y], i) => `<circle cx="${x}" cy="${y + 10}" r="46" fill="${rad([[0, '#ffd59a', .55 * (1 - dim)], [1, '#ffd59a', 0]])}"/><ellipse cx="${x}" cy="${y + 8}" rx="13" ry="17" fill="${(1 - dim) * (.75 + .25 * Math.sin(t * 3 + i)) > .6 ? '#fff1c4' : '#d8b880'}"/>`).join('');
  const street = `<rect x="590" y="460" width="420" height="600" fill="${lin([[0, '#14183a'], [1, '#2b2350']])}"/>
   <rect x="610" y="640" width="380" height="420" fill="#2a2036"/>
   <rect x="640" y="700" width="90" height="120" fill="#ffcf7a" opacity=".85"/><rect x="870" y="700" width="90" height="120" fill="#ffcf7a" opacity=".85"/>
   <rect x="760" y="820" width="90" height="240" fill="#e7a24a"/><rect x="770" y="830" width="70" height="230" fill="#ffd690"/>
   <g filter="${glowF(10, '#4dffa6', .9)}"><text x="800" y="630" font-family="DM Serif" font-size="58" fill="#c9ffe3" text-anchor="middle">Bella Vista</text></g>
   <text x="800" y="680" font-family="Inter" font-weight="800" font-size="22" fill="#9ff0c9" text-anchor="middle" letter-spacing="4">BOOK ONLINE</text>
   ${o.street || ''}
   <rect x="590" y="1000" width="420" height="60" fill="#3b3346"/>`;
  return `<rect x="-400" y="-300" width="1880" height="2600" fill="${lin([[0, '#8a2a33'], [1, '#6b1d27']])}"/>
   ${Array.from({ length: 40 }, (_, i) => `<rect x="${-380 + (i % 8) * 120 + (Math.floor(i / 8) % 2) * 60}" y="${560 + Math.floor(i / 8) * 46}" width="108" height="38" rx="4" fill="#9a3a3a" opacity=".45"/>`).join('')}
   ${sl}
   <g filter="${glowF(16, '#ff5a6a', .9 * (1 - dim))}"><text x="300" y="360" font-family="DM Serif" font-size="120" fill="${dim > .5 ? '#d9a3a8' : '#ffe1e5'}" text-anchor="middle" font-style="italic">Luigi's</text></g>
   ${wallClock(300, 520, 64, o.hh ?? 20)}
   <rect x="570" y="440" width="460" height="640" rx="200" ry="200" fill="#4a2418" clip-path="${clip('<rect x="570" y="440" width="460" height="640"/>')}"/>
   <g clip-path="${clip('<path d="M590 1060 L590 660 Q590 460 800 460 Q1010 460 1010 660 L1010 1060Z"/>')}">${street}</g>
   <path d="M590 1060 L590 660 Q590 460 800 460 Q1010 460 1010 660 L1010 1060Z" fill="none" stroke="#4a2418" stroke-width="22"/>
   <path d="M800 460 L800 1060 M590 760 L1010 760" stroke="#4a2418" stroke-width="12"/>
   <rect x="40" y="640" width="250" height="720" rx="10" fill="#4a2418"/><rect x="62" y="662" width="206" height="420" rx="8" fill="#20283f" opacity=".9"/>
   <text x="165" y="760" font-family="DM Serif" font-size="40" fill="#e9c58f" text-anchor="middle" opacity=".6">OPEN</text><circle cx="250" cy="1020" r="12" fill="#c9a85a"/>
   ${[[-300, 900], [470, 820]].map(([x, y]) => `<rect x="${x}" y="${y}" width="80" height="110" rx="6" fill="#c9a85a"/><rect x="${x + 8}" y="${y + 8}" width="64" height="94" fill="#3a5a4a"/>`).join('')}
   <rect x="-400" y="1180" width="1880" height="190" fill="#5a1a22"/><rect x="-400" y="1170" width="1880" height="16" fill="#a8563f"/>
   <rect x="-400" y="1370" width="1880" height="1000" fill="#3a1e14"/>
   ${Array.from({ length: 16 }, (_, r) => Array.from({ length: 12 }, (_, c) => (r + c) % 2 ? `<path d="M${-500 + c * 180 - r * 30} ${1370 + r * 60} l180 0 l-30 60 l-180 0Z" fill="#c9a06a" opacity="${f2(.35 + r * .02)}"/>` : '').join('')).join('')}
   ${dim > 0 ? `<rect x="-400" y="-300" width="1880" height="2600" fill="#151a36" opacity="${f2(.5 * dim)}"/>` : ''}`;
}
function restFG(t, px = 0) {
  return `<g transform="translate(${f2(-px * .35)} 0)" filter="${blurF(9)}">
   <g transform="translate(-40 1820)"><rect x="0" y="-150" width="60" height="150" rx="14" fill="#2e5a3a"/><rect x="18" y="-200" width="24" height="60" fill="#2e5a3a"/></g></g>
   ${Array.from({ length: 6 }, (_, i) => `<circle cx="${f2((i * 210 + t * 10 - px * .5) % 1100)}" cy="${f2(300 + (i * 290) % 1200)}" r="${16 + i * 4}" fill="#ffd59a" opacity=".08" filter="${blurF(6)}"/>`).join('')}`;
}
function livingRoomNight(t) {
  return `<rect width="1080" height="1920" fill="${lin([[0, '#1d1838'], [1, '#2c2140']])}"/>
   <rect x="80" y="380" width="460" height="300" rx="16" fill="#0c0c14"/><rect x="96" y="396" width="428" height="268" rx="8" fill="${lin([[0, '#5a8cff'], [1, '#9b6bff']])}" opacity="${f2(.75 + .25 * Math.sin(t * 7))}"/>
   <text x="310" y="550" font-family="Archivo Black" font-size="46" fill="#fff" text-anchor="middle" opacity=".8">FOOTBALL</text>
   <rect x="290" y="680" width="40" height="80" fill="#0c0c14"/>
   <ellipse cx="310" cy="560" rx="600" ry="500" fill="${rad([[0, '#7aa0ff', .22], [1, '#7aa0ff', 0]])}"/>
   <rect x="-200" y="1500" width="1480" height="900" fill="#1e1626"/>
   <rect x="60" y="1060" width="960" height="420" rx="90" fill="#7a4a8c"/><rect x="20" y="1240" width="1040" height="300" rx="70" fill="#6a3d7a"/>
   <rect x="0" y="1170" width="150" height="390" rx="60" fill="#87559a"/><rect x="930" y="1170" width="150" height="390" rx="60" fill="#87559a"/>
   <g transform="translate(830 1600)"><rect x="-130" y="-30" width="260" height="40" rx="6" fill="#e8a24a"/><rect x="-120" y="-70" width="240" height="40" rx="6" fill="#d9903a"/><text x="0" y="-40" font-family="Archivo Black" font-size="26" fill="#fff" text-anchor="middle">PIZZA</text></g>
   <g transform="translate(220 1640)"><rect x="-80" y="-110" width="160" height="130" rx="12" fill="#ff5a3d"/><text x="0" y="-30" font-family="Archivo Black" font-size="30" fill="#fff" text-anchor="middle">FOOD</text><path d="M-40 -110 Q0 -160 40 -110" stroke="#c43a22" stroke-width="10" fill="none"/></g>`;
}

// ---------- shots ----------
const blinkH = t => blinkAt(t, .4), blinkG = t => blinkAt(t, 1.7);
function pip(x, y, r, inner, label, t, at, col = '#2fb39b') {
  const k = sp(t, at, .4);
  if (k <= 0) return '';
  const ring = Math.sin(t * 20) * 4 * (t - at < .8 ? 1 : 0);
  return `<g transform="translate(${f2(x + ring)} ${f2(y)}) scale(${f2(k)})"><circle r="${r + 10}" fill="#fff"/><circle r="${r}" fill="${col}"/>
   <g clip-path="${clip(`<circle r="${r}"/>`)}">${inner}</g>
   <rect x="-110" y="${r - 18}" width="220" height="50" rx="25" fill="#2bbd5a"/><text x="0" y="${r + 16}" font-family="Archivo Black" font-size="28" fill="#fff" text-anchor="middle">${esc(label)}</text></g>`;
}
function guyPip(t, talk) { return person({ x: 0, y: 700, s: .62, t, talk, mood: 'happy', blink: blinkG(t), look: [.3, 0], top: '#4a6fd1', topD: '#3a58aa', skin: '#d29a6e', skinD: '#b47b50', hat: capHat, armR: [-150, -30], prop: (A, B) => phoneProp(B.hx, B.hy - 40, 70, 130, -10, '#222') }); }

function shotA(t) {   // cold open: host proud at best table
  const z = 1.05 + .12 * E.io(seg(t, 0, T_B));
  const cx = 560, cy = 1180;
  const h = env('host', t);
  const k = sp(t, S('l1') + 2.7, .4);
  return `<g transform="${camT(cx, cy, z)}">${restaurant(t, { hh: 19.9 })}
    ${bestTable(760, 1660, t, 0)}
    ${host({ x: 360, y: 1820, s: .8, t, talk: h, mood: 'happy', blink: blinkH(t), look: [.6, .3], headRot: 4, armL: [-14, 30], armR: [40, -100], prop: (A, B) => `<g transform="translate(${f2(B.hx)} ${f2(B.hy)})"><rect x="-8" y="-150" width="16" height="150" fill="#eee"/><path d="M-60 -150 L60 -150 L0 -60Z" fill="#fff" opacity=".9"/></g>` })}
  </g>${restFG(t, cx - 540)}
  ${sticker('WAIT FOR WHERE HE IS', 540, 330, k, { rot: -4, size: 56 })}
  ${t < 1.2 ? sticker('TABLE FOR 2 · 8 PM', 540, 470, sp(t, .2, .4) * (1 - seg(t, 1.0, 1.2)), { bg: '#fff', rot: 3, size: 46 }) : ''}`;
}
function shotB(t) {   // phone booking at the podium
  const z = 1.4, cx = 470, cy = 1260;
  const h = env('host', t), g = env('guy', t);
  const signK = t > S('l3') + 1.0 ? sp(t, S('l3') + 1.0, .45) : 0;
  const podium = `<g transform="translate(560 1640)"><path d="M-150 -330 L150 -330 L120 0 L-120 0Z" fill="#5a2e1c"/><rect x="-170" y="-350" width="340" height="30" rx="8" fill="#7a3e24"/></g>`;
  return `<g transform="${camT(cx, cy, z)}">${restaurant(t, { hh: 17.5 })}${bestTable(900, 1680, t, 0, { signK, noSign: signK <= 0 })}
    ${host({ x: 330, y: 1820, s: .8, t, talk: h, mood: t > S('l3') ? 'happy' : 'neutral', blink: blinkH(t), look: [.4, .7], headRot: -4, armL: [-120, 246], armR: [30, -60],
       prop: (A, B) => `<g transform="translate(${f2(A.hx + 10)} ${f2(A.hy - 10)}) rotate(15)"><rect x="-22" y="-80" width="44" height="130" rx="14" fill="#222"/></g>` })}
    ${podium}${bookingPad(560, 1260, t, S('l2') + .2)}
  </g>
  ${pip(830, 520, 150, guyPip(t, g), 'CALLING...', t, T_B + .05)}
  ${signK > 0 ? sticker('BEST TABLE: HELD', 600, 330, signK, { bg: '#ffd84d', rot: 4, size: 50 }) : ''}`;
}
function waitShot(t, t0, t1, hh0, hh1, burn0, burn1, extra = '') {
  const k = E.io(seg(t, t0, t1));
  const hh = lerp(hh0, hh1, k), burn = lerp(burn0, burn1, k);
  const z = 1.25 - .1 * k, cx = 620, cy = 1260;
  const sad = k > .4;
  return { hh, svg: `<g transform="${camT(cx, cy, z)}">${restaurant(t, { hh, dim: .15 * k })}${bestTable(780, 1660, t, burn)}
    ${host({ x: 320, y: 1820, s: .8, t, talk: env('host', t), mood: sad ? 'sad' : 'neutral', blink: blinkH(t), look: [Math.sin(t * 1.6) * .8, 0], headRot: sad ? 5 : -2,
      armL: [-8, -10], armR: [70, -120], prop: (A, B) => `<rect x="${f2(B.hx - 16)}" y="${f2(B.hy - 10)}" width="32" height="20" rx="4" fill="#c9a85a"/>` })}
    ${extra}</g>${restFG(t, cx - 540)}` };
}
function shotC(t) {   // night 1 waiting
  const t0 = S('l5') - .2, t1 = T_D - .1;
  const w = waitShot(t, T_C + .9, t1, 20, 21.5, .05, .7);
  const chip = sp(t, T_C + .95, .35);
  const cricket = t > S('l5') + 1.0 ? sticker('*crickets*', 780, 1150, sp(t, S('l5') + 1.0, .3), { bg: '#fff', rot: -3, size: 40 }) : '';
  return w.svg + timeChip(w.hh, chip) + cricket + nightCard(t, T_C, 1);
}
function shotD(t) {   // night 2: call, couple turned away
  const t7 = S('l7'), t8 = S('l8');
  const callK = t < t7 - .2;
  let s;
  if (callK) {   // quick ring + same call
    const z = 1.4;
    s = `<g transform="${camT(470, 1260, z)}">${restaurant(t, { hh: 19.6 })}${bestTable(900, 1680, t, .05)}
      ${host({ x: 330, y: 1820, s: .8, t, talk: 0, mood: 'happy', blink: blinkH(t), look: [.4, .7], armL: [-120, 246], armR: [30, -60], prop: (A) => `<g transform="translate(${f2(A.hx + 10)} ${f2(A.hy - 10)}) rotate(15)"><rect x="-22" y="-80" width="44" height="130" rx="14" fill="#222"/></g>` })}</g>
      ${pip(830, 520, 150, guyPip(t, 0), 'SAME GUY', t, T_D + .9)}
      ${sticker('SAME TABLE. AGAIN.', 540, 1180, sp(t, S('l6') + 1.3, .35), { rot: -3, size: 52 })}`;
  } else {
    // couple at door, turned away, walk out and appear in window heading to Bella Vista
    const out = seg(t, En('l8') + .1, En('l8') + 1.0);
    const k = E.io(seg(t, t7 - .2, t7 + .3));
    const z = lerp(1.15, 1.0, k), cx = 520, cy = 1180;
    const coupleX = lerp(130, -260, E.in(out));
    const streetWalk = seg(t, En('l8') + .7, En('l8') + 2.2);
    const street = streetWalk > 0 && streetWalk < 1 ? `<g transform="translate(${f2(lerp(620, 790, streetWalk))} 1050) scale(.12)">${person({ x: 0, y: 0, t, top: '#2f7d5b', mood: 'happy' })}${person({ x: 260, y: 0, t, fem: true, top: '#e05a8a', topD: '#b8406a', hair: '#3a1a12', mood: 'happy' })}</g>` : '';
    const blockArm = t > t8 - .2 ? [-80, 10] : [10, -10];
    const hm = t > t8 - .2 ? 'smug' : 'neutral';
    s = `<g transform="${camT(cx, cy, z)}">${restaurant(t, { hh: lerp(20.1, 21.5, seg(t, t7, T_E)), street })}${bestTable(820, 1660, t, lerp(.1, .75, seg(t, t7, T_E)))}
      ${person({ x: coupleX + 120, y: 1800, s: .74, t, talk: env('man', t), mood: out > 0 ? 'annoyed' : 'happy', blink: blinkG(t), look: [.6, 0], top: '#2f7d5b', topD: '#24624a', beard: true, flip: out > .05, ph: 1 })}
      ${person({ x: coupleX - 40, y: 1830, s: .7, t, fem: true, top: '#e05a8a', topD: '#b8406a', hair: '#3a1a12', skin: '#e6b48a', skinD: '#c99268', mood: out > 0 ? 'annoyed' : 'happy', blink: blinkAt(t, 2.6), look: [.6, 0], flip: out > .05, ph: 2 })}
      ${host({ x: 560, y: 1840, s: .8, t, talk: env('host', t), mood: hm, blink: blinkH(t), look: [-.7, 0], headRot: -5, flip: false, armL: blockArm, armR: [-10, 10] })}
    </g>${restFG(t, cx - 540)}
    ${timeChip(lerp(20.1, 21.5, seg(t, t7, T_E)), sp(t, t7 - .1, .3))}
    ${streetWalk > .1 ? sticker('THEY WENT NEXT DOOR', 540, 520, sp(t, En('l8') + .8, .35), { bg: '#4dffa6', rot: 3, size: 50 }) : ''}`;
  }
  return s + nightCard(t, T_D, 2);
}
function titleCard(t, at, a, b) {
  const k1 = sp(t, at, .3), k2 = sp(t, at + .25, .3);
  return `<rect width="1080" height="1920" fill="#0d0a12" opacity="${f2(.55 * clamp((t - at) * 4))}"/>
   <text x="540" y="860" font-family="Archivo Black" font-size="96" fill="#fff" text-anchor="middle" transform="translate(540 830) scale(${f2(k1)}) translate(-540 -830)">${a}</text>
   <text x="540" y="1000" font-family="Archivo Black" font-size="118" fill="#ffd84d" text-anchor="middle" stroke="#0d0a12" stroke-width="10" paint-order="stroke" transform="translate(540 960) scale(${f2(k2)}) rotate(-3) translate(-540 -960)">${b}</text>`;
}
function shotE(t) {   // the phone rings: rival restaurant
  const t10 = S('l10'), t11 = S('l11');
  const crash = E.out(seg(t, t11 - .08, t11 + .2));
  let z = 1.3, cx = 470, cy = 1220;
  if (crash > 0) { z = lerp(z, 2.4, crash); cx = lerp(cx, 340, crash); cy = lerp(cy, 960, crash); }
  const [sx, sy] = shake(t, t11 - .08, 26, .45);
  const [rx, ry] = shake(t, T_E + .1, 12, .8);
  const mood = t > t11 - .1 ? 'shock' : t > t10 + .3 ? 'sad' : 'neutral';
  const rival = person({ x: 0, y: 720, s: .62, t, talk: env('rival', t), mood: 'sad', blink: blinkAt(t, 3.1), look: [-.3, 0], top: '#fff', topD: '#e8e0d4', skin: '#b97a4f', skinD: '#9a5f38', hat: chefHat, beard: true, armL: [150, 30], prop: (A) => phoneProp(A.hx, A.hy - 40, 70, 130, 10, '#222') });
  return `<g transform="translate(${f2(sx + rx)} ${f2(sy + ry)})"><g transform="${camT(cx, cy, z)}">${restaurant(t, { hh: 21.6, dim: .5 })}${bestTable(900, 1680, t, .85)}
    ${host({ x: 330, y: 1820, s: .8, t, talk: env('host', t), mood, blink: mood === 'shock' ? 0 : blinkH(t), look: [.5, -.3], armL: [-120, 246], armR: [30, -60], prop: (A) => `<g transform="translate(${f2(A.hx + 10)} ${f2(A.hy - 10)}) rotate(15)"><rect x="-22" y="-80" width="44" height="130" rx="14" fill="#222"/></g>` })}</g></g>
   ${t > T_E + .7 ? pip(780, 560, 160, rival, 'PASTA PALACE', t, T_E + .75, '#c8283a') : ''}
   ${t < S('l9') + 1.0 ? titleCard(t, T_E + .05, 'AND THEN...', 'RING RING') : ''}
   ${t > t10 + .9 && t < T_F ? sticker('HE BOOKED THERE TOO', 540, 330, sp(t, t10 + .9, .35), { bg: '#e84a5f', fg: '#fff', rot: -4, size: 50 }) : ''}`;
}
function shotF(t) {   // reveal: guy on the sofa
  const a = t - T_F, z = 1.15 + .08 * a;
  const g = env('guy', t);
  const phoneK = sp(t, S('l12') + .9, .4);
  const list = `<g transform="translate(540 360) scale(${f2(phoneK * .8)}) rotate(-3)"><rect x="-330" y="-190" width="660" height="380" rx="34" fill="#fff" stroke="#0d0a12" stroke-width="7"/>
     <text x="0" y="-120" font-family="Archivo Black" font-size="40" fill="#0d0a12" text-anchor="middle">MY BOOKINGS TONIGHT</text>
     ${["Luigi's · 8 PM", 'Pasta Palace · 8 PM', 'Sushi Go · 8 PM'].map((s, i) => `<text x="-280" y="${-40 + i * 76}" font-family="Inter" font-weight="800" font-size="40" fill="#222">${esc(s)}</text><text x="280" y="${-40 + i * 76}" font-family="Archivo Black" font-size="40" fill="#2bbd5a" text-anchor="end">✓</text>`).join('')}</g>`;
  return `<g transform="${camT(540, 1240, z)}">${livingRoomNight(t)}<ellipse cx="540" cy="900" rx="420" ry="420" fill="${rad([[0, '#ffb36b', .18], [1, '#ffb36b', 0]])}"/>
    ${guySeated({ x: 540, y: 1800, s: .8, t, talk: g, mood: 'happy', blink: blinkG(t), look: [0, .9], headRot: -4, armL: [-20, 150], armR: [20, -150], prop: (A, B) => phoneProp(B.hx - 20, B.hy + 30, 90, 160, 0, '#ff5a3d', .5) })}
    <path d="M180 1840 Q170 1500 400 1490 Q540 1470 680 1490 Q910 1500 900 1840Z" fill="#5fb3a1"/>${[260, 350, 440, 540, 640, 730, 820].map(x => `<path d="M${x} 1510 Q${x + 18} 1670 ${x} 1830" stroke="#4a9686" stroke-width="10" fill="none"/>`).join('')}
 <path d="M180 1840 Q170 1500 400 1490 Q540 1470 680 1490 Q910 1500 900 1840" fill="none" stroke="#7ccbb9" stroke-width="8" opacity=".6"/>
    <rect x="-40" y="1640" width="1160" height="200" rx="40" fill="#6a3d7a"/></g>
   ${list}`;
}
function shotG(t) {   // verdict freeze
  const a = t - T_G, z = 2.4 + .2 * a;
  const k1 = sp(t, S('l13') + .05, .3), k2 = sp(t, S('l13') + 1.2, .3);
  DEFS.push(`<filter id="gray"><feColorMatrix type="saturate" values="0.15"/></filter>`);
  return `<g filter="url(#gray)"><g transform="${camT(340, 960, z)}">${restaurant(t, { hh: 21.6, dim: .5 })}
    ${host({ x: 330, y: 1820, s: .8, t: T_G, talk: 0, mood: 'shock', blink: 0, look: [.5, -.3], armL: [-120, 246], armR: [30, -60] })}</g></g>
   <rect width="1080" height="1920" fill="#5a0d1a" opacity=".35" style="mix-blend-mode:multiply"/>
   <g transform="translate(540 560) rotate(-5) scale(${f2(k1)})"><rect x="-420" y="-80" width="840" height="160" rx="16" fill="#fff" stroke="#0d0a12" stroke-width="8"/><text x="0" y="34" font-family="Archivo Black" font-size="84" text-anchor="middle" fill="#0d0a12">EVERY NO-SHOW</text></g>
   <g transform="translate(540 1270) rotate(3) scale(${f2(k2)})"><rect x="-470" y="-120" width="940" height="240" rx="16" fill="#e84a5f" stroke="#0d0a12" stroke-width="8"/><text x="0" y="-14" font-family="Archivo Black" font-size="70" text-anchor="middle" fill="#fff">= A TABLE YOU COULD</text><text x="0" y="74" font-family="Archivo Black" font-size="70" text-anchor="middle" fill="#fff">HAVE SOLD TWICE</text></g>`;
}
// ---------- ending ----------
const DEMOS = { clinic: { dir: CLINIC_DIR, n: CLINIC_N }, resto: { dir: '/home/claude/cap/resto', n: 129 }, coffee: { dir: '/home/claude/cap/coffee', n: 150 } };
function demoFrame(name, local, rate = 1) { const d = DEMOS[name]; const i = Math.max(0, Math.min(d.n - 1, Math.floor(local * 30 * rate))); return `file://${d.dir}/f${String(i).padStart(5, '0')}.jpg`; }
function phoneMock(x, y, w, rot, img, o = {}) {
  const h = w * 16 / 9, r = w * .13;
  const cp = clip(`<rect x="${f2(-w / 2)}" y="${f2(-h / 2)}" width="${f2(w)}" height="${f2(h)}" rx="${f2(r)}"/>`);
  return `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(rot)}) scale(${f2(o.s ?? 1)})" opacity="${f2(o.op ?? 1)}">
   <rect x="${f2(-w / 2 - 14)}" y="${f2(-h / 2 - 14)}" width="${f2(w + 28)}" height="${f2(h + 28)}" rx="${f2(r + 14)}" fill="#0b0912" filter="${shadowF(30, 40, .6)}"/>
   <rect x="${f2(-w / 2 - 14)}" y="${f2(-h / 2 - 14)}" width="${f2(w + 28)}" height="${f2(h + 28)}" rx="${f2(r + 14)}" fill="none" stroke="#8b6cff" stroke-opacity=".55" stroke-width="3"/>
   <g clip-path="${cp}"><image href="${img}" x="${f2(-w / 2)}" y="${f2(-h / 2)}" width="${f2(w)}" height="${f2(h)}" preserveAspectRatio="xMidYMid slice"/></g>
   <rect x="${f2(-w * .12)}" y="${f2(-h / 2 + 10)}" width="${f2(w * .24)}" height="${f2(w * .06)}" rx="${f2(w * .03)}" fill="#0b0912"/>
   ${o.label ? `<text x="0" y="${f2(h / 2 + 80)}" font-family="Inter" font-weight="800" font-size="40" fill="#e9e1ff" text-anchor="middle">${o.label}</text>` : ''}</g>`;
}
function shotH(t) {
  const a = t - T_H, t15 = S('l15');
  const stage = `<rect width="1080" height="1920" fill="${rad([[0, '#2a1458'], [.6, '#120a24'], [1, '#07050d']], .5, .42, .75)}"/>
   ${Array.from({ length: 40 }, (_, i) => { const yy = (i * 331 - a * 40 * (1 + i % 2)) % 1920; return `<circle cx="${f2((i * 197 + a * 30 * (i % 3 + 1)) % 1080)}" cy="${f2(yy < 0 ? yy + 1920 : yy)}" r="${1.5 + (i % 4)}" fill="#d9c8ff" opacity="${f2(.25 + .35 * Math.abs(Math.sin(i + a)))}"/>`; }).join('')}
   <ellipse cx="540" cy="1500" rx="520" ry="80" fill="#8b4cff" opacity=".25" filter="${blurF(40)}"/>`;
  const flash = 1 - seg(t, T_H, T_H + .3);
  const k0 = E.out(seg(t, T_H + .05, T_H + .7));
  const spread = E.io(seg(t, t15 - .1, t15 + .6));
  const endK = sp(t, En('l15') - 1.6, .45);
  const cw = lerp(500, 390, spread), cy = lerp(lerp(1500, 860, k0), 830, spread);
  const head1 = sp(t, T_H + .2, .4);
  let s = stage + `<g opacity="${f2(head1)}"><text x="540" y="215" font-family="Inter" font-weight="800" font-size="38" fill="#b48cff" text-anchor="middle" letter-spacing="8">REAL WEBSITES</text>
        <text x="540" y="300" font-family="DM Serif" font-size="80" fill="#fff" text-anchor="middle">Built by Ayinhet</text></g>`;
  if (spread > 0) {
    s += phoneMock(lerp(540, 205, spread), lerp(860, 900, spread) + Math.sin(t * 2.2) * 10, 300, lerp(0, -9, spread) + Math.sin(t * 1.7) * 1.5, demoFrame('resto', t - t15 + .3, 1.2), { op: spread, label: spread > .6 ? '3D menu' : '' });
    s += phoneMock(lerp(540, 875, spread), lerp(860, 900, spread) + Math.sin(t * 2.2 + 2) * 10, 300, lerp(0, 9, spread) + Math.sin(t * 1.7 + 1) * 1.5, demoFrame('coffee', t - t15 + .3, 1), { op: spread, label: spread > .6 ? 'Café' : '' });
  }
  s += phoneMock(540, cy, cw, 0, demoFrame('clinic', a, CLINIC_RATE), { label: spread > .6 ? 'Online booking' : '' });
  if (endK > 0) {
    s += `<g transform="translate(540 1390) scale(${f2(endK)})"><rect x="-400" y="-70" width="800" height="140" rx="70" fill="#fff"/>
      <circle cx="-320" cy="0" r="44" fill="#7c5cff"/><text x="-320" y="14" font-family="Archivo Black" font-size="38" fill="#fff" text-anchor="middle">A</text>
      <text x="-250" y="-6" font-family="Inter" font-weight="600" font-size="28" fill="#888">Add a comment...</text>
      <text x="-250" y="40" font-family="Archivo Black" font-size="48" fill="#0d0a12">${'WEBSITE'.slice(0, Math.max(1, Math.floor(seg(t, En('l15') - 1.4, En('l15') - .9) * 7)))}${Math.floor(t * 3) % 2 ? '|' : ''}</text>
      <circle cx="330" cy="0" r="46" fill="#7c5cff"/><path d="M312 -18 L352 0 L312 18 L318 0Z" fill="#fff"/></g>
      <text x="540" y="1530" font-family="Inter" font-weight="800" font-size="38" fill="#e9e1ff" text-anchor="middle" opacity="${f2(endK)}">we'll send you sites like these, with prices</text>`;
  }
  return s + (flash > 0 ? `<rect width="1080" height="1920" fill="#fff" opacity="${f2(flash)}"/>` : '');
}

function frame(t) {
  let s;
  if (t < T_B) s = shotA(t);
  else if (t < T_C) s = shotB(t);
  else if (t < T_D) s = shotC(t);
  else if (t < T_E) s = shotD(t);
  else if (t < T_F) s = shotE(t);
  else if (t < T_G) s = shotF(t);
  else if (t < T_H) s = shotG(t);
  else s = shotH(t);
  if (t < T_G) s = `<g transform="translate(${f2(noise(t, .7) * 5)} ${f2(noise(t + 9, .6) * 5)})">${s}</g>`;
  const whip = (at, d = .22) => { const k = seg(t, at - d, at + d); return k > 0 && k < 1 ? Math.sin(k * Math.PI) : 0; };
  const w1 = Math.max(whip(T_B), whip(T_F));
  if (w1 > 0) s = `<g filter="${blurF(60 * w1, 2)}" transform="translate(${f2(-200 * w1)} 0)">${s}</g>`;
  const sp_ = speaking(t);
  let cap = '';
  const acc = ['never', 'where', 'eight', 'best', 'yours', 'one', 'two', 'reserved', 'rings', 'too', 'order', 'twice', 'really'];
  if (sp_ && t < T_G) cap = caption(sp_.words, t, 1500, { accent: acc, accentCol: sp_.who === 'narr' ? '#b48cff' : '#ffd84d' });
  if (sp_ && t >= T_H && sp_.id !== 'l15') cap = caption(sp_.words, t, 1640, { size: 66, accentCol: '#b48cff', accent: ['really', 'booking'] });
  return s + cap + (t < T_G ? pill(t) : '');
}

// page long lines: show only the 6-word group being spoken
const _capOrig = caption;
caption = function (words, t, y, o) {
  if (words.length <= 7) return _capOrig(words, t, y, o);
  const groups = []; for (let i = 0; i < words.length; i += 6) groups.push(words.slice(i, i + 6));
  if (groups.length > 1 && groups[groups.length - 1].length < 3) { const last = groups.pop(); groups[groups.length - 1].push(...last); }
  let g = groups[0]; for (const gr of groups) if (t >= gr[0].s - .02) g = gr;
  return _capOrig(g, t, y, o);
};
