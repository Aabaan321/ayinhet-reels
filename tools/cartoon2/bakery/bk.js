// Reel: Sweet Crumbs bakery mishears every name (Friday's storyline, v2 visuals)
const L = {}; TL.lines.forEach(l => L[l.id] = l);
const TOTAL = TL.total;
const S = id => L[id].start, En = id => L[id].end;
const env = (who, t) => { const e = TL.env[who]; if (!e) return 0; const i = Math.round(t * 30); return e[Math.max(0, Math.min(e.length - 1, i))] || 0; };
const speaking = t => TL.lines.find(l => t >= l.start - .05 && t <= l.end + .15);

// shot boundaries
const T_B = S('l2') - .3, T_C = En('l3') + .3, T_D = S('l5') - .3, T_E = En('l6') + .3, T_F = S('l8') - .25,
  T_G = S('l9') - .3, T_H = En('l10') + .3, T_I = S('l13') - .2, T_J = S('l14') - .3;

function camT(x, y, z, rot = 0) { return `translate(540 960) rotate(${f2(rot)}) scale(${f2(z)}) translate(${f2(-x)} ${f2(-y)})`; }
function shake(t, at, amt = 18, dur = .35) { const k = seg(t, at, at + dur); if (k <= 0 || k >= 1) return [0, 0]; const d = amt * (1 - k); return [Math.sin(t * 90) * d, Math.cos(t * 77) * d]; }

