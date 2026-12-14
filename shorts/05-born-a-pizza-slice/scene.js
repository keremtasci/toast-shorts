// Short 05, "What if you were born a pizza slice?" About 34 s. Running joke: "Pick me!" The last line is the first, so it loops.
// Engine: engine/short.js. Cue times come from words.js.
const CHEESE = '#FFD36B', CRUST = '#D9893B', PEP = '#D9453B', ROOM = '#FFF4D6', WOOD = '#D9B98A', SKIN = '#F1C9A8', RED = '#E5483D', ICE = '#8FD3FF', CARD = '#E9C79A', NIGHT = '#0B1030';

// ---------- characters and props ----------
// Faces, centred on (0, 0). mood: neutral happy wow scared sad tired
function face(mood, y = 0) {
  const eyes = { neutral: `<circle cx="-46" cy="${y - 40}" r="14" fill="${K}"/><circle cx="46" cy="${y - 40}" r="14" fill="${K}"/>`,
    happy: path(`M-70 ${y - 34} Q-46 ${y - 64} -22 ${y - 34} M22 ${y - 34} Q46 ${y - 64} 70 ${y - 34}`, 'none', 8),
    wow: dot(-46, y - 44, 24, '#fff', 6) + dot(46, y - 44, 24, '#fff', 6) + `<circle cx="-42" cy="${y - 44}" r="11" fill="${K}"/><circle cx="50" cy="${y - 44}" r="11" fill="${K}"/>`,
    scared: dot(-46, y - 40, 22, '#fff', 6) + dot(46, y - 40, 22, '#fff', 6) + `<circle cx="-46" cy="${y - 40}" r="6" fill="${K}"/><circle cx="46" cy="${y - 40}" r="6" fill="${K}"/>` + path(`M-80 ${y - 84} L-30 ${y - 72} M80 ${y - 84} L30 ${y - 72}`, 'none', 7),
    sad: `<circle cx="-46" cy="${y - 36}" r="13" fill="${K}"/><circle cx="46" cy="${y - 36}" r="13" fill="${K}"/>` + path(`M-78 ${y - 70} L-28 ${y - 82} M78 ${y - 70} L28 ${y - 82}`, 'none', 7),
    tired: path(`M-70 ${y - 40} H-22 M22 ${y - 40} H70`, 'none', 8) + `<path d="M-66 ${y - 40} Q-46 ${y - 22} -26 ${y - 40} Z M26 ${y - 40} Q46 ${y - 22} 66 ${y - 40} Z" fill="${K}"/>` }[mood];
  const mouth = { happy: `<path d="M-34 ${y + 20} Q0 ${y + 70} 34 ${y + 20} Z" fill="${K}" ${S(6)}/>`, wow: `<ellipse cx="0" cy="${y + 40}" rx="16" ry="22" fill="${K}"/>`,
    scared: path(`M-34 ${y + 40} Q-17 ${y + 26} 0 ${y + 40} Q17 ${y + 54} 34 ${y + 40}`, 'none', 7), sad: path(`M-30 ${y + 48} Q0 ${y + 24} 30 ${y + 48}`, 'none', 7), tired: path(`M-20 ${y + 40} H20`, 'none', 7) }[mood] ?? path(`M-26 ${y + 30} Q0 ${y + 48} 26 ${y + 30}`, 'none', 7);
  return eyes + mouth + `<circle cx="-82" cy="${y + 10}" r="14" fill="#F4A6B8"/><circle cx="82" cy="${y + 10}" r="14" fill="#F4A6B8"/>`;
}
// The slice ("you"), standing up: crust on top, tip down, centred on (0, 0).
function slice({ mood = 'neutral', frost = 0, steam = 0, t = 0, glow = 0 } = {}) {
  const steamG = steam > 0 ? many(3, i => { const q = (t * .9 + i / 3) % 1; return `<path d="M${-80 + i * 80} ${-260 - q * 200} q30 -40 0 -80 q-30 -40 0 -80" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" opacity="${steam * (1 - q)}"/>`; }) : '';
  const glowG = glow > 0 ? many(8, i => { const a = i * .785; return `<path d="M${Math.cos(a) * 300} ${Math.sin(a) * 320} L${Math.cos(a) * 390} ${Math.sin(a) * 410}" stroke="#FFD34D" stroke-width="16" stroke-linecap="round" opacity="${glow}"/>`; }) : '';
  return glowG + steamG + path('M-150 -170 L150 -170 L0 260 Z', CHEESE, 8)
    + path('M-110 -170 Q-110 -110 -96 -100 Q-82 -110 -82 -170 M40 -170 Q40 -90 58 -80 Q76 -90 76 -170', CHEESE, 6)
    + dot(-70, -110, 22, PEP, 6) + dot(74, -40, 20, PEP, 6) + dot(-10, 140, 18, PEP, 6)
    + box(-172, -236, 344, 84, CRUST, 42, 8) + many(5, i => `<ellipse cx="${-110 + i * 55}" cy="${-200 + (i % 2) * 14}" rx="9" ry="5" fill="#FFF4D6"/>`)
    + at(0, -10, .72, 0, face(mood))
    + (frost > 0 ? `<g opacity="${frost}">${path('M-150 -170 L150 -170 L0 260 Z', '#DFF4FF', 0).replace('stroke-width="0"', 'stroke-width="0" opacity=".55"')}${many(6, i => `<path d="M${-130 + i * 52} -152 l12 ${40 + (i % 3) * 18} l12 ${-40 - (i % 3) * 18} Z" fill="#fff" ${S(4)}/>`)}</g>` : '');
}
const lemon = (mood = 'tired') => `<ellipse cx="0" cy="0" rx="120" ry="88" fill="#D3CC57" ${S(8)}/>` + path('M110 -10 q34 4 28 22 M-118 6 q-30 -4 -24 -22', '#D3CC57', 7)
  + many(5, i => `<ellipse cx="${-60 + i * 30}" cy="${36 - (i % 2) * 70}" rx="${10 + i % 3 * 4}" ry="8" fill="#8FA05A" opacity=".8"/>`) + path('M-80 -30 q20 10 40 0 M30 50 q20 -12 46 0 M-40 60 q12 -10 26 0', 'none', 4)
  + at(0, 6, .55, 0, face(mood));
