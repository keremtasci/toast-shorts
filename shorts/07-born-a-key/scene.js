// Short 07, "What if you were born a key?" About 29 s. Running joke: "Where are my keys?!" ... "Found you!" The last line is the first, so it loops.
// Engine: engine/short.js. Cue times come from words.js.
const GOLD = '#F2C94C', SILVER = '#C9CDD2', RED = '#E5483D', BLUE = '#4AA8E0', ROOM = '#FFF4D6', WOOD = '#D9B98A', SKIN = '#F1C9A8', PURPLE = '#7B6CF6', GREEN = '#57B85C', ICE = '#8FD3FF';

// ---------- characters and props ----------
// Faces, centred on (0, 0). mood: neutral happy wow scared sad
function face(mood, y = 0) {
  const eyes = { neutral: `<circle cx="-46" cy="${y - 40}" r="14" fill="${K}"/><circle cx="46" cy="${y - 40}" r="14" fill="${K}"/>`,
    happy: path(`M-70 ${y - 34} Q-46 ${y - 64} -22 ${y - 34} M22 ${y - 34} Q46 ${y - 64} 70 ${y - 34}`, 'none', 8),
    wow: dot(-46, y - 44, 24, '#fff', 6) + dot(46, y - 44, 24, '#fff', 6) + `<circle cx="-42" cy="${y - 44}" r="11" fill="${K}"/><circle cx="50" cy="${y - 44}" r="11" fill="${K}"/>`,
    scared: dot(-46, y - 40, 22, '#fff', 6) + dot(46, y - 40, 22, '#fff', 6) + `<circle cx="-46" cy="${y - 40}" r="6" fill="${K}"/><circle cx="46" cy="${y - 40}" r="6" fill="${K}"/>`,
    sad: `<circle cx="-46" cy="${y - 36}" r="13" fill="${K}"/><circle cx="46" cy="${y - 36}" r="13" fill="${K}"/>` + path(`M-78 ${y - 70} L-28 ${y - 82} M78 ${y - 70} L28 ${y - 82}`, 'none', 7) }[mood];
  const mouth = { happy: `<path d="M-34 ${y + 20} Q0 ${y + 70} 34 ${y + 20} Z" fill="${K}" ${S(6)}/>`, wow: `<ellipse cx="0" cy="${y + 40}" rx="16" ry="22" fill="${K}"/>`,
    scared: path(`M-34 ${y + 40} Q-17 ${y + 26} 0 ${y + 40} Q17 ${y + 54} 34 ${y + 40}`, 'none', 7), sad: path(`M-30 ${y + 48} Q0 ${y + 24} 30 ${y + 48}`, 'none', 7) }[mood] ?? path(`M-26 ${y + 30} Q0 ${y + 48} 26 ${y + 30}`, 'none', 7);
  return eyes + mouth + `<circle cx="-82" cy="${y + 10}" r="14" fill="#F4A6B8"/><circle cx="82" cy="${y + 10}" r="14" fill="#F4A6B8"/>`;
}
// The key ("you"): round head on top with a face, shaft and teeth below. Centred on the head.
function key({ mood = 'neutral', c = GOLD, frost = 0, glow = 0 } = {}) {
  const glowG = glow > 0 ? many(8, i => { const a = i * .785; return `<path d="M${Math.cos(a) * 200} ${Math.sin(a) * 200 + 60} L${Math.cos(a) * 270} ${Math.sin(a) * 270 + 60}" stroke="#FFD34D" stroke-width="16" stroke-linecap="round" opacity="${glow}"/>`; }) : '';
  return glowG + box(-30, 100, 60, 330, c, 14) + path('M30 300 H80 V340 H55 V370 H80 V410 H30', c, 7) + dot(0, 0, 140, c, 8) + dot(0, -96, 22, '#FFF4D6', 6)
    + `<ellipse cx="-70" cy="-60" rx="22" ry="34" fill="#fff" opacity=".5" transform="rotate(-30 -70 -60)"/>` + at(0, 30, .8, 0, face(mood))
    + (frost > 0 ? `<g opacity="${frost}">${many(6, i => `<path d="M${-100 + i * 40} ${-110 + (i % 2) * 20} l10 30 l10 -30 Z" fill="#fff" ${S(4)}/>`)}<circle cx="0" cy="0" r="140" fill="#DFF4FF" opacity=".35"/></g>` : '');
}
const carKey = (mood) => box(-90, -120, 180, 230, '#2B2F36', 50) + dot(0, -40, 30, RED, 6) + at(0, 50, .5, 0, face(mood)) + box(-20, 110, 40, 200, SILVER, 10) + path('M20 240 H50 V280 H20', SILVER, 6);
const smallKey = (mood, c = SILVER, s = 1) => at(0, 0, s, 0, key({ mood, c }));
const label = (x, y, s, rot = -4, p = 1, c = '#fff') => at(x, y, p, rot, box(-s.length * 21 - 30, -46, s.length * 42 + 60, 84, c, 16) + hand(0, 16, 48, s));
const arm = (x0, y0, x1, y1) => `<path d="M${x0} ${y0} L${x1} ${y1}" stroke="${K}" stroke-width="130" stroke-linecap="round"/><path d="M${x0} ${y0} L${x1} ${y1}" stroke="${SKIN}" stroke-width="112" stroke-linecap="round"/>`;
const room = (c = ROOM) => `<rect x="-400" y="-400" width="1880" height="2720" fill="${c}"/>` + `<rect x="-400" y="1420" width="1880" height="1000" fill="${WOOD}"/>` + path('M-400 1420 H1480');
const found = (t, at0, n) => t > at0 ? at(540, 360, pop(t, at0, .25) * (1 + n * .15), n % 2 ? 5 : -5, word(0, 0, 140, 'FOUND YOU!', '#FFD34D', 18)) : '';
const where = (t, at0, end, n) => t > at0 && t < end ? at(540 + Math.sin(t * 50) * 6, 330, pop(t, at0, .2), n % 2 ? 4 : -4, word(0, 0, 96, 'WHERE ARE', '#fff', 18) + word(0, 110, 110, 'MY KEYS?!', RED, 18)) : '';
const fridge = () => `<rect x="-400" y="-400" width="1880" height="2720" fill="#DDF5FC"/>` + path('M-400 -400 L100 280 L100 1720 L-400 2400 Z', '#B4E2F2') + path('M1480 -400 L980 280 L980 1720 L1480 2400 Z', '#B4E2F2')
  + box(60, 790, 960, 34, '#F2FBFF', 10) + box(60, 1400, 960, 34, '#F2FBFF', 10) + box(200, 450, 150, 330, '#fff', 12) + path('M200 450 L275 380 L350 450', '#fff') + box(222, 560, 106, 80, BLUE, 8, 5) + box(700, 610, 180, 170, '#F7B6C2', 30) + box(690, 580, 200, 50, '#fff', 16);

