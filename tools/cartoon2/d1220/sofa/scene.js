// Sofa: asks at 11 PM, shop replies on day 3, she already bought it elsewhere and is sitting on it
const L = {}; TL.lines.forEach(l => L[l.id] = l);
const TOTAL = TL.total;
const S = id => L[id].start, En = id => L[id].end;
const env = envK;
const T_B = S('l3') - .3;           // chat close-up, day 1/2, other shop
const T_C = S('l6') - .25;          // day 3: owner in his shop
const T_D = S('l8') - .2;           // Sara on her new sofa
const T_F = En('l8') + .3;          // verdict
const T_G = S('l9') + 1.3;          // ending
const OWNER = o => person({ body: 'round', skin: '#e6b08a', top: '#6b8f5e', topD: '#55744a', hair: 'bald', hairC: '#5a3a26', mustache: true, mustacheC: '#4a2e1e', legs: '#4a4a58', seed: 1, ...o });
const bM = t => blinkAt(t, 2.1), bO = t => blinkAt(t, .5);
const OAK = s => s.replace(/#2f8a86/g, '#c98b4b').replace(/#2a7b77/g, '#b5763f').replace(/#33938f/g, '#d9a15b');

function sofaDraw(x, y, s, cols = ['#c98b4b', '#b5763f', '#d9a15b']) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-300" y="-230" width="600" height="170" rx="50" fill="${cols[0]}"/><rect x="-330" y="-120" width="660" height="130" rx="40" fill="${cols[1]}"/>
   <rect x="-360" y="-170" width="90" height="190" rx="36" fill="${cols[2]}"/><rect x="270" y="-170" width="90" height="190" rx="36" fill="${cols[2]}"/><rect x="-300" y="10" width="20" height="40" fill="#3a2a20"/><rect x="280" y="10" width="20" height="40" fill="#3a2a20"/></g>`;
}
function shopBg(t) {
  const lamp = (x) => `<line x1="${x}" y1="-200" x2="${x}" y2="300" stroke="#3a2a20" stroke-width="5"/><path d="M${x - 70} 360 L${x + 70} 360 L${x + 40} 290 L${x - 40} 290Z" fill="#f2c27a"/><ellipse cx="${x}" cy="520" rx="320" ry="320" fill="${rad([[0, '#ffd59a', .45], [1, '#ffd59a', 0]])}"/>`;
  return `<rect x="-400" y="-300" width="1880" height="2600" fill="${lin([[0, '#efe3cf'], [1, '#dcc7a6']])}"/>
   <text x="540" y="250" font-family="DM Serif" font-size="96" fill="#5a3a26" text-anchor="middle">Oak &amp; Co.</text>
   <text x="540" y="310" font-family="Inter" font-weight="800" font-size="28" fill="#8a6a4a" text-anchor="middle" letter-spacing="10">FURNITURE</text>
   ${lamp(200)}${lamp(880)}
   ${sofaDraw(260, 1150, .55)}${sofaDraw(840, 1150, .55, ['#7c8f9e', '#677a89', '#8ea1b0'])}
   <g transform="translate(330 960) rotate(8)"><rect x="-70" y="-30" width="140" height="60" rx="8" fill="#fff"/><text x="0" y="12" font-family="Archivo Black" font-size="30" fill="#e84a5f" text-anchor="middle">OAK</text></g>
   <rect x="-400" y="1480" width="1880" height="900" fill="${lin([[0, '#b7895f'], [1, '#8a6240']])}"/>
   <rect x="380" y="1260" width="520" height="240" rx="18" fill="#6b4630"/><rect x="380" y="1260" width="520" height="36" rx="12" fill="#8a5a3c"/>`;
}
// phone screen contents (600x1200 local)
function chatScreen(t) {
  const replied = t > S('l7') + .4;
  const ticks = `<path d="M470 0 l10 10 l18 -20 M488 0 l10 10 l18 -20" stroke="#8aa0ad" stroke-width="5" fill="none"/>`;
  return `<rect width="600" height="1200" fill="#efe7de"/>
   ${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 97) % 600}" cy="${(i * 173) % 1200}" r="6" fill="#e2d6c8"/>`).join('')}
   <rect width="600" height="150" fill="#075e54"/><circle cx="80" cy="95" r="38" fill="#c98b4b"/><text x="80" y="108" font-family="Archivo Black" font-size="30" fill="#fff" text-anchor="middle">O</text>
   <text x="140" y="90" font-family="Inter" font-weight="800" font-size="34" fill="#fff">Oak &amp; Co. Furniture</text>
   <text x="140" y="128" font-family="Inter" font-weight="400" font-size="24" fill="#cfe9e4">${replied ? 'online' : 'last seen a while ago'}</text>
   <rect x="215" y="190" width="170" height="44" rx="14" fill="#d9eef7"/><text x="300" y="220" font-family="Inter" font-weight="600" font-size="22" fill="#4a6370" text-anchor="middle">TODAY</text>
   <g transform="translate(150 270)"><rect x="0" y="0" width="420" height="140" rx="22" fill="#d9fdd3"/><text x="26" y="52" font-family="Inter" font-weight="600" font-size="30" fill="#111">Is the oak sofa still</text><text x="26" y="92" font-family="Inter" font-weight="600" font-size="30" fill="#111">available?</text>
    <text x="330" y="126" font-family="Inter" font-weight="400" font-size="20" fill="#667">11:04 PM</text><g transform="translate(-60 112) scale(.8)">${ticks}</g></g>`;
}
function otherShop(t, at) {
  const ordered = t > at + .9;
  return `<rect width="600" height="1200" fill="#fbf8f3"/><rect width="600" height="120" fill="#fff"/>
   <text x="40" y="80" font-family="DM Serif" font-size="46" fill="#1d1d24">Home &amp; Co.</text><circle cx="540" cy="62" r="26" fill="#1d1d24"/>
   <rect x="30" y="160" width="540" height="420" rx="30" fill="${lin([[0, '#f6ead9'], [1, '#e8d3b4']])}"/>${sofaDraw(300, 470, .62)}
   <text x="40" y="660" font-family="Inter" font-weight="800" font-size="44" fill="#1d1d24">Oak sofa</text>
   <rect x="40" y="690" width="170" height="50" rx="25" fill="#dff5e6"/><text x="125" y="724" font-family="Inter" font-weight="800" font-size="24" fill="#1f8a4c" text-anchor="middle">IN STOCK</text>
   <text x="40" y="800" font-family="Inter" font-weight="400" font-size="28" fill="#555">Pick a delivery day at checkout</text>
   <rect x="40" y="860" width="520" height="110" rx="55" fill="${ordered ? '#1f8a4c' : '#1d1d24'}"/><text x="300" y="930" font-family="Inter" font-weight="800" font-size="40" fill="#fff" text-anchor="middle">${ordered ? 'Order placed ✓' : 'Order now'}</text>
   ${tap(300, 915, t, at + .6)}`;
}
function bigPhone(t, content, o = {}) {
  const pw = 600, ph = 1200, sc = o.s || .9;
  const scr = clip(`<rect x="0" y="0" width="600" height="1200" rx="44"/>`);
  return `<g transform="translate(${o.x || 540} ${o.y || 860}) scale(${f2(sc)}) rotate(${f2(o.rot || 0)})">
   <rect x="${-pw / 2 - 18}" y="${-ph / 2 - 18}" width="${pw + 36}" height="${ph + 36}" rx="70" fill="#0e0e14" filter="${shadowF(30, 40, .55)}"/>
   <g transform="translate(${-pw / 2} ${-ph / 2})"><g clip-path="${scr}">${content}</g></g>
   <rect x="-70" y="${-ph / 2 + 8}" width="140" height="34" rx="17" fill="#0e0e14"/></g>`;
}

function shotA(t) {   // 11:04 PM on the couch
  const m = env('sara', t);
  const z = 1.0 + .08 * seg(t, 0, T_B);
  const sk = sp(t, S('l2') - .1, .4);
  const typed = 'Is the oak sofa still available?'.slice(0, Math.floor(seg(t, S('l2'), En('l2')) * 33));
  return `<g transform="${camT(540, 1080, z)}">${livingRoom(t)}
    ${maya({ x: 540, y: 1500, s: .92, t, talk: m, mood: 'happy', blink: bM(t), look: [0, .7], headRot: 2, prop: () => phoneProp(0, -330, 110, 190, 0, '#dfefff', 1) })}</g>
   ${banner('WAIT FOR DAY 3', 600, sp(t, .2, .4) * (1 - seg(t, S('l2') - .4, S('l2') - .1)), { size: 66 })}
   ${chip(t, .3, '11:04 PM', 860, 250, '#ffd84d')}
   ${sk > 0 ? `<g transform="translate(540 430) scale(${f2(sk)})"><rect x="-430" y="-80" width="860" height="160" rx="40" fill="#fff" filter="${shadowF(14, 20, .4)}"/>
      <text x="-390" y="15" font-family="Inter" font-weight="600" font-size="40" fill="#202124">${esc(typed)}${Math.floor(t * 3) % 2 ? '|' : ''}</text></g>` : ''}`;
}
function shotB(t) {   // phone close-up: day 1, day 2, then she orders elsewhere
  const k = E.out(seg(t, T_B, T_B + .35));
  const swap = E.io(seg(t, S('l5') - .2, S('l5') + .25));
  const m = env('sara', t);
  const content = swap < 1 ? `<g transform="translate(${f2(-600 * swap)} 0)">${chatScreen(t)}</g><g transform="translate(${f2(600 - 600 * swap)} 0)">${otherShop(t, S('l5') + .2)}</g>` : otherShop(t, S('l5') + .2);
  const day = t < S('l4') - .1 ? 'DAY 1' : 'DAY 2';
  const mood = t < S('l4') ? 'neutral' : t < S('l5') - .1 ? 'annoyed' : 'smug';
  const react = `<g transform="translate(870 1380) scale(${f2(sp(t, T_B + .3, .4))})"><circle r="150" fill="#3c2c55" stroke="#fff" stroke-width="10"/>
     <g clip-path="${clip('<circle r="140"/>')}">${maya({ x: 0, y: 575, s: .95, t, talk: m, mood, blink: bM(t), look: [-.3, .2] })}</g>
     <rect x="-90" y="120" width="180" height="56" rx="28" fill="#e84a5f"/><text x="0" y="160" font-family="Archivo Black" font-size="32" fill="#fff" text-anchor="middle">SARA</text></g>`;
  const crick = t < S('l5') - .2 ? `<text x="200" y="${f2(1250 + Math.sin(t * 3) * 10)}" font-family="Archivo Black" font-size="44" fill="#fff" opacity=".85" stroke="#0d0a12" stroke-width="6" paint-order="stroke">...no reply</text>` : '';
  return `<rect width="1080" height="1920" fill="${lin([[0, '#2a2350'], [1, '#43305e']])}"/>
   ${Array.from({ length: 9 }, (_, i) => `<circle cx="${(i * 233) % 1080}" cy="${(i * 397) % 1920}" r="${70 + (i % 3) * 40}" fill="${['#ffc57a', '#6c4cf5', '#2f8a86'][i % 3]}" opacity=".18" filter="${blurF(30)}"/>`).join('')}
   ${bigPhone(t, content, { s: lerp(1.05, .9, k), y: 830 })}
   ${crick}${react}
   ${t < S('l5') - .2 ? chip(t, T_B + .1 + (day === 'DAY 2' ? S('l4') - T_B - .2 : 0), day, 860, 250) : ''}
   ${t > S('l5') + 1.1 ? sticker('BOUGHT ELSEWHERE', 540, 300, sp(t, S('l5') + 1.1, .35), { bg: '#e84a5f', fg: '#fff', rot: -4 }) : ''}`;
}
function shotC(t) {   // day 3: the owner finally replies
  const o = env('owner', t);
  const z = 1.1 + .1 * seg(t, T_C, T_D);
  const bub = sp(t, S('l7') + .6, .35);
  return `<g transform="${camT(600, 1050, z)}">${shopBg(t)}
    ${OWNER({ x: 640, y: 1800, s: .78, t, talk: o, mood: 'happy', blink: bO(t), look: [0, .6], headRot: -4, armL: [-30, 120], armR: [30, -120], prop: (A, B) => phoneProp((A.hx + B.hx) / 2, (A.hy + B.hy) / 2 - 30, 90, 160, 0, '#d9fdd3', .6) })}</g>
   ${chip(t, T_C + .1, 'DAY 3', 860, 250)}
   ${bub > 0 ? `<g transform="translate(540 460) scale(${f2(bub)})"><rect x="-330" y="-70" width="660" height="140" rx="30" fill="#fff" filter="${shadowF(10, 14, .35)}"/><text x="0" y="16" font-family="Inter" font-weight="800" font-size="46" fill="#111" text-anchor="middle">Hi dear! Yes, available! 😊</text></g>` : ''}`;
}
function shotD(t) {   // she's sitting on the new oak sofa
  const m = env('sara', t);
  const k = E.io(seg(t, T_D, T_D + .7)), z = lerp(1.35, 1.0, k);
  return `<g transform="${camT(540, 1150, z)}">${OAK(livingRoom(t))}
    ${maya({ x: 540, y: 1500, s: .92, t, talk: m, mood: 'smug', blink: bM(t), look: [0, .7], headRot: -4, prop: () => phoneProp(0, -330, 110, 190, 0, '#d9fdd3', 1) })}
    <g transform="translate(900 1150) rotate(10)"><rect x="-80" y="-40" width="160" height="80" rx="10" fill="#fff"/><text x="0" y="14" font-family="Archivo Black" font-size="40" fill="#e84a5f" text-anchor="middle">NEW</text></g></g>
   ${sticker('SHE\u2019S SITTING ON IT', 540, 330, sp(t, S('l8') + .9, .4), { bg: '#ffd84d', rot: 3 })}`;
}
function shotF(t) {
  const bg = `<g transform="${camT(540, 1100, 1.15)}">${OAK(livingRoom(T_F))}${maya({ x: 540, y: 1500, s: .92, t: T_F, talk: 0, mood: 'smug', blink: 0, look: [0, .7], headRot: -4, prop: () => phoneProp(0, -330, 110, 190, 0, '#d9fdd3', 1) })}</g>`;
  return verdict(t, T_F, 'REPLIED ON DAY 3.', 'SALE WENT ELSEWHERE.', bg);
}
function frame(t) {
  let s;
  if (t < T_B) s = shotA(t);
  else if (t < T_C) s = shotB(t);
  else if (t < T_D) s = shotC(t);
  else if (t < T_F) s = shotD(t);
  else if (t < T_G) s = shotF(t);
  else s = endLead(t, { T0: T_G, spreadAt: S('l10') + .9, boxAt: En('l10') - 1.7, main: ['auto', 'Instant reply'], left: ['coffee', 'Café'], right: ['clinic', 'Booking'] });
  return finish(t, s, { liveEnd: T_F, capEnd: T_G, cuts: [T_B, T_C, T_D], accent: ['three', 'nothing', 'bye', 'sitting', 'other', 'eleven'], endNoCap: ['l10'], capY: t => (t >= T_B && t < T_C) ? 1640 : 1500 });
}