const arm = (x0, y0, x1, y1) => `<path d="M${x0} ${y0} L${x1} ${y1}" stroke="${K}" stroke-width="130" stroke-linecap="round"/><path d="M${x0} ${y0} L${x1} ${y1}" stroke="${SKIN}" stroke-width="112" stroke-linecap="round"/>`;
const label = (x, y, s, rot = -4, p = 1, c = '#fff') => at(x, y, p, rot, box(-s.length * 21 - 30, -46, s.length * 42 + 60, 84, c, 16) + hand(0, 16, 48, s));
const room = (c = ROOM) => `<rect x="-400" y="-400" width="1880" height="2720" fill="${c}"/>` + many(6, i => box(-60 + i * 220, 140, 200, 140, '#fff', 8, 5)) + `<rect x="-400" y="1420" width="1880" height="1000" fill="${WOOD}"/>` + path('M-400 1420 H1480');
// A pizza seen from above, six wedges. gone(i) gives each wedge an offset [dx, dy], or null once it has left.
const CX = 540, CY = 980, R = 360, mid = i => (i * 60 + 30) * Math.PI / 180, wc = i => [CX + Math.cos(mid(i)) * R * .55, CY + Math.sin(mid(i)) * R * .55];
function wedge(i, pep, plain = false) {
  const a0 = i * 60 * Math.PI / 180, a1 = (i + 1) * 60 * Math.PI / 180, P = (a, r) => `${CX + Math.cos(a) * r} ${CY + Math.sin(a) * r}`;
  let tops = pep ? many(6, j => { const a = a0 + .18 + (j % 3) * .3, r = 110 + Math.floor(j / 3) * 120; return dot(CX + Math.cos(a) * r, CY + Math.sin(a) * r, 30, PEP, 6); })
    : many(3, j => { const a = a0 + .3 + j * .25, r = 140 + j * 60; return `<path d="M${CX + Math.cos(a) * r - 18} ${CY + Math.sin(a) * r} a18 18 0 1 0 36 0" fill="none" stroke="#57B85C" stroke-width="12" stroke-linecap="round"/>`; });
  if (plain) tops = '';
  return `<path d="M${CX} ${CY} L${P(a0, R)} A${R} ${R} 0 0 1 ${P(a1, R)} Z" fill="${CHEESE}" ${S(8)}/>` + `<path d="M${P(a0, R - 26)} A${R - 26} ${R - 26} 0 0 1 ${P(a1, R - 26)}" fill="none" stroke="${CRUST}" stroke-width="44"/>`
    + `<path d="M${CX} ${CY} L${P(a0, R)} A${R} ${R} 0 0 1 ${P(a1, R)} Z" fill="none" ${S(8)}/>` + tops;
}
// A hand comes in from `from`, takes wedge i at time tl and leaves with it. Returns [hand svg, wedge offset].
function take(t, i, tl, from) {
  const a = smooth(prog(t, tl - .45, tl)), b = smooth(prog(t, tl, tl + .6)), c = wc(i);
  if (a <= 0) return ['', [0, 0]];
  const tip = b > 0 ? [lerp(c[0], from[0], b), lerp(c[1], from[1], b)] : [lerp(from[0], c[0], a), lerp(from[1], c[1], a)];
  return [b < 1 ? arm(from[0] * 1.2 - 100, from[1] - 200, tip[0], tip[1]) : '', [tip[0] - c[0], tip[1] - c[1]].map(v => b > 0 ? v : 0)];
}
const fridge = () => `<rect x="-400" y="-400" width="1880" height="2720" fill="#DDF5FC"/>` + path('M-400 -400 L100 280 L100 1720 L-400 2400 Z', '#B4E2F2') + path('M1480 -400 L980 280 L980 1720 L1480 2400 Z', '#B4E2F2')
  + box(60, 790, 960, 34, '#F2FBFF', 10) + box(60, 1400, 960, 34, '#F2FBFF', 10)
  + box(200, 450, 150, 330, '#fff', 12) + path('M200 450 L275 380 L350 450', '#fff') + box(222, 560, 106, 80, '#4AA8E0', 8, 5) + box(700, 610, 180, 170, '#F7B6C2', 30) + box(690, 580, 200, 50, '#fff', 16);
