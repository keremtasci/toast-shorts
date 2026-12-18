// Short 18, "What if you were born into a samurai family?" About 29 s. Real facts, light tone:
// samurai boys kept a child's forelock and did not wear two swords until genpuku (around 13-16), when the front of the head
// was shaved and the hair tied into a topknot; samurai children also had strict academic schooling.
// The last line is the first, so it loops.
const RED = '#D9443B', SKY = '#FFE3C2', GOLD = '#FFD34D', INKY = '#222', WOOD = '#C99A62', PAPER = '#FFF8E8', PURPLE = '#6B4FA3', GREEN = '#57B85C', BLUE = '#4AA8E0';

// ---------- props, drawn in Toast's head space: (0,0) is the top of his head, eyes near y 100, belt near y 190 ----------
const wear = (x, y, s, rot, c) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s}) translate(0 -340)">${c}</g>`;
const bangs = o => fade(path('M-78 30 Q-50 -34 0 -14 Q50 -34 78 30 Q40 6 0 18 Q-40 6 -78 30 Z', INKY, 6), o);
const topknot = p => p <= 0 ? '' : at(0, -6, p, 0, `<path d="M-14 4 Q-22 -40 18 -54 Q46 -60 40 -36 Q34 -22 10 -24 Q4 -10 14 4 Z" fill="${INKY}" ${S(6)}/>` + box(-16, -4, 32, 14, '#fff', 4, 5));
const katana = (len = 230) => box(0, -8, len, 16, '#3A3F4A', 8, 5) + box(-14, -20, 14, 40, GOLD, 4, 5) + box(-84, -11, 70, 22, RED, 8, 5) + many(3, i => path(`M${-76 + i * 22} -10 l12 20`, 'none', 4));
const swords = p => p <= 0 ? '' : at(-40, 200, p, 0, at(0, 0, 1, -18, katana(230)) + at(10, 26, .8, -10, katana(190)));
const headband = `<path d="M-108 44 Q0 20 108 44 L104 66 Q0 42 -104 66 Z" fill="#fff" ${S(6)}/>` + dot(0, 50, 12, RED, 0);
const hero = (t, x, y, s, o, props = '') => T(x, y, s, o, t) + wear(x, y, s, o.rot || 0, props);

// ---------- set pieces ----------
const sky = (c1 = SKY) => `<rect x="-400" y="-400" width="1880" height="2720" fill="${c1}"/>` + dot(800, 520, 150, '#F26B4F', 0) + `<rect x="-400" y="1360" width="1880" height="1000" fill="#A7C67A"/>` + path('M-400 1360 H1480');
const roof = (w, y) => `<path d="M${-w / 2 - 40} ${y} Q${-w / 4} ${y - 20} 0 ${y - 70} Q${w / 4} ${y - 20} ${w / 2 + 40} ${y} Z" fill="#3E4A5C" ${S(7)}/>`;
const castle = () => box(-230, 180, 460, 220, '#B8B0A0', 10) + box(-180, 40, 360, 160, PAPER, 6) + roof(380, 60) + box(-130, -80, 260, 140, PAPER, 6) + roof(280, -60) + box(-80, -180, 160, 110, PAPER, 6) + roof(180, -170)
  + many(3, i => box(-110 + i * 80, 100, 50, 60, '#3E4A5C', 4, 5));
const lord = () => `<path d="M-130 260 L-90 40 H90 L130 260 Z" fill="${PURPLE}" ${S(8)}/>` + path('M0 40 V260', 'none', 6) + dot(0, -20, 70, '#F3D2A2', 8)
  + `<path d="M-40 -70 Q-30 -190 30 -180 Q50 -120 40 -70 Z" fill="${INKY}" ${S(6)}/>` + path('M-24 -24 h12 M12 -24 h12', 'none', 6) + path('M-14 10 Q0 18 14 10', 'none', 6)
  + at(100, 120, 1, -20, `<path d="M0 0 L-70 -90 A110 110 0 0 1 70 -90 Z" fill="#F7E1A0" ${S(6)}/>`);