// ---------- shots ----------
const C = {};
const hook = (t, l, offset = 0) => { const u = t - offset, words = [['WHAT IF YOU', 380, 112, '#fff', C.what], ['WERE BORN', 510, 112, '#fff', C.were], ['A KEY?', 680, 150, '#FFD34D', C.key]];
  const zin = outBack(prog(u, 0, .45)), [dx, dy] = shake(u, [C.key], 30), wow = u > C.key;
  return { world: cam(burst(540, 1150, u, '#E0A82E', '#F2C94C') + at(540, 1120, lerp(2.2, 1.3, zin), lerp(-18, 0, zin) + Math.sin(u * 3) * 5, key({ mood: wow ? 'wow' : 'happy' })), 1 + u * .03, 540, 1000, dx, dy),
    over: words.map(([s, y, z, c, w]) => at(540, y, pop(u, w, .22), 0, word(0, 0, z, s, c))).join('') + T(880, 1840, 1.1, { mood: wow ? 'shocked' : 'happy', pose: wow ? 'alarm' : 'point', rot: -4 }, t) };
};
// The keyring and the friends: the car one, the mailbox one, and the tiny one nobody understands.
const ringShot = (t, l) => { const sw = i => Math.sin(t * 2 + i) * 6, [dx, dy] = shake(t, [C.car, C.mailbox, C.tiny], 14), jump = (a) => -40 * Math.exp(-Math.max(0, t - a) * 6) * (t > a ? 1 : 0);
  const ring = `<circle cx="540" cy="620" r="130" fill="none" stroke="${K}" stroke-width="34"/><circle cx="540" cy="620" r="130" fill="none" stroke="${SILVER}" stroke-width="20"/>`;
  const hang = (x, y, rot, c) => path(`M540 740 L${x} ${y - 140}`, 'none', 8) + at(x, y, 1, rot, c);
  const world = burst(540, 900, t, '#3B3366', '#4A4080') + ring
    + hang(200, 1080 + jump(C.car), -14 + sw(0), carKey(t > C.car ? 'happy' : 'neutral')) + hang(880, 1060 + jump(C.mailbox), 12 + sw(1), smallKey(t > C.mailbox ? 'happy' : 'neutral', SILVER, .7))
    + hang(660, 1110 + jump(C.tiny), sw(2), smallKey(t > C.tiny ? 'wow' : 'neutral', '#E8A0B8', .32)) + hang(430, 1060, 4 + sw(3), key({ mood: t > C.best ? 'happy' : 'neutral' }));
  return { world: cam(world, 1 + punch(t, [C.car, C.mailbox, C.tiny], .05), 540, 960, dx, dy),
    over: (t > C.best ? stamp(t, C.best - .05, 'BEST FRIENDS', 540, 300, 96, PURPLE) : '') + (t > C.car ? label(200, 850, 'car', -6, pop(t, C.car, .3)) : '') + (t > C.mailbox ? label(860, 850, 'mailbox', 5, pop(t, C.mailbox, .3)) : '')
      + (t > C.tiny ? label(660, 940, '???', 3, pop(t, C.tiny, .3), '#FFD34D') : '') + (t > C.you0 + .2 && t < C.best ? label(430, 850, 'you', -3, pop(t, C.you0 + .2, .3), '#FFD34D') : '') };
};
// Every morning: an empty key hook, and someone screaming.
const morning = (t, l) => { const [dx, dy] = shake(t, [C.where0, C.keys0], 26), panic = t > C.screams;
  const world = room('#FFE7C2') + box(700, 260, 300, 300, '#FFD98A', 12) + dot(850, 470, 70, '#FFB020') + path('M850 260 V560 M700 410 H1000') + box(120, 300, 300, 1120, '#B67B4B', 10) + dot(370, 880, 18, '#FFD34D')
    + box(520, 820, 240, 90, '#fff', 12) + hand(640, 880, 44, 'KEYS') + many(3, i => path(`M${560 + i * 80} 910 v40 q0 20 20 20`, 'none', 9));
  return { world: cam(world, 1 + punch(t, [C.where0], .1) + (panic ? .05 : 0), 640, 900, dx, dy),
    over: (t < C.where0 ? stamp(t, C.every - .05, 'EVERY MORNING', 540, 300, 90, '#F2994A') : '') + where(t, C.where0, 99, 0) + (t > C.keys0 ? label(640, 1060, 'empty.', 4, pop(t, C.keys0 + .2, .3)) : '')
      + T(800, 1840, 1.15, { mood: panic ? 'shocked' : 'neutral', pose: panic ? 'alarm' : 'stand', rot: panic ? Math.sin(t * 20) * 4 : 0 }, t) };
};
// In the couch. Found you!
const couch = (t, l) => { const lift = smooth(prog(t, C.couch - .15, C.couch + .2)), up = smooth(prog(t, C.found0 - .2, C.found0 + .2)), [dx, dy] = shake(t, [C.couch, C.found0], 22);
  const world = room('#E7F0FF') + box(60, 780, 960, 460, PURPLE, 40) + box(20, 980, 120, 420, '#6A5BE0', 40) + box(940, 980, 120, 420, '#6A5BE0', 40) + box(110, 1300, 860, 120, '#6A5BE0', 20)
    + at(560, lerp(1240, 1000, up), lerp(.5, .7, up), lerp(70, 0, up), key({ mood: up > 0 ? 'happy' : lift > .5 ? 'wow' : 'neutral', glow: up > .5 ? 1 : 0 }))
    + at(310, 1210 - lift * 260, 1, -lift * 24, box(-210, -100, 420, 200, '#9C90FA', 40)) + box(540, 1110, 420, 200, '#9C90FA', 40);
  return { world: cam(world, 1.05 + punch(t, [C.couch, C.found0], .08), 540, 1050, dx, dy) + (up > .3 ? confetti(t, C.found0, 40) : ''),
    over: (t < C.found0 ? label(540, 560, 'the couch', -4, pop(t, C.couch, .3)) : '') + found(t, C.found0, 0) };
};
// Next day. Where are my keys?! In the jacket. Found you!
const jacket = (t, l) => { const peek = smooth(prog(t, C.jacket - .2, C.jacket + .2)), up = smooth(prog(t, C.found1 - .2, C.found1 + .2)), [dx, dy] = shake(t, [C.where1, C.found1], 22);
  const world = room('#FFF0E0') + box(470, 330, 140, 50, '#8B9099', 12) + path('M540 380 V440', 'none', 12)
    + path('M380 460 Q540 420 700 460 L860 1350 H220 Z', '#3E7CB1', 8) + path('M540 440 L470 640 L540 1350 M540 440 L610 640', 'none', 7) + many(4, i => dot(580, 760 + i * 140, 16, '#FFD34D', 5))
    + '<clipPath id="jk"><rect x="-400" y="-400" width="1880" height="1700"/></clipPath><g clip-path="url(#jk)">' + at(720, lerp(1260, 980, peek) - up * 200, .55, lerp(20, 0, up), key({ mood: up > 0 ? 'happy' : peek > .5 ? 'wow' : 'neutral', glow: up > .5 ? 1 : 0 })) + '</g>' + box(620, 1130, 220, 170, '#336A99', 16);
  return { world: cam(world, 1.05 + punch(t, [C.where1, C.found1], .08), 600, 950, dx, dy) + (up > .3 ? confetti(t, C.found1, 50) : ''),
    over: (t < C.where1 ? stamp(t, C.next0 - .05, 'NEXT DAY', 540, 300, 110, '#F2994A') : '') + where(t, C.where1, C.jacket, 1) + (t > C.jacket && t < C.found1 ? label(540, 560, 'the jacket', 4, pop(t, C.jacket, .3)) : '') + found(t, C.found1, 1) };
};
// Next day. Where are my keys?! In... the fridge? Next to the butter. Found you!
const fridgeShot = (t, l) => { const open = smooth(prog(t, C.youre2 - .1, C.youre2 + .4)), up = smooth(prog(t, C.found2 - .2, C.found2 + .2)), [dx, dy] = shake(t, [C.where2, C.fridge, C.found2], 22);
  const pan = smooth(prog(t, C.next2 - .1, C.butter));
  const butter = `<ellipse cx="0" cy="60" rx="190" ry="34" fill="#fff" ${S()}/>` + box(-130, -70, 260, 130, '#FFE680', 16) + hand(0, 20, 46, 'BUTTER', '#C99A00');
  const world = fridge() + at(760, 1340, 1, 0, butter) + at(lerp(430, 540, up), lerp(1150, 980, up), lerp(.6, .75, up), up * -6, key({ mood: up > 0 ? 'happy' : open > .5 ? 'scared' : 'neutral', frost: 1 - up, glow: up > .5 ? 1 : 0 }))
    + (open < 1 ? `<g transform="translate(40 0) scale(${1 - open} 1)">${box(0, 200, 1000, 1560, '#F7FBFF', 30, 9) + box(860, 700, 40, 360, SILVER, 16)}</g>` : '');
  return { world: cam(world, lerp(1.02, 1.2, pan) + punch(t, [C.fridge, C.found2], .08), lerp(540, 620, pan), lerp(1000, 1180, pan), dx, dy) + (up > .3 ? confetti(t, C.found2, 70) : ''),
    over: (t < C.where2 ? stamp(t, C.next1 - .05, 'NEXT DAY', 540, 300, 110, '#F2994A') : '') + where(t, C.where2, C.youre2, 0)
      + (t > C.fridge && t < C.found2 ? at(540, 360, pop(t, C.fridge, .22), -5, word(0, 0, 120, 'THE FRIDGE?', ICE, 18)) : '') + (t > C.butter && t < C.found2 ? label(540, 620, 'next to the butter', 4, pop(t, C.next2, .3)) : '') + found(t, C.found2, 2)
      + (t > C.found2 ? T(230, 1830, 1.1, { mood: 'happy', pose: 'point', rot: 5 }, t) : '') };
};
const wait = (t, l) => { const z = lerp(1.2, 3.2, smooth(prog(t, C.wait - .1, C.what1 - .05)));
  return { world: cam(burst(540, 1000, t, '#E0A82E', '#F2C94C') + at(540, 1000, 1, 0, key({ mood: 'neutral' })), z, 540, 1000), over: shout(t, C.wait, 'WAIT...', 540, 420, 150, '#fff', -4, 2) }; };

