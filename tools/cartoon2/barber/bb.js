// Barber remake: "How long for a haircut?" x3 days
const L = {}; TL.lines.forEach(l => L[l.id] = l);
const TOTAL = TL.total;
const S = id => L[id].start, En = id => L[id].end;
const env = (who, t) => { const e = TL.env[who]; if (!e) return 0; const i = Math.round(t * 30); return e[Math.max(0, Math.min(e.length - 1, i))] || 0; };
const speaking = t => TL.lines.find(l => t >= l.start - .05 && t <= l.end + .15);

// ---------- timing ----------
const D2 = En('l4') + .1;            // day 2 card
const D3 = S('l8') - .15;            // day 3 card (re-hook)
const D3S = En('l8') + .1;           // day 3 shop
const T_ST = S('l13') - .25;         // street follow
const T_BK = S('l14') - .5;          // back in shop
const T_F = S('l15') - .2;           // verdict freeze
const T_G = S('l16') - .3;           // ending
const day = t => t < D2 ? 1 : t < D3 ? 2 : 3;

// ---------- characters ----------
function leg(x, y, a1, a2, l1, l2, th, col, shoe, o = {}) {
  const r = d => d * Math.PI / 180;
  const kx = x + Math.sin(r(a1)) * l1, ky = y + Math.cos(r(a1)) * l1;
  const fx = kx + Math.sin(r(a1 + a2)) * l2, fy = ky + Math.cos(r(a1 + a2)) * l2;
  return `<path d="M${P(x, y)} L${P(kx, ky)} L${P(fx, fy)}" stroke="${col}" stroke-width="${th}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
   <path d="M${P(fx - th * .45, fy - 8)} q${f2(th * .2)} ${f2(-th * .45)} ${f2(th * .9)} ${f2(-th * .3)} q${f2(th * .9)} 0 ${f2(th * 1.1)} ${f2(th * .5)} l0 ${f2(th * .25)} l${f2(-th * 2)} 0Z" fill="${shoe}"/>
   ${o.stripe ? `<path d="M${P(fx - th * .4, fy + th * .05)} l${f2(th * 1.9)} 0" stroke="${o.stripe}" stroke-width="7"/>` : ''}`;
}
function walkLegs(t, speed, amp, hipX, hipY, len, th, col, shoe, o) {
  if (!speed) return leg(-hipX, hipY, 0, 0, len / 2, len / 2, th, col, shoe, o) + leg(hipX, hipY, 0, 0, len / 2, len / 2, th, col, shoe, o);
  const ph = t * speed;
  const a = Math.sin(ph) * amp, b = Math.sin(ph + Math.PI) * amp;
  return leg(-hipX * .4, hipY, a, Math.max(0, -Math.cos(ph)) * amp * 1.2, len / 2, len / 2, th, col, shoe, o) +
         leg(hipX * .4, hipY, b, Math.max(0, -Math.cos(ph + Math.PI)) * amp * 1.2, len / 2, len / 2, th, col, shoe, o);
}

function barber(c) {
  const skin = '#c98a5a', skinD = '#a96c42', tee = '#1f1f26', apron = '#b07a45', apronD = '#8f5f32', hair = '#21150f', beard = '#3a2518';
  const t = c.t, br = Math.sin(t * 2) * 4, talk = c.talk || 0, mood = c.mood || 'neutral';
  const hb = talk * 6 * Math.sin(t * 16) + br * .5;
  const hx = c.headX || 0, hy = -1010 + hb + (c.headY || 0);
  const armL = c.armL || [16, -12], armR = c.armR || [-16, 12];
  const L_ = limb(-215, -800 + br, armL[0], armL[1], 180, 175, 86, tee, skin, 46, { lower: skin });
  const R_ = limb(215, -800 + br, armR[0], armR[1], 180, 175, 86, tee, skin, 46, { lower: skin });
  const tat = (A) => `<circle cx="${f2(A.hx)}" cy="${f2(A.hy)}" r="0"/>`;
  const body = `M${P(-210, -870 + br)} C${P(-262, -700 + br, -240, -420, -195, -300)} L${P(195, -300)} C${P(240, -420, 262, -700 + br, 210, -870 + br)} Q${P(0, -905 + br, -210, -870 + br)}Z`;
  const eyeO = { look: c.look || [0, 0], blink: c.blink || 0, skin, lid: mood === 'annoyed' ? .48 : mood === 'smug' ? .38 : mood === 'neutral' ? .18 : 0, wide: mood === 'shock' ? 1 : 0, iris: '#2b1a10' };
  const browA = { angry: .9, annoyed: .55, sad: -.6, shock: -.5, happy: -.2, smug: .3 }[mood] ?? .15;
  const bl = mood === 'shock' ? 34 : 0;
  const sc = c.scissors !== false ? (A) => `<g transform="translate(${f2(A.hx)} ${f2(A.hy - 10)}) rotate(${f2(-30 + (c.snip ? Math.sin(t * 30) * 12 : 0))})">
      <path d="M0 0 L-6 -110 L8 -110Z" fill="#d9dde3"/><path d="M0 0 L22 -104 L32 -98Z" fill="#c4c9d1" transform="rotate(${f2(c.snip ? Math.abs(Math.sin(t * 30)) * 14 : 6)})"/>
      <circle cx="-16" cy="22" r="18" fill="none" stroke="#e0464f" stroke-width="9"/><circle cx="18" cy="20" r="18" fill="none" stroke="#e0464f" stroke-width="9"/></g>` : () => '';
  const head = `<g transform="translate(${f2(hx)} ${f2(hy)}) rotate(${f2((c.headRot || 0) + talk * 2 * Math.sin(t * 8))})">
    <circle cx="-150" cy="10" r="32" fill="${skinD}"/><circle cx="150" cy="10" r="32" fill="${skinD}"/>
    <ellipse cx="0" cy="0" rx="156" ry="170" fill="${skin}"/>
    <ellipse cx="34" cy="30" rx="130" ry="140" fill="${skinD}" opacity=".2"/>
    <path d="M-150 -40 C-160 -150 -80 -205 10 -200 C110 -196 165 -140 152 -40 C140 -90 110 -110 70 -112 C40 -150 -30 -150 -60 -120 C-100 -118 -140 -90 -150 -40Z" fill="${hair}"/>
    <path d="M-60 -122 C-20 -190 60 -200 110 -160 C70 -165 20 -150 -10 -118Z" fill="#3a2a22"/>
    <path d="M-152 -30 L-140 -100 L-128 -40Z M152 -30 L140 -100 L128 -40Z" fill="#5b4a42"/>
    ${eye(-58, -22, 30, eyeO)}${eye(58, -22, 30, eyeO)}
    ${brow(-60, -70, 82, browA, bl, hair, 24, -1)}${brow(60, -70, 82, browA, bl + (mood === 'smug' ? 12 : 0), hair, 24, 1)}
    <path d="M-154 0 C-160 120 -110 240 0 250 C110 240 160 120 154 0 C130 70 100 90 70 96 C40 70 -40 70 -70 96 C-100 90 -130 70 -154 0Z" fill="${beard}"/>
    <path d="M-120 110 C-90 180 -40 215 0 220 C40 215 90 180 120 110" stroke="#2a1910" stroke-width="10" fill="none" opacity=".5"/>
    <path d="M-60 140 q10 30 0 50 M40 150 q10 25 -4 46 M-20 160 q6 30 -6 50" stroke="#55372a" stroke-width="7" fill="none" opacity=".6"/>
    <ellipse cx="0" cy="38" rx="34" ry="28" fill="${skinD}"/><ellipse cx="-8" cy="28" rx="11" ry="7" fill="#fff" opacity=".25"/>
    ${mouth(0, 112, 64, talk, mood, { lip: '#6a2a1c' })}
    <path d="M-92 84 C-60 58 -20 64 0 76 C20 64 60 58 92 84 C82 98 60 92 40 90 C20 88 10 94 0 98 C-10 94 -20 88 -40 90 C-60 92 -82 98 -92 84Z" fill="${beard}"/>
  </g>`;
  return `<g transform="translate(${f2(c.x)} ${f2(c.y)}) scale(${f2((c.s || 1) * (c.flip ? -1 : 1))} ${f2(c.s || 1)}) rotate(${f2(c.lean || 0)})">
   ${shadow(0, 0, 240)}
   ${walkLegs(t, 0, 0, 70, -320, 320, 96, '#2c3a52', '#1a120c')}
   <path d="${body}" fill="${tee}"/>
   <ellipse cx="90" cy="-600" rx="150" ry="280" fill="#000" opacity=".18"/>
   <path d="M-160 -660 L160 -660 L200 -290 L-200 -290Z" fill="${apron}"/>
   <path d="M-160 -660 L160 -660 L164 -628 L-164 -628Z" fill="${apronD}"/>
   <path d="M-140 -660 L-110 -860 M140 -660 L110 -860" stroke="${apronD}" stroke-width="20"/>
   <rect x="-120" y="-520" width="120" height="120" rx="14" fill="${apronD}"/>
   <rect x="-95" y="-570" width="14" height="90" rx="4" fill="#2b2b2b"/><rect x="-70" y="-560" width="34" height="80" rx="6" fill="#e5e8ee"/>
   <g transform="translate(90 -580)"><ellipse rx="78" ry="34" fill="#fffaf0" stroke="#5a3a1c" stroke-width="5"/><text y="12" font-family="Archivo Black" font-size="34" text-anchor="middle" fill="#3a2410">KARIM</text></g>
   ${L_.svg}${R_.svg}
   ${sc(R_)}
   ${c.prop ? c.prop(L_, R_) : ''}
   <path d="M-60 -880 Q0 -850 60 -880 L50 -910 L-50 -910Z" fill="${skinD}"/>
   ${head}
  </g>`;
}