// ---------- generic illustrated person ----------
// c: x,y,s,t,talk,mood,blink,look,headRot, body:'round'|'slim', skin, top, topD, legs, hair, hairC, extras
function person(c) {
  const t = c.t, talk = c.talk || 0, mood = c.mood || 'neutral', skin = c.skin || '#d9a273';
  const skinD = c.skinD || shadeC(skin, -.14), top = c.top || '#5b7cfa', topD = c.topD || shadeC(top, -.16), hairC = c.hairC || '#2a1b14';
  const round = c.body === 'round', br = Math.sin(t * 2.2 + (c.seed || 0)) * 4;
  const hb = talk * 6 * Math.sin(t * 17 + (c.seed || 0)) + br * .5;
  const H = c.h || 1;                               // height factor
  const neckY = round ? -770 : -880 * H, headY = (round ? -880 : -1040 * H) + hb + (c.headY || 0);
  const shX = round ? 200 : 150, shY = round ? -650 : -830 * H;
  const armL = c.armL || [14, -10], armR = c.armR || [-14, 10];
  const lower = c.sleeve === 'short' ? skin : null;
  const LA = limb(-shX, shY + br, armL[0], armL[1], round ? 165 : 185 * H, round ? 160 : 170 * H, round ? 80 : 62, top, skin, round ? 44 : 34, lower ? { lower } : { cuff: topD, shade: 'rgba(0,0,0,.16)' });
  const RA = limb(shX, shY + br, armR[0], armR[1], round ? 165 : 185 * H, round ? 160 : 170 * H, round ? 80 : 62, top, skin, round ? 44 : 34, lower ? { lower } : { cuff: topD, shade: 'rgba(0,0,0,.16)' });
  const body = round
    ? `M${P(-150, -760 + br)} C${P(-290, -700 + br, -300, -330, -200, -250)} L${P(200, -250)} C${P(300, -330, 290, -700 + br, 150, -760 + br)} Z`
    : (c.dress ? `M${P(-115, -900 * H + br)} C${P(-180, -880 * H, -190, -640 * H, -170, -560 * H)} L${P(-250, -80)} Q${P(0, -40, 250, -80)} L${P(170, -560 * H)} C${P(190, -640 * H, 180, -880 * H, 115, -900 * H + br)}Z`
      : `M${P(-120, -900 * H + br)} C${P(-190, -880 * H + br, -215, -600 * H, -200, -410 * H)} Q${P(0, -380 * H, 200, -410 * H)} C${P(215, -600 * H, 190, -880 * H + br, 120, -900 * H + br)}Z`);
  const bodyClip = clip(`<path d="${body}"/>`);
  const eyeO = { look: c.look || [0, 0], blink: c.blink || 0, skin, lid: mood === 'annoyed' ? .45 : mood === 'smug' ? .35 : mood === 'sad' ? .25 : 0, wide: mood === 'shock' ? 1 : 0, iris: c.iris || '#3b2418' };
  const browA = { angry: .9, annoyed: .5, sad: -.7, shock: -.4, happy: -.2, smug: .3, nervous: -.6 }[mood] ?? 0;
  const browLift = { shock: 30, sad: 10, happy: 8, nervous: 14 }[mood] ?? 0;
  const R = round ? 172 : 146, ex = round ? 62 : 54, er = round ? 34 : 30;
  // hair
  const hs = c.hair || 'short';
  let hairBack = '', hairFront = '';
  if (hs === 'long' || hs === 'bun' || hs === 'pigtails') {
    hairBack = `<ellipse cx="0" cy="-20" rx="${R + 20}" ry="${R + 18}" fill="${hairC}"/>` + (hs === 'long' ? `<path d="M${-R - 10} 0 Q${-R - 40} 220 ${-R + 30} 300 L${-R + 60} 40Z M${R + 10} 0 Q${R + 40} 220 ${R - 30} 300 L${R - 60} 40Z" fill="${hairC}"/>` : '')
      + (hs === 'bun' ? `<circle cx="0" cy="${-R - 40}" r="70" fill="${hairC}"/>` : '')
      + (hs === 'pigtails' ? `<circle cx="${-R - 50}" cy="20" r="62" fill="${hairC}"/><circle cx="${R + 50}" cy="20" r="62" fill="${hairC}"/><circle cx="${-R - 14}" cy="0" r="16" fill="#ff5d8f"/><circle cx="${R + 14}" cy="0" r="16" fill="#ff5d8f"/>` : '');
    hairFront = `<path d="M${-R} -30 Q${-R * .4} ${-R - 20} ${R * .3} ${-R + 10} Q${R * .9} ${-R * .6} ${R} -20 Q${R * .6} ${-R * .55} ${R * .05} ${-R * .5} Q${-R * .6} ${-R * .55} ${-R} -30Z" fill="${hairC}"/>`;
  } else if (hs === 'short') {
    hairFront = `<path d="M${-R - 4} 10 C${-R - 10} ${-R - 20} ${R + 10} ${-R - 30} ${R + 4} 10 C${R - 10} -60 ${R * .5} ${-R * .6} ${R * .2} ${-R * .62} C${-R * .2} ${-R * .48} ${-R * .7} ${-R * .6} ${-R + 8} 10Z" fill="${hairC}"/>`;
  } else if (hs === 'quiff') {
    hairFront = `<path d="M${-R - 4} 20 C${-R - 20} ${-R - 10} ${-R * .2} ${-R - 90} ${R * .5} ${-R - 50} C${R + 20} ${-R - 10} ${R + 10} -40 ${R + 4} 20 C${R - 14} -70 ${R * .4} ${-R * .62} 0 ${-R * .66} C${-R * .5} ${-R * .62} ${-R + 10} -50 ${-R + 10} 20Z" fill="${hairC}"/>`;
  } else if (hs === 'bald') {
    hairFront = `<path d="M${-R + 4} 30 C${-R - 6} -40 ${-R + 8} -90 ${-R + 36} -108 C${-R + 24} -70 ${-R + 34} -40 ${-R + 46} -24 C${-R + 28} -10 ${-R + 18} 10 ${-R + 14} 40Z" fill="${hairC}"/><path d="M${R - 4} 30 C${R + 6} -40 ${R - 8} -90 ${R - 36} -108 C${R - 24} -70 ${R - 34} -40 ${R - 46} -24 C${R - 28} -10 ${R - 18} 10 ${R - 14} 40Z" fill="${hairC}"/><ellipse cx="-40" cy="${-R * .7}" rx="50" ry="22" fill="#fff" opacity=".22" transform="rotate(-18 -40 ${-R * .7})"/>`;
  }
  let extras = '';
  if (c.mustache) extras += `<path d="M${-ex * 1.6} ${er * 2.2} C${-ex * 1.2} ${er * 1.2} ${-ex * .4} ${er * 1.4} 0 ${er * 1.8} C${ex * .4} ${er * 1.4} ${ex * 1.2} ${er * 1.2} ${ex * 1.6} ${er * 2.2} C${ex * 1.8} ${er * 2.6} ${ex * 1.5} ${er * 2.7} ${ex * 1.2} ${er * 2.4} C${ex * .8} ${er * 2.2} ${ex * .3} ${er * 2.2} 0 ${er * 2.4} C${-ex * .3} ${er * 2.2} ${-ex * .8} ${er * 2.2} ${-ex * 1.2} ${er * 2.4} C${-ex * 1.5} ${er * 2.7} ${-ex * 1.8} ${er * 2.6} ${-ex * 1.6} ${er * 2.2}Z" fill="${c.mustacheC || hairC}"/>`;
  if (c.beard) extras += `<path d="M${-R + 10} 20 Q${-R + 20} ${R + 30} 0 ${R + 40} Q${R - 20} ${R + 30} ${R - 10} 20 Q${R * .6} ${R * .8} 0 ${R * .85} Q${-R * .6} ${R * .8} ${-R + 10} 20Z" fill="${hairC}"/>`;
  if (c.glasses) extras += `<g fill="none" stroke="#2a2a33" stroke-width="7"><circle cx="${-ex}" cy="${-4}" r="${er * 1.45}"/><circle cx="${ex}" cy="${-4}" r="${er * 1.45}"/><path d="M${-ex + er * 1.45} -8 Q0 -22 ${ex - er * 1.45} -8"/></g><path d="M${-ex - er} ${-er} l${er * .7} ${er * .5}" stroke="#fff" stroke-width="5" opacity=".6"/>`;
  if (c.sweat) extras += `<path d="M${R - 30} ${-R * .45} q16 26 0 40 q-16 -14 0 -40Z" fill="#9fd8ff" stroke="#3a7ab0" stroke-width="3" transform="translate(0 ${f2((t * 60) % 30)})"/>`;
  let hat = '';
  if (c.chefHat) hat = `<g transform="translate(0 ${-R + 10})"><rect x="-120" y="-70" width="240" height="80" rx="10" fill="#f7f4ef"/><rect x="-120" y="-10" width="240" height="22" fill="#e6e0d6"/>
    <circle cx="-90" cy="-120" r="70" fill="#fffdf9"/><circle cx="0" cy="-160" r="88" fill="#fffdf9"/><circle cx="90" cy="-120" r="70" fill="#fffdf9"/><ellipse cx="30" cy="-150" rx="70" ry="50" fill="#ece6dc" opacity=".5"/></g>`;
  const head = `<g transform="translate(${f2(c.headX || 0)} ${f2(headY)}) rotate(${f2((c.headRot || 0) + talk * 2.4 * Math.sin(t * 9))})">
    ${hairBack}
    <circle cx="${-R + 6}" cy="12" r="${R * .2}" fill="${skinD}"/><circle cx="${R - 6}" cy="12" r="${R * .2}" fill="${skinD}"/>
    <ellipse cx="0" cy="0" rx="${R}" ry="${R * 1.04}" fill="${skin}"/>
    <ellipse cx="${R * .22}" cy="${R * .25}" rx="${R * .85}" ry="${R * .85}" fill="${skinD}" opacity=".2"/>
    ${c.earrings ? `<circle cx="${-R + 4}" cy="44" r="12" fill="#ffd76a"/><circle cx="${R - 4}" cy="44" r="12" fill="#ffd76a"/>` : ''}
    ${eye(-ex, -10, er, eyeO)}${eye(ex, -10, er, eyeO)}
    ${c.lashes ? `<path d="M${-ex - er * 1.1} ${-er * .6} l-16 -10 M${ex + er * 1.1} ${-er * .6} l16 -10" stroke="#1a0d08" stroke-width="7" stroke-linecap="round"/>` : ''}
    ${brow(-ex, -er * 2 - 4, er * 2.4, browA, browLift, hairC === '#e8e4dc' ? '#b9b2a6' : hairC, round ? 22 : 15, -1)}${brow(ex, -er * 2 - 4, er * 2.4, browA, browLift + (mood === 'smug' ? 12 : 0), hairC === '#e8e4dc' ? '#b9b2a6' : hairC, round ? 22 : 15, 1)}
    <ellipse cx="${-R * .6}" cy="${R * .3}" rx="${R * .17}" ry="${R * .1}" fill="#e8706a" opacity="${c.blush || .35}"/><ellipse cx="${R * .6}" cy="${R * .3}" rx="${R * .17}" ry="${R * .1}" fill="#e8706a" opacity="${c.blush || .35}"/>
    ${mouth(0, R * .6, round ? 74 : 56, talk, mood, { lip: c.lip || '#7a3324' })}
    ${c.beard ? '' : ''}${extras}
    ${round || c.bigNose ? `<ellipse cx="0" cy="${R * .2}" rx="${R * .2}" ry="${R * .17}" fill="${skinD}"/><ellipse cx="-6" cy="${R * .14}" rx="10" ry="7" fill="#fff" opacity=".25"/>` : `<path d="M-4 ${R * .25} Q10 ${R * .4} -8 ${R * .45}" stroke="${skinD}" stroke-width="9" fill="none" stroke-linecap="round"/>`}
    ${hairFront}${hat}
  </g>`;
  // torso details
  let torso = '';
  if (c.chef) torso += `<path d="M-60 -740 L0 -660 L60 -740" fill="none" stroke="#e1dbd0" stroke-width="10"/>${[-520, -440, -360].map(y => `<circle cx="-45" cy="${y}" r="13" fill="#d9cfc0"/><circle cx="45" cy="${y}" r="13" fill="#d9cfc0"/>`).join('')}
      <path d="M-70 -770 Q0 -700 70 -770 L60 -735 Q0 -690 -60 -735Z" fill="#e84a76"/>
      <path d="M-170 -460 L170 -460 L200 -260 L-200 -260Z" fill="#f48fb1"/><path d="M-170 -460 L170 -460 L172 -440 L-172 -440Z" fill="#e7769c"/>`;
  if (c.tie) torso += `<path d="M-50 ${-880 * H} L0 ${-830 * H} L50 ${-880 * H}" fill="#fff"/><path d="M-12 ${-850 * H} L12 ${-850 * H} L22 ${-620 * H} L0 ${-590 * H} L-22 ${-620 * H}Z" fill="${c.tie}"/>`;
  if (c.blazer) torso += `<path d="M-120 ${-900 * H} L-40 ${-700 * H} L-60 ${-420 * H} L-200 ${-420 * H} Z M120 ${-900 * H} L40 ${-700 * H} L60 ${-420 * H} L200 ${-420 * H}Z" fill="${c.blazer}" opacity=".95"/>`;
  if (c.necklace) torso += `<path d="M-60 ${-890 * H} Q0 ${-820 * H} 60 ${-890 * H}" stroke="#ffe08a" stroke-width="6" fill="none"/><circle cx="0" cy="${-830 * H}" r="10" fill="#fff6c9"/>`;
  if (c.collar) torso += `<path d="M-90 ${-900 * H} L0 ${-820 * H} L90 ${-900 * H} L60 ${-910 * H} L0 ${-860 * H} L-60 ${-910 * H}Z" fill="${c.collar}"/>`;
  const legs = c.seated ? '' : round
    ? `<rect x="-130" y="-280" width="100" height="270" rx="40" fill="${c.legs || '#3a2d40'}"/><rect x="30" y="-280" width="100" height="270" rx="40" fill="${c.legs || '#3a2d40'}"/><ellipse cx="-80" cy="-12" rx="78" ry="34" fill="#20160f"/><ellipse cx="80" cy="-12" rx="78" ry="34" fill="#20160f"/>`
    : `<path d="M-100 ${-420 * H} L-40 ${-420 * H} L-50 -20 L-110 -20Z" fill="${c.legs || '#33507a'}"/><path d="M100 ${-420 * H} L40 ${-420 * H} L50 -20 L110 -20Z" fill="${c.legs || '#33507a'}"/><ellipse cx="-90" cy="-14" rx="62" ry="26" fill="${c.shoes || '#20160f'}"/><ellipse cx="90" cy="-14" rx="62" ry="26" fill="${c.shoes || '#20160f'}"/>`;
  return `<g transform="translate(${f2(c.x)} ${f2(c.y)}) scale(${f2((c.s || 1) * (c.flip ? -1 : 1))} ${f2(c.s || 1)}) rotate(${f2(c.lean || 0)})">
   ${c.seated || c.noShadow ? '' : shadow(0, 0, round ? 260 : 200)}${legs}
   ${c.behindArms ? LA.svg + RA.svg : ''}
   <path d="${body}" fill="${top}"/>
   <g clip-path="${bodyClip}"><ellipse cx="${round ? 140 : 110}" cy="${round ? -460 : -640 * H}" rx="${round ? 210 : 140}" ry="${round ? 320 : 300}" fill="${topD}" opacity=".45"/></g>
   ${torso}
   <path d="M-34 ${neckY - (round ? 0 : 20)} Q0 ${neckY + 22} 34 ${neckY - (round ? 0 : 20)} L28 ${neckY - 50} L-28 ${neckY - 50}Z" fill="${skinD}"/>
   ${c.behindArms ? '' : LA.svg + RA.svg}
   ${c.prop ? c.prop(LA, RA) : ''}
   ${head}
  </g>`;
}
function shadeC(hex, k) { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = n >> 8 & 255, b = n & 255; const f = v => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k))); return '#' + [f(r), f(g), f(b)].map(v => v.toString(16).padStart(2, '0')).join(''); }

