// Short 15, "What if you were born a TV remote?" About 25 s. Same running joke as the key Short: "Where's the remote?!" ... "Found you!".
// The last line is the first, so it loops.
const RED = '#E5483D', BLUE = '#4AA8E0', ROOM = '#FFF4D6', WOOD = '#D9B98A', PURPLE = '#7B6CF6', GREEN = '#57B85C', YEL = '#FFD34D', DARK = '#2B2F36';

// ---------- characters and props ----------
function face(mood, y = 0) {
  const eyes = { neutral: `<circle cx="-46" cy="${y - 40}" r="14" fill="${K}"/><circle cx="46" cy="${y - 40}" r="14" fill="${K}"/>`,
    happy: path(`M-70 ${y - 34} Q-46 ${y - 64} -22 ${y - 34} M22 ${y - 34} Q46 ${y - 64} 70 ${y - 34}`, 'none', 8),
    wow: dot(-46, y - 44, 24, '#fff', 6) + dot(46, y - 44, 24, '#fff', 6) + `<circle cx="-42" cy="${y - 44}" r="11" fill="${K}"/><circle cx="50" cy="${y - 44}" r="11" fill="${K}"/>`,
    scared: dot(-46, y - 40, 22, '#fff', 6) + dot(46, y - 40, 22, '#fff', 6) + `<circle cx="-46" cy="${y - 40}" r="6" fill="${K}"/><circle cx="46" cy="${y - 40}" r="6" fill="${K}"/>` }[mood];
  const mouth = { happy: `<path d="M-34 ${y + 20} Q0 ${y + 70} 34 ${y + 20} Z" fill="${K}" ${S(6)}/>`, wow: `<ellipse cx="0" cy="${y + 40}" rx="16" ry="22" fill="${K}"/>`,
    scared: path(`M-34 ${y + 40} Q-17 ${y + 26} 0 ${y + 40} Q17 ${y + 54} 34 ${y + 40}`, 'none', 7) }[mood] ?? path(`M-26 ${y + 30} Q0 ${y + 48} 26 ${y + 30}`, 'none', 7);
  return eyes + mouth + `<circle cx="-82" cy="${y + 10}" r="14" fill="#F4A6B8"/><circle cx="82" cy="${y + 10}" r="14" fill="#F4A6B8"/>`;
}
// The remote ("you"): tall dark body, a face on top, a red power button and a grid of buttons. Centred on the face.
function remote({ mood = 'neutral', glow = 0, lit = -1 } = {}) {
  const glowG = glow > 0 ? many(8, i => { const a = i * .785; return `<path d="M${Math.cos(a) * 230} ${Math.sin(a) * 230 + 200} L${Math.cos(a) * 310} ${Math.sin(a) * 310 + 200}" stroke="${YEL}" stroke-width="16" stroke-linecap="round" opacity="${glow}"/>`; }) : '';
  const btn = many(12, i => { const c = i % 3, r = Math.floor(i / 3); return dot(-60 + c * 60, 200 + r * 62, 20, i === lit ? YEL : ['#8B93A1', '#6E7684', '#8B93A1'][c], 5); });
  return glowG + box(-130, -150, 260, 620, DARK, 70, 9) + `<rect x="-112" y="-132" width="224" height="200" rx="56" fill="#3B414B"/>` + at(0, -40, .7, 0, face(mood).replaceAll(`fill="${K}"`, 'fill="#fff"').replaceAll(`stroke="${K}"`, 'stroke="#fff"'))
    + dot(70, 110, 24, RED, 5) + box(-90, 96, 90, 30, GREEN, 12, 5) + btn + `<rect x="-100" y="-130" width="40" height="300" rx="20" fill="#fff" opacity=".12"/>`;
}
const label = (x, y, s, rot = -4, p = 1, c = '#fff') => at(x, y, p, rot, box(-s.length * 21 - 30, -46, s.length * 42 + 60, 84, c, 16) + hand(0, 16, 48, s));
const room = (c = ROOM) => `<rect x="-400" y="-400" width="1880" height="2720" fill="${c}"/>` + `<rect x="-400" y="1420" width="1880" height="1000" fill="${WOOD}"/>` + path('M-400 1420 H1480');
const found = (t, at0, n) => t > at0 ? at(540, 360, pop(t, at0, .25) * (1 + n * .06), n % 2 ? 5 : -5, word(0, 0, 140, 'FOUND YOU!', YEL, 18)) : '';
const where = (t, at0, end, n) => t > at0 && t < end ? at(540 + Math.sin(t * 50) * 6, 330, pop(t, at0, .2), n % 2 ? 4 : -4, word(0, 0, 96, "WHERE'S THE", '#fff', 18) + word(0, 110, 110, 'REMOTE?!', RED, 18)) : '';