const lantern = (x, y, t) => at(x, y + Math.sin(t * 2 + x) * 8, 1, Math.sin(t * 2 + x) * 4, path(`M0 -80 V-50`, 'none', 5) + `<ellipse cx="0" cy="0" rx="50" ry="60" fill="${RED}" ${S(6)}/>` + path('M-48 -16 H48 M-48 16 H48', 'none', 4) + box(-24, -64, 48, 14, INKY, 3, 0) + box(-24, 52, 48, 14, INKY, 3, 0));
const book = (c, w = 300, h = 70) => box(-w / 2, -h / 2, w, h, c, 8, 7) + `<rect x="${-w / 2 + 20}" y="${-h / 2 + 12}" width="${w - 40}" height="${h - 24}" rx="4" fill="#fff" opacity=".35"/>`;
const label = (x, y, s, rot = -4, p = 1, c = '#fff', size = 48) => at(x, y, p, rot, box(-s.length * size * .44 - 30, -size * .95, s.length * size * .88 + 60, size * 1.75, c, 16) + hand(0, size * .33, size, s));
const noSign = p => p <= 0 ? '' : at(0, 0, p, 0, `<circle r="170" fill="none" stroke="${RED}" stroke-width="30"/>` + `<path d="M-120 -120 L120 120" stroke="${RED}" stroke-width="30" stroke-linecap="round"/>`);