function guy(c) {
  const skin = '#f0c29b', skinD = '#d39d73', hood = '#e14a46', hoodD = '#b8332f', cap = '#2c5cc5';
  const t = c.t, run = c.run || 0, br = Math.sin(t * 2 + 1) * 4 + (run ? Math.abs(Math.sin(t * run)) * -18 : 0), talk = c.talk || 0, mood = c.mood || 'neutral';
  const hb = talk * 6 * Math.sin(t * 17) + br * .5;
  const hx = c.headX || 0, hy = -1050 + hb + (c.headY || 0);
  const sw = run ? Math.sin(t * run) * 60 : 0;
  const armL = c.armL || (run ? [sw, -70] : [14, -10]), armR = c.armR || (run ? [-sw, 70] : [-14, 10]);
  const L_ = limb(-150, -830 + br, armL[0], armL[1], 185, 170, 64, hood, skin, 34, { cuff: hoodD, shade: 'rgba(80,0,0,.18)' });
  const R_ = limb(150, -830 + br, armR[0], armR[1], 185, 170, 64, hood, skin, 34, { cuff: hoodD, shade: 'rgba(80,0,0,.18)' });
  const body = `M${P(-120, -900 + br)} C${P(-190, -880 + br, -215, -600 + br, -200, -410 + br)} Q${P(0, -380 + br, 200, -410 + br)} C${P(215, -600 + br, 190, -880 + br, 120, -900 + br)}Z`;
  const eyeO = { look: c.look || [0, 0], blink: c.blink || 0, skin, lid: mood === 'smug' ? .3 : 0, wide: mood === 'shock' ? 1 : 0, iris: '#3a5a7a' };
  const browA = { angry: .8, annoyed: .3, sad: -.6, shock: -.6, smug: .25, happy: -.2 }[mood] ?? 0;
  const sweat = c.sweat ? `<path d="M120 -40 q14 26 0 40 q-14 -14 0 -40Z" fill="#8fd3ff" transform="translate(0 ${f2((t * 120) % 60)})"/><path d="M-130 -60 q12 22 0 34 q-12 -12 0 -34Z" fill="#8fd3ff"/>` : '';
  const head = `<g transform="translate(${f2(hx)} ${f2(hy)}) rotate(${f2((c.headRot || 0) + talk * 2 * Math.sin(t * 8))})">
    <circle cx="-140" cy="16" r="30" fill="${skinD}"/><circle cx="140" cy="16" r="30" fill="${skinD}"/>
    <ellipse cx="0" cy="10" rx="144" ry="158" fill="${skin}"/>
    <ellipse cx="30" cy="50" rx="120" ry="130" fill="${skinD}" opacity=".18"/>
    <path d="M-150 -40 C-150 -170 150 -170 150 -40 Q0 -80 -150 -40Z" fill="${cap}"/>
    <path d="M-150 -40 Q0 -80 150 -40 L150 -26 Q0 -66 -150 -26Z" fill="#1d4296"/>
    <path d="M-130 -70 C-200 -60 -230 -40 -236 -20 C-200 -30 -170 -36 -140 -36Z" fill="#1d4296"/>
    <rect x="-20" y="-150" width="40" height="18" rx="8" fill="#fff" opacity=".85"/>
    <path d="M-140 -30 q-6 30 0 50 M140 -30 q6 30 0 50" stroke="#6b4a2f" stroke-width="18" stroke-linecap="round"/>
    ${eye(-54, 6, 31, eyeO)}${eye(54, 6, 31, eyeO)}
    ${brow(-56, -40, 70, browA, mood === 'shock' ? 24 : 0, '#5a3b22', 15, -1)}${brow(56, -40, 70, browA, mood === 'shock' ? 24 : 0, '#5a3b22', 15, 1)}
    <ellipse cx="-90" cy="64" rx="24" ry="14" fill="#ee7a7a" opacity=".35"/><ellipse cx="90" cy="64" rx="24" ry="14" fill="#ee7a7a" opacity=".35"/>
    <path d="M-4 40 Q10 62 -8 70" stroke="${skinD}" stroke-width="10" fill="none" stroke-linecap="round"/>
    ${mouth(4, 106, 58, talk, mood)}
    ${sweat}
  </g>`;
  return `<g transform="translate(${f2(c.x)} ${f2(c.y)}) scale(${f2((c.s || 1) * (c.flip ? -1 : 1))} ${f2(c.s || 1)}) rotate(${f2(c.lean || 0)})">
   ${shadow(0, 0, 190)}
   ${walkLegs(t, run, 38, 60, -420 + br * .3, 420, 70, '#2f3e5e', '#f3f3f3', { stripe: '#e14a46' })}
   <path d="${body}" fill="${hood}"/>
   <path d="M-200 -440 Q0 -400 200 -440 L200 -410 Q0 -370 -200 -410Z" transform="translate(0 ${f2(br)})" fill="${hoodD}"/>
   <path d="M-90 -600 L90 -600 L110 -480 L-110 -480Z" transform="translate(0 ${f2(br)})" fill="${hoodD}" opacity=".6"/>
   <path d="M-110 -900 Q0 -800 110 -900 Q60 -840 0 -840 Q-60 -840 -110 -900Z" transform="translate(0 ${f2(br)})" fill="${hoodD}"/>
   <path d="M-30 -850 L-36 -720 M30 -850 L36 -720" transform="translate(0 ${f2(br)})" stroke="#f2f2f2" stroke-width="7" stroke-linecap="round"/>
   ${L_.svg}${R_.svg}
   ${c.prop ? c.prop(L_, R_) : ''}
   ${head}
  </g>`;
}

