// Short 16, "What if you were born a phone charger?" About 25 s. Running joke: "Who took my charger?!" ... "Found you!".
// The phone shows 1%, a nod to Short 14. The last line is the first, so it loops.
const RED = '#E5483D', BLUE = '#4AA8E0', ROOM = '#FFF4D6', WOOD = '#D9B98A', PURPLE = '#7B6CF6', GREEN = '#57B85C', YEL = '#FFD34D', SKIN = '#F1C9A8';

// ---------- characters and props ----------
function face(mood, y = 0) {
  const eyes = { neutral: `<circle cx="-46" cy="${y - 40}" r="14" fill="${K}"/><circle cx="46" cy="${y - 40}" r="14" fill="${K}"/>`,
    happy: path(`M-70 ${y - 34} Q-46 ${y - 64} -22 ${y - 34} M22 ${y - 34} Q46 ${y - 64} 70 ${y - 34}`, 'none', 8),
    wow: dot(-46, y - 44, 24, '#fff', 6) + dot(46, y - 44, 24, '#fff', 6) + `<circle cx="-42" cy="${y - 44}" r="11" fill="${K}"/><circle cx="50" cy="${y - 44}" r="11" fill="${K}"/>`,
    sad: `<circle cx="-46" cy="${y - 36}" r="13" fill="${K}"/><circle cx="46" cy="${y - 36}" r="13" fill="${K}"/>` + path(`M-78 ${y - 70} L-28 ${y - 82} M78 ${y - 70} L28 ${y - 82}`, 'none', 7) }[mood];
  const mouth = { happy: `<path d="M-34 ${y + 20} Q0 ${y + 70} 34 ${y + 20} Z" fill="${K}" ${S(6)}/>`, wow: `<ellipse cx="0" cy="${y + 40}" rx="16" ry="22" fill="${K}"/>`,
    sad: path(`M-30 ${y + 48} Q0 ${y + 24} 30 ${y + 48}`, 'none', 7) }[mood] ?? path(`M-26 ${y + 30} Q0 ${y + 48} 26 ${y + 30}`, 'none', 7);
  return eyes + mouth + `<circle cx="-82" cy="${y + 10}" r="14" fill="#F4A6B8"/><circle cx="82" cy="${y + 10}" r="14" fill="#F4A6B8"/>`;
}
// The charger ("you"): a white plug block with a face, two prongs on top, a cable curling down to a USB end. Centred on the block.
function charger({ mood = 'neutral', glow = 0, wiggle = 0 } = {}) {
  const glowG = glow > 0 ? many(8, i => { const a = i * .785; return `<path d="M${Math.cos(a) * 210} ${Math.sin(a) * 210} L${Math.cos(a) * 290} ${Math.sin(a) * 290}" stroke="${YEL}" stroke-width="16" stroke-linecap="round" opacity="${glow}"/>`; }) : '';
  const w = Math.sin(wiggle) * 40;
  return glowG + `<path d="M0 150 C ${-120 + w} 260 ${160 - w} 330 ${20 + w} 430 S ${-140} 520 ${-60} 600" fill="none" stroke="${K}" stroke-width="30" stroke-linecap="round"/><path d="M0 150 C ${-120 + w} 260 ${160 - w} 330 ${20 + w} 430 S ${-140} 520 ${-60} 600" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round"/>`
    + at(-60, 600, 1, 20, box(-34, 0, 68, 110, '#fff', 12, 7) + box(-18, 110, 36, 40, '#C9CDD2', 4, 6))
    + box(-46, -230, 26, 90, '#C9CDD2', 6, 6) + box(20, -230, 26, 90, '#C9CDD2', 6, 6) + box(-150, -150, 300, 300, '#fff', 50, 9) + at(0, 10, .75, 0, face(mood)) + `<rect x="-130" y="-130" width="60" height="230" rx="30" fill="#EEF1F5"/>`;
}
const phone = (pct, t) => box(-150, -280, 300, 560, '#2B2F36', 40, 9) + `<rect x="-126" y="-250" width="252" height="500" rx="24" fill="#1B1F27"/>` + box(-70, -60, 130, 70, 'none', 10, 8) + box(60, -40, 14, 30, '#fff', 3, 0)
  + `<rect x="-62" y="-52" width="${Math.max(6, pct * 1.14)}" height="54" rx="4" fill="${pct < 5 ? RED : GREEN}" opacity="${pct < 5 ? .5 + .5 * Math.sin(t * 12) : 1}"/>` + word(0, 110, 80, pct + '%', pct < 5 ? RED : '#fff', 0);
