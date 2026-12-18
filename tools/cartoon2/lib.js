// Ayinhet cartoon engine v2: SVG string per frame. All coords in a 1080x1920 frame.
const W = 1080, H = 1920, FPS = 30;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, k) => a + (b - a) * k;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const E = {
  io: k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2,
  out: k => 1 - Math.pow(1 - k, 3),
  in: k => k * k * k,
  back: k => { const c = 1.9; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); },
  el: k => k === 0 || k === 1 ? k : Math.pow(2, -10 * k) * Math.sin((k * 10 - .75) * (2 * Math.PI / 3)) + 1,
};
const sp = (t, a, d = .4, f = E.back) => f(seg(t, a, a + d));      // spring-in progress
const noise = (t, s = 1) => Math.sin(t * 1.7 * s + 1.3) * .5 + Math.sin(t * 2.9 * s + .4) * .3 + Math.sin(t * 5.3 * s + 2.1) * .2;
let UID = 0; const uid = p => `${p}${UID++}`;
const f2 = n => Math.round(n * 10) / 10;
const P = (...a) => a.map(v => typeof v === 'number' ? f2(v) : v).join(' ');

// ---------- colour + gradients registry (defs collected per frame) ----------
let DEFS = [];
function lin(stops, x1 = 0, y1 = 0, x2 = 0, y2 = 1) { const id = uid('g'); DEFS.push(`<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`); return `url(#${id})`; }
function rad(stops, cx = .5, cy = .5, r = .5, fx, fy) { const id = uid('r'); DEFS.push(`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}" ${fx != null ? `fx="${fx}" fy="${fy}"` : ''}>${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`); return `url(#${id})`; }
function clip(inner) { const id = uid('c'); DEFS.push(`<clipPath id="${id}">${inner}</clipPath>`); return `url(#${id})`; }
function blurF(sx, sy = sx) { const id = uid('b'); DEFS.push(`<filter id="${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${f2(sx)} ${f2(sy)}"/></filter>`); return `url(#${id})`; }
function shadowF(dy = 10, b = 14, a = .35) { const id = uid('s'); DEFS.push(`<filter id="${id}" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="${dy}" stdDeviation="${b}" flood-color="#1a0d06" flood-opacity="${a}"/></filter>`); return `url(#${id})`; }
function glowF(b = 18, c = '#ffffff', a = .9) { const id = uid('gl'); DEFS.push(`<filter id="${id}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur in="SourceAlpha" stdDeviation="${b}" result="b"/><feFlood flood-color="${c}" flood-opacity="${a}"/><feComposite in2="b" operator="in" result="g"/><feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`); return `url(#${id})`; }