function apprentice(c) {
  const skin = '#b67b55', skinD = '#93603f', hair = '#2a1b14';
  const t = c.t, tip = c.tip || 0, br = Math.sin(t * 2.4) * 3 + (tip ? Math.abs(Math.sin(t * tip)) * -14 : 0), talk = c.talk || 0, mood = c.mood || 'sad';
  const hb = talk * 5 * Math.sin(t * 17) + br * .6;
  const hx = c.headX || 0, hy = -760 + hb + (c.headY || 0);
  const sw = tip ? Math.sin(t * tip) * 30 : 0;
  const armL = c.armL || (tip ? [-60 + sw, -60] : [14, -8]), armR = c.armR || (tip ? [60 - sw, 60] : [-14, 8]);
  const L_ = limb(-118, -580 + br, armL[0], armL[1], 130, 120, 52, '#f6d64a', skin, 28, { lower: skin });
  const R_ = limb(118, -580 + br, armR[0], armR[1], 130, 120, 52, '#f6d64a', skin, 28, { lower: skin });
  const body = `M${P(-100, -640 + br)} C${P(-150, -560 + br, -150, -380, -130, -300)} L${P(130, -300)} C${P(150, -380, 150, -560 + br, 100, -640 + br)} Q${P(0, -660 + br, -100, -640 + br)}Z`;
  const bclip = clip(`<path d="${body}"/>`);
  const eyeO = { look: c.look || [0, 0], blink: c.blink || 0, skin, lid: 0, wide: mood === 'shock' ? 1 : .35, iris: '#3a2214' };
  const browA = { angry: .8, sad: -.7, shock: -.6, happy: -.2 }[mood] ?? -.4;
  const head = `<g transform="translate(${f2(hx)} ${f2(hy)}) rotate(${f2((c.headRot || 0) + talk * 2 * Math.sin(t * 9))})">
    <circle cx="-132" cy="14" r="28" fill="${skinD}"/><circle cx="132" cy="14" r="28" fill="${skinD}"/>
    <ellipse cx="0" cy="0" rx="136" ry="150" fill="${skin}"/>
    <path d="M-138 -20 C-150 -150 120 -190 140 -40 C110 -100 40 -110 -20 -100 C-60 -96 -110 -70 -138 -20Z" fill="${hair}"/>
    <path d="M-20 -100 C30 -150 100 -140 120 -100 C90 -120 40 -118 -20 -100Z" fill="#45302a"/>
    ${eye(-50, 6, 30, eyeO)}${eye(50, 6, 30, eyeO)}
    <circle cx="-50" cy="8" r="46" fill="none" stroke="#2b2b30" stroke-width="9"/><circle cx="50" cy="8" r="46" fill="none" stroke="#2b2b30" stroke-width="9"/>
    <path d="M-4 4 L4 4" stroke="#2b2b30" stroke-width="9"/><path d="M-96 2 L-134 -6 M96 2 L134 -6" stroke="#2b2b30" stroke-width="8"/>
    <path d="M-80 -22 l30 -10" stroke="#fff" stroke-width="6" opacity=".5"/>
    ${brow(-50, -56, 58, browA, mood === 'shock' ? 18 : 6, hair, 12, -1)}${brow(50, -56, 58, browA, mood === 'shock' ? 18 : 6, hair, 12, 1)}
    <path d="M-2 40 Q10 58 -6 64" stroke="${skinD}" stroke-width="9" fill="none" stroke-linecap="round"/>
    ${mouth(2, 96, 50, talk, mood, { lip: '#6a2a1c' })}
    ${c.sweat !== false ? `<path d="M110 -60 q14 26 0 40 q-14 -14 0 -40Z" fill="#8fd3ff" transform="translate(0 ${f2((t * 90) % 40)})"/>` : ''}
  </g>`;
  return `<g transform="translate(${f2(c.x)} ${f2(c.y)}) scale(${f2((c.s || 1) * (c.flip ? -1 : 1))} ${f2(c.s || 1)}) rotate(${f2(c.lean || 0)})">
   ${shadow(0, 0, 150)}
   ${walkLegs(t, tip, 26, 50, -310 + br * .3, 310, 60, '#4b4f5c', '#7a4a2a')}
   <path d="${body}" fill="#fffaf0"/>
   <g clip-path="${bclip}">${Array.from({ length: 7 }, (_, i) => `<rect x="-160" y="${-640 + i * 52}" width="320" height="24" fill="#f6d64a"/>`).join('')}<ellipse cx="70" cy="-470" rx="100" ry="200" fill="#000" opacity=".08"/></g>
   ${L_.svg}${R_.svg}
   ${c.prop ? c.prop(L_, R_) : ''}
   ${head}
  </g>`;
}

function client(t, x, y, s) {  // seated sleeping client under a cape
  const z = (t * .7) % 1;
  return `<g transform="translate(${x} ${y}) scale(${s})">
   <ellipse cx="0" cy="-640" rx="120" ry="130" fill="#e7b48c"/>
   <path d="M-120 -650 C-130 -760 120 -770 120 -650 C90 -700 -90 -700 -120 -650Z" fill="#9a9aa2"/>
   <path d="M-70 -640 q20 12 40 0 M30 -640 q20 12 40 0" stroke="#3a2214" stroke-width="8" fill="none" stroke-linecap="round"/>
   <ellipse cx="0" cy="-575" rx="20" ry="12" fill="#7a3324"/>
   <path d="M-230 -520 Q0 -600 230 -520 L280 -120 Q0 -80 -280 -120Z" fill="#20202a"/>
   <path d="M-230 -520 Q0 -600 230 -520" stroke="#3a3a48" stroke-width="10" fill="none"/>
   ${[0, 1, 2].map(i => `<text x="${f2(110 + i * 34 + z * 30)}" y="${f2(-720 - i * 50 - z * 40)}" font-family="Archivo Black" font-size="${f2(46 - i * 8)}" fill="#ffffff" opacity="${f2(.8 * (1 - z * .5))}">Z</text>`).join('')}
  </g>`;
}