const night = o => o > 0 ? `<rect x="-400" y="-400" width="1880" height="2720" fill="${NIGHT}" opacity="${o}"/>` : '';

// ---------- shots ----------
const C = {};
const hook = (t, l, offset = 0) => { const u = t - offset, words = [['WHAT IF YOU', 380, 112, '#fff', C.what], ['WERE BORN', 510, 112, '#fff', C.were], ['A PIZZA SLICE?', 680, 112, '#FFD34D', C.pizza]];
  const zin = outBack(prog(u, 0, .45)), [dx, dy] = shake(u, [C.pizza], 30), wow = u > C.pizza;
  return { world: cam(burst(540, 1150, u, '#E8703A', '#F28C4F') + at(540, 1260, lerp(2.4, 1.5, zin), lerp(-18, 0, zin) + Math.sin(u * 3) * 4, slice({ mood: wow ? 'wow' : 'happy' })), 1 + u * .03, 540, 1000, dx, dy),
    over: words.map(([s, y, z, c, w]) => at(540, y, pop(u, w, .22), 0, word(0, 0, z, s, c))).join('') + T(880, 1840, 1.1, { mood: wow ? 'shocked' : 'happy', pose: wow ? 'alarm' : 'point', rot: -4 }, t) };
};
// Day one: out of the oven. Hot. Cheesy. Gorgeous.
const oven = (t, l) => { const out = smooth(prog(t, C.come - .1, C.oven + .2)), [dx, dy] = shake(t, [C.hot, C.cheesy, C.gorgeous], 18), str = prog(t, C.cheesy, C.cheesy + .7);
  const glow = .7 + Math.sin(t * 6) * .15;
  const world = room() + box(140, 420, 800, 1000, '#3B3F46', 30) + box(190, 470, 700, 90, '#4A4F57', 16) + many(4, i => dot(270 + i * 180, 515, 26, '#9AA0A8', 6))
    + box(220, 620, 640, 560, '#2A1E1A', 24) + `<rect x="236" y="636" width="608" height="528" rx="18" fill="#FF9B3D" opacity="${glow}"/>` + many(3, i => path(`M${300 + i * 200} 1110 q30 -60 0 -120 q-30 -60 0 -120`, 'none', 10).replace(K, '#FFD34D'))
    + (str > 0 && str < 1 ? path(`M540 ${1240} Q${560 + Math.sin(t * 8) * 20} ${1300 + str * 200} 540 ${1340 + str * 300}`, 'none', 30).replace(K, CHEESE) : '')
    + at(540, lerp(900, 1040, out), lerp(.5, 1.25, out), Math.sin(t * 2) * 3, slice({ mood: t > C.gorgeous ? 'happy' : t > C.hot ? 'wow' : 'neutral', steam: out, t, glow: t > C.gorgeous ? 1 : 0 }));
  return { world: cam(world, 1 + punch(t, [C.hot, C.cheesy, C.gorgeous], .07), 540, 1000, dx, dy),
    over: (t < C.hot - .05 ? stamp(t, C.day - .05, 'DAY 1', 540, 300, 110, '#57B85C') : '') + (t > C.hot ? at(540, 300, pop(t, C.hot, .22), -6, word(0, 0, 112, 'HOT.', RED, 18)) : '')
      + (t > C.cheesy ? at(540, 470, pop(t, C.cheesy, .22), 4, word(0, 0, 112, 'CHEESY.', '#FFD34D', 18)) : '') + (t > C.gorgeous ? at(540, 640, pop(t, C.gorgeous, .22), -3, word(0, 0, 112, 'GORGEOUS.', '#fff', 18)) : '') };
};
// The box opens. Pick me! They pick the one next to you. Pick me! They pick pepperoni. Then everyone else goes.
const boxShot = (t, l) => { const open = smooth(prog(t, C.someone - .1, C.box + .1)), [dx, dy] = shake(t, [C.they0 + .1, C.they1 + .1, C.last], 22);
  const [h0, o0] = take(t, 0, C.slice1, [1400, 700]), [h2, o2] = take(t, 2, C.pepperoni, [-320, 700]);
  const rest = i => { const d = prog(t, C.now - .3 + (i - 3) * .12, C.now + (i - 3) * .12); return [0, -d * d * 1800]; };
  const off = [o0, [0, 0], o2, rest(3), rest(4), rest(5)];
  const beg = (C.pick0 <= t && t < C.they0) || (C.pick2 <= t && t < C.they1), mood = t < C.pick0 ? 'happy' : beg ? 'wow' : 'sad', [c1x, c1y] = wc(1);
  const us = at(c1x + (beg ? Math.sin(t * 40) * 8 : 0), c1y, 1 + (beg ? .08 : 0), beg ? Math.sin(t * 30) * 6 : 0, `<g transform="translate(${-c1x} ${-c1y})">${wedge(1, false, true)}</g>` + at(0, -10, .55, 0, face(mood)));
  const world = `<rect x="-400" y="-400" width="1880" height="2720" fill="${WOOD}"/>` + many(6, i => path(`M-400 ${i * 380} H1480`, 'none', 5).replace(K, '#C9A56F'))
    + box(140, 560, 800, 840, CARD, 14) + box(170, 590, 740, 780, '#F4DDB8', 8, 5)
    + at(540, 560, 1, 0, box(-400, -lerp(0, 520, open), 800, lerp(0, 520, open), '#F4DDB8', 14))
    + `<circle cx="${CX}" cy="${CY}" r="${R + 10}" fill="#C9A56F" opacity=".35"/>`
    + [0, 2, 3, 4, 5].map(i => { const [ox, oy] = off[i]; return `<g transform="translate(${ox} ${oy})">${wedge(i, i === 2)}</g>`; }).join('') + us + h0 + h2;
  const z = lerp(1, 1.28, smooth(prog(t, C.now, C.last + .2)));
  return { world: cam(world, z + punch(t, [C.they0 + .1, C.they1 + .1], .07), 540, 1120, dx, dy),
    over: (beg && t < C.they0 ? at(540, 330, pop(t, C.pick0, .2), -6, word(0, 0, 140, 'PICK ME!', '#FFD34D', 18)) : '') + (beg && t > C.pick2 ? at(540, 330, pop(t, C.pick2, .2) * 1.2, 6, word(0, 0, 140, 'PICK ME!', '#FFD34D', 18)) : '')
      + (t > C.they0 + .1 && t < C.pick2 ? label(540, 330, 'nope', -4, pop(t, C.they0 + .1, .3)) : '') + (t > C.they1 + .1 && t < C.now ? label(540, 330, 'nope again', 4, pop(t, C.they1 + .1, .3)) : '')
      + (t > C.last ? stamp(t, C.last - .05, 'LAST SLICE', 540, 330, 100, RED) : '') };
};
// The fridge. Cold. Dark. Next to a very old lemon.
const fridgeShot = (t, l) => { const frost = smooth(prog(t, C.cold0, C.cold0 + .8)), dark = .62 * smooth(prog(t, C.dark - .1, C.dark + .2)), shiver = frost > 0 ? Math.sin(t * 50) * 6 * frost : 0;
  const pan = smooth(prog(t, C.next - .1, C.lemon)), [dx, dy] = shake(t, [C.dark], 20);
  const world = fridge() + `<ellipse cx="430" cy="1396" rx="230" ry="40" fill="#fff" ${S()}/>` + at(430 + shiver, 1210, .7, 0, slice({ mood: t > C.cold0 ? 'scared' : 'sad', frost }))
    + at(800, 1320, 1, -6, lemon(t > C.old ? 'tired' : 'neutral')) + night(dark);
  return { world: cam(world, lerp(1.05, 1.3, pan) + punch(t, [C.cold0, C.dark], .06), lerp(540, 650, pan), lerp(1050, 1150, pan), dx, dy),
    over: (t > C.cold0 ? at(540, 330, pop(t, C.cold0, .22), -5, word(0, 0, 130, 'COLD.', ICE, 18)) : '') + (t > C.dark ? at(540, 470, pop(t, C.dark, .22), 4, word(0, 0, 130, 'DARK.', '#fff', 18)) : '')
      + (t > C.very ? label(640, 900, 'very old lemon', 5, pop(t, C.very, .3)) : '') };
};
// 3 a.m. The fridge opens, a hand reaches in. Pick me... They pick you! Cold pizza. Best pizza.
const nightShot = (t, l) => { const lit = smooth(prog(t, C.opens1 - .2, C.opens1 + .3)), reach = smooth(prog(t, C.hand - .1, C.in + .3)), lift = smooth(prog(t, C.they2, C.you + .25)), [dx, dy] = shake(t, [C.opens1, C.they2], 20);
  const beg = t > C.pick4 && t < C.they2, sx = lerp(430, 540, lift), sy = lerp(1210, 860, lift);
  const tip = lift > 0 ? [sx + 80, sy - 160] : [lerp(1350, 640, reach), lerp(400, 1000 + Math.sin(t * 3) * 30, reach)];
  const world = fridge() + `<ellipse cx="430" cy="1396" rx="230" ry="40" fill="#fff" ${S()}/>` + at(800, 1320, 1, -6, lemon(lit > .5 ? 'wow' : 'tired'))
    + at(sx + (beg ? Math.sin(t * 40) * 6 : 0), sy, lerp(.7, 1, lift), beg ? Math.sin(t * 30) * 5 : lift * -8, slice({ mood: lift > 0 ? 'happy' : beg || lit > .5 ? 'wow' : 'sad', frost: 1 - lift, glow: lift > .5 ? 1 : 0 }))
    + (reach > 0 ? arm(1500, -200, tip[0], tip[1]) : '') + night(.62 * (1 - lit)) + (lit > 0 ? `<g opacity="${.5 * lit}">${[[300, 60], [540, 90], [780, 60]].map(([x, w]) => `<path d="M${x - w} -400 L${x + w} -400 L${x + w * 2} 1900 L${x - w * 2} 1900 Z" fill="#FFF3B0" opacity=".5"/>`).join('')}</g>` : '');
  return { world: cam(world, 1.05 + punch(t, [C.opens1, C.they2], .08), 540, 1050, dx, dy) + (lift > .3 ? confetti(t, C.you, 60) : ''),
    over: (t < C.opens1 ? stamp(t, C.three - .05, '3:00 AM', 540, 330, 110, '#3B3366') : '') + (beg ? label(560, 560, 'pick me...', -4, pop(t, C.pick4, .3)) : '')
      + (t > C.cold1 ? at(540, 330, pop(t, C.cold1, .22), -5, word(0, 0, 120, 'COLD PIZZA.', ICE, 18)) : '') + (t > C.best ? stamp(t, C.best - .05, 'BEST PIZZA', 540, 500, 100, '#57B85C') : '')
      + (t > C.best ? T(230, 1830, 1.1, { mood: 'happy', pose: 'point', rot: 5 }, t) : '') };
};
const wait = (t, l) => { const z = lerp(1.2, 3.2, smooth(prog(t, C.wait - .1, C.what1 - .05)));
  return { world: cam(burst(540, 1000, t, '#E8703A', '#F28C4F') + at(540, 1000, 1.2, 0, slice({ mood: 'neutral' })), z, 540, 900), over: shout(t, C.wait, 'WAIT...', 540, 420, 150, '#fff', -4, 2) }; };