// ---------- face parts ----------
function eye(cx, cy, r, o) {
  // o: {look:[x,y], blink 0..1, lid 0..1 (half-closed mood), skin, wide}
  const lx = (o.look?.[0] || 0) * r * .32, ly = (o.look?.[1] || 0) * r * .3;
  const ry = r * (1.18 + (o.wide || 0) * .25);
  const close = clamp(Math.max(o.blink || 0, o.lid || 0));
  const cp = clip(`<ellipse cx="${f2(cx)}" cy="${f2(cy)}" rx="${f2(r)}" ry="${f2(ry)}"/>`);
  const lidY = cy - ry + close * ry * 2.05;
  const pr = r * (0.56 - (o.wide || 0) * .12);
  return `<g clip-path="${cp}">
   <ellipse cx="${f2(cx)}" cy="${f2(cy)}" rx="${f2(r)}" ry="${f2(ry)}" fill="#fffdf8"/>
   <ellipse cx="${f2(cx)}" cy="${f2(cy + ry * .55)}" rx="${f2(r)}" ry="${f2(ry * .5)}" fill="#e9e1d6" opacity=".6"/>
   <circle cx="${f2(cx + lx)}" cy="${f2(cy + ly + r * .08)}" r="${f2(pr)}" fill="${o.iris || '#3b2418'}"/>
   <circle cx="${f2(cx + lx)}" cy="${f2(cy + ly + r * .08)}" r="${f2(pr * .62)}" fill="#120a06"/>
   <circle cx="${f2(cx + lx + pr * .38)}" cy="${f2(cy + ly - pr * .28)}" r="${f2(pr * .3)}" fill="#fff"/>
   <circle cx="${f2(cx + lx - pr * .3)}" cy="${f2(cy + ly + pr * .35)}" r="${f2(pr * .13)}" fill="#fff" opacity=".8"/>
   <rect x="${f2(cx - r - 2)}" y="${f2(cy - ry - 4)}" width="${f2(2 * r + 4)}" height="${f2(Math.max(0, lidY - (cy - ry) + 4))}" fill="${o.skin}"/>
   ${close > .02 ? `<path d="M${P(cx - r, lidY)} Q${P(cx, lidY + r * .25 * (1 - close * .6), cx + r, lidY)}" stroke="#3a1f12" stroke-width="${f2(r * .14)}" fill="none" stroke-linecap="round"/>` : ''}
  </g>`;
}
function brow(cx, cy, w, ang, lift, col, th = 14, side = 1) {
  // ang: + = inner end down (angry). side: -1 left eye, +1 right eye
  const a = ang * side, y = cy - lift;
  const x1 = cx - w / 2, x2 = cx + w / 2;
  const y1 = y + (side < 0 ? -a : a) * w * .25 * -1, y2 = y + (side < 0 ? a : -a) * w * .25 * -1;
  return `<path d="M${P(x1, y1)} Q${P(cx, y - w * .18 - Math.abs(a) * 2, x2, y2)}" stroke="${col}" stroke-width="${th}" stroke-linecap="round" fill="none"/>`;
}
function mouth(cx, cy, w, open, mood = 'neutral', o = {}) {
  const sm = { happy: .5, smug: .25, neutral: .05, sad: -.35, shock: 0, annoyed: -.12 }[mood] ?? 0;
  const lipC = o.lip || '#7a3324';
  if (open < .08 && mood !== 'shock') {
    const c = sm * w * .45;
    const skew = mood === 'smug' ? w * .12 : 0;
    return `<path d="M${P(cx - w / 2, cy - skew)} Q${P(cx, cy + c, cx + w / 2, cy + skew - (mood === 'smug' ? c * .6 : 0))}" stroke="${lipC}" stroke-width="${f2(w * .1)}" stroke-linecap="round" fill="none"/>`;
  }
  const op = mood === 'shock' ? Math.max(open, .85) : open;
  const h = w * (.12 + op * .62), ww = w * (mood === 'shock' ? .62 : (.85 + op * .1));
  const top = cy - h * .3 - sm * w * .08, bot = cy + h * .75 + sm * w * .12;
  const d = `M${P(cx - ww / 2, cy)} Q${P(cx, top - h * .15, cx + ww / 2, cy)} Q${P(cx + ww * .45, bot, cx, bot)} Q${P(cx - ww * .45, bot, cx - ww / 2, cy)}Z`;
  const cp = clip(`<path d="${d}"/>`);
  return `<g><path d="${d}" fill="#4a1414"/><g clip-path="${cp}">
    <rect x="${f2(cx - ww / 2)}" y="${f2(top - h)}" width="${f2(ww)}" height="${f2(h * .95 + (cy - top))}" fill="#fff" opacity=".95" transform="translate(0 ${f2(-h * .35)})"/>
    <ellipse cx="${f2(cx)}" cy="${f2(bot)}" rx="${f2(ww * .32)}" ry="${f2(h * .42)}" fill="#e0646a"/></g>
    <path d="${d}" fill="none" stroke="${lipC}" stroke-width="${f2(w * .06)}" stroke-linejoin="round"/></g>`;
}
// limb: shoulder -> elbow -> hand, angles in degrees (0 = straight down, + = toward character's outer side handled by caller)
function limb(x, y, a1, a2, l1, l2, th, col, hand, handR, o = {}) {
  const r = d => d * Math.PI / 180;
  const ex = x + Math.sin(r(a1)) * l1, ey = y + Math.cos(r(a1)) * l1;
  const hx = ex + Math.sin(r(a1 + a2)) * l2, hy = ey + Math.cos(r(a1 + a2)) * l2;
  const sh = o.shade || 'rgba(0,0,0,.14)';
  let s = o.lower ? `<path d="M${P(ex, ey)} L${P(hx, hy)}" stroke="${o.lower}" stroke-width="${f2(th * .82)}" stroke-linecap="round" fill="none"/><path d="M${P(x, y)} L${P(lerp(x, ex, 1.12), lerp(y, ey, 1.12))}" stroke="${col}" stroke-width="${th}" stroke-linecap="round" fill="none"/>` : `<path d="M${P(x, y)} Q${P(ex, ey, hx, hy)}" stroke="${col}" stroke-width="${th}" stroke-linecap="round" fill="none"/>
   <path d="M${P(x + th * .18, y)} Q${P(ex + th * .2, ey, hx + th * .12, hy)}" stroke="${o.lower ? 'none' : sh}" stroke-width="${f2(th * .4)}" stroke-linecap="round" fill="none"/>`;
  if (o.cuff) s += `<circle cx="${f2(hx)}" cy="${f2(hy)}" r="${f2(th * .55)}" fill="${o.cuff}"/>`;
  s += `<circle cx="${f2(hx)}" cy="${f2(hy + handR * .3)}" r="${f2(handR)}" fill="${hand}"/><circle cx="${f2(hx + handR * .3)}" cy="${f2(hy + handR * .5)}" r="${f2(handR * .5)}" fill="rgba(0,0,0,.08)"/>`;
  return { svg: s, hx, hy: hy + handR * .3 };
}
const shadow = (x, y, rx, a = .28) => `<ellipse cx="${f2(x)}" cy="${f2(y)}" rx="${f2(rx)}" ry="${f2(rx * .16)}" fill="#1b0d05" opacity="${a}" filter="${blurF(10)}"/>`;