// ---------- backgrounds ----------
const SHOP_X0 = -400;
function shop(t, o = {}) {
  const d = o.day || 1;
  const waitTxt = d === 1 ? '2 HRS' : d === 2 ? '3 HRS' : '30 MIN';
  const tiles = [];
  for (let r = 0; r < 9; r++) for (let q = -6; q < 14; q++) {
    const y0 = 1460 + Math.pow(r / 9, 1.4) * 760, y1 = 1460 + Math.pow((r + 1) / 9, 1.4) * 760;
    const w0 = 90 + r * 22, w1 = 90 + (r + 1) * 22, cx = 540;
    const x0 = cx + (q - 4) * w0, x1 = cx + (q - 3) * w0, x2 = cx + (q - 3) * w1, x3 = cx + (q - 4) * w1;
    if ((r + q) % 2) tiles.push(`<path d="M${P(x0, y0)} L${P(x1, y0)} L${P(x2, y1)} L${P(x3, y1)}Z" fill="#1d1d24"/>`);
  }
  const pole = (x, y) => {
    const cp = clip(`<rect x="${x - 34}" y="${y}" width="68" height="360" rx="34"/>`);
    const off = (t * 120) % 80;
    return `<rect x="${x - 46}" y="${y - 40}" width="92" height="48" rx="20" fill="#c9cdd6"/><rect x="${x - 46}" y="${y + 352}" width="92" height="48" rx="20" fill="#c9cdd6"/>
     <g clip-path="${cp}"><rect x="${x - 34}" y="${y}" width="68" height="360" fill="#fff"/>
     ${Array.from({ length: 8 }, (_, i) => `<path d="M${x - 60} ${f2(y - 80 + i * 80 + off)} l140 -70 l0 26 l-140 70Z" fill="${i % 2 ? '#2b5bd7' : '#e0464f'}"/>`).join('')}
     <rect x="${x - 34}" y="${y}" width="22" height="360" fill="#fff" opacity=".35"/><rect x="${x + 14}" y="${y}" width="20" height="360" fill="#000" opacity=".12"/></g>`;
  };
  const bottle = (x, y, h, c) => `<rect x="${x}" y="${y - h}" width="44" height="${h}" rx="10" fill="${c}"/><rect x="${x + 12}" y="${y - h - 26}" width="20" height="28" rx="4" fill="#2b2b2b"/><rect x="${x + 6}" y="${y - h + 10}" width="8" height="${h - 24}" rx="4" fill="#fff" opacity=".35"/>`;
  const doorOpen = o.door || 0;
  const neonOn = 1;
  return `<rect x="-400" y="-300" width="1880" height="2600" fill="${lin([[0, '#1f4d52'], [1, '#17393d']])}"/>
   ${Array.from({ length: 16 }, (_, i) => Array.from({ length: 26 }, (_, j) => `<rect x="${-400 + i * 120 + (j % 2) * 60}" y="${-300 + j * 56}" width="114" height="50" rx="4" fill="#245a60" opacity=".55"/>`).join('')).join('')}
   <g filter="${glowF(16, '#ff7a3d', .9)}"><text x="520" y="445" font-family="DM Serif" font-size="68" fill="#ffe2c7" text-anchor="middle">Karim's Barbers</text></g>
   <rect x="330" y="500" width="560" height="610" rx="40" fill="#c99a4a"/><rect x="352" y="522" width="516" height="566" rx="28" fill="${lin([[0, '#9ec4c8'], [1, '#5f8c92']], 0, 0, 1, 1)}"/>
   <path d="M420 520 L520 520 L380 900 L352 900Z M560 520 L600 520 L440 1000 L410 1000Z" fill="#fff" opacity=".18"/>
   <rect x="300" y="1100" width="620" height="22" rx="8" fill="#6e4b2f"/>
   ${bottle(340, 1100, 90, '#2ea37a')}${bottle(400, 1100, 120, '#e0b24a')}${bottle(460, 1100, 80, '#c0473f')}
   <rect x="740" y="1040" width="110" height="60" rx="10" fill="#3a3a44"/><rect x="760" y="1030" width="70" height="14" fill="#c9cdd6"/>
   ${pole(985, 520)}
   <rect x="-400" y="1180" width="1880" height="280" fill="#3b2a20"/>${Array.from({ length: 20 }, (_, i) => `<rect x="${-380 + i * 100}" y="1200" width="80" height="240" rx="8" fill="#33241b"/>`).join('')}
   <rect x="-400" y="1170" width="1880" height="18" fill="#56402f"/>
   <rect x="-400" y="1460" width="1880" height="900" fill="#e9e4da"/>${tiles.join('')}
   <!-- door -->
   <rect x="-40" y="520" width="300" height="940" fill="#2a2017"/>
   <rect x="-20" y="540" width="260" height="920" fill="${lin([[0, '#bfe6ff'], [1, '#e9f7ff']])}"/>
   <path d="M-20 1100 L240 1100 L240 1460 L-20 1460Z" fill="#7fb36b"/><circle cx="40" cy="760" r="60" fill="#fff" opacity=".8"/><circle cx="110" cy="740" r="46" fill="#fff" opacity=".8"/>
   <g transform="translate(-20 540) scale(${f2(1 - doorOpen * .82)} 1)"><rect width="260" height="920" fill="#8a5a38"/>
     <rect x="30" y="40" width="200" height="360" rx="10" fill="#bfe6ff" opacity=".85"/><rect x="30" y="460" width="200" height="400" rx="10" fill="#7a4e30"/>
     <circle cx="226" cy="470" r="16" fill="#e5c26b"/><text x="130" y="250" font-family="Archivo Black" font-size="44" fill="#1d1d24" text-anchor="middle">OPEN</text></g>
   ${o.guyAtDoor ? o.guyAtDoor : ''}
   <rect x="240" y="520" width="26" height="940" fill="#2a2017"/>
   <g transform="translate(260 560) rotate(${f2(Math.sin(t * 18) * 18 * (o.bell || 0))})"><line x1="0" y1="0" x2="0" y2="40" stroke="#555" stroke-width="5"/><path d="M-26 70 Q-26 34 0 34 Q26 34 26 70Z" fill="#e5c26b"/></g>
   <!-- wait sign -->
   <g transform="translate(150 470) rotate(${f2(-3 + Math.sin(t * 2) * 1.2)})">
     <line x1="-60" y1="-60" x2="0" y2="0" stroke="#3a2a20" stroke-width="5"/><line x1="60" y1="-60" x2="0" y2="0" stroke="#3a2a20" stroke-width="5"/>
     <rect x="-150" y="0" width="300" height="200" rx="16" fill="#6b4630"/><rect x="-134" y="16" width="268" height="168" rx="10" fill="#26302d"/>
     <text x="0" y="74" font-family="Inter" font-weight="800" font-size="34" fill="#e9e5da" text-anchor="middle" letter-spacing="4">WAIT TIME</text>
     <text x="0" y="152" font-family="Archivo Black" font-size="62" fill="${d === 3 ? '#7dff9a' : '#ffd27a'}" text-anchor="middle">${waitTxt}</text></g>
   <!-- chair -->
   <g transform="translate(560 1800)"><rect x="-26" y="-260" width="52" height="220" fill="#b8bec8"/><ellipse cx="0" cy="-30" rx="150" ry="34" fill="#a5abb5"/><ellipse cx="0" cy="-40" rx="150" ry="30" fill="#c9cdd6"/>
     <rect x="-210" y="-470" width="420" height="140" rx="40" fill="#6e2a22"/><rect x="-170" y="-760" width="340" height="320" rx="60" fill="#7d3127"/>
     <rect x="-240" y="-520" width="70" height="140" rx="30" fill="#5a221b"/><rect x="170" y="-520" width="70" height="140" rx="30" fill="#5a221b"/>
     ${o.client !== false ? client(t, 0, 0, 1) : ''}</g>
   ${o.dim ? `<rect x="-400" y="-300" width="1880" height="2600" fill="#0d1a2a" opacity="${f2(o.dim)}"/>` : ''}`;
}

