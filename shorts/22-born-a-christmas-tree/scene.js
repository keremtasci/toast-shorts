// Short 22, "What if you were born a Christmas tree?" About 28 s. Ten years growing, one month of fame, then January 2nd on the sidewalk.
// Fact: a Christmas tree takes roughly 7 to 10 years to grow to selling height. The last line is the first, so it loops.
const RED = '#E5483D', BLUE = '#4AA8E0', YEL = '#FFD34D', GREEN = '#3FA65A', DGREEN = '#2E8B4A', PURPLE = '#7B6CF6', PINK = '#E88BB0', GOLD = '#F2C94C', BROWN = '#8B5A33';
const BULBS = [RED, YEL, BLUE, PINK, '#fff', '#F2994A'];

function face(mood, y = 0) {
  const eyes = { neutral: `<circle cx="-46" cy="${y - 40}" r="14" fill="${K}"/><circle cx="46" cy="${y - 40}" r="14" fill="${K}"/>`,
    happy: path(`M-70 ${y - 34} Q-46 ${y - 64} -22 ${y - 34} M22 ${y - 34} Q46 ${y - 64} 70 ${y - 34}`, 'none', 8),
    wow: dot(-46, y - 44, 24, '#fff', 6) + dot(46, y - 44, 24, '#fff', 6) + `<circle cx="-42" cy="${y - 44}" r="11" fill="${K}"/><circle cx="50" cy="${y - 44}" r="11" fill="${K}"/>`,
    sad: `<circle cx="-46" cy="${y - 36}" r="13" fill="${K}"/><circle cx="46" cy="${y - 36}" r="13" fill="${K}"/>` + path(`M-78 ${y - 70} L-28 ${y - 82} M78 ${y - 70} L28 ${y - 82}`, 'none', 7) }[mood];
  const mouth = { happy: `<path d="M-34 ${y + 20} Q0 ${y + 70} 34 ${y + 20} Z" fill="${K}" ${S(6)}/>`, wow: `<ellipse cx="0" cy="${y + 40}" rx="16" ry="22" fill="${K}"/>`,
    sad: path(`M-30 ${y + 48} Q0 ${y + 24} 30 ${y + 48}`, 'none', 7) }[mood] ?? path(`M-26 ${y + 30} Q0 ${y + 48} 26 ${y + 30}`, 'none', 7);
  return eyes + mouth + `<circle cx="-82" cy="${y + 10}" r="14" fill="#F4A6B8"/><circle cx="82" cy="${y + 10}" r="14" fill="#F4A6B8"/>`;
}
const star = (s = 1, glow = 0) => at(0, 0, s, 0, (glow ? dot(0, 0, 110, 'rgba(255,211,77,.35)', 0) : '') + `<path d="${many(10, i => { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 36 : 84; return (i ? 'L' : 'M') + (Math.cos(a) * r).toFixed(1) + ' ' + (Math.sin(a) * r).toFixed(1); })}Z" fill="${YEL}" ${S(7)}/>`);
// The tree ("you"). Origin at the bottom of the trunk. lights / orn 0..1 is how much is on it; bare leaves one strand of tinsel.
function tree({ mood = 'happy', lights = 0, orn = 0, top = 0, tinsel = 0, t = 0, tilt = 0 } = {}) {
  const tiers = [[-180, 230, 330], [-440, 190, 300], [-680, 140, 270]];
  const body = box(-50, -120, 100, 130, BROWN, 8, 8) + tiers.map(([y, hw, h]) => `<path d="M0 ${y - h} L${hw + 120} ${y + 40} Q0 ${y + 80} ${-hw - 120} ${y + 40} Z" fill="${GREEN}" ${S(9)}/>`).reverse().join('')
    + path('M-260 -100 Q0 -60 260 -100', 'none', 6);
  const nL = Math.round(22 * lights), nO = Math.round(10 * orn);
  const ls = many(nL, i => { const r = Math.floor(i / 8), x = -200 + (i % 8) * 56 + r * 20 - r * 0, y = -180 + r * -260 + ((i * 37) % 60); const on = (Math.floor(t * 4) + i) % 3 !== 0; return dot(x * (1 - r * .25), y + 80, 16, on ? BULBS[i % 6] : '#666', 5); });
  const os = many(nO, i => { const r = i % 3, x = (-180 + (i * 113) % 360) * (1 - r * .3), y = -100 - r * 250; return dot(x, y, 30, BULBS[(i + 2) % 6], 6) + box(x - 8, y - 40, 16, 12, GOLD, 3, 4); });
  const tin = tinsel > 0 ? `<path d="M-200 -160 Q-60 -90 80 -180 Q160 -220 220 -140" fill="none" stroke="#C9CDD2" stroke-width="16" stroke-dasharray="6 10" opacity="${tinsel}"/>` + many(4, i => dot(-150 + i * 110, -150 - (i % 2) * 30, 6 + 4 * Math.abs(Math.sin(t * 6 + i)), '#fff', 0)) : '';
  return at(0, 0, 1, tilt, body + ls + os + tin + at(0, -380, .9, 0, face(mood)) + (top > 0 ? at(0, -1000 - (1 - top) * 500, 1, 0, star(1, top)) : ''));
}
const label = (x, y, s, rot = -4, p = 1, c = '#fff', size = 48) => at(x, y, p, rot, box(-s.length * size * .44 - 30, -size + 2, s.length * size * .88 + 60, size * 1.75, c, 16) + hand(0, size * .33, size, s));
const snow = (t, n = 40) => many(n, i => dot((i * 271) % 1080 + bob(t, .5, 20, i), ((i * 137) + t * (60 + i % 5 * 20)) % 1920, 6 + i % 3 * 3, '#fff', 0));
const living = () => `<rect x="-400" y="-400" width="1880" height="2720" fill="#7A2E3A"/>` + many(9, i => `<rect x="${-400 + i * 240}" y="-400" width="110" height="2720" fill="#8A3846"/>`)
  + `<rect x="-400" y="1500" width="1880" height="900" fill="#B07A4E"/>` + path('M-400 1500 H1480') + box(700, 300, 280, 360, '#1F2A44', 14, 9) + snow(0, 0);

