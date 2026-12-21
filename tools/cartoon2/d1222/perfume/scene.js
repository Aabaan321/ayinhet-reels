// Perfume: "What does Oud Rose smell like?" -> "It smells nice!" -> "Like perfume." -> the other brand's website lists the notes -> sold
const T_B = S('l2') - .3;           // DM screen
const T_C = S('l6') - .2;           // other brand's website (real demo)
const T_F = S('l8') - .2;           // verdict
const T_G = S('l9') - .25;          // ending
const NOOR = o => person({ body: 'slim', skin: '#e3b48c', top: '#c9577a', hair: 'long', hairC: '#2a1712', lashes: true, earrings: true, seed: 3, ...o });
const bN = t => blinkAt(t, 1.2);

function shotA(t) {   // evening, on the sofa, phone glowing
  const n = env('noor', t);
  const z = 1.04 + .07 * seg(t, 0, T_B);
  return `<g transform="${camT(540, 1080, z)}">${livingRoom(t)}
    ${NOOR({ x: 540, y: 1520, s: .9, t, talk: n, mood: 'happy', blink: bN(t), look: [.2, .5], headRot: -4, armL: [-150, -60], armR: [14, -10], prop: (A, B) => phoneProp(B.hx, B.hy - 60, 110, 190, 0, '#ffe6f0', 1) })}</g>
   ${banner('WAIT FOR THE ANSWER', 1060, sp(t, -.25, .4), { size: 64 })}
   ${chip(t, .3, 'PERFUME SHOP', 800, 250, '#ff9fc4')}
   ${t > S('l1') + 1.0 ? sticker('ONE QUESTION', 540, 1290, sp(t, S('l1') + 1.0, .3), { bg: '#fff', rot: 3 }) : ''}`;
}
function shotB(t) {   // the DM
  const k = E.out(seg(t, T_B, T_B + .35));
  const n = env('noor', t);
  const msgs = [{ at: S('l2') + .1, me: 1, text: 'Hi! What does\nOud Rose smell like?' }, { at: S('l3'), me: 0, text: 'It smells nice!' },
    { at: S('l4'), me: 1, text: 'Nice like what?' }, { at: S('l5'), me: 0, text: 'Like perfume.' }];
  const typing = t > S('l2') + .7 && t < S('l3') ? `<g transform="translate(30 ${f2(200 + 2 * 126)})"><rect width="130" height="70" rx="35" fill="#efefef"/>${[0, 1, 2].map(i => `<circle cx="${35 + i * 30}" cy="35" r="9" fill="#999" opacity="${f2(.4 + .6 * Math.abs(Math.sin(t * 6 + i)))}"/>`).join('')}</g>` : '';
  const mood = t < S('l4') ? 'neutral' : t < S('l5') + .3 ? 'annoyed' : 'shock';
  const inner = NOOR({ x: 0, y: 830, s: .8, t, talk: n, mood, blink: bN(t), look: [-.3, .2] });
  return blobBg(t, ['#ff9fc4', '#6c4cf5', '#c98b5a'], ['#2a1830', '#47233f'])
    + bigPhone(t, dmScreen(t, { name: 'Perfume Shop', sub: 'Active 2h ago', col: '#b5763f', letter: 'O' }, msgs) + typing, { s: lerp(1.35, 1.22, k), y: 1010 })
    + react(t, T_B + .3, inner, 'NOOR', { col: '#c9577a' })
    + (t > S('l5') + .5 ? sticker('LIKE PERFUME?!', 520, 1200, sp(t, S('l5') + .5, .35), { bg: '#e84a5f', fg: '#fff', rot: -5, size: 60 }) : '');
}
function shotC(t) {   // the other brand: real demo site
  const k = E.out(seg(t, T_C, T_C + .4));
  const n = env('noor', t);
  const a = t - T_C;
  const dt = a < 2.2 ? 1.2 + 1.5 * a : 4.5 + .9 * (a - 2.2);
  const img = demoFrame('perfume', dt);
  const site = `<rect width="600" height="1200" fill="#0b0a09"/><image href="${img}" x="0" y="0" width="600" height="1200" preserveAspectRatio="xMidYMin slice"/>`;
  const words = L.l7.words;
  const note = (i, txt, x, y, col, rot) => t > words[i].s - .05 ? sticker(txt, x, y, sp(t, words[i].s - .05, .3), { bg: col, rot, size: 50 }) : '';
  const happy = t > S('l7');
  const inner = NOOR({ x: 0, y: 830, s: .8, t, talk: n, mood: happy ? 'happy' : 'neutral', blink: bN(t), look: [-.3, .2] });
  return blobBg(t, ['#ffc57a', '#c98b5a', '#6c4cf5'], ['#1d1410', '#3b2619'])
    + bigPhone(t, site, { s: lerp(1.05, .9, k), y: 820 })
    + chip(t, T_C + .1, 'ANOTHER BRAND', 800, 250, '#7dffb0')
    + note(0, 'BERGAMOT', 280, 470, '#ffd84d', -6) + note(1, 'PINK PEPPER', 760, 640, '#ff9fc4', 5) + note(3, 'TOBACCO LEAF', 300, 900, '#c9a27a', -4)
    + (t > words[5].s - .05 ? sticker('SOLD', 760, 1120, sp(t, words[5].s - .05, .35), { bg: '#1f8a4c', fg: '#fff', rot: 6, size: 72 }) : '')
    + react(t, T_C + .3, inner, 'NOOR', { col: '#c9577a', x: 190, y: 1380 });
}
function shotF(t) {
  const msgs = [{ at: 0, me: 1, text: 'Hi! What does\nOud Rose smell like?' }, { at: 0, me: 0, text: 'It smells nice!' }, { at: 0, me: 1, text: 'Nice like what?' }, { at: 0, me: 0, text: 'Like perfume.' }];
  const bg = blobBg(t, ['#ff9fc4', '#6c4cf5', '#c98b5a'], ['#2a1830', '#47233f']) + bigPhone(t, dmScreen(T_F, { name: 'Perfume Shop', sub: 'Active 2h ago', col: '#b5763f', letter: 'O' }, msgs), { s: 1.22, y: 1010 });
  return verdict(t, T_F, '"IT SMELLS NICE."', 'SALE GONE.', bg);
}
function frame(t) {
  let s;
  if (t < T_B) s = shotA(t);
  else if (t < T_C) s = shotB(t);
  else if (t < T_F) s = shotC(t);
  else if (t < T_G) s = shotF(t);
  else s = endLead(t, { T0: T_G, spreadAt: S('l9') + .9, boxAt: En('l9') - 1.7, main: ['perfume', 'Perfume brand', .9], left: ['hotel', 'Hotel'], right: ['clinic', 'Clinic'] });
  return finish(t, s, { liveEnd: T_F, capEnd: T_G, cuts: [T_B, T_C, T_F], accent: ['nice!', 'nice', 'perfume.', 'website', 'bergamot.', 'sold.', 'smell', 'answer.'], endNoCap: ['l9'], capY: t => (t >= T_B && t < T_F) ? 1660 : 1500 });
}