function street(t, camX) {
  // world 0..3400 wide, ground at 1520
  const house = (x, w, col, roof, o = {}) => `<g transform="translate(${x} 0)">
    <rect x="0" y="${1520 - o.h}" width="${w}" height="${o.h}" fill="${col}"/>
    <path d="M-40 ${1520 - o.h} L${w / 2} ${1520 - o.h - 230} L${w + 40} ${1520 - o.h}Z" fill="${roof}"/>
    <rect x="${w / 2 - 70}" y="${1520 - 290}" width="140" height="290" rx="10" fill="${o.door || '#7a4e30'}"/><circle cx="${w / 2 + 44}" cy="${1520 - 140}" r="10" fill="#e5c26b"/>
    <rect x="40" y="${1520 - o.h + 80}" width="140" height="130" rx="8" fill="#bfe6ff"/><rect x="${w - 180}" y="${1520 - o.h + 80}" width="140" height="130" rx="8" fill="#bfe6ff"/>
    <path d="M108 ${1520 - o.h + 80} l0 130 M40 ${1520 - o.h + 145} l140 0 M${w - 112} ${1520 - o.h + 80} l0 130 M${w - 180} ${1520 - o.h + 145} l140 0" stroke="#fff" stroke-width="8"/>
    ${o.win ? `<g transform="translate(${w - 110} ${1520 - o.h + 145})"><ellipse rx="40" ry="46" fill="#e8a07a"/><path d="M-44 -10 C-50 -60 50 -60 44 -10 C40 -40 -40 -40 -44 -10Z" fill="#5a2d1c"/></g>` : ''}
    </g>`;
  const bush = (x, s = 1) => `<g transform="translate(${x} 1530) scale(${s})"><circle cx="-70" cy="-60" r="70" fill="#3f8a4c"/><circle cx="20" cy="-90" r="90" fill="#4c9a58"/><circle cx="100" cy="-50" r="64" fill="#3f8a4c"/><circle cx="0" cy="-40" r="70" fill="#56a862"/></g>`;
  const fence = (x, w) => `<g>${Array.from({ length: Math.floor(w / 46) }, (_, i) => `<path d="M${x + i * 46} 1520 l0 -150 l18 -24 l18 24 l0 150Z" fill="#f6f2ea"/>`).join('')}<rect x="${x}" y="1410" width="${w}" height="14" fill="#f6f2ea"/><rect x="${x}" y="1470" width="${w}" height="14" fill="#f6f2ea"/></g>`;
  const mailbox = `<g transform="translate(2560 1520)"><rect x="-10" y="-250" width="20" height="250" fill="#5a3a24"/><rect x="-110" y="-380" width="220" height="140" rx="50" fill="#d8443f"/><rect x="-110" y="-320" width="220" height="80" fill="#d8443f"/>
     <rect x="-96" y="-350" width="192" height="80" rx="10" fill="#fffaf0"/><text x="0" y="-296" font-family="Archivo Black" font-size="44" fill="#1d1d24" text-anchor="middle">KARIM</text>
     <rect x="100" y="-420" width="12" height="90" fill="#333"/><rect x="100" y="-420" width="50" height="34" fill="#ffd84d"/></g>`;
  return `<g transform="translate(${f2(-camX)} 0)">
   <rect x="-200" y="-300" width="4200" height="2600" fill="${lin([[0, '#7ec8ff'], [.6, '#cfeaff'], [1, '#fff3dc']])}"/>
   ${[[200, 300], [900, 220], [1700, 340], [2500, 260], [3200, 320]].map(([x, y], i) => `<g transform="translate(${f2(x + t * 14 + camX * .6)} ${y})" opacity=".95"><ellipse rx="120" ry="44" fill="#fff"/><ellipse cx="-70" cy="10" rx="80" ry="36" fill="#fff"/><ellipse cx="80" cy="14" rx="90" ry="34" fill="#fff"/></g>`).join('')}
   ${house(150, 520, '#f2d0a4', '#b5523b', { h: 620 })}${house(900, 560, '#bcd8c2', '#4a6b8a', { h: 660 })}${house(1680, 500, '#f0b8b8', '#7a3b52', { h: 600 })}
   ${house(2420, 640, '#fff1c9', '#c2553f', { h: 700, door: '#2d6a4f' })}
   ${fence(-200, 330)}${fence(700, 180)}${fence(1460, 200)}${fence(2200, 200)}${fence(3100, 600)}
   ${bush(760, 1)}${bush(1300, .9)}${bush(2100, 1.1)}${bush(3200, 1)}
   ${mailbox}
   <rect x="-200" y="1520" width="4200" height="140" fill="#cfcfcf"/><rect x="-200" y="1520" width="4200" height="14" fill="#b4b4b4"/>
   <rect x="-200" y="1660" width="4200" height="900" fill="#55575e"/>${Array.from({ length: 30 }, (_, i) => `<rect x="${-200 + i * 160}" y="1820" width="90" height="16" fill="#e9e4da" opacity=".8"/>`).join('')}
  </g>`;
}