// ---------- characters ----------
// common state: x,y (feet), s scale, talk (0..1 mouth), mood, blink, look, flip, lean (deg), breath t
function blinkAt(t, seed) { const p = 3.1 + seed * .7, ph = ((t + seed * 1.37) % p) / p; const k = Math.abs(ph - .5) < .02 ? 1 - Math.abs(ph - .5) / .02 : 0; return k; }

function rafi(c) {
  const skin = '#d4935f', skinD = '#b8774a', shirt = '#f4e7d4', apron = '#5a3624', apronL = '#6e4430', hair = '#2a1f1a';
  const t = c.t, br = Math.sin(t * 2.2) * 4, talk = c.talk || 0;
  const mood = c.mood || 'neutral';
  const hb = talk * 6 * Math.sin(t * 18) + br * .5;     // head bob
  const hx = (c.headX || 0), hy = -880 + hb + (c.headY || 0);
  const armL = c.armL || [18, -20], armR = c.armR || [-18, 20];
  const L = limb(-200, -650 + br, armL[0], armL[1], 165, 160, 80, shirt, skin, 44, { lower: skin });
  const R = limb(200, -650 + br, armR[0], armR[1], 165, 160, 80, shirt, skin, 44, { lower: skin });
  const body = `M${P(-150, -760 + br)} C${P(-290, -700 + br, -300, -330, -200, -250)} L${P(200, -250)} C${P(300, -330, 290, -700 + br, 150, -760 + br)} Z`;
  const bodyClip = clip(`<path d="${body}"/>`);
  const eyeO = { look: c.look || [0, 0], blink: c.blink || 0, skin, lid: mood === 'annoyed' ? .45 : mood === 'smug' ? .35 : 0, wide: mood === 'shock' ? 1 : 0 };
  const browA = { angry: .9, annoyed: .5, sad: -.7, shock: -.4, happy: -.2, smug: .3 }[mood] ?? 0;
  const browL = { shock: 34, sad: 12, happy: 10 }[mood] ?? 0;
  const head = `<g transform="translate(${f2(hx)} ${f2(hy)}) rotate(${f2((c.headRot || 0) + talk * 2.5 * Math.sin(t * 9))})">
    <circle cx="-168" cy="10" r="36" fill="${skinD}"/><circle cx="168" cy="10" r="36" fill="${skinD}"/>
    <ellipse cx="0" cy="0" rx="172" ry="178" fill="${skin}"/>
    <ellipse cx="40" cy="40" rx="150" ry="150" fill="${skinD}" opacity=".22"/>
    <path d="M-172 30 C-182 -40 -168 -96 -136 -112 C-150 -70 -140 -40 -128 -24 C-146 -10 -156 10 -160 40Z" fill="#4b3d37"/>
    <path d="M172 30 C182 -40 168 -96 136 -112 C150 -70 140 -40 128 -24 C146 -10 156 10 160 40Z" fill="#4b3d37"/>
    <ellipse cx="-50" cy="-120" rx="58" ry="26" fill="#fff" opacity=".22" transform="rotate(-18 -50 -120)"/>
    ${eye(-62, -18, 34, eyeO)}${eye(62, -18, 34, eyeO)}
    ${brow(-64, -70, 84, browA, browL, hair, 22, -1)}${brow(64, -70, 84, browA, browL + (mood === 'smug' ? 14 : 0), hair, 22, 1)}
    <ellipse cx="-104" cy="44" rx="30" ry="18" fill="#e8706a" opacity=".35"/><ellipse cx="104" cy="44" rx="30" ry="18" fill="#e8706a" opacity=".35"/>
    ${mouth(0, 102, 74, talk, mood)}
    <path d="M-104 72 C-80 40 -30 46 0 62 C30 46 80 40 104 72 C112 84 96 92 76 80 C50 70 20 74 0 82 C-20 74 -50 70 -76 80 C-96 92 -112 84 -104 72Z" fill="${hair}"/>
    <ellipse cx="0" cy="34" rx="36" ry="30" fill="${skinD}"/><ellipse cx="-8" cy="24" rx="12" ry="8" fill="#fff" opacity=".25"/>
  </g>`;
  return `<g transform="translate(${f2(c.x)} ${f2(c.y)}) scale(${f2((c.s || 1) * (c.flip ? -1 : 1))} ${f2(c.s || 1)}) rotate(${f2(c.lean || 0)})">
   ${shadow(0, 0, 260)}
   <rect x="-130" y="-280" width="100" height="270" rx="40" fill="#3a2d40"/><rect x="30" y="-280" width="100" height="270" rx="40" fill="#3a2d40"/>
   <ellipse cx="-80" cy="-12" rx="78" ry="34" fill="#20160f"/><ellipse cx="80" cy="-12" rx="78" ry="34" fill="#20160f"/>
   ${c.behindArms ? L.svg + R.svg : ''}
   <path d="${body}" fill="${shirt}"/>
   <g clip-path="${bodyClip}"><ellipse cx="120" cy="-460" rx="220" ry="320" fill="#b99b7a" opacity=".25"/></g>
   <path d="M-150 -600 L150 -600 L190 -260 L-190 -260Z" fill="${apron}"/>
   <path d="M-150 -600 L150 -600 L156 -560 L-156 -560Z" fill="${apronL}"/>
   <path d="M-120 -600 L-80 -770 M120 -600 L80 -770" stroke="${apron}" stroke-width="22"/>
   <rect x="-80" y="-450" width="160" height="90" rx="16" fill="${apronL}"/>
   <text x="0" y="-505" font-family="DM Serif" font-size="46" fill="#e9c58f" text-anchor="middle">R</text>
   <path d="M-40 -770 Q0 -740 40 -770 L30 -800 L-30 -800Z" fill="${skinD}"/>
   ${c.behindArms ? '' : L.svg + R.svg}
   ${c.prop ? c.prop(L, R) : ''}
   ${head}
  </g>`;
}