const label = (x, y, s, rot = -4, p = 1, c = '#fff') => at(x, y, p, rot, box(-s.length * 21 - 30, -46, s.length * 42 + 60, 84, c, 16) + hand(0, 16, 48, s));
const room = (c = ROOM) => `<rect x="-400" y="-400" width="1880" height="2720" fill="${c}"/>` + `<rect x="-400" y="1420" width="1880" height="1000" fill="${WOOD}"/>` + path('M-400 1420 H1480');
const found = (t, at0, n) => t > at0 ? at(540, 360, pop(t, at0, .25) * (1 + n * .06), n % 2 ? 5 : -5, word(0, 0, 140, 'FOUND YOU!', YEL, 18)) : '';
const who = (t, at0, end, n) => t > at0 && t < end ? at(540 + Math.sin(t * 50) * 6, 330, pop(t, at0, .2), n % 2 ? 4 : -4, word(0, 0, 100, 'WHO TOOK MY', '#fff', 18) + word(0, 115, 116, 'CHARGER?!', RED, 18)) : '';
const arm = (x0, y0, x1, y1) => `<path d="M${x0} ${y0} L${x1} ${y1}" stroke="${K}" stroke-width="110" stroke-linecap="round"/><path d="M${x0} ${y0} L${x1} ${y1}" stroke="${SKIN}" stroke-width="94" stroke-linecap="round"/>`;

