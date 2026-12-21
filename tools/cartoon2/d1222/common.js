// common.js (12-20 v2 shorts): shared helpers appended before each scene
const L = {}; TL.lines.forEach(l => L[l.id] = l);
const TOTAL = TL.total;
const S = id => L[id].start, En = id => L[id].end;
const env = envK;
function bigPhone(t, content, o = {}) {
  const pw = 600, ph = 1200, sc = o.s || .9;
  const scr = clip(`<rect x="0" y="0" width="600" height="1200" rx="44"/>`);
  return `<g transform="translate(${o.x || 540} ${o.y || 860}) scale(${f2(sc)}) rotate(${f2(o.rot || 0)})">
   <rect x="${-pw / 2 - 18}" y="${-ph / 2 - 18}" width="${pw + 36}" height="${ph + 36}" rx="70" fill="#0e0e14" filter="${shadowF(30, 40, .55)}"/>
   <g transform="translate(${-pw / 2} ${-ph / 2})"><g clip-path="${scr}">${content}</g></g>
   <rect x="-70" y="${-ph / 2 + 8}" width="140" height="34" rx="17" fill="#0e0e14"/></g>`;
}
function blobBg(t, cols = ['#ffc57a', '#6c4cf5', '#2f8a86'], g = ['#2a2350', '#43305e']) {
  return `<rect width="1080" height="1920" fill="${lin([[0, g[0]], [1, g[1]]])}"/>
   ${Array.from({ length: 9 }, (_, i) => `<circle cx="${f2((i * 233 + Math.sin(t * .6 + i) * 30) % 1080)}" cy="${(i * 397) % 1920}" r="${70 + (i % 3) * 40}" fill="${cols[i % 3]}" opacity=".18" filter="${blurF(30)}"/>`).join('')}`;
}
// round reaction bubble with a character inside (inner drawn around 0,0 bottom)
function react(t, at, inner, label, o = {}) {
  const k = sp(t, at, .4); if (k <= 0) return '';
  return `<g transform="translate(${o.x ?? 870} ${o.y ?? 1380}) scale(${f2(k)})"><circle r="150" fill="${o.bg || '#3c2c55'}" stroke="#fff" stroke-width="10"/>
     <g clip-path="${clip('<circle r="140"/>')}">${inner}</g>
     <rect x="-${o.lw || 90}" y="120" width="${(o.lw || 90) * 2}" height="56" rx="28" fill="${o.col || '#e84a5f'}"/><text x="0" y="160" font-family="Archivo Black" font-size="32" fill="#fff" text-anchor="middle">${label}</text></g>`;
}
// DM-style chat screen (600x1200). msgs: [{at, me, text|img|voice}] ; header {name, sub, col, letter}
function dmScreen(t, h, msgs, o = {}) {
  let y = 200, out = '';
  const vis = msgs.filter(m => t >= m.at);
  const items = vis.map(m => {
    const k = sp(t, m.at, .35);
    let hgt, body;
    if (m.img) { hgt = m.ih || 430; body = `<g transform="translate(${m.me ? 170 : 30} 0)"><rect width="400" height="${hgt}" rx="26" fill="#ddd"/><g clip-path="${clip(`<rect width="400" height="${hgt}" rx="26"/>`)}">${m.img}</g></g>`; }
    else if (m.voice) { hgt = 110; const pr = clamp((t - m.at) / m.vdur); body = `<g transform="translate(30 0)"><rect width="470" height="110" rx="55" fill="#efefef"/><circle cx="55" cy="55" r="34" fill="#7c5cff"/><path d="M45 38 L45 72 M65 38 L65 72" stroke="#fff" stroke-width="9" stroke-linecap="round"/>
        ${Array.from({ length: 22 }, (_, i) => { const a = 12 + Math.abs(Math.sin(i * 1.9 + 1)) * 30; const on = i / 22 < pr; return `<rect x="${110 + i * 13}" y="${55 - a / 2}" width="7" height="${f2(a)}" rx="3" fill="${on ? '#7c5cff' : '#b9b9c4'}"/>`; }).join('')}
        <text x="440" y="66" font-family="Inter" font-weight="800" font-size="26" fill="#555" text-anchor="end">${m.vlabel ? m.vlabel(t) : ''}</text></g>`; }
    else {
      const lines = m.text.split('\n'); hgt = 34 + lines.length * 46; const wdt = Math.min(470, Math.max(...lines.map(s => measure(s, 34, 'Inter'))) + 60);
      const x = m.me ? 570 - wdt : 30;
      body = `<rect x="${x}" y="0" width="${f2(wdt)}" height="${hgt}" rx="30" fill="${m.me ? '#7c5cff' : '#efefef'}"/>` + lines.map((s, i) => `<text x="${x + 30}" y="${58 + i * 46}" font-family="Inter" font-weight="600" font-size="34" fill="${m.me ? '#fff' : '#111'}">${esc(s)}</text>`).join('');
    }
    return { k, hgt, body, m };
  });
  const total = items.reduce((a, it) => a + it.hgt + 26, 0);
  const shift = Math.max(0, total - (o.room || 860));
  items.forEach(it => {
    out += `<g transform="translate(0 ${f2(y - shift)}) translate(${it.m.me ? 560 : 40} ${it.hgt / 2}) scale(${f2(it.k)}) translate(${it.m.me ? -560 : -40} ${-it.hgt / 2})">${it.body}</g>`;
    y += it.hgt + 26;
  });
  return `<rect width="600" height="1200" fill="#fff"/>${out}
   <rect width="600" height="150" fill="#fff"/><rect y="149" width="600" height="2" fill="#e6e6ea"/>
   <path d="M40 95 l-18 -18 l18 -18" stroke="#111" stroke-width="7" fill="none" stroke-linecap="round"/>
   <circle cx="110" cy="80" r="40" fill="${h.col || '#ff7aa6'}"/><text x="110" y="95" font-family="Archivo Black" font-size="38" fill="#fff" text-anchor="middle">${h.letter || 'S'}</text>
   <text x="168" y="74" font-family="Inter" font-weight="800" font-size="32" fill="#111">${esc(h.name)}</text>
   <text x="168" y="112" font-family="Inter" font-weight="400" font-size="24" fill="#888">${esc(h.sub || 'Active 3h ago')}</text>
   <rect y="1080" width="600" height="120" fill="#fff"/><rect x="30" y="1100" width="540" height="76" rx="38" fill="none" stroke="#ddd" stroke-width="3"/><text x="70" y="1148" font-family="Inter" font-weight="400" font-size="28" fill="#aaa">Message...</text>`;
}
function clockChip(t, at, txt, col = '#ffd84d') { return chip(t, at, txt, 860, 250, col); }
function notifBanner(t, at, title, body, o = {}) {
  const k = E.out(seg(t, at, at + .4)); if (k <= 0) return '';
  const y = lerp(-200, o.y ?? 260, k);
  return `<g transform="translate(540 ${f2(y)})"><rect x="-480" y="-100" width="960" height="${o.h || 200}" rx="44" fill="#f4f4f7" fill-opacity=".97" filter="${shadowF(14, 20, .4)}"/>
   <rect x="-440" y="-62" width="80" height="80" rx="20" fill="${o.col || '#2b7cff'}"/><text x="-400" y="-8" font-family="Archivo Black" font-size="40" fill="#fff" text-anchor="middle">${o.letter || 'C'}</text>
   <text x="-335" y="-36" font-family="Inter" font-weight="800" font-size="34" fill="#111">${esc(title)}</text><text x="420" y="-36" font-family="Inter" font-weight="400" font-size="26" fill="#888" text-anchor="end">now</text>
   ${body.split('\n').map((s, i) => `<text x="-335" y="${12 + i * 44}" font-family="Inter" font-weight="600" font-size="34" fill="#333">${esc(s)}</text>`).join('')}</g>`;
}
function sparkle(x, y, r, t, ph = 0) { const k = .6 + .4 * Math.sin(t * 9 + ph); return `<path d="M${x} ${f2(y - r * k)} L${f2(x + r * .22 * k)} ${f2(y - r * .22 * k)} L${f2(x + r * k)} ${y} L${f2(x + r * .22 * k)} ${f2(y + r * .22 * k)} L${x} ${f2(y + r * k)} L${f2(x - r * .22 * k)} ${f2(y + r * .22 * k)} L${f2(x - r * k)} ${y} L${f2(x - r * .22 * k)} ${f2(y - r * .22 * k)}Z" fill="#fff" filter="${glowF(8, '#bfe9ff', .9)}"/>`; }