// ---------- shots ----------
const C = {};
const hook = (t, l, offset = 0) => { const u = t - offset, words = [['WHAT IF YOU', 300, 112, '#fff', C.what], ['WERE BORN', 430, 112, '#fff', C.were], ['A CHRISTMAS', 580, 124, YEL, C.chris], ['TREE?', 720, 150, YEL, C.chris]];
  const zin = outBack(prog(u, 0, .45)), [dx, dy] = shake(u, [C.tree], 30), wow = u > C.tree;
  return { world: cam(burst(540, 1150, u, '#2F7A48', '#3A8C55') + snow(u) + at(540, 1880, lerp(1.2, .95, zin), Math.sin(u * 3) * 2, tree({ mood: wow ? 'wow' : 'happy', lights: 1, orn: 1, top: 1, t: u })), 1 + u * .03, 540, 1100, dx, dy),
    over: words.map(([s, y, z, c, w]) => at(540, y, pop(u, w, .22), 0, word(0, 0, z, s, c))).join('') + T(900, 1850, 1, { mood: wow ? 'shocked' : 'happy', pose: wow ? 'alarm' : 'point', rot: -4 }, t) };
};
// You grow for almost ten years: a forest, the tree grows from a sprout, the year counter runs to 10.
const grow = (t, l) => { const g = smooth(prog(t, C.grow - .2, C.whole + .4)), yr = Math.max(1, Math.min(10, Math.round(1 + 9 * prog(t, C.grow, C.ten1)))), [dx, dy] = shake(t, [C.ten1], 20);
  const world = `<rect x="-400" y="-400" width="1880" height="2720" fill="#BFE3F7"/>` + dot(960, 170, 80, YEL, 8) + `<rect x="-400" y="1560" width="1880" height="900" fill="#7BC46A"/>` + path('M-400 1560 H1480')
    + many(5, i => at(80 + i * 230 + (i > 1 ? 260 : 0), 1600, .32, 0, tree({ mood: 'neutral' }))).replace(/<circle cx="-82"[^>]*\/>|<circle cx="82"[^>]*\/>/g, '')
    + at(540, 1640, lerp(.12, .78, g), 0, tree({ mood: t > C.ten1 ? 'sad' : 'happy' }));
  return { world: cam(world, 1 + punch(t, [C.ten1], .07), 540, 1300, dx, dy),
    over: at(540, 300, pop(t, C.grow, .3), -3, box(-260, -90, 520, 160, '#fff', 20) + word(0, 30, 100, `YEAR ${yr}`, GREEN, 12)) + (t > C.ten1 ? stamp(t, C.ten1 - .05, '10 WHOLE YEARS', 540, 500, 90, RED) : '') };
};
// Then someone picks you! Lights! Ornaments! A star on your head!
const pick = (t, l) => { const [dx, dy] = shake(t, [C.picks, C.lights, C.orn, C.head], 22), lights = smooth(prog(t, C.lights - .1, C.lights + .3)), orn = smooth(prog(t, C.orn - .1, C.orn + .4)), top = smooth(prog(t, C.star - .1, C.head + .1));
  return { world: cam(living() + at(540, 1800, 1.1, 0, tree({ mood: t > C.lights ? 'happy' : 'wow', lights, orn, top, t })), 1.02 + punch(t, [C.picks, C.lights, C.orn, C.head], .05), 540, 1100, dx, dy) + (t > C.head ? confetti(t, C.head, 40) : ''),
    over: (t < C.lights ? stamp(t, C.picks - .05, 'PICKED!', 540, 300, 110, RED) : '') + [[C.lights, 'LIGHTS!', 260, -5, YEL], [C.orn, 'ORNAMENTS!', 400, 4, PINK]].map(([w, s, y, r, c]) => t > w && t < C.star ? at(540, y, pop(t, w, .2), r, word(0, 0, 110, s, c, 16)) : '').join('')
      + (t > C.star ? label(540, 300, 'a star on your head!', -3, pop(t, C.star, .3), YEL) : '') + T(890, 1850, .9, { mood: 'happy', pose: 'point', rot: -3 }, t) };
};
// Everyone takes photos (flashes). You're a celebrity. Presents... well, under you.
const celeb = (t, l) => { const flash = [C.photos, C.photos + .35, C.photos + .7, C.celeb].reduce((o, h) => o + (t > h && t < h + .15 ? .7 : 0), 0), gifts = smooth(prog(t, C.presents - .1, C.presents + .4)), [dx, dy] = shake(t, [C.celeb, C.under], 22);
  const boxes = many(4, i => { const x = 260 + i * 180, w = 150 - (i % 2) * 30; return at(x, 1640 + (1 - gifts) * 400, 1, (i % 2 ? 4 : -4), box(-w / 2, -w, w, w, BULBS[(i + 1) % 6], 8, 7) + box(-10, -w, 20, w, '#fff', 0, 4) + path(`M-30 ${-w - 20} Q0 ${-w} 30 ${-w - 20}`, 'none', 7)); });
  const phones = many(5, i => at(80 + i * 230, 1900, 1, (i - 2) * 8, box(-60, -200, 120, 210, '#333', 16, 7) + box(-48, -186, 96, 170, '#9FD4F5', 8, 0)));
  return { world: cam(living() + at(540, 1780, 1.05, 0, tree({ mood: t > C.under ? 'neutral' : 'happy', lights: 1, orn: 1, top: 1, t })) + boxes + (t < C.presents ? phones : '') + fade(`<rect x="-400" y="-400" width="1880" height="2720" fill="#fff"/>`, flash), 1.02 + punch(t, [C.celeb, C.under], .06), 540, 1100, dx, dy),
    over: (t > C.celeb && t < C.presents ? stamp(t, C.celeb - .05, 'CELEBRITY', 540, 300, 110, PURPLE) : '') + (t > C.under ? label(540, 300, '...well, UNDER you', 4, pop(t, C.under - .05, .3), '#fff') : '') };
};
// Then... January second. Out on the sidewalk, bare, with one piece of tinsel.
const sidewalk = (t, l) => { const out = smooth(prog(t, C.out - .2, C.out + .3)), [dx, dy] = shake(t, [C.second, C.out], 24);
  const cal = at(540, 900, pop(t, C.jan - .1, .3) * (1 - out), -4, box(-280, -300, 560, 600, '#fff', 24, 9) + box(-280, -300, 560, 150, RED, 24, 9) + word(0, -200, 80, 'JANUARY', '#fff', 0) + word(0, 150, 280, '2', K, 0));
  const street = `<rect x="-400" y="-400" width="1880" height="2720" fill="#9FB3C8"/>` + many(4, i => box(-80 + i * 300, 200 + (i % 2) * 120, 240, 1100, '#7D8FA3', 6, 7)) + `<rect x="-400" y="1500" width="1880" height="900" fill="#D5DCE3"/>` + path('M-400 1500 H1480') + box(-400, 1600, 1880, 40, '#B9C3CD', 0, 6)
    + at(860, 1640, 1, 0, box(-110, -300, 220, 300, '#5D6B78', 14, 8) + box(-130, -330, 260, 50, '#4A5662', 12, 8));
  return { world: cam((t < C.out - .2 ? living() + at(540, 1780, 1.05, 0, tree({ mood: 'sad', lights: 1, orn: 1, top: 1, t })) + fade(`<rect x="-400" y="-400" width="1880" height="2720" fill="#000"/>`, .35 * pop(t, C.jan - .1, .3)) + cal : street + at(lerp(1300, 420, out), 1760, .95, -14 * out, tree({ mood: 'sad', tinsel: t > C.still - .1 ? 1 : 0, t })) + snow(t)) , 1.02 + punch(t, [C.second, C.out], .06), 540, 1100, dx, dy),
    over: (t > C.out ? label(540, 300, 'out on the sidewalk', -3, pop(t, C.side - .1, .3), '#fff') : '') + (t > C.still ? label(540, 470, 'one piece of tinsel', 4, pop(t, C.tinsel - .2, .3), YEL) : '')
      + (t > C.out ? T(150, 1860, .8, { mood: 'sad', pose: 'stand' }, t) : '') };
};
const wait = (t, l) => { const z = lerp(1.1, 2.6, smooth(prog(t, C.wait - .1, C.what1 - .05)));
  return { world: cam(burst(540, 1000, t, '#2F7A48', '#3A8C55') + at(540, 1900, .7, 0, tree({ mood: 'neutral', tinsel: 1, t })), z, 540, 1300), over: shout(t, C.wait, 'WAIT...', 540, 420, 150, '#fff', -4, 2) }; };

