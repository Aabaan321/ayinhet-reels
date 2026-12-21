// Reach: "Which website opens first?" 3 phones race: 1 giant homepage video, 2 pop-ups, 3 just the menu + order button. Comment the number you picked.
const T_GO = S('l5') + .05;
const T_E = S('l9') - .2;
const bM = t => blinkAt(t, 2.1);
const W3 = 300, H3 = W3 * 16 / 9;
const X3 = [182, 540, 898];
const done2 = T_GO + 1.0, done3 = T_GO + 1.35;
const pops = [['Accept cookies?', '#ffd84d'], ['Join our newsletter!', '#ff9fc4'], ['Chat with us!', '#7dffb0'], ['Get our app!', '#8fd3ff']];
const closeT = () => L.l6.words.filter(w => /close/i.test(w.w)).map(w => w.s);

function bar(t, p, col) { return `<rect x="30" y="${H3 - 70}" width="${W3 - 60}" height="18" rx="9" fill="#00000022"/><rect x="30" y="${H3 - 70}" width="${f2((W3 - 60) * clamp(p))}" height="18" rx="9" fill="${col}"/>`; }
function spinner(t, x, y, c = '#fff') { return `<g transform="translate(${x} ${y}) rotate(${f2(t * 400)})"><circle r="34" fill="none" stroke="${c}" stroke-opacity=".25" stroke-width="10"/><path d="M0 -34 A34 34 0 0 1 34 0" stroke="${c}" stroke-width="10" fill="none" stroke-linecap="round"/></g>`; }
function p1(t) {
  if (t < T_GO) return `<rect width="${W3}" height="${H3}" fill="#1b1b24"/><rect x="20" y="110" width="${W3 - 40}" height="200" rx="16" fill="${lin([[0, '#3a2f6b'], [1, '#6b3a5c']])}"/><path d="M130 170 L180 210 L130 250Z" fill="#fff"/>
     <text x="${W3 / 2}" y="370" font-family="Archivo Black" font-size="26" fill="#fff" text-anchor="middle">HOMEPAGE</text><text x="${W3 / 2}" y="405" font-family="Archivo Black" font-size="26" fill="#fff" text-anchor="middle">VIDEO</text>`;
  if (t < S('l8') + .3) { const p = .85 * (1 - Math.exp(-(t - T_GO) * .35)); return `<rect width="${W3}" height="${H3}" fill="#1b1b24"/>${spinner(t, W3 / 2, H3 / 2 - 40)}<text x="${W3 / 2}" y="${H3 / 2 + 50}" font-family="Inter" font-weight="800" font-size="24" fill="#aaa" text-anchor="middle">Loading video...</text>${bar(t, p, '#8b6cff')}`; }
  return `<rect width="${W3}" height="${H3}" fill="${lin([[0, '#3a2f6b'], [1, '#6b3a5c']])}"/><text x="${W3 / 2}" y="${H3 / 2 - 10}" font-family="DM Serif" font-size="40" fill="#fff" text-anchor="middle">Welcome to</text><text x="${W3 / 2}" y="${H3 / 2 + 40}" font-family="DM Serif" font-size="40" fill="#fff" text-anchor="middle">our story...</text>`;
}
function page(title, col) {
  return `<rect width="${W3}" height="${H3}" fill="#fbf7f1"/><rect width="${W3}" height="70" fill="#fff"/><text x="20" y="46" font-family="DM Serif" font-size="30" fill="#2b1a12">${title}</text>
   <rect x="20" y="90" width="${W3 - 40}" height="150" rx="14" fill="${lin([[0, '#d9a15b'], [1, '#7d4a2b']])}"/>
   ${[['Karak', '8'], ['Latte', '14'], ['Croissant', '9']].map(([a, b], i) => `<text x="24" y="${290 + i * 40}" font-family="Inter" font-weight="600" font-size="24" fill="#2b1a12">${a}</text><text x="${W3 - 24}" y="${290 + i * 40}" font-family="Inter" font-weight="800" font-size="24" fill="#b5763f" text-anchor="end">AED ${b}</text>`).join('')}`;
}
function p2(t) {
  if (t < T_GO) return page('Café Two', '#e84a5f') + pops.map((p, i) => `<g transform="translate(${30 + i * 12} ${120 + i * 70})"><rect width="${W3 - 70}" height="80" rx="14" fill="${p[1]}" stroke="#0d0a12" stroke-width="3"/><text x="16" y="50" font-family="Inter" font-weight="800" font-size="20" fill="#0d0a12">${p[0]}</text></g>`).join('');
  if (t < done2) return `<rect width="${W3}" height="${H3}" fill="#f4f4f7"/>${spinner(t, W3 / 2, H3 / 2 - 40, '#888')}${bar(t, seg(t, T_GO, done2), '#e84a5f')}`;
  const cl = closeT();
  let s = page('Café Two');
  pops.forEach((p, i) => {
    const on = done2 + .15 + i * .25; const off = i < 3 ? cl[i] + .15 : 99;
    if (t > on && t < off) s += `<g transform="translate(${W3 / 2} ${200 + i * 90}) scale(${f2(sp(t, on, .25))})"><rect x="${-W3 / 2 + 15}" y="-80" width="${W3 - 30}" height="200" rx="20" fill="${p[1]}" stroke="#0d0a12" stroke-width="4"/><text x="0" y="10" font-family="Inter" font-weight="800" font-size="24" fill="#0d0a12" text-anchor="middle">${p[0]}</text><circle cx="${W3 / 2 - 40}" cy="-55" r="20" fill="#0d0a12"/><path d="M${W3 / 2 - 48} -63 l16 16 m0 -16 l-16 16" stroke="#fff" stroke-width="4"/></g>`;
  });
  cl.forEach(c => s += tap(W3 / 2 + 110, 160, t, c));
  if (t > En('l6') - .2) s += `<rect width="${W3}" height="${H3}" fill="#000" opacity=".45"/>`;
  return s;
}
function p3(t) {
  if (t < T_GO) return page('Café Three') + `<rect x="20" y="420" width="${W3 - 40}" height="70" rx="35" fill="#1f8a4c"/><text x="${W3 / 2}" y="465" font-family="Inter" font-weight="800" font-size="26" fill="#fff" text-anchor="middle">Order now</text>`;
  if (t < done3) return `<rect width="${W3}" height="${H3}" fill="#f4f4f7"/>${spinner(t, W3 / 2, H3 / 2 - 40, '#888')}${bar(t, seg(t, T_GO, done3), '#1f8a4c')}`;
  const ord = t > S('l7') + .3;
  return page('Café Three') + `<rect x="20" y="420" width="${W3 - 40}" height="70" rx="35" fill="${ord ? '#0d6b36' : '#1f8a4c'}"/><text x="${W3 / 2}" y="465" font-family="Inter" font-weight="800" font-size="26" fill="#fff" text-anchor="middle">${ord ? 'Ordered ✓' : 'Order now'}</text>` + tap(W3 / 2, 455, t, S('l7') + .15);
}
function phones(t, o = {}) {
  const focus = t < S('l2') - .1 ? -1 : t < S('l3') - .1 ? 0 : t < S('l4') - .1 ? 1 : t < T_GO - .1 ? 2 : -1;
  const y = o.y ?? 900;
  return [p1, p2, p3].map((f, i) => {
    const on = focus === i, dim = focus >= 0 && !on;
    const k = sp(t, -.15 + i * .08, .35);
    const sc = (o.s ?? 1.15) * k * (on ? 1.1 : 1);
    const win = (i === 2 && t > done3 + .2) || (i === 1 && t > En('l6') - .2) || (i === 0 && t > S('l8') + .3);
    const inner = `<g transform="translate(${-W3 / 2} ${-H3 / 2})">${f(t)}</g>`;
    let g = phoneMock(X3[i] + (o.dx ? o.dx[i] : 0), y + Math.sin(t * 2.2 + i) * 8, W3, (i - 1) * 2.5, '', { inner, s: sc, op: dim ? .45 : 1 });
    g += `<g transform="translate(${X3[i]} ${y - H3 / 2 * (o.s ?? 1.15) - 70}) scale(${f2(k * (on ? 1.2 : 1))})"><circle r="56" fill="${['#8b6cff', '#e84a5f', '#1f8a4c'][i]}" stroke="#fff" stroke-width="7"/><text x="0" y="24" font-family="Archivo Black" font-size="66" fill="#fff" text-anchor="middle">${i + 1}</text></g>`;
    if (win && !o.noTags) {
      const tag = i === 2 ? ['FIRST', '#7dffb0', '#0d0a12'] : i === 1 ? ['SHE LEFT', '#e84a5f', '#fff'] : ['TOO LATE', '#e84a5f', '#fff'];
      const at = i === 2 ? done3 + .2 : i === 1 ? En('l6') - .2 : S('l8') + .3;
      g += sticker(tag[0], X3[i], y + 90, sp(t, at, .35), { bg: tag[1], fg: tag[2], rot: (i - 1) * 5, size: 44 });
    }
    return g;
  }).join('');
}
function frame(t) {
  let s = blobBg(t, ['#8b6cff', '#ffc57a', '#2f8a86'], ['#1c1838', '#36264f']);
  if (t < T_E) {
    s += phones(t);
    s += banner('WHICH ONE OPENS FIRST?', 300, sp(t, -.25, .4) * (1 - seg(t, S('l2') - .3, S('l2'))), { size: 58 });
    if (t > S('l2') - .3) s += chip(t, S('l2') - .3, 'PICK ONE NOW', 540, 260, '#ffd84d');
    if (t > T_GO - .1 && t < T_GO + .9) s += `<text x="540" y="${f2(1000)}" font-family="Archivo Black" font-size="${f2(220 * sp(t, T_GO - .1, .3))}" fill="#ffd84d" stroke="#0d0a12" stroke-width="14" paint-order="stroke" text-anchor="middle" opacity="${f2(1 - seg(t, T_GO + .6, T_GO + .9))}">GO!</text>`;
    const m = env('maya', t);
    if (t > T_GO + .8) s += react(t, T_GO + .8, maya({ x: 0, y: 575, s: .95, t, talk: m, mood: t < S('l7') ? (t > S('l6') + .6 ? 'annoyed' : 'neutral') : 'happy', blink: bM(t), look: [-.3, .2] }), 'MAYA', { col: '#f0805e', x: 540, y: 1370 });
  } else {
    s = endStage(t - T_E) + phones(t, { s: 1.0, y: 860, noTags: true });
    s += `<text x="540" y="290" font-family="Archivo Black" font-size="64" fill="#fff" text-anchor="middle" opacity="${f2(sp(t, T_E, .4))}">Which did you pick?</text>`;
    s += commentBox(t, sp(t, T_E + .25, .45), '1, 2 or 3', 'comment the number', 1420);
  }
  return finish(t, s, { liveEnd: T_E, capEnd: T_E, cuts: [T_E], pill: false, accent: ['first?', 'video.', 'pop-ups.', 'menu', 'go!', 'forget', 'three.', 'ordered.', 'wait'], endNoCap: ['l9'], capY: () => 1650 });
}