// ---------- shots ----------
const C = {};
const hook = (t, l, offset = 0) => { const u = t - offset, words = [['WHAT IF YOU', 360, 112, '#fff', C.what], ['WERE BORN', 490, 112, '#fff', C.were], ['A CHARGER?', 650, 140, YEL, C.phone]];
  const zin = outBack(prog(u, 0, .45)), [dx, dy] = shake(u, [C.phone], 30), wow = u > C.phone;
  return { world: cam(burst(540, 1150, u, '#1F7A8C', '#2A93A8') + at(540, 1080, lerp(2, 1.15, zin), lerp(-18, 0, zin) + Math.sin(u * 3) * 5, charger({ mood: wow ? 'wow' : 'happy', wiggle: u * 4 })), 1 + u * .03, 540, 1000, dx, dy),
    over: words.map(([s, y, z, c, w]) => at(540, y, pop(u, w, .22), 0, word(0, 0, z, s, c))).join('') + T(880, 1840, 1.1, { mood: wow ? 'shocked' : 'happy', pose: wow ? 'alarm' : 'point', rot: -4 }, t) };
};
// Everyone borrows you: hands snatch it left and right. Nobody gives you back: it slides off and away.
const borrow = (t, l) => { const [dx, dy] = shake(t, [C.borrows, C.nobody, C.back], 16), k = Math.floor(Math.max(0, t - C.borrows) * 3) % 3, gone = smooth(prog(t, C.back - .1, C.back + .5));
  const hx = [300, 780, 540][k], hy = [760, 760, 620][k];
  const world = burst(540, 960, t, '#1F7A8C', '#2A93A8') + at(lerp(hx, 1300, gone), lerp(hy + 300, 800, gone), .8, lerp(-10, 40, gone) + Math.sin(t * 9) * 8, charger({ mood: t > C.nobody ? 'sad' : 'wow', wiggle: t * 10 }))
    + (t > C.borrows && gone < .5 ? arm([-200, 1280, 540][k], [700, 700, -200][k], hx + [-60, 60, 0][k], hy + 120) : '');
  return { world: cam(world, 1 + punch(t, [C.borrows, C.back], .06), 540, 960, dx, dy),
    over: (t > C.borrows ? stamp(t, C.borrows - .05, 'BORROWED', 540, 300, 96, PURPLE) : '') + (t > C.back ? label(540, 1660, 'never returned', -3, pop(t, C.back, .3), YEL) : '')
      + (t > C.nobody ? T(170, 1840, .85, { mood: 'doubtful', pose: 'shrug' }, t) : '') };
};
// Every day: a phone at 1% on the table, and someone yelling.
const day = (t, l) => { const [dx, dy] = shake(t, [C.who0, C.charger0], 26), panic = t > C.yells;
  const world = room('#FFE7C2') + box(-100, 1100, 1280, 60, '#B67B4B', 10) + at(540, 900, .8, -4, phone(1, t)) + box(160, 1160, 60, 260, '#9C6A3E', 8) + box(860, 1160, 60, 260, '#9C6A3E', 8)
    + dot(860, 1060, 26, '#fff', 6) + path('M846 1060 v-20 M874 1060 v-20', 'none', 6) + hand(860, 1000, 40, 'empty', '#8B6');
  return { world: cam(world, 1 + punch(t, [C.who0], .1) + (panic ? .05 : 0), 540, 900, dx, dy),
    over: (t < C.who0 ? stamp(t, C.every - .05, 'EVERY DAY', 540, 300, 96, '#F2994A') : '') + who(t, C.who0, 99, 0)
      + T(820, 1840, 1.15, { mood: panic ? 'shocked' : 'neutral', pose: panic ? 'alarm' : 'stand', rot: panic ? Math.sin(t * 20) * 4 : 0 }, t) };
};
// In the kitchen, behind the fruit bowl. Found you!
const kitchen = (t, l) => { const up = smooth(prog(t, C.found0 - .2, C.found0 + .2)), peek = smooth(prog(t, C.kitchen - .2, C.kitchen + .3)), [dx, dy] = shake(t, [C.kitchen, C.found0], 22);
  const world = room('#E9F7EC') + many(6, i => box(-40 + i * 200, 300, 180, 300, '#CFE9D5', 10, 6)) + box(-100, 1000, 1280, 80, '#E8E2D6', 10) + box(-100, 1080, 1280, 340, '#7FB2A0', 0)
    + at(lerp(640, 540, up), lerp(900, 700, up), lerp(.5, .6, up), lerp(25, 0, up) - peek * 0, charger({ mood: up > 0 ? 'happy' : peek > .5 ? 'wow' : 'neutral', glow: up > .5 ? 1 : 0, wiggle: t * 3 }))
    + at(lerp(560, 300, up), 930, 1, 0, `<path d="M-200 0 Q0 160 200 0 Z" fill="#fff" ${S(8)}/>` + dot(-90, -40, 60, RED) + dot(10, -60, 64, '#F2994A') + dot(100, -30, 58, GREEN));
  return { world: cam(world, 1.05 + punch(t, [C.kitchen, C.found0], .08), 540, 950, dx, dy) + (up > .3 ? confetti(t, C.found0, 40) : ''),
    over: (t < C.found0 ? label(540, 560, 'the kitchen', -4, pop(t, C.kitchen, .3)) : '') + found(t, C.found0, 0) };
};
// Next day. In the car, in the cup holder. Found you!
const car = (t, l) => { const up = smooth(prog(t, C.found1 - .2, C.found1 + .2)), [dx, dy] = shake(t, [C.who1, C.found1], 22);
  const world = `<rect x="-400" y="-400" width="1880" height="2720" fill="#9FD3F0"/>` + path('M-400 900 Q540 760 1480 900 V2400 H-400 Z', '#3A3F4A') + box(80, 380, 920, 400, '#CDEBFA', 60, 9)
    + path('M200 700 Q300 560 420 700 M600 700 Q700 600 820 700', 'none', 6) + dot(330, 1080, 170, '#2B2F36', 10) + dot(330, 1080, 120, '#3A3F4A', 8)
    + at(lerp(760, 680, up), lerp(1220, 980, up), lerp(.45, .55, up), lerp(-20, 0, up), charger({ mood: up > 0 ? 'happy' : 'neutral', glow: up > .5 ? 1 : 0, wiggle: t * 3 })) + box(640, 1260, 240, 120, '#2B2F36', 30, 9);
  return { world: cam(world, 1.05 + punch(t, [C.who1, C.found1], .08), 540, 1000, dx, dy) + (up > .3 ? confetti(t, C.found1, 50) : ''),
    over: (t < C.who1 ? stamp(t, C.next0 - .05, 'NEXT DAY', 540, 300, 110, '#F2994A') : '') + who(t, C.who1, C.car - .1, 1)
      + (t > C.car - .1 && t < C.found1 ? label(540, 620, 'the car', 4, pop(t, C.car - .1, .3)) : '') + found(t, C.found1, 1) };
};
// Next day. At Grandma's house? Three towns away. A map, a long dotted road, then the house. Found you!
const grandma = (t, l) => { const road = prog(t, C.three - .2, C.towns + .6), up = smooth(prog(t, C.found2 - .25, C.found2 + .25)), [dx, dy] = shake(t, [C.who2, C.grandma, C.found2], 22);
  const house = (x, y, c, s = 1) => at(x, y, s, 0, box(-110, -60, 220, 170, c, 8, 8) + path('M-140 -50 L0 -170 L140 -50 Z', RED) + box(-30, 30, 60, 80, '#8B5A2B', 6, 6));
  const pts = [[160, 1500], [360, 1260], [300, 1000], [620, 900], [820, 620]], n = Math.floor(road * 40);
  const world = `<rect x="-400" y="-400" width="1880" height="2720" fill="#BFE3A4"/>` + many(5, i => dot(100 + i * 230, 300 + (i % 2) * 900, 60, '#8FC97A', 6))
    + many(n, i => { const f = i / 40 * 4, j = Math.min(3, Math.floor(f)), p = f - j, [x0, y0] = pts[j], [x1, y1] = pts[j + 1]; return dot(lerp(x0, x1, p), lerp(y0, y1, p), 10, '#fff', 0); })
    + house(160, 1560, '#FFE7C2', .8) + many(3, i => t > C.three + i * .25 ? at([380, 280, 640][i], [1220, 960, 880][i], pop(t, C.three + i * .25, .25), 0, word(0, 0, 44, `TOWN ${i + 1}`, '#fff', 8)) : '') + house(820, 620, '#F4C6E0', 1.2)
    + at(lerp(820, 820, up), lerp(640, 420, up), lerp(.3, .55, up), 0, charger({ mood: up > 0 ? 'happy' : 'wow', glow: up > .5 ? 1 : 0, wiggle: t * 3 }));
  const z = lerp(1, 1.15, smooth(prog(t, C.grandma, C.found2)));
  return { world: cam(world, z + punch(t, [C.grandma, C.found2], .08), 600, 900, dx, dy) + (up > .3 ? confetti(t, C.found2, 70) : ''),
    over: (t < C.who2 ? stamp(t, C.next1 - .05, 'NEXT DAY', 540, 300, 110, '#F2994A') : '') + who(t, C.who2, C.grandma - .1, 0)
      + (t > C.grandma - .1 && t < C.found2 ? at(540, 360, pop(t, C.grandma - .1, .22), -5, word(0, 0, 104, "GRANDMA'S?!", '#E88BB0', 18)) : '') + found(t, C.found2, 2)
      + (t > C.found2 ? T(230, 1830, 1.1, { mood: 'happy', pose: 'point', rot: 5 }, t) : '') };
};
const wait = (t, l) => { const z = lerp(1.2, 3, smooth(prog(t, C.wait - .1, C.what1 - .05)));
  return { world: cam(burst(540, 1000, t, '#1F7A8C', '#2A93A8') + at(540, 900, .9, 0, charger({ mood: 'neutral', wiggle: t * 2 })), z, 540, 900), over: shout(t, C.wait, 'WAIT...', 540, 420, 150, '#fff', -4, 2) }; };