// cast
const BAKER = (o) => person({ body: 'round', skin: '#e6b08a', top: '#fbf8f2', topD: '#d9d1c4', hair: 'bald', hairC: '#6b4a34', mustache: true, mustacheC: '#5a3a26', chefHat: true, chef: true, legs: '#4a4a58', seed: 1, ...o });
const KID = (o) => person({ body: 'slim', h: .78, skin: '#c98a5e', top: '#ffcf4a', hair: 'pigtails', hairC: '#3a2216', lashes: true, seed: 2, ...o });
const DAD = (o) => person({ body: 'slim', skin: '#c98a5e', top: '#5f8fe8', hair: 'short', hairC: '#2a1b14', beard: true, seed: 3, collar: '#4b78cf', ...o });
const COWORK = (o) => person({ body: 'slim', skin: '#f0c7a3', top: '#7d5bd6', hair: 'bun', hairC: '#c46a2a', glasses: true, lashes: true, earrings: true, seed: 4, ...o });
const JIM = (o) => person({ body: 'slim', skin: '#f2c9a8', top: '#6b7a8f', hair: 'bald', hairC: '#e8e4dc', glasses: true, mustache: true, mustacheC: '#d9d4ca', tie: '#b23a48', blazer: '#4a5568', seed: 5, ...o });
const PROP = (o) => person({ body: 'slim', skin: '#d9a273', top: '#2b2f3f', hair: 'quiff', hairC: '#1b120e', tie: '#c2263f', collar: '#ffffff', seed: 6, ...o });
const LINA = (o) => person({ body: 'slim', skin: '#b97a55', top: '#c2185b', dress: true, hair: 'long', hairC: '#1d120e', lashes: true, earrings: true, necklace: true, lip: '#a12a4a', seed: 7, ...o });

// ---------- props ----------
function wallPhone(x, y, t, off = 0) { return `<g transform="translate(${x} ${y})"><rect x="-50" y="-90" width="100" height="180" rx="20" fill="#e84a76"/><rect x="-36" y="-70" width="72" height="60" rx="8" fill="#ffd6e4"/>
  ${[0, 1, 2].map(r => [0, 1, 2].map(c => `<circle cx="${-24 + c * 24}" cy="${10 + r * 22}" r="8" fill="#fff"/>`).join('')).join('')}${off ? '' : `<rect x="-62" y="-110" width="40" height="200" rx="18" fill="#c83a62"/>`}</g>`; }