// ---------- shots ----------
const C = {};
const hook = (t, l, offset = 0) => { const u = t - offset, words = [['WHAT IF YOU', 330, 104, '#fff', C.what], ['WERE BORN INTO', 450, 104, '#fff', C.were], ['A SAMURAI', 600, 136, GOLD, C.samurai], ['FAMILY?', 740, 136, GOLD, C.family]];
  const wow = u > C.samurai, zin = outBack(prog(u, 0, .45)), [dx, dy] = shake(u, [C.samurai], 28);
  const world = burst(540, 1300, u, '#7A2E2A', '#9C3B33') + at(540, 1420, 1.25, 0, `<circle r="420" fill="${RED}" opacity=".5"/>`);
  return { world: cam(world + hero(u, 540, 1800, lerp(2.7, 2.1, zin), { mood: wow ? 'shocked' : 'happy', pose: wow ? 'alarm' : 'point', rot: Math.sin(u * 3) * 3 }, topknot(1) + headband + swords(1)), 1 + u * .02, 540, 1300, dx, dy),
    over: words.map(([s, y, z, c, w]) => at(540, y, pop(u, w, .22), 0, word(0, 0, z, s, c))).join('') };
};
// Day one, you already have a job: protect your lord.
const dayOne = (t, l) => { const [dx, dy] = shake(t, [C.day, C.job], 18), bow = smooth(prog(t, C.protect - .2, C.protect + .2));
  const world = sky() + at(250, 820, .85, 0, castle()) + at(800, 1120, 1.3, 0, lord()) + hero(t, 330, 1440, 1.65, { mood: t > C.job ? 'happy' : 'neutral', pose: t > C.protect ? 'point' : 'stand', rot: bow * 8 }, headband);
  return { world: cam(world, 1.02 + punch(t, [C.day, C.job], .06), 540, 1000, dx, dy),
    over: (t > C.day ? stamp(t, C.day - .05, 'DAY 1', 540, 300, 110, RED) : '') + (t > C.job ? label(540, 470, 'job: protect your lord', -3, pop(t, C.job, .3), GOLD, 54) : '')
      + (t > C.lord ? label(820, 700, 'the lord', 5, pop(t, C.lord, .3), '#fff', 42) : '') };
};
// As a kid: the round forelock of a child, and two swords he may not wear yet.
const kid = (t, l) => { const [dx, dy] = shake(t, [C.kid, C.yet], 20), show = smooth(prog(t, C.swords0 - .3, C.swords0 + .1));
  const world = `<rect x="-400" y="-400" width="1880" height="2720" fill="#F7E7C6"/>` + `<rect x="-400" y="1360" width="1880" height="1000" fill="${WOOD}"/>` + path('M-400 1360 H1480')
    + many(4, i => box(80 + i * 240, 300, 200, 700, PAPER, 6, 6) + path(`M${180 + i * 240} 300 V1000 M${80 + i * 240} 650 H${280 + i * 240}`, 'none', 4))
    + at(760, 880, show, 0, at(-120, -40, 1.1, -20, katana(260)) + at(-110, 60, .95, -20, katana(220)) + noSign(pop(t, C.yet, .3)))
    + hero(t, 300, 1450, 1.8, { mood: t > C.yet ? 'sad' : 'happy', pose: t > C.cant ? 'shrug' : 'stand' }, bangs(1));
  return { world: cam(world, 1.04 + punch(t, [C.kid, C.yet], .07), 540, 1000, dx, dy),
    over: (t > C.kid ? stamp(t, C.kid - .05, 'AS A KID', 540, 300, 100, '#F2994A') : '') + (t > C.yet ? label(760, 1160, 'not yet!', 4, pop(t, C.yet, .3), '#fff', 56) : '')
      + (t > C.kid + .2 ? label(300, 560, 'kid hairstyle', -4, pop(t, C.kid + .2, .3), GOLD, 42) : '') };
};
// Around fourteen: the ceremony. Front of the head shaved, the rest tied into a topknot. Congrats, you're an adult.
const ceremony = (t, l) => { const [dx, dy] = shake(t, [C.fourteen, C.shave, C.topknot, C.adult], 20);
  const shaved = smooth(prog(t, C.shave, C.head + .2)), razorX = lerp(-140, 140, prog(t, C.shave, C.head + .2)), knot = pop(t, C.tie + .1, .35), happy = t > C.congrats;
  const world = `<rect x="-400" y="-400" width="1880" height="2720" fill="#3B2A4F"/>` + `<rect x="-400" y="1360" width="1880" height="1000" fill="#7A5634"/>` + path('M-400 1360 H1480')
    + many(4, i => lantern(150 + i * 260, 640, t)) + (happy ? burst(540, 1000, t, 'none', '#FFD34D22', 18) : '');
  const razor = t > C.shave - .1 && t < C.head + .4 ? at(razorX, -30, 1, 20, box(-12, -110, 24, 110, '#8B93A1', 6, 5) + box(-40, 0, 80, 26, '#D8DDE5', 6, 5)) : '';
  const shine = shaved > .6 ? `<path d="M-40 26 Q0 6 40 26" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".8"/>` : '';
  return { world: cam(world + hero(t, 540, 1470, 2.1, { mood: happy ? 'happy' : shaved > 0 && shaved < 1 ? 'shocked' : 'neutral', pose: happy ? 'point' : 'stand', rot: happy ? Math.sin(t * 8) * 3 : 0 }, bangs(1 - shaved) + shine + topknot(knot) + razor)
      + (t > C.adult ? confetti(t, C.adult, 40) : ''), 1.02 + punch(t, [C.fourteen, C.topknot, C.adult], .07), 540, 1050, dx, dy),
    over: (t < C.ceremony ? stamp(t, C.fourteen - .05, 'AGE 14-ISH', 540, 300, 100, '#F2994A') : t < C.shave ? stamp(t, C.ceremony - .05, 'BIG CEREMONY', 540, 300, 96, RED) : '')
      + (t > C.shave && t < C.tie ? label(540, 420, 'shave the front', -3, pop(t, C.shave, .3), '#fff', 56) : '')
      + (t > C.tie && t < C.congrats ? label(540, 420, 'topknot!', 4, pop(t, C.topknot, .3), GOLD, 64) : '')
      + (t > C.adult ? stamp(t, C.adult - .05, 'ADULT', 540, 330, 130, GREEN) : '') };
};
// Now you get two swords!
const twoSwords = (t, l) => { const [dx, dy] = shake(t, [C.swords1], 30), p = pop(t, C.swords1 - .1, .35);
  const world = burst(540, 1000, t, '#2C5D8A', '#3A72A6') + hero(t, 540, 1500, 2.3, { mood: 'happy', pose: t > C.swords1 ? 'alarm' : 'stand' }, topknot(1) + swords(p));
  return { world: cam(world, 1 + punch(t, [C.swords1], .1), 540, 1100, dx, dy), over: t > C.swords1 ? stamp(t, C.swords1 - .05, '2 SWORDS!', 540, 340, 130, RED) : '' };
};
// And homework. Lots of homework. Books, not just swords.
const homework = (t, l) => { const [dx, dy] = shake(t, [C.homework0, C.homework1], 26), n = Math.min(9, (t > C.homework0 ? 2 : 0) + (t > C.lots ? Math.floor((t - C.lots) * 6) : 0));
  const colors = [RED, BLUE, GREEN, GOLD, PURPLE, '#F2994A', '#E88BB0', BLUE, RED];
  const stack = many(n, i => { const drop = clamp((t - (i < 2 ? C.homework0 + i * .12 : C.lots + (i - 2) / 6)) * 5); return at(790 + Math.sin(i * 2) * 14, lerp(-200, 1300 - i * 74, outBack(drop)), 1, Math.sin(i * 3) * 6, book(colors[i])); });
  const world = `<rect x="-400" y="-400" width="1880" height="2720" fill="#FFF1D6"/>` + `<rect x="-400" y="1340" width="1880" height="1000" fill="${WOOD}"/>` + path('M-400 1340 H1480')
    + box(560, 1300, 480, 60, '#8A6A45', 8) + stack + hero(t, 270, 1450, 1.7, { mood: t > C.lots ? 'tired' : 'sad', pose: t > C.studied ? 'shrug' : 'stand' }, topknot(1) + swords(1));
  return { world: cam(world, 1.02 + punch(t, [C.homework0, C.homework1], .07), 540, 1000, dx, dy),
    over: (t > C.homework0 && t < C.studied ? stamp(t, C.homework0 - .05, 'HOMEWORK', 540, 300, 110, BLUE) : '')
      + (t > C.studied ? label(540, 330, 'books, not just swords', -3, pop(t, C.studied, .3), GOLD, 52) : '') };
};
const so = (t, l) => { const z = lerp(1.1, 2.4, smooth(prog(t, C.so - .1, C.what1 - .05)));
  return { world: cam(burst(540, 1000, t, '#7A2E2A', '#9C3B33') + hero(t, 540, 1460, 1.9, { mood: 'doubtful', pose: 'think' }, topknot(1) + swords(1)), z, 540, 900), over: shout(t, C.so, 'SO...', 540, 420, 150, '#fff', -4, 1) }; };