// ---------- helpers ----------
function camT(x, y, z, rot = 0) { return `translate(540 960) rotate(${f2(rot)}) scale(${f2(z)}) translate(${f2(-x)} ${f2(-y)})`; }
function shake(t, at, amt = 18, dur = .35) { const k = seg(t, at, at + dur); if (k <= 0 || k >= 1) return [0, 0]; const d = amt * (1 - k); return [Math.sin(t * 90) * d, Math.cos(t * 77) * d]; }
const bB = t => blinkAt(t, .4), bG = t => blinkAt(t, 1.7), bA = t => blinkAt(t, 2.6);
function dayBadge(t, n, at) {
  const k = sp(t, at, .4);
  return `<g transform="translate(930 290) scale(${f2(k)}) rotate(4)"><rect x="-110" y="-60" width="220" height="120" rx="22" fill="#fff" stroke="#0d0a12" stroke-width="7"/>
   <rect x="-110" y="-60" width="220" height="40" rx="18" fill="#e0464f"/><rect x="-110" y="-36" width="220" height="16" fill="#e0464f"/>
   <circle cx="-60" cy="-62" r="9" fill="#0d0a12"/><circle cx="60" cy="-62" r="9" fill="#0d0a12"/>
   <text x="0" y="44" font-family="Archivo Black" font-size="58" text-anchor="middle" fill="#0d0a12">DAY ${n}</text></g>`;
}
function dayCard(t, n, at, dur, sub) {
  const k = seg(t, at, at + dur); if (k <= 0 || k >= 1) return '';
  const inK = E.back(seg(t, at, at + .3)), outK = E.in(seg(t, at + dur - .2, at + dur));
  const flip = E.out(seg(t, at + .15, at + .5));
  return `<g opacity="${f2(1 - outK)}"><rect width="1080" height="1920" fill="#0d0a12" opacity=".82"/>
   <g transform="translate(540 900) scale(${f2(inK)})">
    <rect x="-280" y="-260" width="560" height="520" rx="50" fill="#fff" stroke="#0d0a12" stroke-width="10" filter="${shadowF(20, 30, .5)}"/>
    <rect x="-280" y="-260" width="560" height="150" rx="46" fill="#e0464f"/><rect x="-280" y="-140" width="560" height="30" fill="#e0464f"/>
    <circle cx="-150" cy="-262" r="22" fill="#0d0a12"/><circle cx="150" cy="-262" r="22" fill="#0d0a12"/>
    <text x="0" y="-150" font-family="Archivo Black" font-size="74" text-anchor="middle" fill="#fff">DAY</text>
    <g transform="translate(0 110) scale(1 ${f2(flip)})"><text x="0" y="80" font-family="Archivo Black" font-size="280" text-anchor="middle" fill="#0d0a12">${n}</text></g>
   </g>
   ${sub ? sticker(sub, 540, 1310, sp(t, at + .45, .35), { bg: '#ffd84d', rot: -3, size: 56 }) : ''}</g>`;
}
function doorGuy(t, o) {   // guy leaning in through the open door
  return guy({ x: 150 + (o.dx || 0), y: 1780, s: .72, t, talk: o.talk || 0, mood: o.mood || 'neutral', blink: bG(t), look: o.look || [.8, 0], lean: o.lean ?? -8, headRot: o.headRot ?? 6, sweat: o.sweat,
    armL: [-30, 120], armR: o.armR || [10, -20], run: o.run || 0, flip: o.flip });
}