// ---------- shots ----------
const C = {};
const hook = (t, l, offset = 0) => { const u = t - offset, words = [['WHAT IF YOU', 360, 112, '#fff', C.what], ['WERE BORN', 490, 112, '#fff', C.were], ['A TV REMOTE?', 650, 130, YEL, C.tv]];
  const zin = outBack(prog(u, 0, .45)), [dx, dy] = shake(u, [C.tv], 30), wow = u > C.tv;
  return { world: cam(burst(540, 1150, u, '#3B3366', '#4A4080') + at(540, 1000, lerp(2, 1.15, zin), lerp(-18, 0, zin) + Math.sin(u * 3) * 5, remote({ mood: wow ? 'wow' : 'happy', lit: Math.floor(u * 6) % 12 })), 1 + u * .03, 540, 1000, dx, dy),
    over: words.map(([s, y, z, c, w]) => at(540, y, pop(u, w, .22), 0, word(0, 0, z, s, c))).join('') + T(880, 1840, 1.1, { mood: wow ? 'shocked' : 'happy', pose: wow ? 'alarm' : 'point', rot: -4 }, t) };
};
// Forty buttons. Nobody has ever pressed thirty-eight of them: two worn-out buttons, the rest still shiny.
const buttons = (t, l) => { const [dx, dy] = shake(t, [C.forty, C.thirty], 16), z = lerp(1, 1.5, smooth(prog(t, C.nobody, C.thirty + .3)));
  const used = [4, 7], grid = many(40, i => { const c = i % 5, r = Math.floor(i / 5), x = 340 + c * 100, y = 620 + r * 100, u = used.includes(i);
    return dot(x, y, 34, u ? '#B8A98F' : ['#8B93A1', '#E5483D', '#4AA8E0', '#57B85C', '#FFD34D'][(c + r) % 5], 6) + (u ? path(`M${x - 14} ${y - 10} l28 20`, 'none', 5) : t > C.thirty ? `<circle cx="${x - 10}" cy="${y - 12}" r="8" fill="#fff" opacity=".8"/>` : ''); });
  const world = burst(540, 960, t, '#2E2A55', '#3B3366') + box(270, 520, 540, 900, DARK, 60, 10) + grid;
  return { world: cam(world, z + punch(t, [C.forty, C.thirty], .05), 540, 860, dx, dy),
    over: (t > C.forty ? stamp(t, C.forty - .05, '40 BUTTONS', 540, 300, 96, PURPLE) : '') + (t > C.thirty ? label(540, 1660, 'never pressed: 38', -3, pop(t, C.thirty, .3), YEL) : '')
      + (t > C.nobody ? T(150, 1840, .8, { mood: 'doubtful', pose: 'shrug' }, t) : '') };
};
// Every night: an empty sofa, a dark TV, and someone yelling.
const night = (t, l) => { const [dx, dy] = shake(t, [C.where0, C.remote0], 26), panic = t > C.yells;
  const world = room('#2E3A5C') + box(150, 300, 780, 470, '#111', 24, 10) + `<rect x="176" y="326" width="728" height="418" rx="12" fill="#25344F"/>` + hand(540, 560, 60, 'NO SIGNAL', '#6E86B5')
    + box(420, 770, 240, 40, '#444', 8) + box(80, 1040, 920, 360, PURPLE, 40) + box(40, 1180, 120, 280, '#6A5BE0', 40) + box(920, 1180, 120, 280, '#6A5BE0', 40);
  return { world: cam(world, 1 + punch(t, [C.where0], .1) + (panic ? .05 : 0), 540, 900, dx, dy),
    over: (t < C.where0 ? stamp(t, C.every - .05, 'EVERY NIGHT', 540, 300, 90, '#F2994A') : '') + where(t, C.where0, 99, 0)
      + T(800, 1840, 1.15, { mood: panic ? 'shocked' : 'neutral', pose: panic ? 'alarm' : 'stand', rot: panic ? Math.sin(t * 20) * 4 : 0 }, t) };
};
// In the couch. Found you!
const couch = (t, l) => { const lift = smooth(prog(t, C.couch - .15, C.couch + .2)), up = smooth(prog(t, C.found0 - .2, C.found0 + .2)), [dx, dy] = shake(t, [C.couch, C.found0], 22);
  const world = room('#E7F0FF') + box(60, 780, 960, 460, PURPLE, 40) + box(20, 980, 120, 420, '#6A5BE0', 40) + box(940, 980, 120, 420, '#6A5BE0', 40) + box(110, 1300, 860, 120, '#6A5BE0', 20)
    + at(560, lerp(1260, 900, up), lerp(.45, .6, up), lerp(70, 0, up), remote({ mood: up > 0 ? 'happy' : lift > .5 ? 'wow' : 'neutral', glow: up > .5 ? 1 : 0 }))
    + at(310, 1210 - lift * 260, 1, -lift * 24, box(-210, -100, 420, 200, '#9C90FA', 40)) + box(540, 1110, 420, 200, '#9C90FA', 40);
  return { world: cam(world, 1.05 + punch(t, [C.couch, C.found0], .08), 540, 1050, dx, dy) + (up > .3 ? confetti(t, C.found0, 40) : ''),
    over: (t < C.found0 ? label(540, 560, 'the couch', -4, pop(t, C.couch, .3)) : '') + found(t, C.found0, 0) };
};
// Next night. Under the pillow. Found you!
const pillow = (t, l) => { const up = smooth(prog(t, C.found1 - .2, C.found1 + .2)), peek = smooth(prog(t, C.pillow - .2, C.pillow + .2)), [dx, dy] = shake(t, [C.where1, C.found1], 22);
  const world = room('#FFE9F0') + box(40, 1000, 1000, 420, '#F2F2F2', 30) + box(40, 960, 1000, 80, '#E88BB0', 20)
    + at(540, lerp(1120, 860, up), lerp(.4, .55, up), lerp(-80, 0, up), remote({ mood: up > 0 ? 'happy' : peek > .5 ? 'wow' : 'neutral', glow: up > .5 ? 1 : 0 }))
    + at(540, 1060 - up * 220 - peek * 40, 1, -up * 18, `<path d="M-300 -90 Q0 -150 300 -90 Q340 0 300 90 Q0 150 -300 90 Q-340 0 -300 -90 Z" fill="#fff" ${S(8)}/>`);
  return { world: cam(world, 1.05 + punch(t, [C.where1, C.found1], .08), 540, 1000, dx, dy) + (up > .3 ? confetti(t, C.found1, 50) : ''),
    over: (t < C.where1 ? stamp(t, C.next0 - .05, 'NEXT NIGHT', 540, 300, 100, '#F2994A') : '') + where(t, C.where1, C.pillow - .1, 1)
      + (t > C.pillow - .1 && t < C.found1 ? label(540, 560, 'the pillow', 4, pop(t, C.pillow - .1, .3)) : '') + found(t, C.found1, 1) };
};
// Next night. In the cereal box? Found you!
const cereal = (t, l) => { const out = smooth(prog(t, C.found2 - .25, C.found2 + .25)), [dx, dy] = shake(t, [C.where2, C.cereal, C.found2], 22);
  const boxC = box(-220, -330, 440, 660, '#F2994A', 20, 9) + box(-200, -300, 400, 150, '#fff', 14, 6) + hand(0, -205, 64, 'CRUNCHY', RED) + many(6, i => dot(-120 + (i % 3) * 120, 0 + Math.floor(i / 3) * 120, 40, YEL, 6)) + path('M-220 -330 L-170 -400 H270 L220 -330 M220 -330 L270 -400', 'none', 8);
  const world = room('#FFF7E0') + box(-100, 1380, 1280, 80, '#C9A06B', 10) + at(540, 1060, 1, 0, boxC)
    + at(lerp(600, 540, out), lerp(740, 560, out), lerp(.35, .5, out), lerp(30, 0, out), remote({ mood: out > 0 ? 'happy' : 'scared', glow: out > .5 ? 1 : 0 })) + many(8, i => t > C.cereal ? dot(420 + i * 30 + Math.sin(i) * 20, 700 - (t - C.cereal) * 300 * (i % 3 + 1) % 300, 14, YEL, 5) : '')
    + `<path d="M320 730 H760 L760 820 H320 Z" fill="#F2994A"/>`;
  const zoom = lerp(1.02, 1.12, smooth(prog(t, C.cereal, C.found2)));
  return { world: cam(world, zoom + punch(t, [C.cereal, C.found2], .08), 540, 1000, dx, dy) + (out > .3 ? confetti(t, C.found2, 70) : ''),
    over: (t < C.where2 ? stamp(t, C.next1 - .05, 'NEXT NIGHT', 540, 300, 100, '#F2994A') : '') + where(t, C.where2, C.cereal - .1, 0)
      + (t > C.cereal - .1 && t < C.found2 ? at(540, 360, pop(t, C.cereal - .1, .22), -5, word(0, 0, 110, 'THE CEREAL?!', '#F2994A', 18)) : '') + found(t, C.found2, 2)
      + (t > C.found2 ? T(230, 1830, 1.1, { mood: 'happy', pose: 'point', rot: 5 }, t) : '') };
};
const wait = (t, l) => { const z = lerp(1.2, 3, smooth(prog(t, C.wait - .1, C.what1 - .05)));
  return { world: cam(burst(540, 1000, t, '#3B3366', '#4A4080') + at(540, 900, .9, 0, remote({ mood: 'neutral' })), z, 540, 900), over: shout(t, C.wait, 'WAIT...', 540, 420, 150, '#fff', -4, 2) }; };

