// Reel: "I sent you everything about the flat." (property agent who sends 40 WhatsApp photos)
const L = {}; TL.lines.forEach(l => L[l.id] = l);
const TOTAL = TL.total;
const S = id => L[id].start, En = id => L[id].end;
const env = (who, t) => { const e = TL.env[who]; if (!e) return 0; const i = Math.round(t * 30); return e[Math.max(0, Math.min(e.length - 1, i))] || 0; };
const speaking = (t) => TL.lines.find(l => t >= l.start - .05 && t <= l.end + .15);

const T_A2 = S('l2') - .2;     // Sam's room
const T_C = S('l5') - .55;     // phone close-up
const T_E = S('l15') - .3;     // agent smug in office
const T_F = S('l16') - .2;     // verdict freeze
const T_G = S('l17') - .3;     // ending

// ---------- characters ----------
function rami(c) {
  const skin = '#c98a5c', skinD = '#a96c42', suit = '#1d2848', suitL = '#33447a', hair = '#17100c';
  const t = c.t, br = Math.sin(t * 2.1) * 4, talk = c.talk || 0, mood = c.mood || 'smug';
  const hb = talk * 6 * Math.sin(t * 17) + br * .5;
  const hx = c.headX || 0, hy = -1010 + hb + (c.headY || 0);
  const armL = c.armL || [16, -14], armR = c.armR || [-16, 14];
  const L_ = limb(-165, -800 + br, armL[0], armL[1], 185, 175, 70, suit, skin, 36, { cuff: '#f4f4f4' });
  const R_ = limb(165, -800 + br, armR[0], armR[1], 185, 175, 70, suit, skin, 36, { cuff: '#f4f4f4' });
  // watch on left wrist
  const wx = L_.hx, wy = L_.hy - 40;
  const watch = `<g transform="translate(${f2(wx)} ${f2(wy)})"><rect x="-38" y="-22" width="76" height="44" rx="12" fill="#c9971f"/><circle r="30" fill="#f4c542" stroke="#8a6410" stroke-width="5"/><circle r="20" fill="#fff6d6"/><path d="M0 0 L0 -13 M0 0 L9 4" stroke="#333" stroke-width="3"/><circle cx="-10" cy="-12" r="5" fill="#fff" opacity=".9"/></g>`;
  const body = `M${P(-140, -880 + br)} C${P(-215, -860 + br, -225, -620, -195, -430)} L${P(195, -430)} C${P(225, -620, 215, -860 + br, 140, -880 + br)}Z`;
  const bodyClip = clip(`<path d="${body}"/>`);
  const eyeO = { look: c.look || [0, 0], blink: c.blink || 0, skin, lid: mood === 'smug' ? .38 : mood === 'annoyed' ? .45 : 0, wide: mood === 'shock' ? 1 : 0, iris: '#2b1a10' };
  const browA = { angry: .9, annoyed: .5, sad: -.7, shock: -.4, happy: -.2, smug: .35 }[mood] ?? 0;
  const browLf = { shock: 30, happy: 8 }[mood] ?? 0;
  const head = `<g transform="translate(${f2(hx)} ${f2(hy)}) rotate(${f2((c.headRot || 0) + talk * 2.4 * Math.sin(t * 9))})">
    <circle cx="-146" cy="12" r="30" fill="${skinD}"/><circle cx="146" cy="12" r="30" fill="${skinD}"/>
    <ellipse cx="0" cy="8" rx="150" ry="165" fill="${skin}"/>
    <ellipse cx="34" cy="48" rx="124" ry="134" fill="${skinD}" opacity=".2"/>
    <path d="M-150 -10 C-170 -150 -60 -215 40 -200 C140 -190 190 -120 150 -10 C130 -70 100 -100 40 -108 C-30 -116 -110 -100 -150 -10Z" fill="${hair}"/>
    <path d="M-80 -150 C-20 -205 90 -195 130 -140" stroke="#5d4a40" stroke-width="12" fill="none" stroke-linecap="round" opacity=".9"/>
    <path d="M-40 -175 C10 -200 70 -192 100 -168" stroke="#a58f84" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/>
    ${eye(-54, -4, 30, eyeO)}${eye(54, -4, 30, eyeO)}
    ${brow(-56, -52, 74, browA, browLf, hair, 17, -1)}${brow(56, -52, 74, browA, browLf + (mood === 'smug' ? 14 : 0), hair, 17, 1)}
    <path d="M-4 30 Q12 56 -8 64" stroke="${skinD}" stroke-width="10" fill="none" stroke-linecap="round"/>
    <path d="M-60 128 Q0 172 60 128 Q40 160 0 164 Q-40 160 -60 128Z" fill="${hair}" opacity=".85"/>
    ${mouth(0, 102, 62, talk, mood, { lip: '#6e2a1c' })}
    ${c.shades ? `<path d="M-118 -30 L118 -30 L110 14 Q98 40 58 38 Q22 36 14 8 L-14 8 Q-22 36 -58 38 Q-98 40 -110 14Z" fill="#111"/><path d="M-96 -20 L-36 -20 L-44 6Z" fill="#fff" opacity=".25"/>` : ''}
  </g>`;
  return `<g transform="translate(${f2(c.x)} ${f2(c.y)}) scale(${f2((c.s || 1) * (c.flip ? -1 : 1))} ${f2(c.s || 1)}) rotate(${f2(c.lean || 0)})">
   ${shadow(0, 0, 210)}
   <path d="M-110 -440 L-25 -440 L-35 -30 L-115 -30Z" fill="#1a2340"/><path d="M110 -440 L25 -440 L35 -30 L115 -30Z" fill="#1a2340"/>
   <path d="M-40 -440 L-48 -30 M40 -440 L48 -30" stroke="#2c3a66" stroke-width="5"/>
   <path d="M-175 -10 Q-170 -50 -50 -42 L-30 -12 Q-90 4 -175 -10Z" fill="#0c0c10"/><path d="M175 -10 Q170 -50 50 -42 L30 -12 Q90 4 175 -10Z" fill="#0c0c10"/>
   <path d="M-150 -32 Q-110 -44 -70 -38 M150 -32 Q110 -44 70 -38" stroke="#fff" stroke-width="5" opacity=".45" stroke-linecap="round"/>
   <path d="${body}" fill="${suit}"/>
   <g clip-path="${bodyClip}"><path d="M-260 -900 L-60 -900 L-260 -400Z" fill="${suitL}" opacity=".45"/><ellipse cx="120" cy="-600" rx="120" ry="300" fill="#000" opacity=".18"/></g>
   <path d="M-70 -880 L0 -700 L70 -880Z" fill="#f4f4f4"/>
   <path d="M-18 -860 L18 -860 L26 -620 L0 -580 L-26 -620Z" fill="#d6a31d"/><path d="M-18 -860 L18 -860 L10 -830 L-10 -830Z" fill="#b8860b"/>
   <path d="M-70 -880 L-10 -640 L-100 -760Z M70 -880 L10 -640 L100 -760Z" fill="${suitL}"/>
   <circle cx="0" cy="-520" r="10" fill="#c9971f"/><circle cx="0" cy="-470" r="10" fill="#c9971f"/>
   <path d="M100 -760 l40 -10 l-4 26Z" fill="#e84a5f"/>
   ${L_.svg}${R_.svg}${watch}
   ${c.prop ? c.prop(L_, R_) : ''}
   ${head}
  </g>`;
}
function sam(c) {
  const skin = '#efc39c', skinD = '#d39f78', shirt = '#9cc7f0', shirtD = '#79a9d8', hair = '#6b4228';
  const t = c.t, br = Math.sin(t * 2.3 + 1) * 4, talk = c.talk || 0, mood = c.mood || 'neutral';
  const hb = talk * 6 * Math.sin(t * 16) + br * .5;
  const hx = c.headX || 0, hy = -1000 + hb + (c.headY || 0);
  const armL = c.armL || [14, -10], armR = c.armR || [-14, 10];
  const L_ = limb(-150, -790 + br, armL[0], armL[1], 175, 165, 62, shirt, skin, 32, { cuff: shirtD });
  const R_ = limb(150, -790 + br, armR[0], armR[1], 175, 165, 62, shirt, skin, 32, { cuff: shirtD });
  const body = `M${P(-125, -860 + br)} C${P(-200, -840 + br, -205, -600, -180, -420)} Q${P(0, -400, 180, -420)} C${P(205, -600, 200, -840 + br, 125, -860 + br)}Z`;
  const eyeO = { look: c.look || [0, 0], blink: c.blink || 0, skin, lid: mood === 'annoyed' ? .45 : 0, wide: mood === 'shock' ? 1 : 0, iris: '#3d6b4a' };
  const browA = { angry: .8, annoyed: .5, sad: -.6, shock: -.4, smug: .25, happy: -.2 }[mood] ?? 0;
  const head = `<g transform="translate(${f2(hx)} ${f2(hy)}) rotate(${f2((c.headRot || 0) + talk * 2 * Math.sin(t * 8))})">
    <circle cx="-140" cy="14" r="28" fill="${skinD}"/><circle cx="140" cy="14" r="28" fill="${skinD}"/>
    <ellipse cx="0" cy="10" rx="142" ry="158" fill="${skin}"/>
    <ellipse cx="30" cy="50" rx="118" ry="128" fill="${skinD}" opacity=".2"/>
    <path d="M-146 0 C-160 -130 -80 -180 10 -175 C110 -170 160 -110 146 0 C140 -50 110 -90 60 -96 C80 -70 40 -60 -10 -88 C-60 -100 -120 -70 -146 0Z" fill="${hair}"/>
    <path d="M-60 -150 C-10 -170 60 -165 100 -140" stroke="#8d5c3a" stroke-width="9" fill="none" stroke-linecap="round"/>
    ${eye(-54, 4, 28, eyeO)}${eye(54, 4, 28, eyeO)}
    <g fill="none" stroke="#2b2b33" stroke-width="9"><circle cx="-54" cy="6" r="46"/><circle cx="54" cy="6" r="46"/><path d="M-8 2 Q0 -6 8 2 M-100 0 L-140 -6 M100 0 L140 -6"/></g>
    <circle cx="-54" cy="6" r="46" fill="#fff" opacity=".08"/><circle cx="54" cy="6" r="46" fill="#fff" opacity=".08"/>
    ${brow(-56, -60, 66, browA, mood === 'shock' ? 22 : 0, hair, 14, -1)}${brow(56, -60, 66, browA, mood === 'shock' ? 22 : 0, hair, 14, 1)}
    <path d="M0 52 Q14 74 -6 80" stroke="${skinD}" stroke-width="9" fill="none" stroke-linecap="round"/>
    ${mouth(2, 112, 56, talk, mood)}
  </g>`;
  return `<g transform="translate(${f2(c.x)} ${f2(c.y)}) scale(${f2((c.s || 1) * (c.flip ? -1 : 1))} ${f2(c.s || 1)}) rotate(${f2(c.lean || 0)})">
   ${shadow(0, 0, 200)}
   <path d="M-100 -430 L-30 -430 L-40 -24 L-105 -24Z" fill="#c8a978"/><path d="M100 -430 L30 -430 L40 -24 L105 -24Z" fill="#c8a978"/>
   <path d="M-150 -30 Q-150 0 -36 -2 Q-28 -36 -60 -44Z" fill="#6b4a33"/><path d="M150 -30 Q150 0 36 -2 Q28 -36 60 -44Z" fill="#6b4a33"/>
   <path d="${body}" fill="${shirt}"/>
   <path d="M-60 -860 L0 -790 L60 -860 L40 -880 L0 -830 L-40 -880Z" fill="#fff"/>
   <path d="M0 -790 L0 -430" stroke="${shirtD}" stroke-width="5"/>${[-740, -660, -580, -500].map(y => `<circle cx="10" cy="${y}" r="7" fill="#fff"/>`).join('')}
   <path d="M-110 -850 L-90 -440 M110 -850 L90 -440" stroke="#2d3b55" stroke-width="22" stroke-linecap="round"/>
   <path d="M-200 -440 Q0 -400 200 -440 L196 -416 Q0 -380 -196 -416Z" fill="#5a4530"/>
   ${L_.svg}${R_.svg}
   ${c.prop ? c.prop(L_, R_) : ''}
   ${head}
  </g>`;
}