const SHORT = {
  duration: 34.1, music: 'bicycle-ride', captionY: 1500,
  gain: { whoosh: .3, party: .45, ding: .6, fridge: .7, wahwah: .55 },
  init() {
    const c = (w, n = 0) => cue(w, n);
    Object.assign(C, { what: c('what'), were: c('were'), pizza: c('pizza'), day: c('day'), come: c('come'), oven: c('oven'), hot: c('hot'), cheesy: c('cheesy'), gorgeous: c('gorgeous'), someone: c('someone'), box: c('box'),
      pick0: c('pick'), they0: c('they'), slice1: c('slice', 1), pick2: c('pick', 2), they1: c('they', 1), pepperoni: c('pepperoni'), now: c('now'), last: c('last'), into: c('into'), cold0: c('cold'), dark: c('dark'),
      next: c('next'), very: c('very'), old: c('old'), lemon: c('lemon'), then: c('then'), three: c('three'), opens1: c('opens', 1), hand: c('hand'), in: c('in'), pick4: c('pick', 4), they2: c('they', 2), you: c('you', 3),
      cold1: c('cold', 1), best: c('best'), wait: c('wait'), what1: c('what', 1) });
  },
  shots: () => [[0, hook], [C.day - .2, oven], [C.someone - .2, boxShot], [C.into - .2, fridgeShot], [C.then - .2, nightShot], [C.wait - .15, wait, 'cut'], [C.what1 - .05, (t, l) => hook(t, l, C.what1 - C.what), 'cut']],
  sfx: () => [['pop', 0], ['pop', C.pizza - .05], ['whoosh', C.day - .25], ['ding', C.day], ['pop', C.hot], ['pop', C.cheesy], ['party', C.gorgeous], ['whoosh', C.someone - .25], ['pop', C.pick0], ['wahwah', C.they0 + .1],
    ['pop', C.pick2], ['wahwah', C.they1 + .1], ['whoosh', C.now - .3], ['pop', C.last], ['whoosh', C.into - .25], ['pop', C.cold0], ['pop', C.dark], ['pop', C.very], ['whoosh', C.then - .25], ['pop', C.three],
    ['fridge', C.opens1 - .2], ['pop', C.pick4], ['party', C.they2 + .2], ['pop', C.best], ['pop', C.wait], ['pop', C.pizza + C.what1 - C.what - .05]],
  captions: t => t > C.day - .3 && t < C.wait - .1,
};