const SHORT = {
  duration: 24.7, music: 'badinerie', captionY: 1500,
  gain: { whoosh: .3, party: .45, jingle: .6, cushion: .8 },
  init() {
    const c = (w, n = 0) => cue(w, n);
    Object.assign(C, { what: c('what'), were: c('were'), tv: c('tv'), you0: c('you', 1), forty: c('forty'), nobody: c('nobody'), thirty: c('thirtyeight'), every: c('every'), yells: c('yells'), where0: c("where's"), remote0: c('remote', 1),
      youre0: c("you're"), couch: c('couch'), found0: c('found'), next0: c('next'), where1: c("where's", 1), pillow: c('pillow'), found1: c('found', 1), next1: c('next', 1), where2: c("where's", 2), cereal: c('cereal'),
      found2: c('found', 2), wait: c('wait'), what1: c('what', 1) });
  },
  shots: () => [[0, hook], [C.you0 - .2, buttons], [C.every - .2, night], [C.youre0 - .2, couch], [C.next0 - .2, pillow], [C.next1 - .2, cereal], [C.wait - .15, wait, 'cut'], [C.what1 - .05, (t, l) => hook(t, l, C.what1 - C.what), 'cut']],
  sfx: () => [['pop', 0], ['pop', C.tv - .05], ['whoosh', C.you0 - .25], ['pop', C.forty], ['pop', C.thirty], ['whoosh', C.every - .25], ['pop', C.where0],
    ['whoosh', C.youre0 - .25], ['cushion', C.couch - .1], ['party', C.found0], ['whoosh', C.next0 - .25], ['pop', C.where1], ['pop', C.pillow], ['party', C.found1],
    ['whoosh', C.next1 - .25], ['pop', C.where2], ['pop', C.cereal], ['party', C.found2], ['pop', C.wait], ['pop', C.tv + C.what1 - C.what - .05]],
  captions: t => t > C.you0 - .3 && t < C.wait - .1,
};