const SHORT = {
  duration: 28.4, music: 'snowfall', captionY: 1500,
  gain: { whoosh: .3, jingle: .5, sprinkle: .5, wahwah: .6, thud: .7 },
  init() {
    const c = (w, n = 0) => cue(w, n);
    Object.assign(C, { what: c('what'), were: c('were'), chris: c('christmas'), tree: c('tree'), you1: c('you', 1), grow: c('grow'), years0: c('years'), ten1: c('ten', 1), whole: c('whole'), then: c('then'), picks: c('picks'),
      lights: c('lights'), orn: c('ornaments'), star: c('star'), head: c('head'), everyone: c('everyone'), photos: c('photos'), celeb: c('celebrity'), presents: c('presents'), under: c('under'),
      then1: c('then', 1), jan: c('january'), second: c('second'), out: c('out'), side: c('sidewalk'), still: c('still'), tinsel: c('tinsel'), wait: c('wait'), what1: c('what', 1) });
  },
  shots: () => [[0, hook], [C.you1 - .2, grow], [C.then - .2, pick], [C.everyone - .2, celeb], [C.then1 - .2, sidewalk], [C.wait - .15, wait, 'cut'], [C.what1 - .05, (t, l) => hook(t, l, C.what1 - C.what), 'cut']],
  sfx: () => [['pop', 0], ['jingle', C.tree - .05], ['whoosh', C.you1 - .25], ['pop', C.grow], ['pop', C.ten1], ['whoosh', C.then - .25], ['pop', C.picks], ['sprinkle', C.lights], ['pop', C.orn], ['jingle', C.head],
    ['whoosh', C.everyone - .25], ['pop', C.photos], ['pop', C.celeb], ['pop', C.presents], ['pop', C.under], ['wahwah', C.then1], ['pop', C.jan], ['thud', C.out], ['pop', C.tinsel], ['pop', C.wait], ['jingle', C.tree + C.what1 - C.what - .05]],
  captions: t => t > C.you1 - .3 && t < C.wait - .1,
};
