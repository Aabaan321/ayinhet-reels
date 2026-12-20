// Dentist: toothache at 2 AM, clinic 1 says "call 9 to 5", clinic 2 books online; at 9 AM clinic 1 wonders why nobody calls
const L = {}; TL.lines.forEach(l => L[l.id] = l);
const TOTAL = TL.total;
const S = id => L[id].start, En = id => L[id].end;
const env = envK;
const T_B = S('l3') - .3;           // phone: clinic 1 then clinic 2
const T_C = S('l5') - .25;          // 9 AM at clinic 1
const T_F = S('l7') - .2;           // verdict
const T_G = S('l8') - .25;          // ending
const OMAR = o => person({ body: 'slim', skin: '#c98a5e', top: '#5d6b8a', hair: 'short', hairC: '#1d140f', beard: true, legs: '#3b4660', seed: 2, ...o });
const RECEP = o => person({ body: 'slim', skin: '#f0c7a3', top: '#ffffff', topD: '#dfe7ee', hair: 'bun', hairC: '#3a2418', lashes: true, earrings: true, seed: 5, collar: '#7fd3c8', ...o });
const bO = t => blinkAt(t, .4), bR = t => blinkAt(t, 1.9);

function nightRoom(t) {   // living room with the lamp off, moon in the window
  return livingRoom(t) + `<rect x="-400" y="-300" width="1880" height="2600" fill="#0b0d24" opacity=".35"/>`;
}
function clinicOne(t) {   // the "call us" site
  return `<rect width="600" height="1200" fill="#f4f7f8"/><rect width="600" height="120" fill="#fff"/>
   <circle cx="60" cy="62" r="26" fill="#7fd3c8"/><text x="100" y="76" font-family="DM Serif" font-size="38" fill="#24415a">Pearl Dental</text>
   <rect x="30" y="150" width="540" height="330" rx="26" fill="${lin([[0, '#cfeee9'], [1, '#9fd8cf']])}"/>
   <path d="M300 230 c-60 0 -80 40 -70 90 c10 50 20 110 40 110 c16 0 14 -60 30 -60 c16 0 14 60 30 60 c20 0 30 -60 40 -110 c10 -50 -10 -90 -70 -90Z" fill="#fff" stroke="#24415a" stroke-width="6"/>
   <text x="40" y="560" font-family="Inter" font-weight="800" font-size="40" fill="#24415a">To book, call us</text>
   <rect x="40" y="600" width="520" height="130" rx="24" fill="#fff" stroke="#dfe7ee" stroke-width="3"/>
   <text x="70" y="655" font-family="Inter" font-weight="600" font-size="28" fill="#667">Phone lines open</text>
   <text x="70" y="705" font-family="Archivo Black" font-size="44" fill="#e84a5f">9:00 AM – 5:00 PM</text>
   <rect x="40" y="770" width="520" height="110" rx="55" fill="#24415a" opacity=".35"/><text x="300" y="840" font-family="Inter" font-weight="800" font-size="38" fill="#fff" text-anchor="middle">📞 Call now</text>
   <text x="300" y="950" font-family="Inter" font-weight="600" font-size="28" fill="#9aa" text-anchor="middle">Lines are closed right now</text>
   ${tap(300, 825, t, S('l3') + .2)}`;
}
function clinicTwo(t, at) {   // online booking
  const pick = t > at + .8, booked = t > at + 1.6;
  const slots = ['8:30', '9:15', '10:00', '11:45', '1:30', '3:00'];
  return `<rect width="600" height="1200" fill="#fbf9ff"/><rect width="600" height="120" fill="#fff"/>
   <circle cx="60" cy="62" r="26" fill="#8b6cff"/><text x="100" y="76" font-family="DM Serif" font-size="38" fill="#2a1f4d">Smile Studio</text>
   <text x="40" y="190" font-family="Inter" font-weight="800" font-size="40" fill="#2a1f4d">Book online, any time</text>
   <rect x="40" y="220" width="250" height="70" rx="35" fill="#8b6cff"/><text x="165" y="266" font-family="Inter" font-weight="800" font-size="28" fill="#fff" text-anchor="middle">Toothache</text>
   <rect x="310" y="220" width="250" height="70" rx="35" fill="#efeaff"/><text x="435" y="266" font-family="Inter" font-weight="800" font-size="28" fill="#2a1f4d" text-anchor="middle">Check-up</text>
   <text x="40" y="360" font-family="Inter" font-weight="800" font-size="30" fill="#2a1f4d">Tomorrow</text>
   ${slots.map((s, i) => { const x = 40 + (i % 3) * 180, y = 390 + Math.floor(i / 3) * 110, on = pick && i === 1; return `<rect x="${x}" y="${y}" width="160" height="90" rx="20" fill="${on ? '#8b6cff' : '#fff'}" stroke="#d9d0ff" stroke-width="3"/><text x="${x + 80}" y="${y + 58}" font-family="Inter" font-weight="800" font-size="34" fill="${on ? '#fff' : '#2a1f4d'}" text-anchor="middle">${s}</text>`; }).join('')}
   <rect x="40" y="680" width="520" height="110" rx="55" fill="${booked ? '#1f8a4c' : '#2a1f4d'}"/><text x="300" y="750" font-family="Inter" font-weight="800" font-size="40" fill="#fff" text-anchor="middle">${booked ? 'Booked ✓  9:15 AM' : 'Confirm booking'}</text>
   ${booked ? `<g transform="translate(300 950) scale(${f2(sp(t, at + 1.6, .35))})"><circle r="90" fill="#1f8a4c"/><path d="M-40 0 l28 28 l52 -56" stroke="#fff" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>` : ''}
   ${tap(170, 480, t, at + .7)}${tap(300, 735, t, at + 1.45)}`;
}
function bigPhone(t, content, o = {}) {
  const pw = 600, ph = 1200, sc = o.s || .9;
  const scr = clip(`<rect x="0" y="0" width="600" height="1200" rx="44"/>`);
  return `<g transform="translate(${o.x || 540} ${o.y || 860}) scale(${f2(sc)}) rotate(${f2(o.rot || 0)})">
   <rect x="${-pw / 2 - 18}" y="${-ph / 2 - 18}" width="${pw + 36}" height="${ph + 36}" rx="70" fill="#0e0e14" filter="${shadowF(30, 40, .55)}"/>
   <g transform="translate(${-pw / 2} ${-ph / 2})"><g clip-path="${scr}">${content}</g></g>
   <rect x="-70" y="${-ph / 2 + 8}" width="140" height="34" rx="17" fill="#0e0e14"/></g>`;
}
function clinicRoom(t) {
  const chair = x => `<g transform="translate(${x} 1420)"><rect x="-80" y="-150" width="160" height="150" rx="24" fill="#7fd3c8"/><rect x="-90" y="-20" width="180" height="60" rx="20" fill="#6cc2b7"/><rect x="-70" y="40" width="14" height="70" fill="#4a6a70"/><rect x="56" y="40" width="14" height="70" fill="#4a6a70"/></g>`;
  return `<rect x="-400" y="-300" width="1880" height="2600" fill="${lin([[0, '#e8f6f4'], [1, '#cfe9e5']])}"/>
   <text x="360" y="420" font-family="DM Serif" font-size="90" fill="#24415a" text-anchor="middle">Pearl Dental</text>
   <g transform="translate(880 560)"><circle r="95" fill="#fff" stroke="#24415a" stroke-width="10"/><line x1="0" y1="0" x2="0" y2="-62" stroke="#24415a" stroke-width="10" stroke-linecap="round"/><line x1="0" y1="0" x2="${f2(Math.sin(t * .4) * 4)}" y2="-74" stroke="#e84a5f" stroke-width="5"/><text x="0" y="135" font-family="Archivo Black" font-size="36" fill="#24415a" text-anchor="middle">9:00</text></g>
   ${chair(160)}${chair(380)}${chair(-60)}
   <rect x="-400" y="1480" width="1880" height="900" fill="${lin([[0, '#b9d6d2'], [1, '#8fb5b0']])}"/>
   <rect x="430" y="1230" width="620" height="270" rx="20" fill="#24415a"/><rect x="430" y="1230" width="620" height="34" rx="12" fill="#35597a"/>`;
}