const SHORT = {
  duration: 29.2, music: 'the-tightrope', captionY: 1560,
  gain: { whoosh: .3, katana: .55 },
  init() {
    const c = (w, n = 0) => cue(w, n);
    Object.assign(C, { what: c('what'), were: c('were'), samurai: c('samurai'), family: c('family'), day: c('day'), job: c('job'), protect: c('protect'), lord: c('lord'),
      but: c('but'), kid: c('kid'), cant: c("can't"), swords0: c('swords'), yet: c('yet'), around: c('around'), fourteen: c('fourteen'), ceremony: c('ceremony'), shave: c('shave'), head: c('head'),
      tie: c('tie'), topknot: c('topknot'), congrats: c('congrats'), adult: c('adult'), now: c('now'), swords1: c('swords', 1), and1: c('and', 1), homework0: c('homework'), lots: c('lots'),
      homework1: c('homework', 1), studied: c('studied'), so: c('so'), what1: c('what', 1) });
  },
  shots: () => [[0, hook], [C.day - .2, dayOne], [C.but - .2, kid], [C.around - .2, ceremony], [C.now - .2, twoSwords], [C.and1 - .2, homework], [C.so - .15, so, 'cut'], [C.what1 - .05, (t, l) => hook(t, l, C.what1 - C.what), 'cut']],
  sfx: () => [['pop', 0], ['katana', C.samurai - .05], ['whoosh', C.day - .25], ['pop', C.day], ['pop', C.job], ['whoosh', C.but - .25], ['pop', C.kid], ['pop', C.yet],
    ['whoosh', C.around - .25], ['pop', C.fourteen], ['pop', C.ceremony], ['whoosh', C.shave], ['pop', C.topknot], ['pop', C.adult], ['whoosh', C.now - .25], ['katana', C.swords1 - .1],
    ['whoosh', C.and1 - .25], ['pop', C.homework0], ['pop', C.homework1], ['pop', C.studied], ['pop', C.so], ['katana', C.samurai + C.what1 - C.what - .05]],
  captions: t => t > C.day - .3 && t < C.so - .1,
};
