// Menu: he asks for the menu -> a photo with a thumb, "check our highlights" (2021), a 4-minute voice note... he ate next door
const T_B = S('l3') - .25;   // phone: photo, highlights
const T_C = S('l7') - .25;   // voice note
const T_D = S('l9') - .2;    // next door, full
const T_F = En('l9') + .3;   // verdict
const T_G = S('l10') + .9;   // ending
const OMAR = o => person({ body: 'slim', skin: '#b97a55', top: '#3e6fd8', topD: '#2f58b3', hair: 'quiff', hairC: '#1d120c', beard: true, legs: '#2d3346', seed: 2, ...o });
const bO = t => blinkAt(t, 1.4);

function menuPhoto(t) {   // blurry laminated menu, glare, a huge thumb (400x430)
  return `<rect width="400" height="430" fill="#6b4a32"/>
   <g filter="${blurF(4)}" transform="rotate(-8 200 215)"><rect x="40" y="20" width="330" height="420" fill="#f3ead4"/>
    <text x="205" y="80" font-family="DM Serif" font-size="40" fill="#5a2a14" text-anchor="middle">MENU</text>
    ${Array.from({ length: 9 }, (_, i) => `<rect x="70" y="${110 + i * 34}" width="${150 + (i * 37) % 80}" height="12" fill="#8a6a50"/><rect x="300" y="${110 + i * 34}" width="40" height="12" fill="#8a6a50"/>`).join('')}</g>
   <ellipse cx="250" cy="170" rx="150" ry="70" fill="#fff" opacity=".85" filter="${blurF(18)}"/>
   <g transform="translate(320 330) rotate(-25)"><ellipse cx="0" cy="0" rx="110" ry="150" fill="#d99a76"/><ellipse cx="-10" cy="-70" rx="70" ry="60" fill="#f0c3a8" opacity=".8"/><path d="M-60 -110 Q-10 -140 40 -110" stroke="#b97a55" stroke-width="6" fill="none"/></g>`;
}
function hlScreen(t, at) {  // profile with old highlights
  const tapK = t > at + .5;
  const hl = (x, label, col) => `<g transform="translate(${x} 470)"><circle r="62" fill="none" stroke="#ccc" stroke-width="5"/><circle r="54" fill="${col}"/><text y="${100}" font-family="Inter" font-weight="600" font-size="22" fill="#111" text-anchor="middle">${label}</text></g>`;
  return `<rect width="600" height="1200" fill="#fff"/>
   <text x="300" y="90" font-family="Inter" font-weight="800" font-size="32" fill="#111" text-anchor="middle">spicegarden.dxb</text>
   <circle cx="110" cy="250" r="80" fill="#e8743b"/><text x="110" y="272" font-family="Archivo Black" font-size="60" fill="#fff" text-anchor="middle">S</text>
   ${[['48', 'posts', 260], ['1.2K', 'followers', 390], ['12', 'following', 520]].map(([n, l, x]) => `<text x="${x}" y="245" font-family="Inter" font-weight="800" font-size="34" fill="#111" text-anchor="middle">${n}</text><text x="${x}" y="282" font-family="Inter" font-weight="400" font-size="22" fill="#555" text-anchor="middle">${l}</text>`).join('')}
   <text x="40" y="380" font-family="Inter" font-weight="400" font-size="26" fill="#333">Best biryani in town! Menu in highlights</text>
   ${hl(100, 'MENU 2021', '#e8743b')}${hl(240, 'Eid 2021', '#7c5cff')}${hl(380, 'Ramadan 21', '#2fb3a4')}${hl(520, 'Opening!', '#ffd84d')}
   ${tap(100, 470, t, at + .3)}
   ${tapK ? `<rect width="600" height="1200" fill="#111"/><rect x="20" y="30" width="560" height="6" rx="3" fill="#555"/><rect x="20" y="30" width="${f2(560 * clamp((t - at - .5) / 3))}" height="6" rx="3" fill="#fff"/>
      <text x="40" y="90" font-family="Inter" font-weight="800" font-size="26" fill="#fff">spicegarden.dxb  <tspan fill="#aaa" font-weight="400">152w</tspan></text>
      <g transform="translate(0 200)">${menuPhoto(t).replace('<rect width="400" height="430" fill="#6b4a32"/>', '<rect width="600" height="700" fill="#6b4a32"/>')}</g>
      <text x="300" y="1060" font-family="Archivo Black" font-size="40" fill="#ffd84d" text-anchor="middle">PRICES MAY CHANGE</text>` : ''}`;
}
function shotA(t) {   // hungry on the couch
  const o = env('omar', t), z = 1.02 + .08 * seg(t, 0, T_B);
  const typed = 'Hi! Can I see your menu?'.slice(0, Math.floor(seg(t, S('l2'), En('l2')) * 24));
  const sk = sp(t, S('l2') - .1, .4);
  return `<g transform="${camT(540, 1080, z)}">${livingRoom(t)}
    ${OMAR({ x: 540, y: 1760, s: .78, t, talk: o, mood: t < S('l2') ? 'sad' : 'happy', blink: bO(t), look: [0, .5], headRot: 3, armL: [-30, 120], armR: [30, -120], prop: (A, B) => phoneProp((A.hx + B.hx) / 2, (A.hy + B.hy) / 2 - 40, 100, 175, 0, '#ffe6d6', 1) })}</g>
   ${banner('WAIT FOR WHAT THEY SENT', 600, sp(t, .15, .4) * (1 - seg(t, S('l2') - .4, S('l2') - .1)), { size: 58 })}
   ${sticker('HUNGRY', 760, 1150, sp(t, .8, .4) * (1 - seg(t, S('l2') - .4, S('l2') - .1)), { bg: '#e8743b', fg: '#fff', rot: 6 })}
   ${sk > 0 ? `<g transform="translate(540 430) scale(${f2(sk)})"><rect x="-430" y="-80" width="860" height="160" rx="40" fill="#fff" filter="${shadowF(14, 20, .4)}"/>
      <text x="-390" y="15" font-family="Inter" font-weight="600" font-size="44" fill="#202124">${esc(typed)}${Math.floor(t * 3) % 2 ? '|' : ''}</text></g>` : ''}`;
}
function shotB(t) {   // the "menu" photo, then highlights
  const k = E.out(seg(t, T_B, T_B + .35));
  const sw = E.io(seg(t, S('l5') + .1, S('l5') + .5));
  const dm = dmScreen(t, { name: 'Spice Garden', sub: 'Active 2h ago', col: '#e8743b', letter: 'S' }, [
    { at: 0, me: true, text: 'Hi! Can I see your menu?' }, { at: S('l3') + .2, me: false, img: menuPhoto(t) }, { at: S('l5') - .05, me: false, text: 'Check our highlights!' }]);
  const content = sw <= 0 ? dm : sw >= 1 ? hlScreen(t, S('l5') + .55) : `<g transform="translate(${f2(-600 * sw)} 0)">${dm}</g><g transform="translate(${f2(600 - 600 * sw)} 0)">${hlScreen(t, 99)}</g>`;
  const o = env('omar', t);
  const mood = t < S('l4') - .1 ? 'happy' : t < S('l6') - .1 ? 'nervous' : 'shock';
  const face = OMAR({ x: 0, y: 930, s: .85, t, talk: o, mood, blink: bO(t), look: [-.3, .1], noShadow: true });
  return `${blobBg(t, ['#e8743b', '#6c4cf5', '#ffd84d'])}
   ${bigPhone(t, content, { s: lerp(1.05, .9, k), y: 830 })}
   ${react(t, T_B + .25, face, 'OMAR', { col: '#3e6fd8' })}
   ${t > S('l4') && t < S('l5') - .1 ? sticker('A THUMB.', 540, 300, sp(t, S('l4') + .2, .35), { bg: '#ffd84d', rot: -4 }) : ''}
   ${t > S('l6') ? sticker('LAST UPDATED 2021', 540, 300, sp(t, S('l6') + .3, .35), { bg: '#e84a5f', fg: '#fff', rot: 3, size: 50 }) : ''}`;
}
function shotC(t) {   // 4 minute voice note
  const k = E.out(seg(t, T_C, T_C + .35));
  const vAt = S('l7') + .6;
  const lab = tt => { const el = Math.max(0, tt - vAt); const left = Math.max(0, 240 - el * 9); return `${Math.floor(left / 60)}:${String(Math.floor(left % 60)).padStart(2, '0')}`; };
  const dm = dmScreen(t, { name: 'Spice Garden', sub: 'Active now', col: '#e8743b', letter: 'S' }, [
    { at: 0, me: true, text: 'Can you just send the menu' }, { at: S('l7') - .1, me: false, text: 'Sure! Sending voice note' }, { at: vAt, me: false, voice: true, vdur: 240 / 9, vlabel: lab }]);
  const o = env('omar', t);
  const mood = t < S('l8') + 1.2 ? 'annoyed' : 'sad';
  const face = OMAR({ x: 0, y: 930, s: .85, t, talk: o, mood, blink: bO(t), look: [-.3, .1], noShadow: true, headRot: Math.sin(t * 1.5) * 6 });
  return `${blobBg(t, ['#e8743b', '#6c4cf5', '#ffd84d'])}
   ${bigPhone(t, dm, { s: lerp(1.0, .9, k), y: 830 })}
   ${react(t, T_C, face, 'OMAR', { col: '#3e6fd8' })}
   ${chip(t, S('l7') + .3, '4:00 VOICE NOTE', 680, 250, '#ff5d8f')}
   ${t > S('l8') + .8 ? sticker('ALSO CHICKEN', 540, 1230, sp(t, S('l8') + 1.4, .35), { bg: '#ffd84d', rot: 4 }) : ''}`;
}
function nextDoor(t) {
  return `${cafe(t)}<g transform="translate(540 560)"><rect x="-330" y="-80" width="660" height="200" rx="20" fill="#2a1a12"/><text x="0" y="50" font-family="DM Serif" font-size="70" fill="#ffd59a" text-anchor="middle">NEXT DOOR</text></g>`;
}
function plate(x, y, t) { return `<g transform="translate(${x} ${y})"><ellipse rx="190" ry="60" fill="#fff" stroke="#ddd" stroke-width="6"/><ellipse rx="130" ry="38" fill="#f1ede4"/><path d="M-60 -6 q20 -14 40 0 M10 4 q18 -10 34 2" stroke="#d6b36a" stroke-width="8" fill="none" stroke-linecap="round"/></g>`; }
function shotD(t) {   // at the place next door, already full
  const o = env('omar', t);
  const k = E.io(seg(t, T_D, T_D + .6)), z = lerp(1.35, 1.1, k);
  const pr = clamp((t - S('l7') - .6) * 9 / 240);
  const mini = `<g transform="translate(540 1740)"><rect x="-300" y="-55" width="600" height="110" rx="55" fill="#efefef" filter="${shadowF(8, 12, .3)}"/><circle cx="-245" cy="0" r="34" fill="#7c5cff"/>
    ${Array.from({ length: 22 }, (_, i) => { const a = 12 + Math.abs(Math.sin(i * 1.9 + 1)) * 30; return `<rect x="${-190 + i * 13}" y="${f2(-a / 2)}" width="7" height="${f2(a)}" rx="3" fill="${i / 22 < pr ? '#7c5cff' : '#b9b9c4'}"/>`; }).join('')}
    <text x="250" y="10" font-family="Inter" font-weight="800" font-size="28" fill="#555" text-anchor="end">3:21</text></g>`;
  return `<g transform="${camT(540, 1150, z)}">${nextDoor(t)}
    ${OMAR({ x: 540, y: 1780, s: .78, t, talk: o, mood: 'smug', blink: bO(t), look: [0, -.1], headRot: -4, })}
    <rect x="-100" y="1400" width="1280" height="70" rx="14" fill="#8a5a3c"/><rect x="-100" y="1460" width="1280" height="400" fill="#6b4630"/>${plate(540, 1405, t)}
    <ellipse cx="540" cy="1050" rx="210" ry="40" fill="#fff" opacity="0"/></g>
   ${mini}
   ${sticker('ALREADY ATE', 540, 1180, sp(t, S('l9') + .9, .35), { bg: '#2fbf71', fg: '#fff', rot: -3 })}`;
}
function shotF(t) {
  const bg = `<g transform="${camT(540, 1150, 1.1)}">${nextDoor(T_F)}${OMAR({ x: 540, y: 1780, s: .78, t: T_F, talk: 0, mood: 'smug', blink: 0, look: [0, -.1], headRot: -4 })}</g>`;
  return verdict(t, T_F, 'MENU: A THUMB.', 'CUSTOMER: NEXT DOOR.', bg);
}
function frame(t) {
  let s;
  if (t < T_B) s = shotA(t);
  else if (t < T_C) s = shotB(t);
  else if (t < T_D) s = shotC(t);
  else if (t < T_F) s = shotD(t);
  else if (t < T_G) s = shotF(t);
  else s = endLead(t, { T0: T_G, spreadAt: S('l11') + .4, boxAt: En('l11') - 1.6, main: ['resto', '3D menu'], left: ['coffee', 'Café'], right: ['clinic', 'Booking'] });
  return finish(t, s, { liveEnd: T_F, capEnd: T_G, cuts: [T_B, T_C, T_D], accent: ['menu', 'thumb', 'highlights', 'twenty', 'voice', 'chicken', 'online', 'next'], endNoCap: ['l11'], capY: t => (t >= T_B && t < T_D) ? 1660 : 1500 });
}