const SHORT = {
  duration: 29.1, music: 'badinerie', captionY: 1500,
  gain: { whoosh: .3, party: .45, jingle: .6, cushion: .8, fridge: .7 },
  init() {
    const c = (w, n = 0) => cue(w, n);
    Object.assign(C, { what: c('what'), were: c('were'), key: c('key'), you0: c('you', 1), best: c('best'), car: c('car'), mailbox: c('mailbox'), nobody: c('nobody'), tiny: c('tiny'), every: c('every'), screams: c('screams'), where0: c('where'), keys0: c('keys'),
      youre0: c("you're"), couch: c('couch'), found0: c('found'), next0: c('next'), where1: c('where', 1), jacket: c('jacket'), found1: c('found', 1), next1: c('next', 1), where2: c('where', 2), youre2: c("you're", 2), fridge: c('fridge'),
      next2: c('next', 2), butter: c('butter'), found2: c('found', 2), wait: c('wait'), what1: c('what', 2) });
  },
  shots: () => [[0, hook], [C.you0 - .2, ringShot], [C.every - .2, morning], [C.youre0 - .2, couch], [C.next0 - .2, jacket], [C.next1 - .2, fridgeShot], [C.wait - .15, wait, 'cut'], [C.what1 - .05, (t, l) => hook(t, l, C.what1 - C.what), 'cut']],
  sfx: () => [['pop', 0], ['pop', C.key - .05], ['whoosh', C.you0 - .25], ['jingle', C.you0], ['pop', C.best], ['pop', C.car], ['pop', C.mailbox], ['jingle', C.tiny], ['whoosh', C.every - .25], ['pop', C.where0],
    ['whoosh', C.youre0 - .25], ['cushion', C.couch - .1], ['party', C.found0], ['jingle', C.found0 + .1], ['whoosh', C.next0 - .25], ['pop', C.where1], ['pop', C.jacket], ['party', C.found1], ['jingle', C.found1 + .1],
    ['whoosh', C.next1 - .25], ['pop', C.where2], ['fridge', C.youre2 - .1], ['pop', C.butter], ['party', C.found2], ['jingle', C.found2 + .1], ['pop', C.wait], ['pop', C.key + C.what1 - C.what - .05]],
  captions: t => t > C.you0 - .3 && t < C.wait - .1,
};