function shotA(t) {   // 2 AM on the couch, holding his cheek
  const o = env('omar', t);
  const z = 1.02 + .08 * seg(t, 0, T_B);
  const ow = Math.sin(t * 9) * 3;
  return `<g transform="${camT(540, 1080, z)}">${nightRoom(t)}
    ${OMAR({ x: 540, y: 1500, s: .92, t, talk: o, mood: 'sad', blink: bO(t), look: [0, .5], headRot: 6 + ow * .3, sweat: true, armL: [-160, -50], armR: [14, -10], prop: (A, B) => phoneProp(B.hx, B.hy - 60, 110, 190, 0, '#dfefff', 1) })}</g>
   ${banner('WAIT TILL 9 AM', 600, sp(t, -.25, .4) * (1 - seg(t, S('l2') - .3, S('l2'))), { size: 70 })}
   ${chip(t, .3, '2:04 AM', 860, 250, '#ffd84d')}
   ${t > S('l2') ? sticker('OW. OW. OW.', 540, 1180, sp(t, S('l2'), .3), { bg: '#e84a5f', fg: '#fff', rot: -4 }) : ''}`;
}
function shotB(t) {   // phone: clinic 1 (call 9-5) -> clinic 2 (book online)
  const k = E.out(seg(t, T_B, T_B + .35));
  const at2 = S('l4') - .15;
  const swap = E.io(seg(t, at2 - .35, at2 + .05));
  const o = env('omar', t);
  const content = swap <= 0 ? clinicOne(t) : swap < 1 ? `<g transform="translate(${f2(-600 * swap)} 0)">${clinicOne(t)}</g><g transform="translate(${f2(600 - 600 * swap)} 0)">${clinicTwo(t, at2)}</g>` : clinicTwo(t, at2);
  const mood = t < at2 ? 'angry' : t < at2 + 1.6 ? 'neutral' : 'happy';
  const react = `<g transform="translate(870 1380) scale(${f2(sp(t, T_B + .3, .4))})"><circle r="150" fill="#2a2350" stroke="#fff" stroke-width="10"/>
     <g clip-path="${clip('<circle r="140"/>')}">${OMAR({ x: 0, y: 830, s: .8, t, talk: o, mood, blink: bO(t), look: [-.3, .2] })}</g>
     <rect x="-90" y="120" width="180" height="56" rx="28" fill="#e84a5f"/><text x="0" y="160" font-family="Archivo Black" font-size="32" fill="#fff" text-anchor="middle">OMAR</text></g>`;
  return `<rect width="1080" height="1920" fill="${lin([[0, '#1a1840'], [1, '#33264d']])}"/>
   ${Array.from({ length: 9 }, (_, i) => `<circle cx="${(i * 233) % 1080}" cy="${(i * 397) % 1920}" r="${70 + (i % 3) * 40}" fill="${['#ffc57a', '#6c4cf5', '#2f8a86'][i % 3]}" opacity=".16" filter="${blurF(30)}"/>`).join('')}
   ${bigPhone(t, content, { s: lerp(1.05, .9, k), y: 830 })}${react}
   ${chip(t, t < at2 - .3 ? T_B + .1 : at2 - .3, t < at2 - .3 ? 'CLINIC 1' : 'CLINIC 2', 860, 250, t < at2 - .3 ? '#ff8a8a' : '#7dffb0')}
   ${t > S('l3') + 1.2 && t < at2 - .3 ? sticker("IT'S 2 AM", 300, 260, sp(t, S('l3') + 1.2, .3), { bg: '#e84a5f', fg: '#fff', rot: -5 }) : ''}
   ${t > at2 + 1.7 ? sticker('BOOKED AT 2 AM', 540, 1720, sp(t, at2 + 1.7, .35), { bg: '#ffd84d', rot: 3 }) : ''}`;
}
function shotC(t) {   // 9 AM, clinic 1: silent phone, empty chairs
  const r = env('recep', t);
  const z = 1.12 - .1 * E.io(seg(t, T_C, T_F));
  const look = t > S('l6') + 1.2 ? [-.9, .1] : [0, .2];
  return `<g transform="${camT(600, 1060, z)}">${clinicRoom(t)}
    ${RECEP({ x: 740, y: 1700, s: .74, t, talk: r, mood: t > S('l6') + 1.2 ? 'nervous' : 'happy', blink: bR(t), look, headRot: t > S('l6') + 1.2 ? -5 : 0, armL: [-20, 40], armR: [30, -100] })}
    <rect x="430" y="1300" width="620" height="200" fill="#24415a"/>${ringingPhone(560, 1250, t, false, { s: .9 })}</g>
   ${chip(t, T_C + .1, '9:00 AM', 860, 250, '#ffd84d')}
   ${t > S('l6') + 1.0 ? sticker('0 CALLS', 300, 420, sp(t, S('l6') + 1.0, .35), { bg: '#e84a5f', fg: '#fff', rot: -4 }) : ''}
   ${t > S('l6') + 1.6 ? `<text x="200" y="${f2(800 + Math.sin(t * 3) * 10)}" font-family="Archivo Black" font-size="44" fill="#24415a" opacity=".85">...cricket</text>` : ''}`;
}
function shotF(t) {
  const bg = `<g transform="${camT(600, 1060, 1.02)}">${clinicRoom(T_F)}${RECEP({ x: 740, y: 1700, s: .74, t: T_F, talk: 0, mood: 'nervous', blink: 0, look: [-.9, .1], headRot: -5, armL: [-20, 40], armR: [30, -100] })}<rect x="430" y="1300" width="620" height="200" fill="#24415a"/></g>`;
  return verdict(t, T_F, 'CLOSED AT 2 AM.', 'BOOKED ELSEWHERE.', bg);
}
function frame(t) {
  let s;
  if (t < T_B) s = shotA(t);
  else if (t < T_C) s = shotB(t);
  else if (t < T_F) s = shotC(t);
  else if (t < T_G) s = shotF(t);
  else s = endLead(t, { T0: T_G, spreadAt: S('l8') + .9, boxAt: En('l8') - 1.7, main: ['clinic', 'Online booking'], left: ['coffee', 'Café'], right: ['hotel', 'Hotel'] });
  return finish(t, s, { liveEnd: T_F, capEnd: T_G, cuts: [T_B, T_C, T_F], accent: ['two', 'nine', 'online', 'done', 'nobody', 'hurts'], endNoCap: ['l8'], capY: t => (t >= T_B && t < T_C) ? 1640 : 1500 });
}
