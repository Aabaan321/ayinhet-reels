// Price: she asks a clinic "how much?", gets "DM sent", "price depends", a 7 AM call... she already had it done next door
const T_B = S('l2') - .25;   // phone: IG post + comment, then DMs
const T_C = S('l6') - .25;   // 7 AM call
const T_D = S('l8') - .2;    // the grin
const T_F = En('l8') + .3;   // verdict
const T_G = S('l9') + 1.0;   // ending
const LINA = o => person({ body: 'slim', skin: '#c98e68', top: '#f0805e', hair: 'long', hairC: '#2a1712', lashes: true, earrings: true, lip: '#a8344a', legs: '#3b3550', seed: 3, ...o });
const DESK = o => person({ body: 'slim', skin: '#f0c7a3', top: '#2fb3a4', topD: '#24907f', hair: 'bun', hairC: '#6b3a1f', lashes: true, lip: '#d0457a', collar: '#ffffff', seed: 5, ...o });
const bL = t => blinkAt(t, 1.1), bD = t => blinkAt(t, 2.4);

function igPost(t) {   // clinic's instagram post with comments (600x1200)
  const c1 = sp(t, S('l2') + .2, .35), c2 = sp(t, S('l3') - .1, .35);
  const typed = 'How much is teeth whitening?'.slice(0, Math.floor(seg(t, S('l2'), En('l2') - .2) * 28));
  return `<rect width="600" height="1200" fill="#fff"/>
   <circle cx="60" cy="80" r="32" fill="#2fb3a4"/><text x="60" y="92" font-family="Archivo Black" font-size="30" fill="#fff" text-anchor="middle">L</text>
   <text x="108" y="76" font-family="Inter" font-weight="800" font-size="28" fill="#111">lumen.smile.clinic</text><text x="108" y="108" font-family="Inter" font-weight="400" font-size="22" fill="#888">Sponsored</text>
   <rect y="140" width="600" height="560" fill="${lin([[0, '#bff3ea'], [1, '#62cbbd']])}"/>
   <text x="300" y="250" font-family="Archivo Black" font-size="54" fill="#0d3b36" text-anchor="middle">TEETH WHITENING</text>
   <text x="300" y="320" font-family="Archivo Black" font-size="46" fill="#ff5d8f" text-anchor="middle">SPECIAL OFFER!</text>
   <g transform="translate(300 500)"><path d="M-170 -60 Q0 -120 170 -60 Q140 90 0 110 Q-140 90 -170 -60Z" fill="#c2455a"/><path d="M-150 -50 Q0 -90 150 -50 L140 10 Q0 30 -140 10Z" fill="#fff"/>${[-110, -55, 0, 55, 110].map(x => `<line x1="${x}" y1="-70" x2="${x}" y2="12" stroke="#e3e8ee" stroke-width="4"/>`).join('')}${sparkle(150, -90, 40, t)}${sparkle(-160, -20, 28, t, 2)}</g>
   <text x="300" y="672" font-family="Archivo Black" font-size="34" fill="#0d3b36" text-anchor="middle">PRICE? DM US</text>
   <text x="30" y="760" font-family="Inter" font-weight="800" font-size="26" fill="#111">2,431 likes</text>
   <text x="30" y="810" font-family="Inter" font-weight="400" font-size="26" fill="#888">View all 312 comments</text>
   ${['how much??', 'price pls', 'price?'].map((s, i) => `<text x="30" y="${860 + i * 42}" font-family="Inter" font-weight="400" font-size="26" fill="#333"><tspan font-weight="800">user_${71 + i * 13}</tspan> ${s}</text>`).join('')}
   ${c1 > 0 ? `<g transform="translate(0 ${f2(1000 - 40 * (1 - c1))})" opacity="${f2(clamp(c1))}"><circle cx="50" cy="0" r="24" fill="#f0805e"/><text x="88" y="10" font-family="Inter" font-weight="400" font-size="28" fill="#111"><tspan font-weight="800">lina.k</tspan> ${esc(typed)}</text></g>` : ''}
   ${c2 > 0 ? `<g transform="translate(60 ${f2(1060 - 40 * (1 - c2))})" opacity="${f2(clamp(c2))}"><circle cx="40" cy="0" r="22" fill="#2fb3a4"/><text x="74" y="10" font-family="Inter" font-weight="400" font-size="28" fill="#111"><tspan font-weight="800">lumen.smile.clinic</tspan> Hi dear! DM sent</text></g>` : ''}`;
}
function shotA(t) {   // Lina on the couch, scrolling
  const z = 1.02 + .08 * seg(t, 0, T_B);
  return `<g transform="${camT(540, 1080, z)}">${livingRoom(t)}
    ${maya({ x: 540, y: 1500, s: .92, t, talk: 0, mood: 'happy', blink: bL(t), look: [0, .7], headRot: 2, prop: () => phoneProp(0, -330, 110, 190, 0, '#bff3ea', 1) })}</g>
   ${banner('WAIT FOR THE PRICE', 600, sp(t, .15, .4), { size: 66 })}
   ${sticker('TEETH WHITENING', 540, 1180, sp(t, .9, .4), { bg: '#2fb3a4', fg: '#fff', rot: 3, size: 48 })}`;
}
function shotB(t) {   // phone: the post, then the DMs
  const k = E.out(seg(t, T_B, T_B + .35));
  const sw = E.io(seg(t, S('l4') - .45, S('l4') - .05));
  const dms = [{ at: S('l4') - .2, me: true, text: 'Okay. But how much?' }, { at: S('l5') + .1, me: false, text: 'Price depends dear!\nCome for a consultation' }];
  const dm = dmScreen(t, { name: 'lumen.smile.clinic', sub: 'Active now', col: '#2fb3a4', letter: 'L' }, [{ at: 0, me: false, text: 'Hi dear! Thank you for\nyour interest' }, ...dms]);
  const content = sw <= 0 ? igPost(t) : sw >= 1 ? dm : `<g transform="translate(${f2(-600 * sw)} 0)">${igPost(t)}</g><g transform="translate(${f2(600 - 600 * sw)} 0)">${dm}</g>`;
  const l = env('lina', t);
  const mood = t < S('l4') - .3 ? 'happy' : t < S('l5') + .6 ? 'annoyed' : 'angry';
  const face = maya({ x: 0, y: 575, s: .95, t, talk: l, mood, blink: bL(t), look: [-.3, .2] });
  return `${blobBg(t, ['#62cbbd', '#6c4cf5', '#ffc57a'])}
   ${bigPhone(t, content, { s: lerp(1.05, .9, k), y: 830 })}
   ${react(t, T_B + .25, face, 'LINA')}
   ${t < S('l5') + 1.0 ? chip(t, S('l3') - .1, 'NO PRICE', 860, 250, '#ff5d8f') : ''}
   ${t > S('l5') + 1.0 ? sticker('STILL NO PRICE', 540, 300, sp(t, S('l5') + 1.0, .35), { bg: '#e84a5f', fg: '#fff', rot: -4 }) : ''}`;
}
function bedroom(t) {
  return `${livingRoom(t)}<rect x="80" y="320" width="480" height="580" fill="${lin([[0, '#ffcf8a'], [.6, '#ffb07a'], [1, '#f08a7a']])}"/>
   <circle cx="420" cy="560" r="70" fill="#fff2c4" filter="${glowF(20, '#ffe1a0', .9)}"/>
   ${[[90, 760, 90, 140], [190, 700, 70, 200], [270, 740, 90, 160], [370, 660, 60, 240], [440, 730, 110, 170]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#7a4a5a" opacity=".8"/>`).join('')}
   <rect x="300" y="320" width="14" height="580" fill="#16153a"/><rect x="80" y="600" width="480" height="14" fill="#16153a"/>
   <rect x="-400" y="-300" width="1880" height="2600" fill="#ffb27a" opacity=".1"/>`;
}
function shotC(t) {   // 7 AM: the clinic calls
    const ring = t < S('l7') - .15;
  const d = env('desk', t), l = env('lina', t);
  const z = 1.25 + .1 * seg(t, T_C, T_D);
  const inner = DESK({ x: 0, y: 930, s: .85, t, talk: d, mood: 'happy', blink: bD(t), look: [.2, .1], headRot: -4 });
  return `<g transform="${camT(540, 1150, z)}">${bedroom(t)}
    ${maya({ x: 540, y: 1500, s: .92, t, talk: l, mood: 'annoyed', blink: 0, look: [.6, -.2], headRot: -8, armR: [-150, -40], prop: () => ring ? '' : phoneProp(150, -690, 80, 140, -15, '#2fbf71') })}
    ${ring ? ringingPhone(820, 1250, t, true, { s: .9, name: 'LUMEN CLINIC' }) : ''}</g>
   ${clockChip(t, T_C + .05, '7:00 AM')}
   ${pipCall(t, S('l7') - .2, T_D, inner, 'CLINIC', { x: 760, y: 470, bg: '#d9f7f2', bg2: '#9ee5d9', col: '#2fb3a4' })}
   ${t > S('l7') + 1.6 ? sticker('SMILE GOALS?', 360, 330, sp(t, S('l7') + 1.6, .35), { bg: '#ffd84d', rot: -4, size: 48 }) : ''}`;
}
function shotD(t) {   // the grin: already done next door
  const l = env('lina', t), a = t - T_D;
  const k = E.io(seg(t, T_D, T_D + .5)), z = lerp(1.6, 1.25, k);
  const grin = t > S('l8') + 1.0;
  const flash = grin ? Math.max(0, 1 - (t - S('l8') - 1.0) * 3) : 0;
  const sp_ = grin ? [[440, 820, 60, 0], [650, 790, 44, 1.5], [560, 900, 34, 3], [380, 930, 30, 4]].map(([x, y, r, p]) => sparkle(x, y, r * sp(t, S('l8') + 1.0 + p * .05, .3), t, p)).join('') : '';
  return `<g transform="${camT(540, 1100, z)}">${bedroom(t)}
    ${maya({ x: 540, y: 1500, s: .92, t, talk: grin ? 0 : l, mood: grin ? 'smug' : 'happy', blink: bL(t), look: [0, -.1], headRot: 4, prop: () => phoneProp(150, -690, 80, 140, -15, '#2fbf71') })}
    ${grin ? `<g transform="translate(540 ${-600 * .92 + 1500 + 95})"><path d="M-62 -6 Q0 -20 62 -6 Q50 40 0 46 Q-50 40 -62 -6Z" fill="#fff" stroke="#e6e6ee" stroke-width="3"/>${[-30, 0, 30].map(x => `<line x1="${x}" y1="-14" x2="${x}" y2="20" stroke="#e6e6ee" stroke-width="3"/>`).join('')}</g>` : ''}${sp_}</g>
   ${flash > 0 ? `<rect width="1080" height="1920" fill="#fff" opacity="${f2(flash * .8)}"/>` : ''}
   ${grin ? sticker('DONE. NEXT DOOR.', 540, 330, sp(t, S('l8') + 1.0, .35), { bg: '#2fb3a4', fg: '#fff', rot: 3 }) : ''}
   ${grin ? sticker('PRICES ONLINE', 540, 1240, sp(t, S('l8') + 1.5, .35), { bg: '#ffd84d', rot: -3, size: 50 }) : ''}`;
}
function shotF(t) {
  const bg = `<g transform="${camT(540, 1100, 1.25)}">${bedroom(T_F)}${maya({ x: 540, y: 1500, s: .92, t: T_F, talk: 0, mood: 'smug', blink: 0, look: [0, -.1], headRot: 4 })}</g>`;
  return verdict(t, T_F, 'NO PRICE SHOWN.', 'NO PATIENT.', bg);
}
function frame(t) {
  let s;
  if (t < T_B) s = shotA(t);
  else if (t < T_C) s = shotB(t);
  else if (t < T_D) s = shotC(t);
  else if (t < T_F) s = shotD(t);
  else if (t < T_G) s = shotF(t);
  else s = endLead(t, { T0: T_G, spreadAt: S('l10') + .4, boxAt: En('l10') - 1.6, main: ['clinic', 'Booking'], left: ['coffee', 'Café'], right: ['auto', 'Instant reply'] });
  return finish(t, s, { liveEnd: T_F, capEnd: T_G, cuts: [T_B, T_C, T_D], accent: ['price', 'answer', 'much', 'depends', 'seven', 'online', 'late'], endNoCap: ['l10'], capY: t => (t >= T_B && t < T_C) ? 1660 : 1500 });
}