function handset(x, y, rot) { return `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(rot)})"><rect x="-22" y="-110" width="44" height="220" rx="20" fill="#c83a62"/><rect x="-34" y="-120" width="68" height="56" rx="24" fill="#e84a76"/><rect x="-34" y="70" width="68" height="56" rx="24" fill="#e84a76"/></g>`; }
function cord(x1, y1, x2, y2) { let d = `M${f2(x1)} ${f2(y1)}`; const n = 16; for (let i = 1; i <= n; i++) { const k = i / n, x = lerp(x1, x2, k), y = lerp(y1, y2, k) + Math.sin(k * Math.PI) * 120; d += ` Q${f2(x + (i % 2 ? 18 : -18))} ${f2(y - 10)} ${f2(x)} ${f2(y)}`; } return `<path d="${d}" stroke="#c83a62" stroke-width="7" fill="none"/>`; }
function cake(x, y, s, line1, line2, t, o = {}) {
  const fl = i => `<path d="M0 0 q-14 -26 0 -54 q14 28 0 54Z" fill="#ffb347" transform="scale(${f2(1 + .12 * Math.sin(t * 20 + i))} 1)"/><path d="M0 -6 q-7 -14 0 -30 q7 16 0 30Z" fill="#fff4b0"/>`;
  const top = o.top || '#ffd1e0', base = o.base || '#fff4f7', drip = o.drip || '#ff8fb5';
  const drips = (w, y0) => Array.from({ length: 9 }, (_, i) => { const xx = -w / 2 + 20 + i * (w - 40) / 8; const h = 30 + (i * 37) % 40; return `<path d="M${xx - 22} ${y0} L${xx + 22} ${y0} L${xx + 14} ${y0 + h} Q${xx} ${y0 + h + 22} ${xx - 14} ${y0 + h}Z" fill="${drip}"/>`; }).join('');
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(s)})">
   <ellipse cx="0" cy="20" rx="330" ry="46" fill="#e9e3dd"/><ellipse cx="0" cy="12" rx="310" ry="38" fill="#fbf8f4"/>
   <rect x="-280" y="-300" width="560" height="310" rx="30" fill="${base}"/>
   <rect x="-280" y="-300" width="560" height="310" rx="30" fill="${lin([[0, '#000', 0], [.75, '#000', 0], [1, '#000', .12]], 0, 0, 1, 0)}"/>
   <ellipse cx="0" cy="-300" rx="280" ry="46" fill="${top}"/>${drips(560, -300)}
   ${o.noTier ? '' : `<rect x="-170" y="-470" width="340" height="175" rx="24" fill="${base}"/><ellipse cx="0" cy="-470" rx="170" ry="30" fill="${top}"/>${drips(340, -470).replace(/translate/g, 'translate')}`}
   ${[-90, -30, 30, 90].map((cx, i) => `<g transform="translate(${cx} ${o.noTier ? -330 : -500})"><rect x="-9" y="-70" width="18" height="74" rx="6" fill="${['#7fd1ff', '#ffe066', '#b49cff', '#8ef0b0'][i]}"/><g transform="translate(0 -70)">${fl(i)}</g></g>`).join('')}
   ${o.deco || ''}
   <text x="0" y="${o.noTier ? -200 : -180}" font-family="DM Serif" font-size="58" fill="${o.ink1 || '#c2185b'}" text-anchor="middle">${esc(line1)}</text>
   <text x="0" y="${o.noTier ? -70 : -55}" font-family="Archivo Black" font-size="${o.big || 112}" fill="${o.ink2 || '#d81b60'}" text-anchor="middle" stroke="#fff" stroke-width="6" paint-order="stroke">${esc(line2)}</text>
  </g>`;
}
function notepad(x, y, k, lines, t, at, at2) {
  if (k <= 0) return '';
  const txt = lines.map((ln, i) => { const a0 = i === lines.length - 1 ? at2 : at; const vis = ln.slice(0, Math.floor(seg(t, a0, a0 + (i === lines.length - 1 ? .35 : .8)) * ln.length)); return `<text x="${i === lines.length - 1 ? 0 : -190}" y="${-30 + i * 100}" font-family="${i === lines.length - 1 ? 'Archivo Black' : 'DM Serif'}" font-style="${i === lines.length - 1 ? 'normal' : 'italic'}" font-size="${i === lines.length - 1 ? 104 : 54}" fill="${i === lines.length - 1 ? '#d32f2f' : '#1d2a5a'}" text-anchor="${i === lines.length - 1 ? 'middle' : 'start'}">${esc(vis)}</text>`; }).join('')
   + (t > at2 + .4 ? `<ellipse cx="0" cy="${-30 + (lines.length - 1) * 100 - 34}" rx="${f2(150 * seg(t, at2 + .4, at2 + .7))}" ry="70" fill="none" stroke="#d32f2f" stroke-width="7" opacity=".85"/>` : '');
  return `<g transform="translate(${f2(x)} ${f2(y)}) rotate(-5) scale(${f2(k)})">
   <rect x="-230" y="-170" width="460" height="330" rx="14" fill="#fffbe8" filter="${shadowF(12, 16, .35)}"/>${[-90, -16, 58, 132].map(yy => `<line x1="-200" x2="200" y1="${yy}" y2="${yy}" stroke="#bcd3f0" stroke-width="3"/>`).join('')}
   <rect x="-220" y="-170" width="440" height="40" rx="12" fill="#e84a76"/>${[-160, -100, -40, 20, 80, 140].map(cx => `<circle cx="${cx}" cy="-170" r="12" fill="#bbb"/>`).join('')}
   <text x="0" y="-138" font-family="Archivo Black" font-size="24" fill="#fff" text-anchor="middle">CAKE ORDER</text>${txt}</g>`;
}
function pip(t, at, end, who, label, mouthWho, mood) {
  if (t < at || t > end + .3) return '';
  const k = Math.min(sp(t, at, .4), 1 - E.in(seg(t, end, end + .3)));
  const ring = (t * 1.6) % 1;
  const inner = who({ x: 0, y: 1040 * (who === KID ? .8 : 1), s: .95, t, talk: env(mouthWho, t), mood, blink: blinkAt(t, 3.3), look: [.3, 0], noShadow: true });
  return `<g transform="translate(220 410) scale(${f2(k)})">
   <circle r="${f2(150 + 60 * ring)}" fill="none" stroke="#ffffff" stroke-width="${f2(8 * (1 - ring))}" opacity="${f2(1 - ring)}"/>
   <circle r="150" fill="#ffe1ec" stroke="#fff" stroke-width="10"/><g clip-path="${clip('<circle r="140"/>')}"><rect x="-160" y="-160" width="320" height="320" fill="${rad([[0, '#fff3f8'], [1, '#ffc2d9']])}"/>${inner}</g>
   <rect x="-110" y="118" width="220" height="56" rx="28" fill="#2fbf71"/><text x="0" y="157" font-family="Archivo Black" font-size="30" fill="#fff" text-anchor="middle">${label}</text>
   <g transform="translate(118 -108) rotate(${f2(Math.sin(t * 30) * 12)})"><circle r="38" fill="#2fbf71"/><path d="M-14 -16 q-6 18 10 32 l8 -8 q-10 -10 -6 -16Z" fill="#fff" transform="scale(1.1)"/></g></g>`;
}
function dayChip(t, at, txt) { const k = sp(t, at, .35); return k > 0 ? `<g transform="translate(860 250) rotate(4) scale(${f2(k)})"><rect x="-120" y="-46" width="240" height="92" rx="20" fill="#0d0a12"/><text x="0" y="18" font-family="Archivo Black" font-size="50" fill="#ffd84d" text-anchor="middle">${txt}</text></g>` : ''; }

// ---------- backgrounds ----------
function bakery(t, dim = 0) {
  const k = 1 - dim;
  const cupcake = (x, y, c) => `<g transform="translate(${x} ${y})"><path d="M-34 0 L34 0 L26 46 L-26 46Z" fill="${c}"/>${[-20, 0, 20].map(xx => `<line x1="${xx}" y1="2" x2="${xx * .8}" y2="44" stroke="#fff" stroke-opacity=".35" stroke-width="5"/>`).join('')}
    <path d="M-40 4 Q-44 -30 -10 -34 Q0 -60 14 -36 Q46 -30 40 4Z" fill="#fff0f5"/><path d="M-30 -8 Q0 -26 30 -8" stroke="#ffc2d9" stroke-width="8" fill="none"/><circle cx="4" cy="-50" r="12" fill="#e53950"/></g>`;
  const donut = (x, y) => `<g transform="translate(${x} ${y})"><ellipse rx="50" ry="26" fill="#d99a5b"/><ellipse rx="46" ry="21" fill="#ff8fb5"/><ellipse rx="14" ry="7" fill="#b9785c"/>${Array.from({ length: 7 }, (_, i) => `<rect x="${-30 + i * 9}" y="${-12 + (i % 3) * 7}" width="10" height="4" rx="2" fill="${['#ffe066', '#7fd1ff', '#fff'][i % 3]}" transform="rotate(${i * 50} ${-30 + i * 9} ${-12 + (i % 3) * 7})"/>`).join('')}</g>`;
  const lamp = (x, y) => `<line x1="${x}" y1="-200" x2="${x}" y2="${y - 30}" stroke="#4a2a33" stroke-width="5"/>${k > 0 ? `<ellipse cx="${x}" cy="${y + 120}" rx="400" ry="400" fill="${rad([[0, '#fff1c7', .55 * k], [.5, '#ffc98a', .14 * k], [1, '#ffc98a', 0]])}"/>` : ''}
    <path d="M${x - 70} ${y + 20} Q${x} ${y - 70} ${x + 70} ${y + 20}Z" fill="#f5c2d4"/><ellipse cx="${x}" cy="${y + 24}" rx="36" ry="10" fill="${k > 0 ? '#fff6dc' : '#7a6a66'}"/>`;
  return `<rect x="-400" y="-300" width="1880" height="2600" fill="${lin([[0, '#ffe3ec'], [1, '#f9c9d8']])}"/>
   ${Array.from({ length: 30 }, (_, i) => `<rect x="${-400 + i * 64}" y="-300" width="30" height="1500" fill="#ffd2df" opacity=".7"/>`).join('')}
   ${lamp(200, 230)}${lamp(880, 230)}
   <g transform="translate(540 380)"><rect x="-330" y="-90" width="660" height="150" rx="75" fill="#7a1f45"/><rect x="-316" y="-76" width="632" height="122" rx="61" fill="none" stroke="#ffd1e3" stroke-width="4" stroke-dasharray="4 14"/>
     <text x="0" y="22" font-family="DM Serif" font-size="92" fill="#ffe8f1" text-anchor="middle" filter="${k > .3 ? glowF(10, '#ff6fa8', .8 * k) : 'none'}">Sweet Crumbs</text></g>
   <rect x="-60" y="560" width="1200" height="16" rx="6" fill="#c9768f"/><rect x="-60" y="770" width="1200" height="16" rx="6" fill="#c9768f"/>
   ${[60, 170, 280, 390, 690, 800, 910, 1020].map((x, i) => cupcake(x, 560 - 46, ['#7fd1ff', '#ffe066', '#b49cff', '#8ef0b0'][i % 4])).join('')}
   ${[70, 200, 330, 750, 880, 1010].map(x => donut(x, 770 - 26)).join('')}
   <rect x="-400" y="1180" width="1880" height="1300" fill="${lin([[0, '#b9566f'], [1, '#7d2f47']])}"/>
   ${Array.from({ length: 22 }, (_, i) => `<rect x="${-380 + i * 90}" y="1210" width="70" height="300" rx="10" fill="#a84a63"/>`).join('')}
   <rect x="-400" y="1166" width="1880" height="26" fill="#f6e3ea"/>
   <rect x="-400" y="1520" width="1880" height="900" fill="${lin([[0, '#f3d9c7'], [1, '#d8b49c']])}"/>
   ${Array.from({ length: 16 }, (_, i) => `<rect x="${-400 + i * 120 + (i % 2) * 60}" y="1520" width="120" height="120" fill="#e9c9b3" opacity=".6"/>`).join('')}
   ${dim > 0 ? `<rect x="-400" y="-300" width="1880" height="2600" fill="#2a1830" opacity="${f2(.5 * dim)}"/>` : ''}`;
}
function counterFG(t) {   // glass display case in front of the baker
  return `<g><rect x="-200" y="1330" width="1480" height="700" fill="${lin([[0, '#f6e7ee'], [1, '#e2c4d0']])}"/>
   <rect x="-200" y="1300" width="1480" height="40" rx="10" fill="#fff7fb"/>
   <rect x="-160" y="1350" width="1400" height="240" rx="18" fill="#ffffff" opacity=".35"/>
   ${[60, 300, 540, 780, 1020].map((x, i) => cake(x, 1560, .32, '', '', t, { noTier: true, top: ['#ffd1e0', '#fff1b8', '#d7c3ff', '#c7f0d8', '#ffd1e0'][i], drip: ['#ff8fb5', '#ffcf4a', '#a98bff', '#5fcf93', '#ff8fb5'][i], big: 1 })).join('')}
   <path d="M-160 1350 L120 1350 L-60 1590 L-160 1590Z" fill="#fff" opacity=".25"/><path d="M500 1350 L560 1350 L380 1590 L320 1590Z" fill="#fff" opacity=".2"/></g>`;
}
function homeBg(t) {
  return `<rect x="-400" y="-300" width="1880" height="2600" fill="${lin([[0, '#cfe8f6'], [1, '#a9d1ea']])}"/>
   <rect x="620" y="330" width="380" height="520" rx="16" fill="#fff"/><rect x="640" y="350" width="340" height="480" fill="${lin([[0, '#9fd8ff'], [1, '#e9f7ff']])}"/><circle cx="900" cy="440" r="46" fill="#fff6b0"/>
   <path d="M640 760 q80 -60 170 -10 q80 -40 170 20 L980 830 L640 830Z" fill="#8fd18c"/><rect x="800" y="350" width="12" height="480" fill="#fff"/>
   <path d="M-60 260 Q270 360 600 260" stroke="#555" stroke-width="4" fill="none"/>${Array.from({ length: 9 }, (_, i) => { const x = -30 + i * 72, y = 268 + Math.sin(i / 8 * Math.PI) * 90; return `<path d="M${x} ${y} l30 0 l-15 50Z" fill="${['#ff5d8f', '#ffcf4a', '#5fb6ff', '#8ef0b0'][i % 4]}"/>`; }).join('')}
   ${[[120, 520, '#ff5d8f'], [230, 470, '#ffcf4a'], [330, 540, '#5fb6ff']].map(([x, y, c], i) => `<g transform="translate(${x} ${y + Math.sin(t * 2 + i) * 10})"><line x1="0" y1="80" x2="${10 - i * 10}" y2="420" stroke="#888" stroke-width="3"/><ellipse rx="66" ry="80" fill="${c}"/><ellipse cx="-22" cy="-30" rx="14" ry="22" fill="#fff" opacity=".4"/></g>`).join('')}
   <rect x="-400" y="1450" width="1880" height="900" fill="${lin([[0, '#d8b98f'], [1, '#b8956a']])}"/>`;
}
function officeBg(t) {
  return `<rect x="-400" y="-300" width="1880" height="2600" fill="${lin([[0, '#e8ecf2'], [1, '#cfd6e0']])}"/>
   <rect x="60" y="300" width="420" height="560" fill="#b9d6ee"/>${Array.from({ length: 14 }, (_, i) => `<rect x="60" y="${300 + i * 40}" width="420" height="16" fill="#e8eef5"/>`).join('')}
   <g transform="translate(540 470) rotate(-2)"><path d="M-480 -60 L480 -60 L450 0 L480 60 L-480 60 L-450 0Z" fill="#3b5bdb"/><text x="0" y="22" font-family="Archivo Black" font-size="62" fill="#fff" text-anchor="middle">HAPPY RETIREMENT!</text></g>
   <rect x="640" y="560" width="300" height="200" rx="10" fill="#6b7a8f"/><rect x="656" y="576" width="268" height="168" fill="#9db7d6"/><rect x="760" y="760" width="60" height="70" fill="#6b7a8f"/>
   <path d="M1000 1450 q-40 -200 30 -330 q30 150 20 330Z M1050 1450 q20 -220 110 -280 q-40 140 -70 280Z" fill="#4c9a64"/>
   <rect x="-400" y="1450" width="1880" height="900" fill="${lin([[0, '#9aa5b5'], [1, '#7a8698']])}"/>
   ${Array.from({ length: 30 }, (_, i) => `<rect x="${(i * 173 + t * 60 * (1 + i % 3)) % 1200 - 60}" y="${(i * 257 + t * 140 * (1 + i % 2)) % 1500}" width="14" height="22" fill="${['#ff5d8f', '#ffcf4a', '#5fb6ff', '#8ef0b0'][i % 4]}" transform="rotate(${i * 30 + t * 200} ${(i * 173 + t * 60 * (1 + i % 3)) % 1200 - 60} ${(i * 257 + t * 140 * (1 + i % 2)) % 1500})"/>`).join('')}`;
}
function restoBg(t) {
  const bulbs = Array.from({ length: 16 }, (_, i) => { const x = -40 + i * 75, y = 200 + Math.sin(i / 15 * Math.PI) * 120; return `<circle cx="${x}" cy="${y}" r="12" fill="#ffe7a8"/><circle cx="${x}" cy="${y}" r="40" fill="#ffd27a" opacity="${f2(.18 + .08 * Math.sin(t * 3 + i))}"/>`; }).join('');
  return `<rect x="-400" y="-300" width="1880" height="2600" fill="${lin([[0, '#2a1626'], [1, '#4a2433']])}"/>
   <rect x="80" y="380" width="920" height="560" rx="20" fill="#120c22"/><rect x="100" y="400" width="880" height="520" fill="${lin([[0, '#1a1f4a'], [1, '#3b2a5a']])}"/>
   ${[[120, 700, 110, 220], [250, 640, 90, 280], [360, 690, 120, 230], [500, 600, 80, 320], [600, 680, 130, 240], [760, 620, 90, 300], [870, 700, 100, 220]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#0f1236"/>`).join('')}
   ${Array.from({ length: 40 }, (_, i) => `<rect x="${130 + (i * 89) % 820}" y="${640 + (i * 47) % 260}" width="10" height="14" fill="#ffd98a" opacity="${f2(.5 + .5 * Math.sin(t * 2 + i))}"/>`).join('')}
   <path d="M-60 200 Q540 330 1140 200" stroke="#3a2a2a" stroke-width="3" fill="none"/>${bulbs}
   <rect x="-400" y="1450" width="1880" height="900" fill="${lin([[0, '#3a1e28'], [1, '#22121a']])}"/>`;
}
function tableFG(t, o = {}) {
  const ty = o.y ?? 1380; return `<g transform="translate(0 ${ty - 1380})">` + tableFG0(t, o) + '</g>';
}
function tableFG0(t, o = {}) {
  const candle = (x, y) => `<rect x="${x - 12}" y="${y - 90}" width="24" height="90" rx="6" fill="#fff6e6"/><g transform="translate(${x} ${y - 90}) scale(${f2(1 + .1 * Math.sin(t * 18 + x))} 1)"><path d="M0 0 q-14 -26 0 -54 q14 28 0 54Z" fill="#ffb347"/><path d="M0 -6 q-7 -14 0 -30 q7 16 0 30Z" fill="#fff4b0"/></g><ellipse cx="${x}" cy="${y - 130}" rx="200" ry="200" fill="${rad([[0, '#ffcf7a', .35], [1, '#ffcf7a', 0]])}"/>`;
  return `<path d="M-200 1380 L1280 1380 L1300 2000 L-220 2000Z" fill="${o.cloth || '#f7f1ea'}"/><rect x="-200" y="1370" width="1480" height="30" rx="10" fill="${o.cloth2 || '#ffffff'}"/>
   ${Array.from({ length: 10 }, (_, i) => `<path d="M${-200 + i * 150} 1400 q75 40 150 0" stroke="${o.fold || '#e3d9cc'}" stroke-width="6" fill="none"/>`).join('')}
   ${o.candles ? candle(150, 1390) + candle(930, 1390) : ''}`;
}

// ---------- shots ----------
const capY = () => 1500;
function shotA(t) {
  const z = 1.0 + .08 * E.io(seg(t, 0, T_B)), cy = 1020;
  const bk = BAKER({ x: 540, y: 1760, s: .82, t, talk: env('baker', t), mood: 'happy', blink: blinkAt(t, .4), look: [0, 0], armL: [-24, 110], armR: [40, 60] });
  const st = sp(t, S('l1') + 2.55, .45);
  return `<g transform="${camT(540, cy, z)}">${bakery(t)}${wallPhone(900, 980, t)}${bk}${counterFG(t)}</g>
   ${st > 0 ? `<g transform="translate(540 600) rotate(-4) scale(${f2(st)})"><rect x="-470" y="-72" width="940" height="144" rx="34" fill="#ffd84d" stroke="#0d0a12" stroke-width="8"/>
     <g transform="translate(-395 0)"><path d="M-30 6 L-30 -6 L-20 -26 L20 -26 L30 -6 L30 6Z" fill="#ff8fb5" stroke="#0d0a12" stroke-width="5"/><path d="M-36 6 L36 6 L32 34 L-32 34Z" fill="#fff" stroke="#0d0a12" stroke-width="5"/><circle cx="0" cy="-34" r="10" fill="#e53950" stroke="#0d0a12" stroke-width="4"/></g>
     <text x="45" y="18" font-family="Archivo Black" font-size="50" fill="#0d0a12" text-anchor="middle">WAIT FOR THE PROPOSAL CAKE</text></g>` : ''}`;
}
function callShot(t, t0, t1, caller, callerKey, label, mood, padLines, padAt, day, cmood, writeAt) {
  const k = seg(t, t0, t1), z = 1.22 + .1 * E.io(k), cx = 660, cy = 990;
  const b = env('baker', t);
  const bMood = t > padAt - .3 ? 'happy' : 'neutral';
  const hx = 540 + 230 * .82, hy = 1760 - 880 * .82;
  const bk = BAKER({ x: 540, y: 1760, s: .82, t, talk: b, mood: bMood, blink: blinkAt(t, .4), look: [.6, -.2], headRot: 6,
    armL: [-24, 110], armR: [-160, -40], prop: (La, Ra) => handset(Ra.hx - 10, Ra.hy - 70, 20) });
  return `<g transform="${camT(cx, cy, z)}">${bakery(t)}${wallPhone(900, 980, t, 1)}${cord(900 - 40, 1040, 540 + 165, 1760 - 820 * .82)}${bk}${counterFG(t)}</g>
   ${pip(t, t0 + .1, t1 - .2, caller, label, callerKey, cmood)}
   ${dayChip(t, t0 + .1, day)}
   ${notepad(790, 1110, 1.05 * sp(t, writeAt - .2, .35), padLines, t, writeAt, padAt)}
   ${t > padAt + .1 ? sticker('GOT IT!', 250, 1250, sp(t, padAt + .1, .35), { bg: '#2fbf71', fg: '#fff', rot: -6, size: 56 }) : ''}`;
}
function revealHome(t) {   // Day 1 reveal: BAD
  const k = E.io(seg(t, T_C, T_C + .7));
  const z = lerp(1.7, 1.02, k), cy = lerp(1180, 1000, k);
  const d = env('dad', t);
  return `<g transform="${camT(540, cy, z)}">${homeBg(t)}
    ${KID({ x: 205, y: 1640, s: .8, t, talk: 0, mood: t > S('l4') ? 'nervous' : 'happy', blink: blinkAt(t, 2), look: [.7, .3], armL: [-10, 120], armR: [10, -120] })}
    ${DAD({ x: 870, y: 1640, s: .8, t, talk: d, mood: t > S('l4') - .2 ? 'annoyed' : 'neutral', blink: blinkAt(t, 1), look: [-.4, .9], headRot: -6 })}
    ${tableFG(t, { y: 1260, cloth: '#fff7d6', cloth2: '#fffbe9', fold: '#efe2b0' })}${cake(540, 1270, .78, 'Happy Birthday', 'BAD', t)}</g>
   ${t > S('l4') + .15 ? sticker('DAD → BAD', 540, 330, sp(t, S('l4') + .15, .35), { bg: '#e84a5f', fg: '#fff', rot: -3 }) : ''}`;
}
function revealOffice(t) {   // Day 2 reveal: GYM
  const k = E.io(seg(t, T_E, T_E + .7));
  const z = lerp(1.7, 1.02, k), cy = lerp(1180, 1000, k);
  const deco = `<g transform="translate(0 -560)"><rect x="-120" y="-16" width="240" height="32" rx="12" fill="#555"/><rect x="-160" y="-60" width="50" height="120" rx="12" fill="#333"/><rect x="110" y="-60" width="50" height="120" rx="12" fill="#333"/></g>`;
  return `<g transform="${camT(540, cy, z)}">${officeBg(t)}
    ${COWORK({ x: 200, y: 1640, s: .78, t, talk: 0, mood: t > S('l7') ? 'nervous' : 'happy', blink: blinkAt(t, 2.2), look: [.7, .3], armL: [-60, 40], armR: [60, -40] })}
    ${JIM({ x: 870, y: 1640, s: .8, t, talk: env('jim', t), mood: t > S('l7') - .2 ? 'annoyed' : 'neutral', blink: blinkAt(t, 1.4), look: [-.4, .9], headRot: -5 })}
    ${tableFG(t, { y: 1260, cloth: '#eef2f7', cloth2: '#ffffff', fold: '#d9e0ea' })}${cake(540, 1270, .78, 'Happy Retirement', 'GYM', t, { top: '#d7e6ff', drip: '#7aa7ff', base: '#f5f9ff', ink1: '#2b4fae', ink2: '#1f3f99', deco })}</g>
   ${t > S('l7') + .1 ? sticker('JIM → GYM', 540, 330, sp(t, S('l7') + .1, .35), { bg: '#e84a5f', fg: '#fff', rot: 3 }) : ''}`;
}
function titleCard(t, at, a, b) {
  const k1 = sp(t, at, .3), k2 = sp(t, at + .25, .3);
  return `<rect width="1080" height="1920" fill="#0d0a12" opacity="${f2(.55 * clamp((t - at) * 4))}"/>
   <text x="540" y="860" font-family="Archivo Black" font-size="80" fill="#fff" text-anchor="middle" transform="translate(540 830) scale(${f2(k1)}) translate(-540 -830)">${a}</text>
   <text x="540" y="1000" font-family="Archivo Black" font-size="124" fill="#ff5d8f" text-anchor="middle" stroke="#0d0a12" stroke-width="10" paint-order="stroke" transform="translate(540 960) scale(${f2(k2)}) rotate(-3) translate(-540 -960)">${b}</text>`;
}
function shotRehook(t) {
  const z = 1.1 + .1 * seg(t, T_F, T_G);
  const ring = sp(t, S('l8') + 1.1, .4);
  return `<g transform="${camT(540, 1020, z)}">${bakery(t, .6)}${BAKER({ x: 540, y: 1760, s: .82, t, talk: 0, mood: 'happy', blink: blinkAt(t, .4), armL: [-24, 110], armR: [40, 60] })}${counterFG(t)}</g>
   ${titleCard(t, T_F + .05, 'TWO WRONG CAKES.', 'THE BIG ONE')}
   ${ring > 0 ? `<g transform="translate(540 1260) scale(${f2(ring)}) rotate(${f2(Math.sin(t * 4) * 5)})"><rect x="-110" y="-40" width="220" height="120" rx="20" fill="#7a1f45"/><path d="M-110 -40 Q0 -130 110 -40Z" fill="#9c2a5a"/><circle cx="0" cy="-34" r="42" fill="none" stroke="#ffd76a" stroke-width="14"/><path d="M-20 -84 L0 -110 L20 -84 L0 -70Z" fill="#c9f2ff" stroke="#fff" stroke-width="4"/></g>` : ''}`;
}
function revealNight(t) {   // Day 3 reveal: NINA?
  const t11 = S('l11'), t12 = S('l12');
  const k = E.io(seg(t, T_H, T_H + .9));
  let z = lerp(1.7, 1.02, k), cx = 540, cy = lerp(1180, 1000, k);
  const toLina = E.io(seg(t, t11 - .35, t11 + .05));
  if (toLina > 0) { z = lerp(z, 1.5, toLina); cx = lerp(cx, 330, toLina); cy = lerp(cy, 1000, toLina); }
  const crash = E.out(seg(t, t12 - .15, t12 + .15));
  if (crash > 0) { z = lerp(z, 2.0, crash); cx = lerp(cx, 850, crash); cy = lerp(cy, 960, crash); }
  const [sx, sy] = shake(t, t11 + .05, 24, .45);
  const linaMood = t > t11 - .2 ? 'angry' : 'happy';
  const pMood = t > t11 + .2 ? 'nervous' : 'happy';
  const ringBox = (La, Ra) => `<g transform="translate(${f2(Ra.hx)} ${f2(Ra.hy - 30)})"><rect x="-50" y="-20" width="100" height="56" rx="10" fill="#7a1f45"/><path d="M-50 -20 Q0 -70 50 -20Z" fill="#9c2a5a"/><circle cx="0" cy="-16" r="20" fill="none" stroke="#ffd76a" stroke-width="7"/></g>`;
  return `<g transform="translate(${f2(sx)} ${f2(sy)})"><g transform="${camT(cx, cy, z)}">${restoBg(t)}
    ${LINA({ x: 210, y: 1640, s: .78, t, talk: env('lina', t), mood: linaMood, blink: linaMood === 'angry' ? 0 : blinkAt(t, 2.7), look: t > t11 - .2 ? [.8, 0] : [.5, .8], headRot: t > t11 - .2 ? 6 : 0, armL: [-10, 120], armR: t > t11 - .1 ? [-60, -40] : [10, -120] })}
    ${PROP({ x: 870, y: 1640, s: .78, t, talk: env('prop', t), mood: pMood, sweat: t > t11 + .2, blink: blinkAt(t, 1.9), look: [-.7, .2], headRot: -5, armL: [-14, 10], armR: [-60, -40], prop: ringBox })}
    ${tableFG(t, { y: 1260, candles: true })}${cake(540, 1270, .78, 'Will you marry me', 'NINA?', t, { top: '#fff1f5', drip: '#ffffff', base: '#fffafc', ink1: '#a3124a', ink2: '#d81b60', deco: '<g transform="translate(0 -560)"><path d="M0 30 C-60 -20 -40 -70 0 -40 C40 -70 60 -20 0 30Z" fill="#e53950"/></g>' })}
  </g></g>
  ${t > t11 + .05 && t < T_I ? sticker('LINA → NINA', 540, 330, sp(t, t11 + .05, .35), { bg: '#e84a5f', fg: '#fff', rot: -3 }) : ''}`;
}
function shotVerdict(t) {
  const a = t - T_I, z = 2.1 + .2 * a;
  const k1 = sp(t, S('l13') + .05, .3), k2 = sp(t, S('l13') + 1.3, .3);
  return `<g filter="url(#gray)"><g transform="${camT(850, 860, z)}">${restoBg(T_I)}
    ${PROP({ x: 870, y: 1640, s: .78, t: T_I, talk: 0, mood: 'nervous', sweat: true, blink: 0, look: [-.7, .2], headRot: -5, armL: [-14, 10], armR: [-60, -40] })}</g></g>
   <rect width="1080" height="1920" fill="#5a0d1a" opacity=".35" style="mix-blend-mode:multiply"/>
   <g transform="translate(540 330) rotate(-5) scale(${f2(k1)})"><rect x="-460" y="-80" width="920" height="160" rx="16" fill="#fff" stroke="#0d0a12" stroke-width="8"/><text x="0" y="34" font-family="Archivo Black" font-size="76" text-anchor="middle" fill="#0d0a12">1 MISHEARD NAME</text></g>
   <g transform="translate(540 1400) rotate(3) scale(${f2(k2)})"><rect x="-470" y="-120" width="940" height="240" rx="16" fill="#e84a5f" stroke="#0d0a12" stroke-width="8"/><text x="0" y="-12" font-family="Archivo Black" font-size="80" text-anchor="middle" fill="#fff">= 1 CAKE</text><text x="0" y="78" font-family="Archivo Black" font-size="80" text-anchor="middle" fill="#fff">BAKED TWICE.</text></g>`;
}
// ---------- ending ----------
const DEMOS = { coffee: { dir: '/home/claude/cap/coffee', n: 150 }, resto: { dir: '/home/claude/cap/resto', n: 129 }, perfume: { dir: '/home/claude/cap/perfume', n: 60 } };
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
function shotEnd(t) {
  const a = t - T_J, t15 = S('l15');
  const stage = `<rect width="1080" height="1920" fill="${rad([[0, '#2a1458'], [.6, '#120a24'], [1, '#07050d']], .5, .42, .75)}"/>
   ${Array.from({ length: 40 }, (_, i) => { const yy = ((i * 331 - a * 40 * (1 + i % 2)) % 1920 + 1920) % 1920; return `<circle cx="${f2((i * 197 + a * 30 * (i % 3 + 1)) % 1080)}" cy="${f2(yy)}" r="${1.5 + (i % 4)}" fill="#d9c8ff" opacity="${f2(.25 + .35 * Math.abs(Math.sin(i + a)))}"/>`; }).join('')}
   <ellipse cx="540" cy="1500" rx="520" ry="80" fill="#8b4cff" opacity=".25" filter="${blurF(40)}"/>`;
  const flash = 1 - seg(t, T_J, T_J + .3);
  const k0 = E.out(seg(t, T_J + .05, T_J + .7));
  const spread = E.io(seg(t, t15 - .1, t15 + .6));
  const endK = sp(t, En('l15') - 1.6, .45);
  const cw = lerp(500, 390, spread), cy = lerp(lerp(1500, 860, k0), 830, spread);
  const head1 = sp(t, T_J + .2, .4);
  let s = stage + `<g opacity="${f2(head1)}"><text x="540" y="215" font-family="Inter" font-weight="800" font-size="38" fill="#b48cff" text-anchor="middle" letter-spacing="8">REAL WEBSITES</text>
        <text x="540" y="300" font-family="DM Serif" font-size="80" fill="#fff" text-anchor="middle">Built by Ayinhet</text></g>`;
  if (spread > 0) {
    s += phoneMock(lerp(540, 205, spread), lerp(860, 900, spread) + Math.sin(t * 2.2) * 10, 300, lerp(0, -9, spread) + Math.sin(t * 1.7) * 1.5, demoFrame('coffee', t - t15 + .3, 1), { op: spread, label: spread > .6 ? 'Café' : '' });
    s += phoneMock(lerp(540, 875, spread), lerp(860, 900, spread) + Math.sin(t * 2.2 + 2) * 10, 300, lerp(0, 9, spread) + Math.sin(t * 1.7 + 1) * 1.5, demoFrame('perfume', t - t15 + .3, .9), { op: spread, label: spread > .6 ? 'Perfume brand' : '' });
  }
  s += phoneMock(540, cy, cw, 0, demoFrame('resto', a * .95, 1), { label: spread > .6 ? '3D menu' : '' });
  if (endK > 0) s += `<g transform="translate(540 1390) scale(${f2(endK)})"><rect x="-400" y="-70" width="800" height="140" rx="70" fill="#fff"/>
      <circle cx="-320" cy="0" r="44" fill="#7c5cff"/><text x="-320" y="14" font-family="Archivo Black" font-size="38" fill="#fff" text-anchor="middle">A</text>
      <text x="-250" y="-6" font-family="Inter" font-weight="600" font-size="28" fill="#888">Add a comment...</text>
      <text x="-250" y="40" font-family="Archivo Black" font-size="48" fill="#0d0a12">WEBSITE${Math.floor(t * 3) % 2 ? '|' : ''}</text>
      <circle cx="330" cy="0" r="46" fill="#7c5cff"/><path d="M312 -18 L352 0 L312 18 L318 0Z" fill="#fff"/></g>
      <text x="540" y="1530" font-family="Inter" font-weight="800" font-size="38" fill="#e9e1ff" text-anchor="middle" opacity="${f2(endK)}">we'll send you sites like these, with prices</text>`;
  return s + (flash > 0 ? `<rect width="1080" height="1920" fill="#fff" opacity="${f2(flash)}"/>` : '');
}

function chunkCap(words, t, y, o) {
  const chunks = []; let cur = [];
  words.forEach((w, i) => { cur.push(w); if (/[.!?,]$/.test(w.w) && cur.length >= 2 || cur.length >= 5) { chunks.push(cur); cur = []; } });
  if (cur.length) { if (cur.length === 1 && chunks.length) chunks[chunks.length - 1].push(...cur); else chunks.push(cur); }
  let c = chunks[0]; for (const ch of chunks) if (t >= ch[0].s - .02) c = ch;
  return caption(c, t, y, o);
}
function frame(t) {
  let s;
  if (t < T_B) s = shotA(t);
  else if (t < T_C) s = callShot(t, T_B, T_C, KID, 'kid', 'CALLING...', 'happy', ['Happy Birthday', 'BAD'], S('l3') - .05, 'DAY 1', 'happy', S('l2') + 1.0);
  else if (t < T_D) s = revealHome(t);
  else if (t < T_E) s = callShot(t, T_D, T_E, COWORK, 'cowork', 'CALLING...', 'happy', ['Happy Retirement', 'GYM'], S('l6') + .4, 'DAY 2', 'happy', S('l5') + .1);
  else if (t < T_F) s = revealOffice(t);
  else if (t < T_G) s = shotRehook(t);
  else if (t < T_H) s = callShot(t, T_G, T_H, PROP, 'prop', 'CALLING...', 'happy', ['Will you marry me', 'NINA?'], S('l10') + .45, 'DAY 3', 'happy', S('l9') + 1.0);
  else if (t < T_I) s = revealNight(t);
  else if (t < T_J) s = shotVerdict(t);
  else s = shotEnd(t);
  if (t < T_I) s = `<g transform="translate(${f2(noise(t, .7) * 5)} ${f2(noise(t + 9, .6) * 5)})">${s}</g>`;
  const whip = (at, d = .2) => { const k = seg(t, at - d, at + d); return k > 0 && k < 1 ? Math.sin(k * Math.PI) : 0; };
  const w1 = Math.max(whip(T_B), whip(T_C), whip(T_D), whip(T_E), whip(T_F), whip(T_G), whip(T_H));
  if (w1 > 0) s = `<g filter="${blurF(60 * w1, 2)}" transform="translate(${f2(-200 * w1)} 0)">${s}</g>`;
  DEFS.push(`<filter id="gray"><feColorMatrix type="saturate" values="0.15"/></filter>`);
  const sp_ = speaking(t);
  let cap = '';
  if (sp_ && t < T_I) cap = chunkCap(sp_.words, t, capY(t), { accent: ['bad', 'gym', 'nina', 'lina', 'proposal', 'big', 'dad', 'jim', 'explain'], accentCol: sp_.who === 'narr' ? '#b48cff' : '#ffd84d' });
  if (sp_ && t >= T_J && sp_.id !== 'l15') cap = chunkCap(sp_.words, t, 1640, { size: 66, accentCol: '#b48cff', accent: ['website', 'name'] });
  return s + cap + (t < T_I ? pill(t) : '');
}