// ---------- shots ----------
function shotShop(t) {
  const d = day(t);
  const t0 = d === 1 ? 0 : d === 2 ? D2 + .55 : D3S;
  const ask = d === 1 ? 'l2' : d === 2 ? 'l5' : 'l9', ans = d === 1 ? 'l3' : d === 2 ? 'l6' : 'l10';
  const leaveT = d === 1 ? S('l4') + .5 : d === 2 ? En('l6') + .3 : S('l11') + 1.3;
  const enterT = d === 1 ? .25 : S(ask) - .55;
  const door = E.io(seg(t, enterT - .1, enterT + .3)) * (1 - E.io(seg(t, leaveT + .35, leaveT + .7)));
  const guyIn = E.out(seg(t, enterT, enterT + .35)) * (1 - E.in(seg(t, leaveT, leaveT + .4)));
  // camera: alternate guy / barber
  let cx = 560, cy = 1080, z = 1.0;
  const onGuy = (t > S(ask) - .3 && t < S(ans) - .15) || (d === 1 && t > S('l4') - .1 && t < En('l4') + .2) || (d === 3 && t > S('l11') - .15 && t < En('l11') - .2);
  const onBarb = (t > S(ans) - .15 && t < En(ans) + .25) || (d === 3 && t > S('l12') - .15);
  const tgt = onGuy ? [270, 1060, 1.42] : (d === 3 && t > S('l12') - .15) ? [600, 1080, 1.08] : onBarb ? [780, 1000, 1.38] : [500, 1080, 1.0];
  if (d === 1 && t < S('l2') - .4) { const k = E.io(seg(t, 0, S('l2') - .4)); [cx, cy, z] = [lerp(470, 500, k), lerp(1060, 1080, k), lerp(1.08, 1.0, k)]; }
  else [cx, cy, z] = tgt;
  // smooth camera with a short ease after every switch
  const sw = [S(ask) - .3, S(ans) - .15, En(ans) + .25, d === 1 ? S('l4') - .1 : -9, d === 1 ? En('l4') + .2 : -9, d === 3 ? S('l11') - .15 : -9, d === 3 ? En('l11') - .2 : -9, d === 3 ? S('l12') - .15 : -9].filter(x => x > 0 && t >= x && t < x + .35).pop();
  if (sw != null) { const k = E.io(seg(t, sw, sw + .35)); const pt = shotCam(sw - .02, d); cx = lerp(pt[0], cx, k); cy = lerp(pt[1], cy, k); z = lerp(pt[2], z, k); }
  if (d === 2 && t > S('l7') - .1) { const k = E.io(seg(t, S('l7') - .1, S('l7') + .4)); cx = lerp(cx, 600, k); cy = lerp(cy, 1100, k); z = lerp(z, .98, k); }
  if (d === 3 && t > S('l11') + .1 && t < En('l11') - .2) { const k = E.out(seg(t, S('l11') + .05, S('l11') + .35)); z = lerp(z, 2.0, k); cx = lerp(cx, 150, k); cy = lerp(cy, 980, k); }
  const [sx, sy] = d === 3 ? shake(t, S('l11'), 22, .4) : [0, 0];
  const g = env('guy', t), b = env('barber', t);
  const bMood = d === 3 ? (t > S('l12') - .3 ? 'annoyed' : t > S('l11') ? 'annoyed' : 'happy') : (d === 2 && t > S('l7') - .1 ? 'smug' : 'neutral');
  const gMood = d === 3 && t > S('l11') - .05 ? (t < S('l11') + .7 ? 'shock' : 'happy') : d === 2 ? 'neutral' : 'happy';
  const gx = d === 3 && t > S('l11') + 1.3 ? -260 * E.in(seg(t, S('l11') + 1.3, S('l11') + 1.7)) : -200 * (1 - guyIn);
  const guyAtDoor = guyIn > 0 || (d === 3 && t < leaveT + .4) ? doorGuy(t, { talk: g, mood: gMood, dx: gx, sweat: d === 3 && t > S('l11'), look: [.9, 0], armR: d === 1 && t > S('l4') ? [150, 20] : undefined, run: d === 3 && t > S('l11') + 1.3 ? 14 : 0 }) : '';
  const pointing = d === 3 && t > S('l12') - .05;
  const app = d === 3 && t > S('l12') - .3 ? apprentice({ x: 230 + 120 * E.out(seg(t, S('l12') - .3, S('l12') + .2)), y: 1860, s: .7, t, mood: t > En('l12') ? 'shock' : 'sad', blink: bA(t), look: [.9, 0], armR: t > En('l12') + .05 ? [-170, -10] : undefined }) : '';
  const bubbleK = d === 2 && t > S('l7') + .3 ? sp(t, S('l7') + .3, .35) : 0;
  return `<g transform="translate(${f2(sx)} ${f2(sy)})"><g transform="${camT(cx, cy, z)}">${shop(t, { day: d, door, bell: seg(t, enterT, enterT + .8) > 0 && seg(t, enterT, enterT + .8) < 1 ? 1 : 0, guyAtDoor })}
    ${barber({ x: 820, y: 1820, s: .82, t, talk: b, mood: bMood, blink: bB(t), look: onGuy || onBarb ? [-.9, 0] : [-.3, .5], headRot: -4, snip: !onBarb && !pointing, armL: pointing ? [-100, -6] : [-24, 128], armR: [-40, -40] })}
    ${app}
  </g></g>
  ${dayBadge(t, d, t0 + .05)}
  ${d === 1 && t < S('l2') - .2 ? `<g transform="translate(${f2(230 + Math.sin(t * 3) * 6)} 700)" opacity="${f2(sp(t, .6, .3))}"><text font-family="Archivo Black" font-size="120" fill="#ffd84d" stroke="#0d0a12" stroke-width="10" paint-order="stroke">?</text><text x="70" y="-50" font-family="Archivo Black" font-size="80" fill="#ffd84d" stroke="#0d0a12" stroke-width="8" paint-order="stroke">?</text></g>` : ''}
  ${d === 1 && t < S('l2') - .2 ? sticker('WAIT FOR DAY 3', 600, 1330, sp(t, S('l1') + 2.3, .4), { rot: -5, size: 62 }) : ''}
  ${bubbleK > 0 ? sticker('BUSINESS: BOOMING', 600, 420, bubbleK, { bg: '#fff', rot: 4, size: 54 }) : ''}
  ${d === 3 && t > S('l10') + .2 && t < S('l11') ? sticker('30 MIN?!', 300, 430, sp(t, S('l10') + .2, .35), { bg: '#7dff9a', rot: -6, size: 64 }) : ''}`;
}
function shotCam(t, d) {
  const ask = d === 1 ? 'l2' : d === 2 ? 'l5' : 'l9', ans = d === 1 ? 'l3' : d === 2 ? 'l6' : 'l10';
  const onGuy = (t > S(ask) - .3 && t < S(ans) - .15) || (d === 1 && t > S('l4') - .1 && t < En('l4') + .2) || (d === 3 && t > S('l11') - .15 && t < En('l11') - .2);
  const onBarb = (t > S(ans) - .15 && t < En(ans) + .25) || (d === 3 && t > S('l12') - .15);
  return onGuy ? [270, 1060, 1.42] : (d === 3 && t > S('l12') - .15) ? [600, 1080, 1.08] : onBarb ? [780, 1000, 1.38] : [500, 1080, 1.0];
}
function shotStreet(t) {
  const a = t - T_ST, dur = T_BK - T_ST;
  const k = seg(t, T_ST, T_BK - 1.5);
  const camX = lerp(0, 2280, E.io(k));
  const guyX = lerp(500, 2700, clamp(k * 1.08)), appX = Math.min(guyX - 520 + Math.sin(a * 2) * 20, 2250);
  const atHouse = k >= 1;
  const hide = Math.sin(a * 3.2) > .5;
  const zoomK = E.io(seg(t, T_BK - 1.6, T_BK - .9));
  const z = lerp(1, 1.25, zoomK), cxw = lerp(camX + 540, 2520, zoomK), cyw = lerp(1080, 1200, zoomK);
  return `<g transform="${camT(cxw - camX, cyw, z)}">${street(t, camX)}
    <g transform="translate(${f2(-camX)} 0)">
     ${guy({ x: atHouse ? lerp(2700, 2760, seg(t, T_BK - 1.5, T_BK - .8)) : guyX, flip: false, y: 1740, s: .62, t, run: atHouse ? 0 : 13, mood: 'happy', blink: bG(t), look: [.6, 0], lean: atHouse ? 0 : 6, headRot: 4 })}
     ${apprentice({ x: appX, y: 1760, s: .58, t, tip: appX >= 2250 ? 0 : 9, mood: appX >= 2250 ? 'shock' : 'sad', blink: bA(t), look: [.9, 0], headY: hide && appX < 2250 ? 30 : 0, lean: appX >= 2250 ? 0 : 8 })}
    </g></g>
   ${sticker('UNDERCOVER APPRENTICE', 540, 380, sp(t, T_ST + .4, .4) * (1 - seg(t, T_BK - 1.6, T_BK - 1.5)), { bg: '#fff', rot: -4, size: 48 })}
   ${zoomK > .5 ? sticker('THE KARIMS?!', 540, 470, sp(t, T_BK - 1.1, .3), { bg: '#ffd84d', rot: 5, size: 60 }) : ''}`;
}
function shotBack(t) {
  const crash = E.out(seg(t, En('l14') - .1, En('l14') + .2));
  const k = E.io(seg(t, T_BK, T_BK + .4));
  let z = lerp(1.15, 1.08, k), cx = 640, cy = 1060;
  if (crash > 0) { z = lerp(z, 2.7, crash); cx = lerp(cx, 820, crash); cy = lerp(cy, 1000, crash); }
  const [sx, sy] = shake(t, En('l14') - .1, 28, .5);
  const a = env('app', t);
  const shocked = t > En('l14') - .15;
  return `<g transform="translate(${f2(sx)} ${f2(sy)})"><g transform="${camT(cx, cy, z)}">${shop(t, { day: 3, door: 1, client: true })}
    ${apprentice({ x: lerp(160, 380, E.out(seg(t, T_BK, T_BK + .5))), y: 1840, s: .72, t, talk: a, mood: 'sad', blink: bA(t), look: [.9, -.1], lean: -6, armR: [-150, -30] })}
    ${barber({ x: 820, y: 1820, s: .82, t, mood: shocked ? 'shock' : 'neutral', blink: shocked ? 0 : bB(t), look: [-.8, 0], headRot: shocked ? 0 : -4, armL: [-24, 128], armR: shocked ? [-160, -40] : [-40, -40], scissors: !shocked })}
    ${shocked ? `<g transform="translate(${f2(780)} ${f2(1200 + 400 * E.in(seg(t, En('l14') - .1, En('l14') + .4)))}) rotate(${f2(t * 600)})"><path d="M0 0 L-5 -90 L7 -90Z" fill="#d9dde3"/><circle cx="-12" cy="18" r="15" fill="none" stroke="#e0464f" stroke-width="8"/><circle cx="14" cy="16" r="15" fill="none" stroke="#e0464f" stroke-width="8"/></g>` : ''}
  </g></g>`;
}
function shotF(t) {
  const a = t - T_F, z = 2.7 + .2 * a;
  const k1 = sp(t, S('l15') + .05, .3), k2 = sp(t, S('l15') + 1.7, .3);
  return `<g filter="url(#gray)"><g transform="${camT(820, 1000, z)}">${shop(T_F, { day: 3, door: 1, client: true, dim: .25 })}
     ${barber({ x: 820, y: 1820, s: .82, t: T_F, mood: 'shock', blink: 0, look: [-.8, 0], armL: [-24, 128], armR: [-160, -40], scissors: false })}</g></g>
   <rect width="1080" height="1920" fill="#5a0d1a" opacity=".32" style="mix-blend-mode:multiply"/>
   <g transform="translate(540 560) rotate(-4) scale(${f2(k1)})"><rect x="-470" y="-120" width="940" height="240" rx="16" fill="#fff" stroke="#0d0a12" stroke-width="8"/><text x="0" y="-14" font-family="Archivo Black" font-size="70" text-anchor="middle" fill="#0d0a12">CAN'T SEE YOUR</text><text x="0" y="70" font-family="Archivo Black" font-size="70" text-anchor="middle" fill="#0d0a12">WAIT TIME?</text></g>
   <g transform="translate(540 1300) rotate(3) scale(${f2(k2)})"><rect x="-470" y="-120" width="940" height="240" rx="16" fill="#e84a5f" stroke="#0d0a12" stroke-width="8"/><text x="0" y="-12" font-family="Archivo Black" font-size="70" text-anchor="middle" fill="#fff">THEY GUESS.</text><text x="0" y="74" font-family="Archivo Black" font-size="70" text-anchor="middle" fill="#fff">SOME LEAVE.</text></g>`;
}
// ---------- ending ----------
const DEMOS = { coffee: { dir: '/home/claude/cap/coffee', n: 150 }, resto: { dir: '/home/claude/cap/resto', n: 129 }, clinic: { dir: '/home/claude/cap/clinic', n: 135 } };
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
function shotG(t) {
  const a = t - T_G, t17 = S('l17');
  const stage = `<rect width="1080" height="1920" fill="${rad([[0, '#2a1458'], [.6, '#120a24'], [1, '#07050d']], .5, .42, .75)}"/>
   ${Array.from({ length: 40 }, (_, i) => { const yy = ((i * 331 - a * 40 * (1 + i % 2)) % 1920 + 1920) % 1920; return `<circle cx="${f2((i * 197 + a * 30 * (i % 3 + 1)) % 1080)}" cy="${f2(yy)}" r="${1.5 + (i % 4)}" fill="#d9c8ff" opacity="${f2(.25 + .35 * Math.abs(Math.sin(i + a)))}"/>`; }).join('')}
   <ellipse cx="540" cy="1500" rx="520" ry="80" fill="#8b4cff" opacity=".25" filter="${blurF(40)}"/>`;
  const flash = 1 - seg(t, T_G, T_G + .3);
  const k0 = E.out(seg(t, T_G + .05, T_G + .7));
  const spread = E.io(seg(t, t17 - .1, t17 + .6));
  const endK = sp(t, En('l17') - 1.4, .45);
  const cw = lerp(500, 390, spread), cy = lerp(lerp(1500, 860, k0), 830, spread);
  const head1 = sp(t, T_G + .2, .4);
  let s = stage;
  s += `<g opacity="${f2(head1)}"><text x="540" y="215" font-family="Inter" font-weight="800" font-size="38" fill="#b48cff" text-anchor="middle" letter-spacing="8">REAL WEBSITES</text>
        <text x="540" y="300" font-family="DM Serif" font-size="80" fill="#fff" text-anchor="middle">Built by Ayinhet</text></g>`;
  if (spread > 0) {
    s += phoneMock(lerp(540, 205, spread), lerp(860, 900, spread) + Math.sin(t * 2.2) * 10, 300, lerp(0, -9, spread) + Math.sin(t * 1.7) * 1.5, demoFrame('coffee', t - t17 + .3, 1.0), { op: spread, label: spread > .6 ? 'Café' : '' });
    s += phoneMock(lerp(540, 875, spread), lerp(860, 900, spread) + Math.sin(t * 2.2 + 2) * 10, 300, lerp(0, 9, spread) + Math.sin(t * 1.7 + 1) * 1.5, demoFrame('resto', t - t17 + .3, 1.2), { op: spread, label: spread > .6 ? '3D menu' : '' });
  }
  s += phoneMock(540, cy, cw, 0, demoFrame('clinic', a * 1.0, 1), { label: spread > .6 ? 'Booking' : '' });
  if (endK > 0) {
    s += `<g transform="translate(540 1390) scale(${f2(endK)})"><rect x="-400" y="-70" width="800" height="140" rx="70" fill="#fff"/>
      <circle cx="-320" cy="0" r="44" fill="#7c5cff"/><text x="-320" y="14" font-family="Archivo Black" font-size="38" fill="#fff" text-anchor="middle">A</text>
      <text x="-250" y="-6" font-family="Inter" font-weight="600" font-size="28" fill="#888">Add a comment...</text>
      <text x="-250" y="40" font-family="Archivo Black" font-size="48" fill="#0d0a12">WEBSITE${Math.floor(t * 3) % 2 ? '|' : ''}</text>
      <circle cx="330" cy="0" r="46" fill="#7c5cff"/><path d="M312 -18 L352 0 L312 18 L318 0Z" fill="#fff"/></g>
      <text x="540" y="1530" font-family="Inter" font-weight="800" font-size="38" fill="#e9e1ff" text-anchor="middle" opacity="${f2(endK)}">we'll send you sites like these, with prices</text>`;
  }
  return s + (flash > 0 ? `<rect width="1080" height="1920" fill="#fff" opacity="${f2(flash)}"/>` : '');
}