// ---------- backgrounds ----------
function office(t, dim = 0) {
  const towers = [[-300, 700, 160], [-120, 560, 120], [40, 480, 90], [150, 300, 70], [230, 620, 150], [420, 520, 110], [560, 650, 180], [760, 540, 120], [900, 610, 160], [1080, 500, 130], [1250, 640, 170]];
  return `<rect x="-400" y="-300" width="1880" height="2600" fill="${lin([[0, '#2b2340'], [1, '#463353']])}"/>
   <rect x="-400" y="120" width="1880" height="1050" fill="${lin([[0, '#ff9a62'], [.45, '#f0647a'], [1, '#6a3d8f']])}"/>
   <circle cx="760" cy="600" r="120" fill="#ffd9a0" opacity=".85"/>
   ${towers.map(([x, h, w]) => `<rect x="${x}" y="${1170 - h}" width="${w}" height="${h}" fill="#2d1f45"/>${Array.from({ length: Math.floor(h / 60) }, (_, j) => `<rect x="${x + 18}" y="${1170 - h + 30 + j * 60}" width="${w - 36}" height="10" fill="#ffcf7a" opacity="${f2(.25 + .4 * ((j * 7 + x) % 3) / 2)}"/>`).join('')}`).join('')}
   <path d="M320 1170 L330 280 L338 120 L346 280 L356 1170Z" fill="#2d1f45"/>
   ${Array.from({ length: 8 }, (_, i) => `<rect x="${-400 + i * 250}" y="120" width="18" height="1050" fill="#1d1830"/>`).join('')}
   <rect x="-400" y="100" width="1880" height="30" fill="#1d1830"/>
   <g transform="translate(540 470)"><rect x="-330" y="-70" width="660" height="120" rx="14" fill="#141022" opacity=".85"/>
    <path d="M-280 -30 l20 -30 l20 20 l20 -26 l20 26 l20 -20 l20 30Z" fill="#f1c24b"/>
    <text x="40" y="12" font-family="DM Serif" font-size="66" fill="#f1c24b" text-anchor="middle">Rami Properties</text></g>
   <g transform="translate(190 820) rotate(-3)"><rect x="-120" y="-150" width="240" height="300" rx="10" fill="#c9971f"/><rect x="-104" y="-134" width="208" height="268" fill="#fff6e0"/>
    <text x="0" y="-100" font-family="Archivo Black" font-size="22" fill="#1d2848" text-anchor="middle">AGENT OF THE</text><text x="0" y="-72" font-family="Archivo Black" font-size="22" fill="#1d2848" text-anchor="middle">MONTH</text>
    <g clip-path="${clip('<rect x="-90" y="-60" width="180" height="150"/>')}">${rami({ x: 0, y: 980, s: .34, t: 0, mood: 'smug', talk: 0 })}</g>
    <text x="0" y="124" font-family="Inter" font-weight="600" font-size="16" fill="#777" text-anchor="middle">voted by: Rami</text></g>
   <rect x="-400" y="1170" width="1880" height="1200" fill="${lin([[0, '#e9e4ef'], [1, '#bdb5c8']])}"/>
   ${Array.from({ length: 12 }, (_, i) => `<line x1="${-400 + i * 180}" y1="1170" x2="${-900 + i * 260}" y2="2300" stroke="#a69cb5" stroke-width="4" opacity=".5"/>`).join('')}
   <ellipse cx="760" cy="1300" rx="500" ry="60" fill="#fff" opacity=".35"/>
   <path d="M1000 1170 q-60 -140 -10 -300 q50 100 50 300Z M1060 1170 q20 -200 110 -260 q-40 140 -60 260Z M950 1170 q-100 -100 -120 -200 q80 50 130 200Z" fill="#2f7a4c"/>
   <path d="M930 1170 L1100 1170 L1080 1300 L950 1300Z" fill="#d7d2dc"/>
   ${dim > 0 ? `<rect x="-400" y="-300" width="1880" height="2600" fill="#1c2236" opacity="${f2(.5 * dim)}"/>` : ''}`;
}
function desk(t) {
  return `<g><rect x="430" y="1380" width="760" height="70" rx="12" fill="#3a2a22"/><rect x="460" y="1450" width="700" height="500" fill="#2c1f19"/>
   <rect x="470" y="1460" width="680" height="10" fill="#4a362b"/>
   <g transform="translate(860 1340)"><rect x="-150" y="-40" width="300" height="70" rx="8" fill="#c9971f"/><text x="0" y="8" font-family="Archivo Black" font-size="26" fill="#1d2848" text-anchor="middle">RAMI · No.1 AGENT</text></g>
   <rect x="560" y="1250" width="60" height="130" rx="6" fill="#f2efe8"/><path d="M560 1270 l60 0" stroke="#c9971f" stroke-width="6"/><text x="590" y="1340" font-family="Inter" font-weight="800" font-size="22" fill="#c9971f" text-anchor="middle">#1</text></g>`;
}
function samRoom(t) {
  const box = (x, y, w, h, label, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" fill="#c99a62"/><rect x="${-w / 2}" y="${-h}" width="${w}" height="${h * .18}" fill="#b5874f"/><path d="M0 ${-h} L0 ${-h * .82}" stroke="#e9d9b5" stroke-width="16"/><text x="0" y="${-h * .42}" font-family="Archivo Black" font-size="${Math.min(40, w / 6)}" fill="#5a3d1e" text-anchor="middle">${label}</text></g>`;
  return `<rect x="-400" y="-300" width="1880" height="2600" fill="${lin([[0, '#9fb4a6'], [1, '#7e9586']])}"/>
   ${Array.from({ length: 30 }, (_, i) => `<rect x="${-400 + i * 64}" y="-300" width="2" height="1600" fill="#8aa293" opacity=".6"/>`).join('')}
   <rect x="560" y="300" width="420" height="560" rx="12" fill="#5c4636"/><rect x="580" y="320" width="380" height="520" fill="#8d6b55"/>
   ${Array.from({ length: 9 }, (_, j) => Array.from({ length: 6 }, (_, i) => `<rect x="${590 + i * 62}" y="${330 + j * 56}" width="56" height="48" fill="${(i + j) % 3 ? '#a3473a' : '#8e3c31'}"/>`).join('')).join('')}
   <rect x="660" y="440" width="70" height="90" fill="#ffd98a" opacity=".8"/><rect x="820" y="600" width="70" height="90" fill="#2a2a3a"/>
   <rect x="560" y="570" width="420" height="16" fill="#5c4636"/><rect x="762" y="300" width="16" height="560" fill="#5c4636"/>
   <g transform="translate(200 520) rotate(4)"><rect x="-110" y="-140" width="220" height="280" fill="#f6f1e7"/><text x="0" y="-80" font-family="Archivo Black" font-size="30" fill="#e84a5f" text-anchor="middle">DREAM</text><text x="0" y="-40" font-family="Archivo Black" font-size="30" fill="#1d2848" text-anchor="middle">FLAT</text>
    <path d="M-70 100 L-70 10 L0 -20 L70 10 L70 100Z" fill="#9cc7f0"/><rect x="-20" y="40" width="40" height="60" fill="#6b4228"/></g>
   <rect x="-400" y="1250" width="1880" height="1200" fill="${lin([[0, '#a88466'], [1, '#7d5e46']])}"/>
   ${Array.from({ length: 16 }, (_, i) => `<line x1="${-400 + i * 140}" y1="1250" x2="${-700 + i * 200}" y2="2300" stroke="#6d503b" stroke-width="5" opacity=".5"/>`).join('')}
   ${box(80, 1560, 260, 200, 'STUFF', -2)}${box(90, 1365, 220, 170, 'MORE STUFF', 3)}${box(980, 1580, 280, 220, 'MISC', 2)}
   <line x1="900" y1="-200" x2="900" y2="240" stroke="#3a3a3a" stroke-width="5"/><circle cx="900" cy="270" r="34" fill="#fff6d6"/>
   <ellipse cx="900" cy="330" rx="380" ry="380" fill="${rad([[0, '#fff1c8', .35], [1, '#fff1c8', 0]])}"/>`;
}

// ---------- WhatsApp phone screen ----------
const SW = 600, SH = 1200;
function roomPic(w, h, o = {}) {
  return `<rect width="${w}" height="${h}" fill="#e8dfd2"/><rect y="${h * .68}" width="${w}" height="${h * .32}" fill="#b89a78"/>
   <rect x="${w * .58}" y="${h * .14}" width="${w * .3}" height="${h * .4}" fill="#bfe0f5" stroke="#fff" stroke-width="8"/>
   <rect x="${w * .08}" y="${h * .5}" width="${w * .42}" height="${h * .22}" rx="16" fill="#6b7a8c"/><rect x="${w * .06}" y="${h * .44}" width="${w * .1}" height="${h * .3}" rx="12" fill="#5d6b7c"/>`;
}
function photoArt(kind, w, h, t) {
  const cp = clip(`<rect width="${w}" height="${h}" rx="14"/>`);
  let s = '';
  if (kind === 'blur') s = `<g filter="${blurF(9)}" transform="rotate(-8 ${w / 2} ${h / 2}) translate(-20 -10) scale(1.1)">${roomPic(w, h)}</g>`;
  else if (kind === 'blur2') s = `<g filter="${blurF(12, 3)}" transform="rotate(14 ${w / 2} ${h / 2}) scale(1.2)">${roomPic(w, h)}</g>`;
  else if (kind === 'ceiling') s = `<rect width="${w}" height="${h}" fill="#f3f1ec"/><circle cx="${w * .55}" cy="${h * .45}" r="${h * .18}" fill="#fffbe8" stroke="#ddd" stroke-width="6"/><rect x="${w * .1}" y="${h * .85}" width="${w}" height="20" fill="#e2ddd4" transform="rotate(-6)"/>`;
  else if (kind === 'feet') s = `<rect width="${w}" height="${h}" fill="#d9d4cc"/>${Array.from({ length: 6 }, (_, i) => `<line x1="${i * w / 5}" y1="0" x2="${i * w / 5 - 40}" y2="${h}" stroke="#bfb8ad" stroke-width="4"/>`).join('')}
     <path d="M${w * .2} ${h * .95} Q${w * .22} ${h * .45} ${w * .38} ${h * .4} Q${w * .44} ${h * .7} ${w * .42} ${h * .95}Z" fill="#0c0c10"/><path d="M${w * .58} ${h * .95} Q${w * .6} ${h * .5} ${w * .74} ${h * .42} Q${w * .82} ${h * .7} ${w * .8} ${h * .95}Z" fill="#0c0c10"/>
     <path d="M${w * .26} ${h * .55} q20 -12 40 -6 M${w * .64} ${h * .56} q20 -12 40 -6" stroke="#fff" stroke-width="6" opacity=".5"/>`;
  else if (kind === 'thumb') s = `${roomPic(w, h)}<ellipse cx="${w * .12}" cy="${h * .55}" rx="${w * .38}" ry="${h * .6}" fill="#d9956c" filter="${blurF(6)}"/><ellipse cx="${w * .02}" cy="${h * .4}" rx="${w * .2}" ry="${h * .3}" fill="#f0b88f" opacity=".6" filter="${blurF(10)}"/>`;
  else if (kind === 'fan') s = `<rect width="${w}" height="${h}" fill="#f1eee8"/><g transform="translate(${w / 2} ${h / 2}) rotate(${f2(t * 800)})" filter="${blurF(5)}">${[0, 120, 240].map(a => `<ellipse cx="0" cy="-${h * .3}" rx="${w * .07}" ry="${h * .3}" fill="#8a6a4a" transform="rotate(${a})"/>`).join('')}</g><circle cx="${w / 2}" cy="${h / 2}" r="22" fill="#5a4330"/>`;
  else if (kind === 'toilet') s = `<rect width="${w}" height="${h}" fill="#8fc3d8"/>${Array.from({ length: 6 }, (_, i) => `<line x1="${i * w / 5}" y1="0" x2="${i * w / 5}" y2="${h}" stroke="#fff" stroke-width="3" opacity=".6"/><line x1="0" y1="${i * h / 5}" x2="${w}" y2="${i * h / 5}" stroke="#fff" stroke-width="3" opacity=".6"/>`).join('')}
     <ellipse cx="${w / 2}" cy="${h * .62}" rx="${w * .36}" ry="${h * .3}" fill="#fff"/><ellipse cx="${w / 2}" cy="${h * .6}" rx="${w * .26}" ry="${h * .2}" fill="#d9eef7"/><rect x="${w * .26}" y="${h * .04}" width="${w * .48}" height="${h * .3}" rx="12" fill="#fff"/>`;
  else if (kind === 'wall') s = `<rect width="${w}" height="${h}" fill="#e4d6bd"/><circle cx="${w * .5}" cy="${h * .4}" r="6" fill="#555"/><rect y="${h * .9}" width="${w}" height="${h * .1}" fill="#cbbb9e"/>`;
  else if (kind === 'selfie') s = `<rect width="${w}" height="${h}" fill="#cfe3ea"/><rect x="${w * .08}" y="${h * .05}" width="${w * .84}" height="${h * .9}" rx="20" fill="#e9f3f6" stroke="#b9a37a" stroke-width="10"/>
     <g clip-path="${clip(`<rect x="${w * .08}" y="${h * .05}" width="${w * .84}" height="${h * .9}" rx="20"/>`)}">${rami({ x: w * .5, y: h * 1.61, s: h / 800, t, mood: 'happy', talk: .15, armL: [-40, 150], armR: [-150, 30], shades: true,
       prop: (L_) => `<g transform="translate(${f2(L_.hx)} ${f2(L_.hy - 60)})"><rect x="-40" y="-70" width="80" height="140" rx="14" fill="#111"/><circle cx="-14" cy="-46" r="10" fill="#555"/></g>` })}</g>
     <g transform="translate(${w * .3} ${h * .5})"><path d="M0 -60 L14 -14 L60 0 L14 14 L0 60 L-14 14 L-60 0 L-14 -14Z" fill="#fff" opacity=".95" filter="${blurF(3)}"/><circle r="46" fill="#fff" opacity=".7" filter="${blurF(14)}"/></g>`;
  return `<g clip-path="${cp}">${s}</g>`;
}
function bubbleIn(x, y, w, h, inner) { return `<g transform="translate(${x} ${y})" filter="${shadowF(2, 2, .15)}"><path d="M0 14 Q0 0 14 0 L${w - 14} 0 Q${w} 0 ${w} 14 L${w} ${h - 14} Q${w} ${h} ${w - 14} ${h} L14 ${h} Q0 ${h} 0 ${h - 14} L0 24 L-14 0Z" fill="#fff"/>${inner}</g>`; }
function bubbleOut(x, y, w, h, inner) { return `<g transform="translate(${x} ${y})" filter="${shadowF(2, 2, .15)}"><path d="M0 14 Q0 0 14 0 L${w + 14} 0 L${w} 24 L${w} ${h - 14} Q${w} ${h} ${w - 14} ${h} L14 ${h} Q0 ${h} 0 ${h - 14}Z" fill="#d9fdd3"/>${inner}</g>`; }

// message list (times)
function buildMsgs() {
  const m = []; let n = 0;
  const ph = (at, kind, cap) => { n++; m.push({ at, type: 'photo', kind, cap, n }); };
  const t0 = T_C + .15;
  ['blur', 'ceiling', 'blur2', 'feet'].forEach((k, i) => ph(t0 + i * .3, k));
  ph(S('l5') - .35, 'thumb');
  ph(S('l5') + .55, 'fan'); ph(S('l5') + .8, 'blur');
  m.push({ at: S('l6') - .55, type: 'album', kind: 'toilet', more: 2, n: (n += 6) });
  m.push({ at: S('l7') + .9, type: 'out', text: 'Is there a balcony?' });
  m.push({ at: S('l8') + .05, type: 'text', text: 'Yes bro. HUGE balcony 💯' });
  ph(En('l8') - .1, 'wall', 'balcony');
  m.push({ at: En('l9') + .1, type: 'album', kind: 'mix', more: 21, n: (n += 25) });
  for (let i = 0; i < 7; i++) m.push({ at: S('l11') - .25 + i * .16, type: 'voice', play: i === 6 });
  m.push({ at: S('l12') + 1.15, type: 'photo', kind: 'selfie', cap: 'me', n: 40, big: true });
  return m;
}
const MSGS = buildMsgs();
function msgH(m) { return m.type === 'photo' ? (m.big ? 520 : 300) + (m.cap ? 44 : 0) : m.type === 'album' ? 400 : m.type === 'voice' ? 86 : 84; }
function drawMsg(m, y, t) {
  const k = sp(t, m.at, .3);
  const tm = `<text x="0" y="0" font-family="Inter" font-size="18" fill="#8a8a8a">10:4${(m.n || 1) % 10}</text>`;
  let s = '';
  if (m.type === 'photo') {
    const w = m.big ? 440 : 330, h = m.big ? 520 : 300;
    s = bubbleIn(28, 0, w + 16, h + 16 + (m.cap ? 44 : 0), `<g transform="translate(8 8)">${photoArt(m.kind, w, h, t)}</g>${m.cap ? `<text x="18" y="${h + 46}" font-family="Inter" font-size="28" fill="#111">${m.cap}</text>` : ''}<g transform="translate(${w - 50} ${h + (m.cap ? 52 : 4)})">${tm}</g>`);
  } else if (m.type === 'album') {
    const cw = 165, kinds = m.kind === 'toilet' ? ['toilet', 'toilet', 'toilet', 'toilet'] : ['blur2', 'feet', 'ceiling', 'thumb'];
    s = bubbleIn(28, 0, 346, 350, kinds.map((kk, i) => `<g transform="translate(${8 + (i % 2) * (cw + 6)} ${8 + Math.floor(i / 2) * (cw + 6)})">${photoArt(kk, cw, cw, t)}</g>`).join('') +
      `<rect x="${8 + cw + 6}" y="${8 + cw + 6}" width="${cw}" height="${cw}" rx="14" fill="#000" opacity=".55"/><text x="${8 + cw * 1.5 + 6}" y="${8 + cw * 1.5 + 22}" font-family="Inter" font-weight="800" font-size="56" fill="#fff" text-anchor="middle">+${m.more}</text>`);
  } else if (m.type === 'text') {
    const w = measure(m.text, 30, 'Inter') + 50;
    s = bubbleIn(28, 0, w, 70, `<text x="22" y="46" font-family="Inter" font-size="30" fill="#111">${esc(m.text.replace('💯', ''))}</text><text x="${w - 50}" y="46" font-size="28">💯</text>`);
  } else if (m.type === 'out') {
    const w = measure(m.text, 30, 'Inter') + 70;
    s = bubbleOut(SW - 28 - w, 0, w, 70, `<text x="22" y="46" font-family="Inter" font-size="30" fill="#111">${esc(m.text)}</text><path d="M${w - 42} 50 l8 8 l14 -16 M${w - 30} 50 l8 8 l14 -16" stroke="#34b7f1" stroke-width="4" fill="none"/>`);
  } else if (m.type === 'voice') {
    const prog = m.play ? clamp((t - m.at) / 1.2) : 0;
    s = bubbleIn(28, 0, 340, 74, `<circle cx="40" cy="37" r="22" fill="#25d366"/>${m.play && prog < 1 ? `<rect x="32" y="27" width="6" height="20" fill="#fff"/><rect x="43" y="27" width="6" height="20" fill="#fff"/>` : `<path d="M34 25 L52 37 L34 49Z" fill="#fff"/>`}
      ${Array.from({ length: 22 }, (_, i) => { const hh = 6 + Math.abs(Math.sin(i * 1.7)) * 26; return `<rect x="${78 + i * 9}" y="${37 - hh / 2}" width="5" height="${f2(hh)}" rx="2" fill="${i / 22 < prog ? '#25d366' : '#b5b5b5'}"/>`; }).join('')}
      <text x="285" y="62" font-family="Inter" font-size="18" fill="#8a8a8a">0:02</text>`);
  }
  return `<g transform="translate(${f2((1 - k) * (m.type === 'out' ? 60 : -60))} ${f2(y + (1 - k) * 40)})" opacity="${f2(clamp(k * 2))}">${s}</g>`;
}
function chat(t) {
  const vis = MSGS.filter(m => t >= m.at);
  // layout from bottom
  const bottom = SH - 110; let y = bottom; const pos = [];
  for (let i = vis.length - 1; i >= 0; i--) { const m = vis[i]; const h = msgH(m); const k = E.out(seg(t, m.at, m.at + .25)); y -= (h + 16) * (i === vis.length - 1 ? k : 1); pos[i] = y; if (y < -600) break; }
  const count = vis.reduce((a, m) => Math.max(a, m.n || 0), 0);
  const typing = t > S('l7') - .1 && t < S('l7') + .9 ? 'Is there a balcony?'.slice(0, Math.floor(seg(t, S('l7') - .1, S('l7') + .8) * 19)) : '';
  const agentTyping = t > S('l8') - .5 && t < S('l8') + .05;
  return `<rect width="${SW}" height="${SH}" fill="#efe7de"/>
   ${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 97) % SW}" cy="${(i * 151) % SH}" r="10" fill="none" stroke="#e0d6c9" stroke-width="3"/>`).join('')}
   ${vis.map((m, i) => pos[i] !== undefined ? drawMsg(m, pos[i], t) : '').join('')}
   <rect y="${SH - 100}" width="${SW}" height="100" fill="#f0f0f0"/><rect x="20" y="${SH - 84}" width="${SW - 120}" height="68" rx="34" fill="#fff"/>
   <text x="50" y="${SH - 40}" font-family="Inter" font-size="28" fill="${typing ? '#111' : '#999'}">${typing ? esc(typing) + (Math.floor(t * 4) % 2 ? '|' : '') : 'Message'}</text>
   <circle cx="${SW - 50}" cy="${SH - 50}" r="34" fill="#25d366"/><path d="M${SW - 62} ${SH - 66} L${SW - 34} ${SH - 50} L${SW - 62} ${SH - 34} L${SW - 58} ${SH - 50}Z" fill="#fff"/>
   <rect width="${SW}" height="118" fill="#075e54"/>
   <circle cx="70" cy="62" r="34" fill="#1d2848"/><g clip-path="${clip('<circle cx="70" cy="62" r="34"/>')}">${rami({ x: 70, y: 260, s: .2, t: 0, mood: 'smug' })}</g>
   <path d="M52 18 l6 -12 l6 8 l6 -10 l6 10 l6 -8 l6 12Z" fill="#f1c24b"/>
   <text x="120" y="54" font-family="Inter" font-weight="800" font-size="32" fill="#fff">Rami Properties</text>
   <text x="120" y="90" font-family="Inter" font-size="24" fill="#cfe9e4">${agentTyping ? 'typing...' : t > S('l11') - .3 && t < En('l11') ? 'recording audio...' : 'online'}</text>
   ${count ? `<g transform="translate(${SW - 90} 60)"><rect x="-74" y="-26" width="148" height="52" rx="26" fill="#e84a5f"/><text x="0" y="10" font-family="Archivo Black" font-size="26" fill="#fff" text-anchor="middle">${count}/40</text></g>` : ''}`;
}
function cleanSite(t, t0, tapAt) {
  const ok = t > tapAt + .2 ? sp(t, tapAt + .2, .35) : 0, a = t - t0;
  const tw = (x, h, w, c) => `<path d="M${x} 520 L${x} ${520 - h} L${x + w} ${520 - h - 30} L${x + w} 520Z" fill="${c}"/>`;
  return `<rect width="${SW}" height="${SH}" fill="#0f1420"/>
   <text x="40" y="70" font-family="DM Serif" font-size="40" fill="#f1e6cf">Harbour Homes</text><text x="560" y="66" font-family="Inter" font-weight="600" font-size="22" fill="#b9c2d4" text-anchor="end">Listings  Tour</text>
   <rect x="30" y="100" width="540" height="460" rx="28" fill="${lin([[0, '#5ab0d8'], [1, '#e9c48a']])}"/>
   <g transform="translate(300 330) rotate(${f2(Math.sin(a * 1.4) * 6)}) translate(-300 -330)">${tw(150, 300, 90, '#e8edf3')}${tw(250, 380, 100, '#d4dbe6')}${tw(360, 260, 80, '#c4ccd9')}
    ${Array.from({ length: 8 }, (_, j) => `<rect x="262" y="${170 + j * 40}" width="76" height="10" fill="#f1c24b" opacity=".8"/>`).join('')}</g>
   <rect x="50" y="120" width="140" height="44" rx="22" fill="#000" opacity=".5"/><text x="120" y="150" font-family="Inter" font-weight="800" font-size="22" fill="#fff" text-anchor="middle">3D TOUR</text>
   <text x="40" y="640" font-family="DM Serif" font-size="50" fill="#fff">2-bed, marina view</text>
   <text x="40" y="690" font-family="Inter" font-size="28" fill="#b9c2d4">Balcony 14 m² · Floor 18 · 3D tour</text>
   <g>${['Balcony', 'Kitchen', 'Bedroom'].map((x, i) => `<rect x="${40 + i * 180}" y="730" width="160" height="56" rx="28" fill="#1e2636" stroke="#3a4560"/><text x="${120 + i * 180}" y="766" font-family="Inter" font-weight="600" font-size="24" fill="#e9ecf3" text-anchor="middle">${x}</text>`).join('')}</g>
   <rect x="40" y="840" width="520" height="110" rx="55" fill="${ok ? '#2f7d4f' : '#f1c24b'}"/>
   <text x="300" y="910" font-family="Inter" font-weight="800" font-size="40" fill="${ok ? '#fff' : '#111'}" text-anchor="middle">${ok > 0 ? 'Viewing booked  ✓' : 'Book a viewing'}</text>
   ${ok > 0 ? `<g transform="translate(300 1030) scale(${f2(ok)})"><rect x="-240" y="-50" width="480" height="100" rx="26" fill="#1e2636"/><text x="0" y="12" font-family="Inter" font-weight="800" font-size="32" fill="#fff" text-anchor="middle">Saturday, 11:00</text></g>` : ''}`;
}
function tap(x, y, t, at) { const k = seg(t, at, at + .45); if (k <= 0 || k >= 1) return ''; return `<circle cx="${x}" cy="${y}" r="${f2(30 + 70 * k)}" fill="none" stroke="#2b7cff" stroke-width="${f2(10 * (1 - k))}" opacity="${f2(1 - k)}"/><circle cx="${x}" cy="${y}" r="26" fill="#2b7cff" opacity="${f2(.5 * (1 - k))}"/>`; }
function screenContent(t) {
  const sw = S('l14') + .5, tapB = S('l15') - .9;
  const swipe = E.io(seg(t, sw, sw + .45));
  const zoomSel = E.io(seg(t, S('l13') - .35, S('l13') + .1)) * (1 - E.io(seg(t, sw - .1, sw)));
  let s = `<g transform="translate(${f2(-SW * swipe)} 0)">${chat(t)}`;
  if (zoomSel > 0) s += `<g opacity="${f2(zoomSel)}"><rect width="${SW}" height="${SH}" fill="#000"/><g transform="translate(20 220)">${photoArt('selfie', 560, 680, t)}</g><text x="${SW / 2}" y="1000" font-family="Inter" font-size="34" fill="#fff" text-anchor="middle">me</text><text x="${SW / 2}" y="150" font-family="Inter" font-weight="800" font-size="30" fill="#fff" text-anchor="middle">Photo 40 of 40</text></g>`;
  s += '</g>';
  if (t > sw) s += `<g transform="translate(${f2(SW * (1 - swipe))} 0)">${cleanSite(t, sw, tapB)}${tap(300, 895, t, tapB)}</g>`;
  return s;
}

// ---------- shared helpers (from r1) ----------
function camT(x, y, z, rot = 0) { return `translate(540 960) rotate(${f2(rot)}) scale(${f2(z)}) translate(${f2(-x)} ${f2(-y)})`; }
function shake(t, at, amt = 18, dur = .35) { const k = seg(t, at, at + dur); if (k <= 0 || k >= 1) return [0, 0]; const d = amt * (1 - k); return [Math.sin(t * 90) * d, Math.cos(t * 77) * d]; }
const blinkA = t => blinkAt(t, .4), blinkS = t => blinkAt(t, 1.9);
function titleCard(t, at, a, b, dur = 1.1) {
  const k1 = sp(t, at, .3), k2 = sp(t, at + .25, .3), out = 1 - seg(t, at + dur, at + dur + .2);
  return `<g opacity="${f2(out)}"><rect width="1080" height="1920" fill="#0d0a12" opacity="${f2(.7 * clamp((t - at) * 4))}"/>
   <text x="540" y="880" font-family="Archivo Black" font-size="92" fill="#fff" text-anchor="middle" transform="translate(540 850) scale(${f2(k1)}) translate(-540 -850)">${a}</text>
   <text x="540" y="1020" font-family="Archivo Black" font-size="92" fill="#25d366" text-anchor="middle" stroke="#0d0a12" stroke-width="10" paint-order="stroke" transform="translate(540 980) scale(${f2(k2)}) rotate(-3) translate(-540 -980)">${b}</text></g>`;
}
function fgOffice(t, px = 0) {
  return `<g transform="translate(${f2(-px * .4)} 0)" filter="${blurF(10)}"><path d="M1080 -30 q-150 70 -200 200 q130 -40 200 -70Z M1080 120 q-130 40 -160 160 q100 -20 160 -40Z" fill="#2f6b45"/></g>
   ${Array.from({ length: 6 }, (_, i) => `<circle cx="${f2((i * 210 + t * 12 - px * .5) % 1100)}" cy="${f2(400 + (i * 290) % 1200)}" r="${18 + i * 4}" fill="#ffd0a8" opacity=".08" filter="${blurF(6)}"/>`).join('')}`;
}

// ---------- shots ----------
function shotA1(t) {  // agent in office, proud
  const z = 1.0 + .12 * E.io(seg(t, 0, T_A2)), a = env('agent', t);
  const flash = t > 1.0 && t < 1.25 ? 1 - seg(t, 1.0, 1.25) : 0;
  const ph = (L_, R_) => `<g transform="translate(${f2(R_.hx)} ${f2(R_.hy - 40)}) rotate(-12)">${phoneProp(0, 0, 90, 160, 0, '#25d366', .5)}</g>`;
  return `<g transform="${camT(540, 1060, z)}">${office(t)}
    ${rami({ x: 430, y: 1820, s: .86, t, talk: a, mood: 'smug', blink: blinkA(t), look: [.1, 0], headRot: -4, armL: [10, -18], armR: [-120, -40], prop: ph })}
    ${desk(t)}</g>${fgOffice(t)}
   ${t > .5 ? sticker('SENDS IT ALL ON WHATSAPP', 540, 455, sp(t, .55, .4), { size: 38, rot: -3, bg: '#25d366', fg: '#0d0a12' }) : ''}
   ${flash ? `<rect width="1080" height="1920" fill="#fff" opacity="${f2(flash * .5)}"/>` : ''}`;
}
function shotA2(t) {  // Sam in his room
  const zIn = E.in(seg(t, T_C - .35, T_C));
  const z = 1.02 + .06 * seg(t, T_A2, T_C) + 5 * zIn;
  const sm = env('sam', t);
  const ph = (L_, R_) => `<g transform="translate(${f2((L_.hx + R_.hx) / 2)} ${f2((L_.hy + R_.hy) / 2 - 70)})">${phoneProp(0, 0, 100, 178, 0, '#efe7de', .8)}</g>`;
  const mood = t < S('l3') ? 'annoyed' : 'neutral';
  return `<g transform="${camT(540, lerp(1060, 860, zIn), z)}" ${zIn > .3 ? `filter="${blurF(14 * zIn, 4 * zIn)}"` : ''}>${samRoom(t)}
     ${sam({ x: 540, y: 1830, s: .9, t, talk: sm, mood, blink: blinkS(t), look: [0, .8], headRot: 3, armL: [-34, 128], armR: [34, -128], prop: ph })}
   </g>
   ${t > S('l3') + .1 && t < T_C - .2 ? `<g transform="translate(540 350) rotate(-4) scale(${f2(sp(t, S('l3') + .1, .45))})"><rect x="-330" y="-64" width="660" height="128" rx="30" fill="#ffd84d" stroke="#0d0a12" stroke-width="7"/>
     <text x="0" y="22" font-family="Archivo Black" font-size="58" fill="#0d0a12" text-anchor="middle">WAIT FOR PHOTO 40</text></g>` : ''}
   ${t > S('l4') + .3 && t < T_C - .2 ? sticker('SAM. WANTS A 2-BED.', 540, 560, sp(t, S('l4') + .35, .4), { bg: '#fff', rot: 3, size: 50 }) : ''}`;
}
function shotC(t) {   // WhatsApp close-up
  const k = E.out(seg(t, T_C, T_C + .35));
  const z = lerp(1.35, 1, k), sway = noise(t, .6) * 6;
  const pw = 640, ph = 1280, px = 540, py = 860;
  const [sx, sy] = shake(t, S('l12') + 1.15, 22, .4);
  const s6 = shake(t, S('l6') - .55, 12, .3);
  const sc = pw / SW * .94;
  const scr = clip(`<rect x="0" y="0" width="${SW}" height="${SH}" rx="40"/>`);
  const reactK = sp(t, T_C + .4, .4);
  const mm = env('sam', t);
  const mood = t < S('l6') ? 'annoyed' : t < S('l8') ? 'sad' : t < S('l9') + .6 ? 'annoyed' : t < S('l12') + 1.1 ? 'sad' : t < S('l14') ? 'shock' : t < S('l14') + 1.2 ? 'annoyed' : 'happy';
  const react = `<g transform="translate(880 1360) scale(${f2(reactK)})"><circle r="150" fill="#7e9586" stroke="#fff" stroke-width="10"/>
     <g clip-path="${clip('<circle r="140"/>')}">${sam({ x: 0, y: 1000, s: .92, t, talk: mm, mood, blink: mood === 'shock' ? 0 : blinkS(t), look: [-.3, .2] })}</g>
     <rect x="-80" y="120" width="160" height="56" rx="28" fill="#2b7cff"/><text x="0" y="160" font-family="Archivo Black" font-size="32" fill="#fff" text-anchor="middle">SAM</text></g>`;
  const rehook = t > S('l10') - .1 && t < S('l11') - .2 ? titleCard(t, S('l10') - .1, 'THEN CAME', 'THE VOICE NOTES', S('l11') - .3 - S('l10')) : '';
  return `<rect width="1080" height="1920" fill="${lin([[0, '#26324a'], [1, '#3e4f63']])}"/>
   ${Array.from({ length: 9 }, (_, i) => `<circle cx="${(i * 233) % 1080}" cy="${(i * 397) % 1920}" r="${70 + (i % 3) * 40}" fill="${['#25d366', '#f1c24b', '#9cc7f0'][i % 3]}" opacity=".14" filter="${blurF(30)}"/>`).join('')}
   <g transform="translate(${f2(px + sx + s6[0])} ${f2(py + sy + sway)}) scale(${f2(z)}) rotate(${f2(sway * .2)})">
    <rect x="${-pw / 2 - 16}" y="${-ph / 2 - 16}" width="${pw + 32}" height="${ph + 32}" rx="86" fill="#0e0e14" filter="${shadowF(30, 40, .55)}"/>
    <rect x="${-pw / 2 - 16}" y="${-ph / 2 - 16}" width="${pw + 32}" height="${ph + 32}" rx="86" fill="none" stroke="#3a3a48" stroke-width="5"/>
    <g transform="translate(${f2(-SW * sc / 2)} ${f2(-ph / 2 + 30)}) scale(${f2(sc)})"><g clip-path="${scr}">${screenContent(t)}</g></g>
    <rect x="-70" y="${-ph / 2 + 6}" width="140" height="34" rx="17" fill="#0e0e14"/>
   </g>
   <path d="M${px + 250} ${py + 700} q60 -260 40 -520 q-4 -40 34 -44 q40 0 44 50 l20 560Z" fill="#efc39c"/>
   <path d="M${px - 330} ${py + 520} q-10 -100 30 -140 q30 -20 46 20 l10 200Z" fill="#efc39c"/>
   ${react}${rehook}`;
}
function shotE(t) {   // agent smug, takes another photo of his feet
  const a = env('agent', t);
  const z = 1.05 + .1 * E.io(seg(t, T_E, T_F));
  const flashAt = En('l15') - .25, flash = t > flashAt && t < flashAt + .25 ? 1 - seg(t, flashAt, flashAt + .25) : 0;
  const ph = (L_, R_) => `<g transform="translate(${f2(R_.hx)} ${f2(R_.hy - 30)}) rotate(160)">${phoneProp(0, 0, 90, 160, 0, '#222', 0)}<circle cx="0" cy="-50" r="10" fill="#555"/></g>`;
  return `<g transform="${camT(470, 1100, z)}">${office(t, .15)}
    ${rami({ x: 430, y: 1820, s: .86, t, talk: a, mood: t < flashAt ? 'smug' : 'happy', blink: blinkA(t), look: t < S('l15') + .9 ? [.4, 0] : [0, 1], headRot: t < S('l15') + .9 ? -4 : 8, shades: true, armL: [10, -18], armR: [-40, -60], prop: ph })}
    ${desk(t)}</g>${fgOffice(t, 0)}
   ${t > S('l15') + .2 ? `<g transform="translate(540 470) rotate(3) scale(${f2(sp(t, S('l15') + .2, .35))})"><rect x="-210" y="-56" width="420" height="112" rx="26" fill="#e84a5f" stroke="#0d0a12" stroke-width="7"/><text x="0" y="20" font-family="Archivo Black" font-size="54" fill="#fff" text-anchor="middle">PHOTO 41</text></g>` : ''}
   ${flash ? `<rect width="1080" height="1920" fill="#fff" opacity="${f2(flash * .8)}"/>` : ''}`;
}
function shotF(t) {   // verdict freeze
  const a = t - T_F, z = 2.0 + .2 * a;
  const k1 = sp(t, S('l16') + .05, .3), k2 = sp(t, S('l16') + 1.0, .3);
  return `<g filter="url(#gray)"><g transform="${camT(430, 900, z)}">${office(T_F, .3)}
    ${rami({ x: 430, y: 1820, s: .86, t: T_F, talk: 0, mood: 'happy', blink: 0, shades: true, armL: [10, -18], armR: [-60, -110] })}</g></g>
   <rect width="1080" height="1920" fill="#0d1a3a" opacity=".35" style="mix-blend-mode:multiply"/>
   <g transform="translate(540 600) rotate(-5) scale(${f2(k1)})"><rect x="-430" y="-80" width="860" height="160" rx="16" fill="#fff" stroke="#0d0a12" stroke-width="8"/><text x="0" y="36" font-family="Archivo Black" font-size="88" text-anchor="middle" fill="#0d0a12">FORTY PHOTOS.</text></g>
   <g transform="translate(540 1260) rotate(3) scale(${f2(k2)})"><rect x="-440" y="-80" width="880" height="160" rx="16" fill="#e84a5f" stroke="#0d0a12" stroke-width="8"/><text x="0" y="34" font-family="Archivo Black" font-size="86" text-anchor="middle" fill="#fff">ZERO ANSWERS.</text></g>`;
}
// ---------- ending ----------
const DEMOS = { re: { dir: '/home/claude/cap/re', n: 150 }, coffee: { dir: '/home/claude/cap/coffee', n: 150 }, perfume: { dir: '/home/claude/cap/perfume', n: 60 } };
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
  const a = t - T_G, t20 = S('l18');
  const stage = `<rect width="1080" height="1920" fill="${rad([[0, '#2a1458'], [.6, '#120a24'], [1, '#07050d']], .5, .42, .75)}"/>
   ${Array.from({ length: 40 }, (_, i) => `<circle cx="${f2((i * 197 + a * 30 * (i % 3 + 1)) % 1080)}" cy="${f2(((i * 331 - a * 40 * (1 + i % 2)) % 1920 + 1920) % 1920)}" r="${1.5 + (i % 4)}" fill="#d9c8ff" opacity="${f2(.25 + .35 * Math.abs(Math.sin(i + a)))}"/>`).join('')}
   <ellipse cx="540" cy="1500" rx="520" ry="80" fill="#8b4cff" opacity=".25" filter="${blurF(40)}"/>`;
  const flash = 1 - seg(t, T_G, T_G + .3);
  const k0 = E.out(seg(t, T_G + .05, T_G + .7));
  const spread = E.io(seg(t, t20 - .1, t20 + .6));
  const endK = sp(t, En('l18') - 1.4, .45);
  const cw = lerp(500, 390, spread), cy = lerp(lerp(1500, 860, k0), 830, spread);
  const head1 = sp(t, T_G + .2, .4);
  let s = stage;
  s += `<g opacity="${f2(head1)}"><text x="540" y="215" font-family="Inter" font-weight="800" font-size="38" fill="#b48cff" text-anchor="middle" letter-spacing="8">REAL WEBSITES</text>
        <text x="540" y="300" font-family="DM Serif" font-size="80" fill="#fff" text-anchor="middle">Built by Ayinhet</text></g>`;
  if (spread > 0) {
    s += phoneMock(lerp(540, 205, spread), lerp(860, 900, spread) + Math.sin(t * 2.2) * 10, 300, lerp(0, -9, spread) + Math.sin(t * 1.7) * 1.5, demoFrame('coffee', t - t20 + 1.2, 1), { op: spread, label: spread > .6 ? 'Café' : '' });
    s += phoneMock(lerp(540, 875, spread), lerp(860, 900, spread) + Math.sin(t * 2.2 + 2) * 10, 300, lerp(0, 9, spread) + Math.sin(t * 1.7 + 1) * 1.5, demoFrame('perfume', t - t20 + .3, .9), { op: spread, label: spread > .6 ? 'Perfume brand' : '' });
  }
  s += phoneMock(540, cy, cw, 0, demoFrame('re', a * 1.15, 1), { label: spread > .6 ? 'Real estate' : '' });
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

const capY = t => (t >= T_C && t < T_E) ? 1610 : 1500;
function frame(t) {
  let s;
  if (t < T_A2) s = shotA1(t);
  else if (t < T_C) s = shotA2(t);
  else if (t < T_E) s = shotC(t);
  else if (t < T_F) s = shotE(t);
  else if (t < T_G) s = shotF(t);
  else s = shotG(t);
  if (t < T_F && !(t >= T_C && t < T_E)) s = `<g transform="translate(${f2(noise(t, .7) * 5)} ${f2(noise(t + 9, .6) * 5)})">${s}</g>`;
  const whip = (at, d = .22) => { const k = seg(t, at - d, at + d); return k > 0 && k < 1 ? Math.sin(k * Math.PI) : 0; };
  const w1 = Math.max(whip(T_A2), whip(T_E));
  if (w1 > 0) s = `<g filter="${blurF(60 * w1, 2)}" transform="translate(${f2(-200 * w1)} 0)">${s}</g>`;
  DEFS.push(`<filter id="gray"><feColorMatrix type="saturate" values="0.15"/></filter>`);
  const sp_ = speaking(t);
  let cap = '';
  if (sp_ && t < T_F) cap = caption(sp_.words, t, capY(t), { accent: ['everything', 'forty', 'art', 'thumb', 'toilet', 'balcony', 'wall', 'voice', 'you', 'out', 'more'], accentCol: sp_.who === 'narr' ? '#b48cff' : '#ffd84d' });
  if (sp_ && t >= T_G && sp_.id === 'l17') cap = caption(sp_.words, t, 1640, { size: 70, accentCol: '#b48cff', accent: ['real'] });
  return s + cap + (t < T_F ? pill(t) : '');
}