const SHORT = {
  duration: 25.3, music: 'badinerie', captionY: 1500,
  gain: { whoosh: .3, party: .45, jingle: .6, cushion: .8 },
  init() {
    const c = (w, n = 0) => cue(w, n);
    Object.assign(C, { what: c('what'), were: c('were'), phone: c('phone'), everyone: c('everyone'), borrows: c('borrows'), nobody: c('nobody'), back: c('back'), every: c('every'), yells: c('yells'), who0: c('who'), charger0: c('charger', 1),
      youre0: c("you're"), kitchen: c('kitchen'), found0: c('found'), next0: c('next'), who1: c('who', 1), car: c('car'), found1: c('found', 1), next1: c('next', 1), who2: c('who', 2), grandma: c("grandma's"), three: c('three'), towns: c('towns'),
      found2: c('found', 2), wait: c('wait'), what1: c('what', 1) });
  },
  shots: () => [[0, hook], [C.everyone - .2, borrow], [C.every - .2, day], [C.youre0 - .2, kitchen], [C.next0 - .2, car], [C.next1 - .2, grandma], [C.wait - .15, wait, 'cut'], [C.what1 - .05, (t, l) => hook(t, l, C.what1 - C.what), 'cut']],
  sfx: () => [['pop', 0], ['pop', C.phone - .05], ['whoosh', C.everyone - .25], ['pop', C.borrows], ['whoosh', C.back], ['whoosh', C.every - .25], ['pop', C.who0],
    ['whoosh', C.youre0 - .25], ['pop', C.kitchen], ['party', C.found0], ['whoosh', C.next0 - .25], ['pop', C.who1], ['pop', C.car], ['party', C.found1],
    ['whoosh', C.next1 - .25], ['pop', C.who2], ['pop', C.grandma], ['jingle', C.three], ['party', C.found2], ['pop', C.wait], ['pop', C.phone + C.what1 - C.what - .05]],
  captions: t => t > C.everyone - .3 && t < C.wait - .1,
};
