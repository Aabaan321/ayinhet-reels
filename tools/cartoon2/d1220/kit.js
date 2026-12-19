// kit.js: shared pieces for the 12-20 cartoon reels (person() from bakery/bk.js, cafe()/livingRoom() from r1.js)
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

function cafeFG(t, px = 0, dim = 0) {
  const b = blurF(9);
  return `<g transform="translate(${f2(-px * .35)} 0)" filter="${b}" opacity="${f2(1 - dim * .3)}">
   <path d="M1080 -20 q-140 60 -190 190 q120 -40 190 -60Z M1080 120 q-120 40 -150 150 q90 -20 150 -40Z" fill="#2f6b45"/></g>
   ${Array.from({ length: 6 }, (_, i) => `<circle cx="${f2((i * 210 + t * 12 - px * .5) % 1100)}" cy="${f2(400 + (i * 290) % 1200)}" r="${18 + i * 4}" fill="#ffe2b0" opacity="${f2(.08 * (1 - dim))}" filter="${blurF(6)}"/>`).join('')}`;
}

// ---------- shared helpers ----------
function camT(x, y, z, rot = 0) { return `translate(540 960) rotate(${f2(rot)}) scale(${f2(z)}) translate(${f2(-x)} ${f2(-y)})`; }
function shake(t, at, amt = 18, dur = .35) { const k = seg(t, at, at + dur); if (k <= 0 || k >= 1) return [0, 0]; const d = amt * (1 - k); return [Math.sin(t * 90) * d, Math.cos(t * 77) * d]; }
function tap(x, y, t, at) { const k = seg(t, at, at + .45); if (k <= 0 || k >= 1) return ''; return `<circle cx="${x}" cy="${y}" r="${f2(30 + 70 * k)}" fill="none" stroke="#2b7cff" stroke-width="${f2(10 * (1 - k))}" opacity="${f2(1 - k)}"/><circle cx="${x}" cy="${y}" r="26" fill="#2b7cff" opacity="${f2(.5 * (1 - k))}"/>`; }
const envK = (who, t) => { const e = TL.env[who]; if (!e) return 0; const i = Math.round(t * 30); return e[Math.max(0, Math.min(e.length - 1, i))] || 0; };
const speakingK = t => TL.lines.find(l => t >= l.start - .05 && t <= l.end + .15);
function titleCard(t, at, a, b, col = '#ff5d8f') {
  const k1 = sp(t, at, .3), k2 = sp(t, at + .25, .3);
  return `<rect width="1080" height="1920" fill="#0d0a12" opacity="${f2(.55 * clamp((t - at) * 4))}"/>
   <text x="540" y="860" font-family="Archivo Black" font-size="84" fill="#fff" text-anchor="middle" transform="translate(540 830) scale(${f2(k1)}) translate(-540 -830)">${a}</text>
   <text x="540" y="1000" font-family="Archivo Black" font-size="120" fill="${col}" text-anchor="middle" stroke="#0d0a12" stroke-width="10" paint-order="stroke" transform="translate(540 960) scale(${f2(k2)}) rotate(-3) translate(-540 -960)">${b}</text>`;
}
function banner(text, y, k, o = {}) {   // big yellow hook banner
  if (k <= 0) return '';
  const size = o.size || 54, w = Math.min(1000, measure(text, size) + 110);
  return `<g transform="translate(540 ${y}) rotate(${o.rot ?? -3}) scale(${f2(k)})"><rect x="${f2(-w / 2)}" y="-70" width="${f2(w)}" height="140" rx="32" fill="${o.bg || '#ffd84d'}" stroke="#0d0a12" stroke-width="8"/>
   <text x="0" y="${f2(size * .36)}" font-family="Archivo Black" font-size="${size}" fill="${o.fg || '#0d0a12'}" text-anchor="middle">${esc(text)}</text></g>`;
}
function chip(t, at, txt, x = 860, y = 250, col = '#ffd84d') { const k = sp(t, at, .35); if (k <= 0) return ''; const w = measure(txt, 50) + 70; return `<g transform="translate(${x} ${y}) rotate(4) scale(${f2(k)})"><rect x="${f2(-w / 2)}" y="-46" width="${f2(w)}" height="92" rx="20" fill="#0d0a12"/><text x="0" y="18" font-family="Archivo Black" font-size="50" fill="${col}" text-anchor="middle">${esc(txt)}</text></g>`; }
function chunkCap(words, t, y, o) {
  const chunks = []; let cur = [];
  words.forEach(w => { cur.push(w); if (/[.!?,]$/.test(w.w) && cur.length >= 2 || cur.length >= 5) { chunks.push(cur); cur = []; } });
  if (cur.length) { if (cur.length === 1 && chunks.length) chunks[chunks.length - 1].push(...cur); else chunks.push(cur); }
  let c = chunks[0]; for (const ch of chunks) if (t >= ch[0].s - .02) c = ch;
  return caption(c, t, y, o);
}
function pipCall(t, at, end, inner, label, o = {}) {   // round video-call bubble with a person inside
  if (t < at || t > end + .3) return '';
  const k = Math.min(sp(t, at, .4), 1 - E.in(seg(t, end, end + .3)));
  const ring = (t * 1.6) % 1, x = o.x ?? 220, y = o.y ?? 410;
  return `<g transform="translate(${x} ${y}) scale(${f2(k)})">
   <circle r="${f2(150 + 60 * ring)}" fill="none" stroke="#ffffff" stroke-width="${f2(8 * (1 - ring))}" opacity="${f2(1 - ring)}"/>
   <circle r="150" fill="${o.bg || '#ffe1ec'}" stroke="#fff" stroke-width="10"/><g clip-path="${clip('<circle r="140"/>')}"><rect x="-160" y="-160" width="320" height="320" fill="${rad([[0, '#fff3f8'], [1, o.bg2 || '#ffc2d9']])}"/>${inner}</g>
   <rect x="-120" y="118" width="240" height="56" rx="28" fill="${o.col || '#2fbf71'}"/><text x="0" y="157" font-family="Archivo Black" font-size="30" fill="#fff" text-anchor="middle">${label}</text></g>`;
}
function ringingPhone(x, y, t, ringing, o = {}) {  // phone lying on a counter, buzzing
  const j = ringing ? Math.sin(t * 70) * 6 : 0, s = o.s || 1;
  const wav = ringing ? [0, 1, 2].map(i => { const a = ((t * 1.8) + i / 3) % 1; return `<path d="M${-90 - a * 60} ${-40 - a * 40} q-30 40 0 80 M${90 + a * 60} ${-40 - a * 40} q30 40 0 80" stroke="#ffd84d" stroke-width="${f2(9 * (1 - a))}" fill="none" stroke-linecap="round" opacity="${f2(1 - a)}"/>`; }).join('') : '';
  return `<g transform="translate(${f2(x + j)} ${f2(y)}) scale(${s})">${wav}<rect x="-60" y="-110" width="120" height="220" rx="24" fill="#16161e"/><rect x="-50" y="-100" width="100" height="200" rx="18" fill="${ringing ? '#2fbf71' : (o.missed ? '#e84a5f' : '#2a2a38')}"/>
   ${ringing ? `<g transform="translate(0 40) rotate(${f2(Math.sin(t * 30) * 12)})"><circle r="28" fill="#fff"/><path d="M-10 -12 q-5 14 8 25 l6 -6 q-8 -8 -5 -12Z" fill="#2fbf71" transform="scale(1.2)"/></g><text x="0" y="-40" font-family="Archivo Black" font-size="22" fill="#fff" text-anchor="middle">${o.name || 'CALLING'}</text>` : ''}
   ${o.missed && !ringing ? `<text x="0" y="-10" font-family="Archivo Black" font-size="22" fill="#fff" text-anchor="middle">MISSED</text><text x="0" y="40" font-family="Archivo Black" font-size="50" fill="#fff" text-anchor="middle">${o.missed}</text>` : ''}</g>`;
}
function verdict(t, at, l1, l2, bgScene) {   // freeze frame, grey, two slabs
  const k1 = sp(t, at + .05, .3), k2 = sp(t, at + .5, .3);
  return `<g filter="url(#gray)">${bgScene}</g><rect width="1080" height="1920" fill="#5a0d1a" opacity=".35" style="mix-blend-mode:multiply"/>
   <g transform="translate(540 640) rotate(-5) scale(${f2(k1)})"><rect x="-460" y="-80" width="920" height="160" rx="16" fill="#fff" stroke="#0d0a12" stroke-width="8"/><text x="0" y="30" font-family="Archivo Black" font-size="${measure(l1, 74) > 860 ? 60 : 74}" text-anchor="middle" fill="#0d0a12">${esc(l1)}</text></g>
   <g transform="translate(540 1180) rotate(3) scale(${f2(k2)})"><rect x="-460" y="-80" width="920" height="160" rx="16" fill="#e84a5f" stroke="#0d0a12" stroke-width="8"/><text x="0" y="30" font-family="Archivo Black" font-size="${measure(l2, 74) > 860 ? 60 : 74}" text-anchor="middle" fill="#fff">${esc(l2)}</text></g>`;
}
// ---------- ending: real demo phones + comment box ----------
const DEMO_DIR = '/home/claude/cap/';
function demoFrame(name, local, rate = 1) { const n = (typeof DEMO_N !== 'undefined' && DEMO_N[name]) || 100; const i = Math.max(0, Math.min(n - 1, Math.floor(local * 20 * rate))); return `file://${DEMO_DIR}${name}/f${String(i).padStart(5, '0')}.jpg`; }
function phoneMock(x, y, w, rot, img, o = {}) {
  const h = w * 16 / 9, r = w * .13;
  const cp = clip(`<rect x="${f2(-w / 2)}" y="${f2(-h / 2)}" width="${f2(w)}" height="${f2(h)}" rx="${f2(r)}"/>`);
  return `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(rot)}) scale(${f2(o.s ?? 1)})" opacity="${f2(o.op ?? 1)}">
   <rect x="${f2(-w / 2 - 14)}" y="${f2(-h / 2 - 14)}" width="${f2(w + 28)}" height="${f2(h + 28)}" rx="${f2(r + 14)}" fill="#0b0912" filter="${shadowF(30, 40, .6)}"/>
   <rect x="${f2(-w / 2 - 14)}" y="${f2(-h / 2 - 14)}" width="${f2(w + 28)}" height="${f2(h + 28)}" rx="${f2(r + 14)}" fill="none" stroke="#8b6cff" stroke-opacity=".55" stroke-width="3"/>
   <g clip-path="${cp}">${o.inner ? o.inner : `<image href="${img}" x="${f2(-w / 2)}" y="${f2(-h / 2)}" width="${f2(w)}" height="${f2(h)}" preserveAspectRatio="xMidYMin slice"/>`}</g>
   <rect x="${f2(-w * .12)}" y="${f2(-h / 2 + 10)}" width="${f2(w * .24)}" height="${f2(w * .06)}" rx="${f2(w * .03)}" fill="#0b0912"/>
   ${o.label ? `<text x="0" y="${f2(h / 2 + 80)}" font-family="Inter" font-weight="800" font-size="40" fill="#e9e1ff" text-anchor="middle">${o.label}</text>` : ''}</g>`;
}
function endStage(a) {
  return `<rect width="1080" height="1920" fill="${rad([[0, '#2a1458'], [.6, '#120a24'], [1, '#07050d']], .5, .42, .75)}"/>
   ${Array.from({ length: 40 }, (_, i) => { const yy = ((i * 331 - a * 40 * (1 + i % 2)) % 1920 + 1920) % 1920; return `<circle cx="${f2((i * 197 + a * 30 * (i % 3 + 1)) % 1080)}" cy="${f2(yy)}" r="${1.5 + (i % 4)}" fill="#d9c8ff" opacity="${f2(.25 + .35 * Math.abs(Math.sin(i + a)))}"/>`; }).join('')}
   <ellipse cx="540" cy="1500" rx="520" ry="80" fill="#8b4cff" opacity=".25" filter="${blurF(40)}"/>`;
}
function commentBox(t, k, typed, sub, y = 1390) {
  if (k <= 0) return '';
  return `<g transform="translate(540 ${y}) scale(${f2(k)})"><rect x="-400" y="-70" width="800" height="140" rx="70" fill="#fff"/>
      <circle cx="-320" cy="0" r="44" fill="#7c5cff"/><text x="-320" y="14" font-family="Archivo Black" font-size="38" fill="#fff" text-anchor="middle">A</text>
      <text x="-250" y="-6" font-family="Inter" font-weight="600" font-size="28" fill="#888">Add a comment...</text>
      <text x="-250" y="40" font-family="Archivo Black" font-size="48" fill="#0d0a12">${esc(typed)}${Math.floor(t * 3) % 2 ? '|' : ''}</text>
      <circle cx="330" cy="0" r="46" fill="#7c5cff"/><path d="M312 -18 L352 0 L312 18 L318 0Z" fill="#fff"/></g>
      ${sub ? `<text x="540" y="${y + 140}" font-family="Inter" font-weight="800" font-size="38" fill="#e9e1ff" text-anchor="middle" opacity="${f2(clamp(k))}">${esc(sub)}</text>` : ''}`;
}
// lead ending: main demo first, then spread to 3 phones, then the WEBSITE comment box
// o: {T0, spreadAt, boxAt, main:[name,label,rate], left:[...], right:[...]}
function endLead(t, o) {
  const a = t - o.T0;
  const flash = 1 - seg(t, o.T0, o.T0 + .3);
  const k0 = E.out(seg(t, o.T0 + .05, o.T0 + .7));
  const spread = E.io(seg(t, o.spreadAt - .1, o.spreadAt + .6));
  const endK = sp(t, o.boxAt, .45);
  const cw = lerp(520, 390, spread), cy = lerp(lerp(1500, 880, k0), 830, spread);
  const head1 = sp(t, o.T0 + .2, .4);
  let s = endStage(a) + `<g opacity="${f2(head1)}"><text x="540" y="200" font-family="Inter" font-weight="800" font-size="38" fill="#b48cff" text-anchor="middle" letter-spacing="8">LIVE DEMO SITES</text>
        <text x="540" y="285" font-family="DM Serif" font-size="80" fill="#fff" text-anchor="middle">Built by Ayinhet</text></g>`;
  if (spread > 0) {
    s += phoneMock(lerp(540, 205, spread), lerp(880, 920, spread) + Math.sin(t * 2.2) * 10, 300, lerp(0, -9, spread) + Math.sin(t * 1.7) * 1.5, demoFrame(o.left[0], t - o.spreadAt + 1.2, o.left[2] || 1), { op: spread, label: spread > .6 ? o.left[1] : '' });
    s += phoneMock(lerp(540, 875, spread), lerp(880, 920, spread) + Math.sin(t * 2.2 + 2) * 10, 300, lerp(0, 9, spread) + Math.sin(t * 1.7 + 1) * 1.5, demoFrame(o.right[0], t - o.spreadAt + 1.2, o.right[2] || 1), { op: spread, label: spread > .6 ? o.right[1] : '' });
  }
  s += phoneMock(540, cy, cw, 0, demoFrame(o.main[0], a, o.main[2] || 1), { label: spread > .6 ? o.main[1] : '' });
  s += commentBox(t, endK, 'WEBSITE', "we'll send you sites like these, with prices");
  return s + (flash > 0 ? `<rect width="1080" height="1920" fill="#fff" opacity="${f2(flash)}"/>` : '');
}
// standard frame finishing: camera noise, whip blur on cuts, captions, pill
function finish(t, s, o) {
  if (t < o.liveEnd) s = `<g transform="translate(${f2(noise(t, .7) * 5)} ${f2(noise(t + 9, .6) * 5)})">${s}</g>`;
  const whip = (at, d = .2) => { const k = seg(t, at - d, at + d); return k > 0 && k < 1 ? Math.sin(k * Math.PI) : 0; };
  const w1 = Math.max(0, ...o.cuts.map(c => whip(c)));
  if (w1 > 0) s = `<g filter="${blurF(60 * w1, 2)}" transform="translate(${f2(-200 * w1)} 0)">${s}</g>`;
  DEFS.push(`<filter id="gray"><feColorMatrix type="saturate" values="0.15"/></filter>`);
  const sp_ = speakingK(t);
  let cap = '';
  if (sp_ && t < o.capEnd && !(o.noCap || []).includes(sp_.id)) cap = chunkCap(sp_.words, t, o.capY ? o.capY(t) : 1500, { accent: o.accent || [], accentCol: sp_.who === 'narr' ? '#b48cff' : '#ffd84d' });
  if (sp_ && t >= o.capEnd && !(o.endNoCap || []).includes(sp_.id)) cap = chunkCap(sp_.words, t, o.endCapY || 1640, { size: 66, accentCol: '#b48cff', accent: ['website', 'seconds', 'booking', 'view'] });
  return s + cap + (t < o.liveEnd && o.pill !== false ? pill(t) : '');
}