function frame(t) {
  let s;
  if (t < T_ST) s = shotShop(t);
  else if (t < T_BK) s = shotStreet(t);
  else if (t < T_F) s = shotBack(t);
  else if (t < T_G) s = shotF(t);
  else s = shotG(t);
  if (t < T_F && !(t >= T_ST && t < T_BK)) s = `<g transform="translate(${f2(noise(t, .7) * 5)} ${f2(noise(t + 9, .6) * 5)})">${s}</g>`;
  s += dayCard(t, 2, D2, .85, '') + dayCard(t, 3, D3, En('l8') - D3 + .1, 'WATCH HIS FACE');
  const whip = (at, d = .22) => { const k = seg(t, at - d, at + d); return k > 0 && k < 1 ? Math.sin(k * Math.PI) : 0; };
  const w1 = Math.max(whip(T_ST), whip(T_BK));
  if (w1 > 0) s = `<g filter="${blurF(60 * w1, 2)}" transform="translate(${f2(-200 * w1)} 0)">${s}</g>`;
  DEFS.push(`<filter id="gray"><feColorMatrix type="saturate" values="0.15"/></filter>`);
  const sp_ = speaking(t);
  let cap = '';
  const inCard = (t > D2 && t < D2 + .85) || (t > D3 && t < En('l8') + .2);
  if (sp_ && t < T_F) cap = caption(sp_.words, t, inCard ? 1560 : 1500, { accent: ['two', 'three', 'thirty', 'thirty?!', 'booming', 'face', 'house', 'day', 'bye', 'bye!'], accentCol: sp_.who === 'narr' ? '#b48cff' : '#ffd84d' });
  if (sp_ && t >= T_G && sp_.id !== 'l17') cap = caption(sp_.words, t, 1640, { size: 70, accentCol: '#b48cff', accent: ['real', 'open'] });
  return s + cap + (t < T_G ? pill(t) : '');
}
