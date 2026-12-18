// Reel 1: "My nephew built my café website. For free."
const L = {}; TL.lines.forEach(l => L[l.id] = l);
const TOTAL = TL.total;
const S = id => L[id].start, En = id => L[id].end;
const env = (who, t) => { const e = TL.env[who]; if (!e) return 0; const i = Math.round(t * 30); return e[Math.max(0, Math.min(e.length - 1, i))] || 0; };
const speaking = (t) => TL.lines.find(l => t >= l.start - .05 && t <= l.end + .15);

// ---------- shot boundaries ----------
const T_B = S('l4') - .3;           // living room
const T_C = S('l6') - .45;          // phone close-up
const T_D = S('l11') - .25;         // empty café
const T_F = S('l18') - .2;          // freeze / verdict
const T_G = S('l19') - .3;          // ending

// ---------- backgrounds ----------
function cafe(t, dim = 0) {
  const k = 1 - dim;
  const lamp = (x, y) => `<line x1="${x}" y1="-200" x2="${x}" y2="${y - 40}" stroke="#2b1a12" stroke-width="5"/>
    ${k > 0 ? `<ellipse cx="${x}" cy="${y + 120}" rx="420" ry="420" fill="${rad([[0, '#ffd59a', .55 * k], [.5, '#ffb760', .14 * k], [1, '#ffb760', 0]])}"/>` : ''}
    <path d="M${x - 90} ${y + 30} Q${x - 80} ${y - 60} ${x} ${y - 60} Q${x + 80} ${y - 60} ${x + 90} ${y + 30}Z" fill="#2f6b5e"/>
    <path d="M${x - 90} ${y + 30} L${x + 90} ${y + 30}" stroke="#24564b" stroke-width="10"/>
    <ellipse cx="${x}" cy="${y + 36}" rx="44" ry="${12}" fill="${k > 0 ? '#fff4d6' : '#6b6255'}"/>`;
  const jar = (x, y, h, c) => `<rect x="${x}" y="${y - h}" width="58" height="${h}" rx="12" fill="${c}" opacity=".9"/><rect x="${x - 3}" y="${y - h - 12}" width="64" height="16" rx="6" fill="#3a2a20"/><rect x="${x + 8}" y="${y - h + 12}" width="10" height="${h - 30}" rx="5" fill="#fff" opacity=".35"/>`;
  const cup = (x, y) => `<path d="M${x} ${y - 46} L${x + 50} ${y - 46} L${x + 44} ${y} L${x + 6} ${y}Z" fill="#f6efe6"/><path d="M${x + 50} ${y - 36} q22 4 0 24" stroke="#f6efe6" stroke-width="7" fill="none"/>`;
  return `<rect x="-400" y="-300" width="1880" height="2600" fill="${lin([[0, '#f6dcb9'], [1, '#e7c094']])}"/>
   ${Array.from({ length: 30 }, (_, i) => `<rect x="${-400 + i * 64}" y="-300" width="26" height="1500" fill="#e4bf93" opacity=".35"/>`).join('')}
   <g>${lamp(230, 250)}${lamp(850, 230)}</g>
   <g transform="translate(540 395)" filter="${k > .3 ? glowF(14, '#ff6fa8', .9 * k) : 'none'}"><text x="0" y="0" font-family="DM Serif" font-size="96" fill="${k > .3 ? '#ffe3ef' : '#8d7a7f'}" text-anchor="middle">Rafi's Café</text></g>
   <rect x="40" y="480" width="430" height="420" rx="16" fill="#6b4630"/><rect x="62" y="502" width="386" height="376" rx="8" fill="#2c3431"/>
   <text x="255" y="580" font-family="DM Serif" font-size="54" fill="#f2efe6" text-anchor="middle">MENU</text>
   ${[['Karak', '8'], ['Latte', '14'], ['Cappuccino', '15'], ['Croissant', '9']].map(([a, b], i) => `<text x="100" y="${660 + i * 54}" font-family="Inter" font-weight="600" font-size="34" fill="#e9e5da">${a}</text><text x="410" y="${660 + i * 54}" font-family="Inter" font-weight="600" font-size="34" fill="#ffd27a" text-anchor="end">${b}</text>`).join('')}
   <path d="M90 845 q40 -14 80 0 t80 0" stroke="#e9e5da" stroke-width="4" fill="none" opacity=".6"/>
   <rect x="600" y="560" width="470" height="18" rx="6" fill="#7a4e34"/><rect x="600" y="760" width="470" height="18" rx="6" fill="#7a4e34"/>
   ${jar(630, 560, 110, '#c98b4b')}${jar(710, 560, 90, '#7d4a2b')}${jar(790, 560, 120, '#e1b66c')}${cup(880, 560)}${cup(950, 560)}
   <path d="M1010 560 q-10 -80 30 -120 q-5 60 20 120Z" fill="#4f8a5b"/><path d="M1030 560 q20 -90 60 -100 q-30 50 -40 100Z" fill="#3f7a4c"/>
   ${cup(640, 760)}${cup(700, 760)}${jar(780, 760, 100, '#b5763f')}${jar(860, 760, 130, '#d9a15b')}${jar(940, 760, 80, '#8b5a37')}
   <rect x="-400" y="1180" width="1880" height="300" fill="#7a4b33"/>
   ${Array.from({ length: 20 }, (_, i) => `<rect x="${-380 + i * 100}" y="1200" width="80" height="260" rx="8" fill="#6e432d"/>`).join('')}
   <rect x="-400" y="1170" width="1880" height="22" fill="#8f5c40"/>
   <rect x="-400" y="1480" width="1880" height="900" fill="${lin([[0, '#a06c45'], [1, '#6a3f27']])}"/>
   ${Array.from({ length: 14 }, (_, i) => `<line x1="${-400 + i * 140}" y1="1480" x2="${-700 + i * 200}" y2="2300" stroke="#5c3520" stroke-width="5" opacity=".5"/>`).join('')}
   <path d="M1000 1480 q-60 -120 -20 -260 q40 80 50 260Z M1060 1480 q30 -170 110 -230 q-40 120 -60 230Z M960 1480 q-90 -80 -110 -170 q70 40 120 170Z" fill="#3f7a4c"/>
   <path d="M930 1480 L1110 1480 L1090 1600 L950 1600Z" fill="#c86b3c"/>
   ${dim > 0 ? `<rect x="-400" y="-300" width="1880" height="2600" fill="#1c2236" opacity="${f2(.55 * dim)}"/>` : ''}`;
}
function livingRoom(t) {
  const lights = Array.from({ length: 34 }, (_, i) => { const x = 100 + (i * 97) % 420, y = 520 + (i * 53) % 260; return `<rect x="${x}" y="${y}" width="10" height="14" fill="#ffd98a" opacity="${f2(.5 + .5 * Math.sin(t * 2 + i))}"/>`; }).join('');
  return `<rect x="-400" y="-300" width="1880" height="2600" fill="${lin([[0, '#2a2350'], [1, '#3c2c55']])}"/>
   <rect x="60" y="300" width="520" height="620" rx="20" fill="#16153a"/><rect x="80" y="320" width="480" height="580" rx="10" fill="${lin([[0, '#1d2a6b'], [1, '#6a4a8f']])}"/>
   <circle cx="450" cy="420" r="52" fill="#fff4cf"/><circle cx="430" cy="405" r="52" fill="#25306f" opacity=".0"/>
   ${[[90, 720, 90, 180], [190, 660, 70, 240], [270, 700, 90, 200], [370, 620, 60, 280], [440, 690, 110, 210]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#141a45"/>`).join('')}
   ${lights}
   <rect x="300" y="320" width="14" height="580" fill="#16153a"/><rect x="80" y="600" width="480" height="14" fill="#16153a"/>
   <g><line x1="930" y1="620" x2="930" y2="1500" stroke="#1a1426" stroke-width="12"/>
   <ellipse cx="930" cy="700" rx="420" ry="420" fill="${rad([[0, '#ffc57a', .5], [1, '#ffc57a', 0]])}"/>
   <path d="M850 640 L1010 640 L980 540 L880 540Z" fill="#f2c27a"/></g>
   <rect x="-400" y="1500" width="1880" height="900" fill="${lin([[0, '#3a2a3f'], [1, '#22192c']])}"/>
   <ellipse cx="540" cy="1640" rx="560" ry="120" fill="#7a3f5c" opacity=".8"/>
   <rect x="60" y="1000" width="960" height="420" rx="90" fill="#2f8a86"/>
   <rect x="20" y="1180" width="1040" height="330" rx="70" fill="#2a7b77"/>
   <rect x="0" y="1120" width="150" height="400" rx="60" fill="#33938f"/><rect x="930" y="1120" width="150" height="400" rx="60" fill="#33938f"/>
   <rect x="160" y="1050" width="230" height="200" rx="60" fill="#f2c14e" transform="rotate(-8 270 1150)"/>
   <rect x="80" y="1500" width="24" height="90" fill="#1d1420"/><rect x="976" y="1500" width="24" height="90" fill="#1d1420"/>`;
}

// ---------- bad website + good website (inside phone screen, local 0..sw x 0..sh) ----------
const SW = 600, SH = 1200;
function badSite(t, t0) {
  const a = t - t0;
  const rainbow = lin([[0, '#ff2d55'], [.2, '#ff9500'], [.4, '#ffe600'], [.6, '#34c759'], [.8, '#0a84ff'], [1, '#bf5af2']], 0, 0, 1, 0);
  const mq = ((a * 260) % 1100);
  const stars = Array.from({ length: 22 }, (_, i) => `<text x="${(i * 137) % 580}" y="${(i * 211) % 1180 + 20}" font-size="${20 + (i % 3) * 10}" fill="#fff" opacity="${f2(.4 + .6 * Math.abs(Math.sin(a * 6 + i)))}">✶</text>`).join('');
  return `<rect width="${SW}" height="${SH}" fill="${lin([[0, '#b8ff2e'], [1, '#ff4fd8']], 0, 0, 1, 1)}"/>${stars}
   <rect y="0" width="${SW}" height="70" fill="#000080"/><text x="${f2(SW - mq)}" y="48" font-family="DM Serif" font-size="40" fill="#ffff00">WELCOME 2 RAFI'S CAFE!!! BEST CAFE IN TOWN!!!</text>
   <text x="300" y="190" font-family="Anton" font-size="96" fill="${rainbow}" stroke="#000" stroke-width="3" text-anchor="middle" transform="rotate(${f2(Math.sin(a * 8) * 3)} 300 160)">RAFI'S CAFE</text>
   <g transform="translate(300 380) rotate(${f2(a * 220)})"><ellipse cx="0" cy="0" rx="90" ry="90" fill="#fff" stroke="#000" stroke-width="5"/><path d="M-50 -20 L50 -20 L40 50 L-40 50Z" fill="#7b4b2a"/><path d="M50 -5 q30 10 0 35" stroke="#7b4b2a" stroke-width="10" fill="none"/><text x="0" y="-36" font-size="36" text-anchor="middle">~~</text></g>
   <g transform="translate(300 560) rotate(-8)"><rect x="-360" y="-40" width="720" height="80" fill="#ffd400"/>${Array.from({ length: 16 }, (_, i) => `<path d="M${-360 + i * 50} -40 l30 0 l-40 80 l-30 0Z" fill="#111"/>`).join('')}<rect x="-230" y="-30" width="460" height="60" fill="#ffd400"/><text x="0" y="18" font-family="Anton" font-size="50" text-anchor="middle" fill="#111">UNDER CONSTRUCTION</text></g>
   <text x="300" y="700" font-family="DM Serif" font-size="44" fill="#000080" text-anchor="middle" text-decoration="underline">HOME | MENU | GUESTBOOK</text>
   <rect x="170" y="740" width="260" height="70" fill="#c0c0c0" stroke="#000" stroke-width="4"/><text x="300" y="790" font-family="DM Serif" font-size="44" text-anchor="middle">CLICK HERE!!</text>
   <text x="300" y="900" font-family="DM Serif" font-size="34" fill="#000" text-anchor="middle">You are visitor no.</text>
   <rect x="180" y="920" width="240" height="70" fill="#000"/><text x="300" y="975" font-family="Anton" font-size="56" fill="#39ff14" text-anchor="middle" letter-spacing="6">000003</text>
   <text x="300" y="1060" font-family="DM Serif" font-size="28" fill="#222" text-anchor="middle">Best viewed in Internet Explorer 6</text>
   <text x="300" y="1110" font-family="DM Serif" font-size="28" fill="#222" text-anchor="middle">© 2014 made by Zaid</text>`;
}
function goodSite(t, t0, tapAt) {
  const a = t - t0;
  const ok = t > tapAt + .2 ? sp(t, tapAt + .2, .35) : 0;
  return `<rect width="${SW}" height="${SH}" fill="#f6f1ea"/>
   <rect width="${SW}" height="90" fill="#f6f1ea"/><text x="40" y="60" font-family="DM Serif" font-size="40" fill="#1f2b24">Bloom</text><text x="560" y="58" font-family="Inter" font-weight="600" font-size="24" fill="#1f2b24" text-anchor="end">Menu   Visit</text>
   <rect x="30" y="110" width="540" height="560" rx="28" fill="${lin([[0, '#c98b5a'], [1, '#5e3a24']])}"/>
   <circle cx="300" cy="390" r="190" fill="#f4eadf"/><circle cx="300" cy="390" r="160" fill="#c58a55"/>
   <path d="M300 290 q-60 40 0 120 q60 -80 0 -120Z M300 330 q-30 30 0 60 q30 -30 0 -60Z" fill="#f4eadf" opacity=".9"/>
   <path d="M300 420 q-80 20 -70 80 q70 -10 70 -80Z M300 420 q80 20 70 80 q-70 -10 -70 -80Z" fill="#f4eadf" opacity=".85"/>
   <text x="40" y="760" font-family="DM Serif" font-size="58" fill="#1f2b24">Coffee, ready</text><text x="40" y="826" font-family="DM Serif" font-size="58" fill="#1f2b24">before you arrive.</text>
   <rect x="40" y="890" width="520" height="110" rx="55" fill="${ok ? '#2f7d4f' : '#1f2b24'}"/>
   <text x="300" y="960" font-family="Inter" font-weight="800" font-size="40" fill="#fff" text-anchor="middle">${ok > 0 ? 'Ordered  ✓' : 'Order ahead'}</text>
   ${ok > 0 ? `<g transform="translate(300 1090) scale(${f2(ok)})"><rect x="-260" y="-56" width="520" height="112" rx="28" fill="#2f7d4f"/><text x="0" y="14" font-family="Inter" font-weight="800" font-size="34" fill="#fff" text-anchor="middle">Ready in 6 min</text></g>` : ''}`;
}
function loadingScreen(t, t0) {
  const a = t - t0, pc = Math.min(9, Math.floor(2 + a * 2.2));
  return `<rect width="${SW}" height="${SH}" fill="#ffffff"/>
   <g transform="translate(300 520) rotate(${f2(a * 300)})">${Array.from({ length: 10 }, (_, i) => `<rect x="-9" y="-90" width="18" height="44" rx="9" fill="#555" opacity="${f2((i + 1) / 10)}" transform="rotate(${i * 36})"/>`).join('')}</g>
   <text x="300" y="700" font-family="Inter" font-weight="600" font-size="40" fill="#444" text-anchor="middle">Loading${'.'.repeat(1 + Math.floor(a * 3) % 3)}</text>
   <rect x="100" y="760" width="400" height="24" rx="12" fill="#e6e6e6"/><rect x="100" y="760" width="${f2(400 * pc / 100)}" height="24" rx="12" fill="#2b7cff"/>
   <text x="300" y="840" font-family="Inter" font-weight="600" font-size="32" fill="#888" text-anchor="middle">${pc}%</text>`;
}
function browserBar(url, col = '#f1f1f1') {
  return `<rect width="${SW}" height="96" fill="${col}"/><rect x="24" y="22" width="${SW - 48}" height="56" rx="28" fill="#fff" stroke="#ddd" stroke-width="2"/>
   <text x="${SW / 2}" y="60" font-family="Inter" font-weight="600" font-size="24" fill="#555" text-anchor="middle">${esc(url)}</text>`;
}
function tap(x, y, t, at) { const k = seg(t, at, at + .45); if (k <= 0 || k >= 1) return ''; return `<circle cx="${x}" cy="${y}" r="${f2(30 + 70 * k)}" fill="none" stroke="#2b7cff" stroke-width="${f2(10 * (1 - k))}" opacity="${f2(1 - k)}"/><circle cx="${x}" cy="${y}" r="26" fill="#2b7cff" opacity="${f2(.5 * (1 - k))}"/>`; }

// phone screen content for the close-up
function screenContent(t) {
  const t7 = S('l7') - .2, t8 = S('l8') + .25, t9 = S('l9') - .1, tap8 = S('l8') + .35, tapOrder = S('l10') + .3;
  if (t < t7) return `<g transform="translate(0 96)">${loadingScreen(t, T_C)}</g>${browserBar('rafiscafe-best-cafe-2014.blogspot...')}`;
  const swipe = E.io(seg(t, t9, t9 + .45));
  let s = `<g transform="translate(${f2(-SW * swipe)} 0)"><g transform="translate(0 96)">${badSite(t, t7)}</g>${browserBar('rafiscafe-best-cafe-2014.blogspot...')}`;
  // pdf download sheet
  if (t > tap8) {
    const k = E.out(seg(t, tap8 + .1, tap8 + .45)), pc = Math.min(2, Math.floor((t - tap8) * 1.5) + 1);
    s += `<g transform="translate(0 ${f2(SH + 100 - 520 * k)})"><rect width="${SW}" height="600" rx="36" fill="#fff"/><rect x="250" y="16" width="100" height="10" rx="5" fill="#ccc"/>
      <rect x="40" y="70" width="90" height="116" rx="10" fill="#e5322d"/><text x="85" y="142" font-family="Inter" font-weight="800" font-size="30" fill="#fff" text-anchor="middle">PDF</text>
      <text x="155" y="112" font-family="Inter" font-weight="800" font-size="32" fill="#111">menu_FINAL_v3 (2).pdf</text>
      <text x="155" y="160" font-family="Inter" font-weight="600" font-size="28" fill="#777">48.2 MB · about 2 hours left</text>
      <rect x="40" y="230" width="520" height="22" rx="11" fill="#eee"/><rect x="40" y="230" width="${f2(520 * pc / 100 + 6)}" height="22" rx="11" fill="#e5322d"/>
      <text x="300" y="300" font-family="Inter" font-weight="600" font-size="28" fill="#999" text-anchor="middle">${pc}%</text></g>`;
  }
  s += tap(300, 96 + 690, t, tap8 - .15) + '</g>';
  if (t > t9) s += `<g transform="translate(${f2(SW * (1 - swipe))} 0)"><g transform="translate(0 96)">${goodSite(t, t9, tapOrder)}</g>${browserBar('bloomcoffee.com', '#f6f1ea')}${tap(300, 96 + 945, t, tapOrder)}</g>`;
  return s;
}
function musicNotes(t, t0, t1, x, y) {
  if (t < t0 || t > t1) return '';
  return Array.from({ length: 8 }, (_, i) => { const a = ((t - t0) * .9 + i / 8) % 1; return `<text x="${f2(x + Math.sin(i * 2.3) * 220 * a + (i % 2 ? 1 : -1) * 60)}" y="${f2(y - a * 500)}" font-size="${60 + (i % 3) * 18}" fill="${['#ff4fd8', '#ffe600', '#39ff14', '#2bd9ff'][i % 4]}" stroke="#111" stroke-width="3" opacity="${f2(Math.sin(a * Math.PI))}" font-family="DM Serif">${i % 2 ? '♪' : '♫'}</text>`; }).join('');
}

// foreground depth-of-field layer (parallax)
function cafeFG(t, px = 0, dim = 0) {
  const b = blurF(9);
  return `<g transform="translate(${f2(-px * .35)} 0)" filter="${b}" opacity="${f2(1 - dim * .3)}">
   <path d="M1080 -20 q-140 60 -190 190 q120 -40 190 -60Z M1080 120 q-120 40 -150 150 q90 -20 150 -40Z" fill="#2f6b45"/></g>
   ${Array.from({ length: 6 }, (_, i) => `<circle cx="${f2((i * 210 + t * 12 - px * .5) % 1100)}" cy="${f2(400 + (i * 290) % 1200)}" r="${18 + i * 4}" fill="#ffe2b0" opacity="${f2(.08 * (1 - dim))}" filter="${blurF(6)}"/>`).join('')}`;
}
// ---------- helpers ----------
function camT(x, y, z, rot = 0) { return `translate(540 960) rotate(${f2(rot)}) scale(${f2(z)}) translate(${f2(-x)} ${f2(-y)})`; }
function shake(t, at, amt = 18, dur = .35) { const k = seg(t, at, at + dur); if (k <= 0 || k >= 1) return [0, 0]; const d = amt * (1 - k); return [Math.sin(t * 90) * d, Math.cos(t * 77) * d]; }
const blinkR = t => blinkAt(t, 0), blinkZ = t => blinkAt(t, 1.3), blinkM = t => blinkAt(t, 2.1);
const capY = t => (t >= T_C && t < T_D) ? 1610 : 1500;

function laptop(x, y, w, t, content) {
  if (w < 40) return '';
  const h = w * .64;
  return `<g transform="translate(${f2(x)} ${f2(y)})"><rect x="${f2(-w / 2)}" y="${f2(-h)}" width="${f2(w)}" height="${f2(h)}" rx="18" fill="#2b2d33"/>
   <g transform="translate(${f2(-w / 2 + 14)} ${f2(-h + 14)})"><svg width="${f2(w - 28)}" height="${f2(h - 28)}" viewBox="0 0 ${SW} ${f2(SW * (h - 28) / (w - 28))}" preserveAspectRatio="xMidYMin slice">${content}</svg></g>
   <path d="M${f2(-w / 2 - 30)} 0 L${f2(w / 2 + 30)} 0 L${f2(w / 2 + 10)} 26 L${f2(-w / 2 - 10)} 26Z" fill="#a9adb6"/></g>`;
}

// ---------- shots ----------
function shotA(t) {   // café, proud uncle with laptop
  const z = 1 + .06 * E.io(seg(t, 0, S('l3'))) + .22 * E.io(seg(t, S('l3'), T_B));
  const cx = 540 + 120 * E.io(seg(t, S('l3'), T_B)), cy = 1050 - 80 * E.io(seg(t, S('l3'), T_B));
  const r = env('rafi', t), zt = env('zaid', t);
  const pop = sp(t, .05, .45);
  const lapProp = () => laptop(0, -470, 420 * pop, t, `<g transform="translate(0 0)">${badSite(t, 0)}</g>`);
  return `<g transform="${camT(cx, cy, z)}">${cafe(t)}
    ${zaid({ x: 830, y: 1780, s: .78, t, talk: zt, mood: t > S('l2') - .1 && t < S('l3') ? 'smug' : 'neutral', blink: blinkZ(t), look: [-.2, .9], headRot: 6, armL: [-18, 150], armR: [18, -150],
      prop: () => phoneProp(0, -640, 90, 160, 0, '#6c4cf5', .7) })}
    ${rafi({ x: 320, y: 1800, s: .84, t, talk: r, mood: 'happy', blink: blinkR(t), look: [.15, 0], headRot: -3, armL: [-32, 128], armR: [32, -128], prop: lapProp })}
    ${''}
  </g>${cafeFG(t, cx - 540)}<g>
    ${t > S('l1') + 1.2 && t < S('l2') + .8 ? sticker('FOR FREE', 330, 820, sp(t, S('l1') + 1.25, .35), { rot: -6, size: 60 }) : ''}
  </g>
  ${t > S('l3') + 1.0 ? billSticker(t, S('l3') + 1.0) : ''}`;
}
function billSticker(t, at) {
  const k = sp(t, at, .45);
  return `<g transform="translate(540 330) rotate(-4) scale(${f2(k)})"><rect x="-330" y="-62" width="660" height="124" rx="30" fill="#ffd84d" stroke="#0d0a12" stroke-width="7"/>
   <g transform="translate(-260 0)"><path d="M-30 -42 L30 -42 L30 42 L20 32 L10 42 L0 32 L-10 42 L-20 32 L-30 42Z" fill="#fff" stroke="#0d0a12" stroke-width="5"/><path d="M-16 -20 L16 -20 M-16 -2 L16 -2 M-16 16 L6 16" stroke="#0d0a12" stroke-width="5"/></g>
   <text x="40" y="20" font-family="Archivo Black" font-size="54" fill="#0d0a12" text-anchor="middle">WAIT FOR THE BILL</text></g>`;
}
function shotB(t) {   // living room
  const a = t - T_B;
  const zIn = E.in(seg(t, T_C - .35, T_C));
  const z = 1.0 + .05 * seg(t, T_B, T_C) + 5 * zIn;
  const cx = lerp(540, 540, zIn), cy = lerp(1080, 1078, zIn);
  const m = env('maya', t);
  const typed = 'best coffee near me'.slice(0, Math.floor(seg(t, S('l5') - .1, En('l5')) * 19));
  const sk = sp(t, S('l5') - .2, .4);
  const res = sp(t, En('l5') + .05, .35);
  const card = sk > 0 ? `<g transform="translate(540 430) scale(${f2(sk)})">
     <rect x="-420" y="-120" width="840" height="${f2(240 + 190 * res)}" rx="40" fill="#fff" filter="${shadowF(14, 20, .4)}"/>
     <rect x="-380" y="-80" width="760" height="100" rx="50" fill="#f1f3f4"/><circle cx="-320" cy="-30" r="20" fill="none" stroke="#5f6368" stroke-width="6"/><path d="M-306 -16 l18 18" stroke="#5f6368" stroke-width="6"/>
     <text x="-270" y="-14" font-family="Inter" font-weight="600" font-size="42" fill="#202124">${esc(typed)}${Math.floor(t * 3) % 2 ? '|' : ''}</text>
     ${res > 0 ? `<g opacity="${f2(res)}"><text x="-380" y="110" font-family="Inter" font-weight="800" font-size="48" fill="#1a0dab">Rafi's Café</text>
       <text x="-380" y="170" font-family="Inter" font-weight="600" font-size="36" fill="#e37400">★★★★★ <tspan fill="#5f6368">4.8 · 2 min away · open now</tspan></text>
       <text x="-380" y="222" font-family="Inter" font-weight="400" font-size="32" fill="#5f6368">rafiscafe-best-cafe-2014.blogspot...</text></g>` : ''}
     ${tap(-200, 100, t, En('l5') + .3)}</g>` : '';
  return `<g transform="${camT(cx, cy, z)}" ${zIn > .3 ? `filter="${blurF(14 * zIn, 4 * zIn)}"` : ''}>${livingRoom(t)}
     ${maya({ x: 540, y: 1500, s: .92, t, talk: m, mood: t > S('l5') ? 'neutral' : 'happy', blink: blinkM(t), look: [0, .7], headRot: 2,
       prop: () => phoneProp(0, -330, 110, 190, 0, '#dfefff', 1) })}
  </g>${card}
  ${t > S('l4') + .2 && t < S('l5') ? sticker('MAYA. WANTS COFFEE.', 540, 300, sp(t, S('l4') + .25, .4), { bg: '#fff', rot: 3, size: 50 }) : ''}`;
}
function shotC(t) {   // phone close-up
  const k = E.out(seg(t, T_C, T_C + .35));
  const z = lerp(1.35, 1, k), sway = noise(t, .6) * 6;
  const pw = 640, ph = 1280, px = 540, py = 860;
  const [sx, sy] = shake(t, S('l7') - .2, 22, .4);
  const s9 = shake(t, S('l9'), 10, .25);
  const sc = pw / SW * .94;
  const scr = clip(`<rect x="0" y="0" width="${SW}" height="${SH * 1.0}" rx="40"/>`);
  const reactK = sp(t, T_C + .4, .4);
  const mm = env('maya', t);
  const mood = t < S('l7') - .2 ? 'annoyed' : t < S('l8') ? 'shock' : t < S('l9') + .5 ? 'annoyed' : 'happy';
  const react = `<g transform="translate(880 1360) scale(${f2(reactK)})"><circle r="150" fill="#3c2c55" stroke="#fff" stroke-width="10"/>
     <g clip-path="${clip('<circle r="140"/>')}">${maya({ x: 0, y: 575, s: .95, t, talk: mm, mood, blink: blinkM(t), look: [-.3, .2] })}</g>
     <rect x="-90" y="120" width="180" height="56" rx="28" fill="#e84a5f"/><text x="0" y="160" font-family="Archivo Black" font-size="32" fill="#fff" text-anchor="middle">MAYA</text></g>`;
  return `<rect width="1080" height="1920" fill="${lin([[0, '#2a2350'], [1, '#43305e']])}"/>
   ${Array.from({ length: 9 }, (_, i) => `<circle cx="${(i * 233) % 1080}" cy="${(i * 397) % 1920}" r="${70 + (i % 3) * 40}" fill="${['#ffc57a', '#6c4cf5', '#2f8a86'][i % 3]}" opacity=".18" filter="${blurF(30)}"/>`).join('')}
   <g transform="translate(${f2(px + sx + s9[0])} ${f2(py + sy + sway)}) scale(${f2(z)}) rotate(${f2(sway * .2)})">
    <rect x="${-pw / 2 - 16}" y="${-ph / 2 - 16}" width="${pw + 32}" height="${ph + 32}" rx="86" fill="#0e0e14" filter="${shadowF(30, 40, .55)}"/>
    <rect x="${-pw / 2 - 16}" y="${-ph / 2 - 16}" width="${pw + 32}" height="${ph + 32}" rx="86" fill="none" stroke="#3a3a48" stroke-width="5"/>
    <g transform="translate(${f2(-SW * sc / 2)} ${f2(-ph / 2 + 30)}) scale(${f2(sc)})"><g clip-path="${scr}">${screenContent(t)}</g></g>
    <rect x="-70" y="${-ph / 2 + 6}" width="140" height="34" rx="17" fill="#0e0e14"/>
   </g>
   <path d="M${px + 250} ${py + 700} q60 -260 40 -520 q-4 -40 34 -44 q40 0 44 50 l20 560Z" fill="#a8714f"/>
   <path d="M${px - 330} ${py + 520} q-10 -100 30 -140 q30 -20 46 20 l10 200Z" fill="#a8714f"/>
   ${musicNotes(t, S('l7') - .2, S('l9') - .1, 540, 300)}
   ${react}
   ${t > S('l10') ? stopwatch(t, S('l10')) : ''}`;
}
function stopwatch(t, at) {
  const k = sp(t, at, .4), a = Math.min(10, (t - at) * 6);
  return `<g transform="translate(220 470) scale(${f2(k)}) rotate(-6)"><circle r="120" fill="#fff" stroke="#0d0a12" stroke-width="10"/><rect x="-22" y="-160" width="44" height="34" rx="8" fill="#0d0a12"/>
   <path d="M0 0 L${f2(Math.sin(a / 10 * 6.28) * 90)} ${f2(-Math.cos(a / 10 * 6.28) * 90)}" stroke="#e84a5f" stroke-width="12" stroke-linecap="round"/>
   <text x="0" y="70" font-family="Archivo Black" font-size="44" text-anchor="middle" fill="#0d0a12">0:${String(Math.floor(a)).padStart(2, '0')}</text></g>`;
}
function invoice(t, at) {
  const k = E.out(seg(t, at, at + .6)), hh = 640 * k;
  return `<g transform="translate(330 600) scale(.82) rotate(${f2(-6 + 3 * k)})"><g clip-path="${clip(`<rect x="-300" y="-330" width="600" height="${f2(hh + 20)}"/>`)}">
   <path d="M-280 -320 L280 -320 L280 300 ${Array.from({ length: 14 }, (_, i) => `L${280 - (i + .5) * 40} 320 L${280 - (i + 1) * 40} 300`).join(' ')}Z" fill="#fffdf6" filter="${shadowF(16, 18, .4)}"/>
   <text x="0" y="-240" font-family="Archivo Black" font-size="58" text-anchor="middle" fill="#0d0a12">INVOICE</text>
   <text x="0" y="-190" font-family="Inter" font-weight="600" font-size="28" text-anchor="middle" fill="#777">from: your nephew</text>
   ${[['Fix website', '500'], ['Family discount', '0'], ['Emotional damage', 'free']].map(([a, b], i) => `<text x="-240" y="${-90 + i * 70}" font-family="Inter" font-weight="600" font-size="36" fill="#222">${a}</text><text x="240" y="${-90 + i * 70}" font-family="Inter" font-weight="800" font-size="36" fill="#222" text-anchor="end">${b}</text>`).join('')}
   <line x1="-240" y1="140" x2="240" y2="140" stroke="#222" stroke-width="4" stroke-dasharray="12 10"/>
   <text x="-240" y="215" font-family="Archivo Black" font-size="50" fill="#0d0a12">TOTAL</text><text x="240" y="215" font-family="Archivo Black" font-size="58" fill="#e84a5f" text-anchor="end">500</text>
   </g></g>`;
}
function shotE(t) {   // empty café, l11..l17
  const dim = 1 - .55 * E.io(seg(t, S('l12'), S('l12') + .8));
  const r = env('rafi', t), zt = env('zaid', t);
  const t14 = S('l14'), t15 = S('l15'), t16 = S('l16'), t17 = S('l17');
  let z = 1.08, cx = 540, cy = 1080;
  if (t < S('l12')) { z = 1.25 - .1 * seg(t, T_D, S('l12')); }
  if (t > t14 - .2 && t < t15 - .1) { const k = E.io(seg(t, t14 - .2, t14 + .3)); z = lerp(1.08, 1.32, k); cx = lerp(540, 380, k); cy = lerp(1080, 1110, k); }
  if (t >= t15 - .1) { const k = E.io(seg(t, t15 - .1, t15 + .25)); z = lerp(1.32, 1.12, k); cx = lerp(380, 600, k); cy = lerp(1110, 1040, k); }
  const crash = E.out(seg(t, En('l17') - .05, En('l17') + .2));
  if (crash > 0) { z = lerp(z, 2.6, crash); cx = lerp(cx, 330, crash); cy = lerp(cy, 980, crash); }
  const [sx, sy] = shake(t, En('l17') - .05, 26, .45);
  const rMood = t < t14 ? 'sad' : t < t15 + .2 ? 'happy' : t < t16 ? 'sad' : t < t17 + 1.0 ? 'annoyed' : 'shock';
  const rLook = t < t14 ? [Math.sin(t * 2.2) * .9, 0] : t < t16 ? [.3, .2] : [.9, 0];
  const lapOn = t > t14 - .1 && t < t16 + .2;
  const pointing = t > t16 + .1 && t < En('l17') - .1;
  const rafiArms = pointing ? { armL: [-18, 20], armR: [100, 12] } : lapOn ? { armL: [-32, 128], armR: [32, -128] } : { armL: [-20, 60 + Math.sin(t * 6) * 10], armR: [22, -20] };
  const lapProp = lapOn ? () => laptop(0, -440, 480 * sp(t, t14 - .1, .35), t, visitors(t, t14)) : null;
  const zMood = t > t17 - .1 ? 'smug' : 'neutral';
  const glasses = E.out(seg(t, t17 + .05, t17 + .5));
  const tumble = t < S('l12') + 1 ? `<g transform="translate(${f2(-200 + (t - T_D) * 700)} 1640) rotate(${f2((t - T_D) * 500)})">${Array.from({ length: 9 }, (_, i) => `<circle cx="0" cy="0" r="${70 - i * 6}" fill="none" stroke="#9b7a4a" stroke-width="6" stroke-dasharray="40 26" transform="rotate(${i * 40})"/>`).join('')}</g>` : '';
  const dust = Array.from({ length: 24 }, (_, i) => `<circle cx="${f2((i * 151 + t * 20) % 1080)}" cy="${f2((i * 263 + Math.sin(t + i) * 30) % 1500 + 200)}" r="${3 + i % 3}" fill="#fff" opacity=".25"/>`).join('');
  return `<g transform="translate(${f2(sx)} ${f2(sy)})"><g transform="${camT(cx, cy, z)}">${cafe(t, dim)}${dust}
    ${zaid({ x: 830, y: 1780, s: .78, t, talk: zt, mood: zMood, blink: blinkZ(t), look: t > t15 - .1 && t < t16 ? [-.8, 0] : [-.2, .9], headRot: t > t15 - .1 && t < t16 ? -4 : 6, glasses,
      armL: [-18, 150], armR: t > t15 - .1 && t < t15 + 1 ? [-150, -10] : [18, -150], prop: () => phoneProp(0, -640, 90, 160, 0, '#6c4cf5', .7) })}
    ${rafi({ x: 320, y: 1800, s: .84, t, talk: r, mood: rMood, blink: rMood === 'shock' ? 0 : blinkR(t), look: rLook, headRot: rMood === 'shock' ? 0 : -3, ...rafiArms, prop: lapProp })}
    ${tumble}
  </g>${cafeFG(t, cx - 540, 1 - dim)}</g>
  ${t > t15 + .1 && t < t16 ? sticker('2 OF THEM = ZAID', 540, 340, sp(t, t15 + .1, .35), { bg: '#e84a5f', fg: '#fff', rot: 4 }) : ''}
  ${t > t17 + .3 && t < T_F ? invoice(t, t17 + .3) : ''}
  ${t < S('l12') + .1 ? titleCard(t, T_D + .05, 'NOW THE', 'PAINFUL PART') : ''}`;
}
function visitors(t, at) {
  const k = seg(t, at + .2, at + 1.2);
  const conf = Array.from({ length: 26 }, (_, i) => { const a = clamp((t - at - .3) * 1.4); return `<rect x="${f2(300 + Math.cos(i) * 260 * a)}" y="${f2(250 - Math.sin(i * 1.7) * 180 * a + 260 * a * a)}" width="16" height="24" fill="${['#ffd84d', '#e84a5f', '#2bd9ff', '#7c5cff'][i % 4]}" transform="rotate(${i * 40 + t * 400} ${f2(300 + Math.cos(i) * 260 * a)} ${f2(250 - Math.sin(i * 1.7) * 180 * a + 260 * a * a)})"/>`; }).join('');
  return `<rect width="${SW}" height="400" fill="#101828"/><text x="300" y="90" font-family="Archivo Black" font-size="42" fill="#ffffff" text-anchor="middle">VISITORS THIS MONTH</text>
   <text x="300" y="290" font-family="Archivo Black" font-size="190" fill="#39ff14" text-anchor="middle">${Math.round(3 * E.out(k))}</text>${t > at + .3 ? conf : ''}`;
}
function titleCard(t, at, a, b) {
  const k1 = sp(t, at, .3), k2 = sp(t, at + .25, .3);
  return `<rect width="1080" height="1920" fill="#0d0a12" opacity="${f2(.55 * clamp((t - at) * 4))}"/>
   <text x="540" y="860" font-family="Archivo Black" font-size="96" fill="#fff" text-anchor="middle" transform="translate(540 830) scale(${f2(k1)}) translate(-540 -830)">${a}</text>
   <text x="540" y="1000" font-family="Archivo Black" font-size="118" fill="#e84a5f" text-anchor="middle" stroke="#0d0a12" stroke-width="10" paint-order="stroke" transform="translate(540 960) scale(${f2(k2)}) rotate(-3) translate(-540 -960)">${b}</text>`;
}
function shotF(t) {   // verdict freeze
  const a = t - T_F;
  const z = 2.6 + .25 * a;
  const k1 = sp(t, S('l18') + .05, .3), k2 = sp(t, S('l18') + 1.05, .3);
  return `<g filter="url(#gray)"><g transform="${camT(330, 980, z)}">${cafe(t, .45)}
    ${rafi({ x: 320, y: 1800, s: .84, t: T_F, talk: 0, mood: 'shock', blink: 0, look: [.9, 0], armL: [-18, 20], armR: [100, 12] })}</g></g>
   <rect width="1080" height="1920" fill="#5a0d1a" opacity=".35" style="mix-blend-mode:multiply"/>
   <g transform="translate(540 600) rotate(-5) scale(${f2(k1)})"><rect x="-430" y="-80" width="860" height="160" rx="16" fill="#fff" stroke="#0d0a12" stroke-width="8"/><text x="0" y="36" font-family="Archivo Black" font-size="92" text-anchor="middle" fill="#0d0a12">FREE WEBSITE.</text></g>
   <g transform="translate(540 1250) rotate(3) scale(${f2(k2)})"><rect x="-460" y="-120" width="920" height="240" rx="16" fill="#e84a5f" stroke="#0d0a12" stroke-width="8"/><text x="0" y="-12" font-family="Archivo Black" font-size="80" text-anchor="middle" fill="#fff">PAID FOR IN</text><text x="0" y="78" font-family="Archivo Black" font-size="80" text-anchor="middle" fill="#fff">CUSTOMERS.</text></g>`;
}
// ---------- ending ----------
const DEMOS = { coffee: { dir: '/home/claude/cap/coffee', n: 150 }, resto: { dir: '/home/claude/cap/resto', n: 129 }, car: { dir: '/home/claude/cap/car', n: 93 }, perfume: { dir: '/home/claude/cap/perfume', n: 60 } };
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
  const a = t - T_G, t20 = S('l20');
  const stage = `<rect width="1080" height="1920" fill="${rad([[0, '#2a1458'], [.6, '#120a24'], [1, '#07050d']], .5, .42, .75)}"/>
   ${Array.from({ length: 40 }, (_, i) => `<circle cx="${f2((i * 197 + a * 30 * (i % 3 + 1)) % 1080)}" cy="${f2((i * 331 - a * 40 * (1 + i % 2)) % 1920 + (i * 331 - a * 40 * (1 + i % 2) < 0 ? 1920 : 0))}" r="${1.5 + (i % 4)}" fill="#d9c8ff" opacity="${f2(.25 + .35 * Math.abs(Math.sin(i + a)))}"/>`).join('')}
   <ellipse cx="540" cy="1500" rx="520" ry="80" fill="#8b4cff" opacity=".25" filter="${blurF(40)}"/>`;
  const flash = 1 - seg(t, T_G, T_G + .3);
  const k0 = E.out(seg(t, T_G + .05, T_G + .7));
  const spread = E.io(seg(t, t20 - .1, t20 + .6));
  const endK = sp(t, En('l20') - 1.4, .45);
  const cw = lerp(500, 390, spread), cy = lerp(lerp(1500, 860, k0), 830, spread);
  const head1 = sp(t, T_G + .2, .4);
  let s = stage;
  s += `<g opacity="${f2(head1)}"><text x="540" y="215" font-family="Inter" font-weight="800" font-size="38" fill="#b48cff" text-anchor="middle" letter-spacing="8">REAL WEBSITES</text>
        <text x="540" y="300" font-family="DM Serif" font-size="80" fill="#fff" text-anchor="middle">Built by Ayinhet</text></g>`;
  if (spread > 0) {
    s += phoneMock(lerp(540, 205, spread), lerp(860, 900, spread) + Math.sin(t * 2.2) * 10, 300, lerp(0, -9, spread) + Math.sin(t * 1.7) * 1.5, demoFrame('resto', t - t20 + .3, 1.2), { op: spread, label: spread > .6 ? '3D menu' : '' });
    s += phoneMock(lerp(540, 875, spread), lerp(860, 900, spread) + Math.sin(t * 2.2 + 2) * 10, 300, lerp(0, 9, spread) + Math.sin(t * 1.7 + 1) * 1.5, demoFrame('perfume', t - t20 + .3, .9), { op: spread, label: spread > .6 ? 'Perfume brand' : '' });
  }
  s += phoneMock(540, cy, cw, 0, demoFrame('coffee', a * 1.15, 1), { label: spread > .6 ? 'Café' : '' });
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
  if (t < T_B) s = shotA(t);
  else if (t < T_C) s = shotB(t);
  else if (t < T_D) s = shotC(t);
  else if (t < T_F) s = shotE(t);
  else if (t < T_G) s = shotF(t);
  else s = shotG(t);
  if (t < T_F && !(t >= T_C && t < T_D)) s = `<g transform="translate(${f2(noise(t, .7) * 5)} ${f2(noise(t + 9, .6) * 5)})">${s}</g>`;
  // whip transitions
  const whip = (at, d = .22) => { const k = seg(t, at - d, at + d); return k > 0 && k < 1 ? Math.sin(k * Math.PI) : 0; };
  const w1 = Math.max(whip(T_B), whip(T_D));
  if (w1 > 0) s = `<g filter="${blurF(60 * w1, 2)}" transform="translate(${f2(-200 * w1)} 0)">${s}</g>`;
  DEFS.push(`<filter id="gray"><feColorMatrix type="saturate" values="0.15"/></filter>`);
  const sp_ = speaking(t);
  let cap = '';
  if (sp_ && t < T_F) cap = caption(sp_.words, t, capY(t), { accent: ['free', 'bill', 'end', 'singing', 'nope', 'gone', 'painful', 'three', 'me', 'discount', 'hundred', 'customers'], accentCol: sp_.who === 'narr' ? '#b48cff' : '#ffd84d' });
  if (sp_ && t >= T_G && sp_.id !== 'l20') cap = caption(sp_.words, t, 1640, { size: 70, accentCol: '#b48cff', accent: ['real'] });
  return s + cap + (t < T_G ? pill(t) : '');
}