function zaid(c) {
  const skin = '#e6b48a', skinD = '#c99268', hood = c.hood || '#2fb39b', hoodD = '#23907d', hair = '#1d1512';
  const t = c.t, br = Math.sin(t * 2 + 1) * 4, talk = c.talk || 0, mood = c.mood || 'neutral';
  const hb = talk * 6 * Math.sin(t * 17) + br * .5;
  const hx = (c.headX || 0), hy = -1050 + hb + (c.headY || 0);
  const armL = c.armL || [14, -10], armR = c.armR || [-14, 10];
  const L = limb(-150, -830 + br, armL[0], armL[1], 190, 175, 64, hood, skin, 34, { cuff: hoodD, shade: 'rgba(0,40,30,.2)' });
  const R = limb(150, -830 + br, armR[0], armR[1], 190, 175, 64, hood, skin, 34, { cuff: hoodD, shade: 'rgba(0,40,30,.2)' });
  const body = `M${P(-120, -900 + br)} C${P(-190, -880 + br, -215, -600, -200, -410)} Q${P(0, -380, 200, -410)} C${P(215, -600, 190, -880 + br, 120, -900 + br)}Z`;
  const eyeO = { look: c.look || [0, 0], blink: c.blink || 0, skin, lid: mood === 'annoyed' || mood === 'neutral' ? .38 : mood === 'smug' ? .42 : 0, wide: mood === 'shock' ? 1 : 0, iris: '#4a2c1a' };
  const browA = { angry: .8, annoyed: .3, sad: -.6, shock: -.4, smug: .25 }[mood] ?? 0;
  const g = c.glasses || 0;
  const glasses = g > 0 ? `<g transform="translate(0 ${f2((1 - g) * -150)})" opacity="${f2(clamp(g * 3))}">
      <path d="M-120 -40 L120 -40 L112 10 Q100 40 60 38 Q22 36 14 6 L-14 6 Q-22 36 -60 38 Q-100 40 -112 10Z" fill="#111"/>
      <path d="M-98 -30 L-30 -30 L-40 0Z" fill="#fff" opacity=".25"/><path d="M40 -30 L100 -30 L96 -8Z" fill="#fff" opacity=".25"/>
      <path d="M-120 -38 L-142 -50 M120 -38 L142 -50" stroke="#111" stroke-width="10"/></g>` : '';
  const head = `<g transform="translate(${f2(hx)} ${f2(hy)}) rotate(${f2((c.headRot || 0) + talk * 2 * Math.sin(t * 8))})">
    <circle cx="-142" cy="14" r="30" fill="${skinD}"/><circle cx="142" cy="14" r="30" fill="${skinD}"/>
    <ellipse cx="0" cy="10" rx="146" ry="160" fill="${skin}"/>
    <ellipse cx="30" cy="50" rx="120" ry="130" fill="${skinD}" opacity=".2"/>
    ${[[-110, -110, 62], [-50, -150, 70], [20, -158, 72], [90, -130, 64], [130, -80, 48], [-138, -60, 46], [-80, -170, 50], [60, -178, 52]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${hair}"/>`).join('')}
    <circle cx="-30" cy="-190" r="22" fill="#3a2c26"/>
    ${eye(-54, 0, 30, eyeO)}${eye(54, 0, 30, eyeO)}
    ${brow(-56, -46, 70, browA, mood === 'shock' ? 26 : 0, hair, 16, -1)}${brow(56, -46, 70, browA, (mood === 'shock' ? 26 : 0) + (mood === 'smug' ? 12 : 0), hair, 16, 1)}
    <path d="M-6 40 Q8 62 -10 70" stroke="${skinD}" stroke-width="10" fill="none" stroke-linecap="round"/>
    ${mouth(4, 104, 58, talk, mood)}
    ${glasses}
  </g>`;
  const phones = c.headset !== false ? `<g transform="translate(${f2(hx * .6)} ${f2(-900 + br)})"><path d="M-130 -30 Q0 70 130 -30" stroke="#22222c" stroke-width="22" fill="none"/>
    <rect x="-168" y="-62" width="58" height="84" rx="24" fill="#2b2b36"/><rect x="110" y="-62" width="58" height="84" rx="24" fill="#2b2b36"/>
    <rect x="-160" y="-50" width="20" height="60" rx="10" fill="#7c5cff"/><rect x="140" y="-50" width="20" height="60" rx="10" fill="#7c5cff"/></g>` : '';
  return `<g transform="translate(${f2(c.x)} ${f2(c.y)}) scale(${f2((c.s || 1) * (c.flip ? -1 : 1))} ${f2(c.s || 1)}) rotate(${f2(c.lean || 0)})">
   ${shadow(0, 0, 200)}
   <path d="M-100 -420 L-40 -420 L-50 -20 L-110 -20Z" fill="#33507a"/><path d="M100 -420 L40 -420 L50 -20 L110 -20Z" fill="#33507a"/>
   <path d="M-82 -300 L-62 -300 M70 -250 L90 -250" stroke="#4a6a98" stroke-width="6"/>
   <path d="M-150 -40 Q-150 -2 -40 -2 Q-30 -40 -60 -50Z" fill="#f3f3f3"/><path d="M150 -40 Q150 -2 40 -2 Q30 -40 60 -50Z" fill="#f3f3f3"/>
   <path d="M-150 -20 L-40 -14 M150 -20 L40 -14" stroke="#e84a5f" stroke-width="10"/>
   <path d="${body}" fill="${hood}"/>
   <path d="M-200 -440 Q0 -400 200 -440 L200 -410 Q0 -370 -200 -410Z" fill="${hoodD}"/>
   <path d="M-90 -600 L90 -600 L110 -480 L-110 -480Z" fill="${hoodD}" opacity=".6"/>
   <path d="M-110 -900 Q0 -800 110 -900 Q60 -840 0 -840 Q-60 -840 -110 -900Z" fill="${hoodD}"/>
   <path d="M-30 -850 L-36 -720 M30 -850 L36 -720" stroke="#f2f2f2" stroke-width="7" stroke-linecap="round"/>
   <text x="0" y="-640" font-family="Archivo Black" font-size="40" fill="#fff" opacity=".85" text-anchor="middle">GG</text>
   ${phones}
   ${L.svg}${R.svg}
   ${c.prop ? c.prop(L, R) : ''}
   ${head}
  </g>`;
}

function maya(c) {
  // seated on couch, feet hidden under blanket. y = seat level
  const skin = '#a8714f', skinD = '#8c5a3c', sweater = '#f0805e', sweaterD = '#d4653f', hair = '#2a1712';
  const t = c.t, br = Math.sin(t * 2.1 + 2) * 3, talk = c.talk || 0, mood = c.mood || 'neutral';
  const hb = talk * 5 * Math.sin(t * 16) + br;
  const hx = c.headX || 0, hy = -600 + hb + (c.headY || 0);
  const armL = c.armL || [-12, 128], armR = c.armR || [12, -128];
  const L = limb(-140, -430 + br, armL[0], armL[1], 150, 140, 66, sweater, skin, 32, { cuff: sweaterD, shade: 'rgba(120,30,10,.18)' });
  const R = limb(140, -430 + br, armR[0], armR[1], 150, 140, 66, sweater, skin, 32, { cuff: sweaterD, shade: 'rgba(120,30,10,.18)' });
  const eyeO = { look: c.look || [0, .6], blink: c.blink || 0, skin, lid: mood === 'annoyed' ? .5 : 0, wide: mood === 'shock' ? 1 : 0, iris: '#3a2214' };
  const browA = { angry: .8, annoyed: .5, sad: -.6, shock: -.5, happy: -.2 }[mood] ?? 0;
  const glow = c.glow ?? 1;
  const head = `<g transform="translate(${f2(hx)} ${f2(hy)}) rotate(${f2((c.headRot || 0) + talk * 2 * Math.sin(t * 8))})">
    <ellipse cx="0" cy="-30" rx="170" ry="170" fill="${hair}"/>
    <circle cx="0" cy="-205" r="78" fill="${hair}"/><circle cx="-20" cy="-222" r="26" fill="#3d241c"/>
    <path d="M-150 0 Q-170 160 -110 210 L-90 40Z M150 0 Q170 160 110 210 L90 40Z" fill="${hair}"/>
    <ellipse cx="0" cy="10" rx="140" ry="152" fill="${skin}"/>
    <circle cx="-140" cy="40" r="12" fill="#ffd76a"/><circle cx="140" cy="40" r="12" fill="#ffd76a"/>
    <path d="M-150 -40 Q-60 -150 40 -120 Q120 -100 150 -30 Q90 -90 10 -80 Q-80 -80 -150 -40Z" fill="${hair}"/>
    ${eye(-52, 6, 30, eyeO)}${eye(52, 6, 30, eyeO)}
    <path d="M-84 -12 l-18 -10 M84 -12 l18 -10" stroke="#1a0d08" stroke-width="7" stroke-linecap="round"/>
    ${brow(-54, -40, 64, browA, mood === 'shock' ? 24 : 0, hair, 13, -1)}${brow(54, -40, 64, browA, mood === 'shock' ? 24 : 0, hair, 13, 1)}
    <ellipse cx="-88" cy="64" rx="24" ry="14" fill="#e66a72" opacity=".35"/><ellipse cx="88" cy="64" rx="24" ry="14" fill="#e66a72" opacity=".35"/>
    <path d="M0 36 Q10 62 -6 68" stroke="${skinD}" stroke-width="9" fill="none" stroke-linecap="round"/>
    ${mouth(0, 102, 54, talk, mood, { lip: '#8a2f35' })}
    <ellipse cx="0" cy="90" rx="170" ry="130" fill="${rad([[0, '#bfe4ff', .28 * glow], [1, '#bfe4ff', 0]], .5, .75, .6)}" style="mix-blend-mode:screen"/>
  </g>`;
  return `<g transform="translate(${f2(c.x)} ${f2(c.y)}) scale(${f2(c.s || 1)})">
   <path d="M-180 -480 C-230 -300 -230 -120 -200 -40 L200 -40 C230 -120 230 -300 180 -480 Q0 -520 -180 -480Z" fill="${sweater}"/>
   <path d="M-100 -500 Q0 -440 100 -500 Q60 -470 0 -466 Q-60 -470 -100 -500Z" fill="${sweaterD}"/>
   ${[-120, -60, 0, 60, 120].map(x => `<path d="M${x} -440 L${x} -60" stroke="${sweaterD}" stroke-width="6" opacity=".45"/>`).join('')}
   <path d="M-260 -40 Q-280 -230 -40 -210 Q200 -230 260 -60 Q280 40 0 40 Q-270 40 -260 -40Z" fill="#f2c14e"/>
   ${[-180, -90, 0, 90, 180].map(x => `<path d="M${x} -200 Q${x + 20} -80 ${x} 30" stroke="#d9a334" stroke-width="10" fill="none" opacity=".7"/>`).join('')}
   ${L.svg}${R.svg}
   ${c.prop ? c.prop(L, R) : ''}
   ${head}
  </g>`;
}

// ---------- shared props ----------
function phoneProp(x, y, w, h, rot, screen = '#ffffff', glow = 0) {
  return `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(rot)})">
   ${glow ? `<ellipse cx="0" cy="${f2(-h * .2)}" rx="${f2(w * 2.4)}" ry="${f2(h * 1.4)}" fill="${rad([[0, '#a9dcff', .35 * glow], [1, '#a9dcff', 0]])}"/>` : ''}
   <rect x="${f2(-w / 2)}" y="${f2(-h / 2)}" width="${f2(w)}" height="${f2(h)}" rx="${f2(w * .16)}" fill="#14141c"/>
   <rect x="${f2(-w / 2 + 6)}" y="${f2(-h / 2 + 6)}" width="${f2(w - 12)}" height="${f2(h - 12)}" rx="${f2(w * .12)}" fill="${screen}"/></g>`;
}
function caption(words, t, y, o = {}) {
  // words [{w,s,e}], show the current line, pop each word in
  const vis = words.filter(w => t >= w.s - .02);
  if (!vis.length) return '';
  const size = o.size || 92, maxW = o.maxW || 900;
  // line wrap by approx width
  const est = w => measure(w + ' ', size);
  const rows = [[]]; let cw = 0;
  for (const w of words) { const ww = est(w.w); if (cw + ww > maxW && rows[rows.length - 1].length) { rows.push([]); cw = 0; } rows[rows.length - 1].push(w); cw += ww; }
  let out = '';
  rows.forEach((row, ri) => {
    const tot = row.reduce((a, w) => a + est(w.w), 0); let x = 540 - tot / 2;
    row.forEach(w => {
      const k = t >= w.s - .02 ? sp(t, w.s - .02, .18) : 0;
      const on = t >= w.s - .02 && t < w.e + .1;
      const col = (o.accent || []).includes(w.w.replace(/[^\w]/g, '').toLowerCase()) ? (o.accentCol || '#ffd84d') : '#ffffff';
      if (k > 0) out += `<text x="${f2(x + est(w.w) / 2)}" y="${f2(y + ri * size * 1.08)}" font-family="Archivo Black" font-size="${size}" text-anchor="middle" fill="${col}" stroke="#0d0a12" stroke-width="${f2(size * .2)}" stroke-linejoin="round" paint-order="stroke" transform="translate(${f2(x + est(w.w) / 2)} ${f2(y + ri * size * 1.08 - size * .35)}) scale(${f2(.6 + .4 * k + (on ? .04 : 0))}) translate(${f2(-(x + est(w.w) / 2))} ${f2(-(y + ri * size * 1.08 - size * .35))})">${esc(w.w)}</text>`;
      x += est(w.w);
    });
  });
  return out;
}
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function pill(t, y = 120) {
  return `<g transform="translate(540 ${y})"><rect x="-310" y="-44" width="620" height="88" rx="44" fill="#160f24" fill-opacity=".88" stroke="#8b4cff" stroke-width="4"/>
   <rect x="-310" y="-44" width="620" height="88" rx="44" fill="none" stroke="#d9c2ff" stroke-width="2" opacity="${f2(.35 + .3 * Math.sin(t * 4))}"/>
   <text x="-22" y="15" font-family="Archivo Black" font-size="42" fill="#fff" text-anchor="middle">WATCH TILL <tspan fill="#b48cff">THE END</tspan></text>
   <path d="M246 ${f2(-14 + Math.abs(Math.sin(t * 5)) * 8)} l0 24 m-12 -10 l12 12 l12 -12" stroke="#ffd84d" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
}
function sticker(text, x, y, k, o = {}) {
  if (k <= 0) return '';
  const size = o.size || 54, w = text.length * size * .62 + 70;
  return `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(o.rot || -3)}) scale(${f2(k)})">
   <rect x="${f2(-w / 2)}" y="${f2(-size * .95)}" width="${f2(w)}" height="${f2(size * 1.7)}" rx="${f2(size * .45)}" fill="${o.bg || '#ffd84d'}" stroke="#0d0a12" stroke-width="6"/>
   <text x="0" y="${f2(size * .3)}" font-family="Archivo Black" font-size="${size}" fill="${o.fg || '#0d0a12'}" text-anchor="middle">${esc(text)}</text></g>`;
}

const _mc = document.createElement('canvas').getContext('2d');
function measure(s, size, font = 'Archivo Black') { _mc.font = `${size}px "${font}"`; return _mc.measureText(s).width; }
