// Short 20, "What if you were born into a royal family?" About 28 s. Real (widely reported) British royal customs, light tone:
// no shellfish when travelling (food-poisoning risk), staying politically neutral and not voting, graciously accepting gifts,
// and diaries planned far ahead. The last line is the first, so it loops.
const RED = '#E5483D', GOLD = '#FFD34D', PURPLE = '#5E3A9E', DPURPLE = '#4B2E83', BLUE = '#4AA8E0', GREEN = '#57B85C', CREAM = '#FFF4D6', STONE = '#C9C2B8', DARK = '#2B2F36';

// ---------- props in Toast's head space: (0,0) is the top of his head, eyes near y 100 ----------
const wear = (x, y, s, rot, c) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s}) translate(0 -340)">${c}</g>`;
const crown = (p = 1, tilt = 0) => p <= 0 ? '' : at(0, 4, p, tilt, `<path d="M-92 10 L-96 -78 L-48 -34 L0 -100 L48 -34 L96 -78 L92 10 Z" fill="${GOLD}" ${S(7)}/>` + dot(-96, -84, 12, RED, 5) + dot(0, -106, 13, BLUE, 5) + dot(96, -84, 12, RED, 5) + box(-92, -8, 184, 22, '#F2B92E', 6, 6) + dot(0, 3, 9, GREEN, 4));
const sweat = `<path d="M118 40 Q132 70 118 82 Q104 70 118 40 Z" fill="#8FD3FF" ${S(5)}/>`;
const hero = (t, x, y, s, o, props = '') => T(x, y, s, o, t) + wear(x, y, s, o.rot || 0, props);

// ---------- set pieces ----------
const floor = (c, f = '#D9B98A', y = 1420) => `<rect x="-400" y="-400" width="1880" height="2720" fill="${c}"/>` + `<rect x="-400" y="${y}" width="1880" height="1000" fill="${f}"/>` + path(`M-400 ${y} H1480`);
const tower = (x, w, h) => box(x - w / 2, -h, w, h, STONE, 4) + many(Math.floor(w / 50), i => box(x - w / 2 + i * 50 + 5, -h - 30, 30, 34, STONE, 3, 6)) + box(x - 18, -h + 50, 36, 60, DARK, 18, 5);
const flag = (x, y, t) => path(`M${x} ${y} V${y - 120}`, 'none', 6) + `<path d="M${x} ${y - 120} Q${x + 40} ${y - 130 + Math.sin(t * 6) * 8} ${x + 80} ${y - 110} L${x + 80} ${y - 70} Q${x + 40} ${y - 80 + Math.sin(t * 6) * 8} ${x} ${y - 70} Z" fill="${RED}" ${S(5)}/>`;
const castle = t => tower(-300, 160, 560) + tower(300, 160, 560) + box(-220, -420, 440, 420, STONE, 4) + many(8, i => box(-215 + i * 55, -450, 34, 34, STONE, 3, 6)) + tower(0, 200, 640)
  + `<path d="M-80 0 V-140 Q0 -220 80 -140 V0 Z" fill="#6B4A2B" ${S(7)}/>` + flag(0, -670, t) + flag(-300, -590, t + 1) + flag(300, -590, t + 2);
const waveHand = (x, y, t, i) => { const skin = ['#F3D2A2', '#C98E5E', '#8D5A3B', '#F0C090'][i % 4], shirt = [RED, BLUE, GREEN, GOLD, PURPLE][i % 5], a = Math.sin(t * 7 + i) * 18;
  return at(x, y, 1, 0, box(-70, 40, 140, 200, shirt, 50, 6) + at(i % 2 ? 50 : -50, 70, 1, (i % 2 ? 30 : -30) + a, box(-14, -130, 28, 130, shirt, 14, 6) + dot(0, -140, 24, skin, 6)) + dot(0, 0, 56, skin, 6) + path('M-18 -6 v4 M18 -6 v4', 'none', 7) + path('M-16 18 Q0 30 16 18', 'none', 5)); };
const label = (x, y, s, rot = -4, p = 1, c = '#fff', size = 48) => at(x, y, p, rot, box(-s.length * size * .44 - 30, -size * .95, s.length * size * .88 + 60, size * 1.75, c, 16) + hand(0, size * .33, size, s));
const bigX = p => p <= 0 ? '' : at(0, 0, p, 0, `<path d="M-150 -150 L150 150 M150 -150 L-150 150" stroke="${RED}" stroke-width="40" stroke-linecap="round"/>`);
const noSign = p => p <= 0 ? '' : at(0, 0, p, 0, `<circle r="170" fill="none" stroke="${RED}" stroke-width="30"/>` + `<path d="M-120 -120 L120 120" stroke="${RED}" stroke-width="30" stroke-linecap="round"/>`);
const shrimp = `<path d="M-110 -10 Q-100 -110 10 -100 Q110 -86 100 10 Q70 -40 10 -40 Q-60 -40 -60 30 Q-90 30 -110 -10 Z" fill="#F7905A" ${S(7)}/>` + many(3, i => path(`M${-40 + i * 45} -95 Q${-30 + i * 45} -60 ${-50 + i * 45} -40`, 'none', 5)) + `<path d="M-60 30 L-100 70 L-40 60 Z" fill="#F7905A" ${S(6)}/>` + dot(70, -60, 8, DARK, 0);
const plate = `<ellipse cx="0" cy="60" rx="220" ry="60" fill="#fff" ${S(7)}/>` + `<ellipse cx="0" cy="56" rx="150" ry="36" fill="none" stroke="#E0E0E0" stroke-width="6"/>`;
const ballotBox = () => box(-170, -120, 340, 300, '#3D6FB6', 16) + box(-100, -130, 200, 20, DARK, 6, 5) + word(0, 70, 72, 'VOTE', '#fff', 0);
const giftBox = open => box(-170, -20, 340, 220, PURPLE, 14) + box(-20, -20, 40, 220, GOLD, 4, 5) + at(open * 200, -40 - open * 60, .8, open * 50, box(-190, -40, 380, 70, PURPLE, 14) + box(-20, -40, 40, 70, GOLD, 4, 5));
const pickle = `<path d="M-50 -170 Q0 -200 50 -170 Q70 0 50 170 Q0 200 -50 170 Q-70 0 -50 -170 Z" fill="#7CB342" ${S(8)}/>` + many(6, i => dot(-20 + (i % 2) * 40, -120 + i * 45, 8, '#5A8F2B', 0)) + path('M-20 -40 q-4 10 0 20 M20 -40 q4 10 0 20', 'none', 6) + path('M-24 10 Q0 30 24 10', 'none', 6)
  + `<path d="M-60 -160 L-110 -200 L-110 -130 Z M60 -160 L110 -200 L110 -130 Z" fill="${RED}" ${S(5)}/>` + dot(0, -160, 18, RED, 5);
const sandwich = box(-150, -20, 300, 50, '#F6C979', 22, 6) + `<path d="M-160 30 Q-120 60 -80 30 Q-40 60 0 30 Q40 60 80 30 Q120 60 160 30 L160 50 H-160 Z" fill="#7CCB5B" ${S(5)}/>` + box(-150, 50, 300, 30, '#E57A6B', 10, 6) + box(-150, 80, 300, 30, GOLD, 8, 6) + box(-150, 110, 300, 50, '#F6C979', 22, 6);

// ---------- shots ----------
const C = {};
const hook = (t, l, offset = 0) => { const u = t - offset, words = [['WHAT IF YOU', 330, 104, '#fff', C.what], ['WERE BORN INTO', 450, 104, '#fff', C.were], ['A ROYAL', 600, 140, GOLD, C.royal], ['FAMILY?', 740, 140, GOLD, C.family]];
  const wow = u > C.royal, zin = outBack(prog(u, 0, .45)), [dx, dy] = shake(u, [C.royal], 28);
  const world = burst(540, 1300, u, DPURPLE, PURPLE) + hero(u, 540, 1800, lerp(2.7, 2.1, zin), { mood: wow ? 'shocked' : 'happy', pose: wow ? 'alarm' : 'point', rot: Math.sin(u * 3) * 3 }, crown(1, Math.sin(u * 3) * 4));
  return { world: cam(world, 1 + u * .02, 540, 1300, dx, dy), over: words.map(([s, y, z, c, w]) => at(540, y, pop(u, w, .22), 0, word(0, 0, z, s, c))).join('') };
};
// Castles. Crowns. Everyone waving at you.
const castleShot = (t, l) => { const [dx, dy] = shake(t, [C.castles, C.crowns], 20), cp = pop(t, C.crowns, .35), crowd = smooth(prog(t, C.everyone - .2, C.everyone + .3));
  const world = floor('#CDE9FF', '#9BD17E') + at(540, 1300, pop(t, C.castles - .1, .4) * .95, 0, castle(t)) + hero(t, 540, 1470, 1.6, { mood: 'happy', pose: t > C.waving ? 'point' : 'stand' }, crown(cp))
    + many(7, i => crowd > 0 ? waveHand(80 + i * 155, lerp(1700, 1420 + (i % 2) * 40, crowd), t, i) : '');
  return { world: cam(world, 1.02 + punch(t, [C.castles, C.crowns], .06), 540, 1000, dx, dy),
    over: (t > C.castles && t < C.crowns ? stamp(t, C.castles - .05, 'CASTLES', 540, 300, 110, PURPLE) : '') + (t > C.crowns && t < C.everyone ? stamp(t, C.crowns - .05, 'CROWNS', 540, 300, 110, '#C99A1A') : '')
      + (t > C.everyone ? label(540, 300, 'everyone waves at you', -3, pop(t, C.everyone, .3), '#fff', 52) : '') };
};
// But there are rules.
const rules = (t, l) => { const [dx, dy] = shake(t, [C.rules], 26), open = smooth(prog(t, C.but - .1, C.rules + .2));
  const scroll = box(-300, -40, 600, 80 + open * 620, '#F7E7C0', 20, 8) + many(Math.floor(open * 7), i => path(`M-220 ${80 + i * 80} H${120 + (i * 53) % 100}`, 'none', 8)) + box(-330, -70, 660, 60, '#D9B97A', 30, 7) + box(-330, 30 + open * 620, 660, 60, '#D9B97A', 30, 7);
  const world = burst(540, 900, t, DPURPLE, PURPLE) + at(700, 560, 1, 3, scroll) + hero(t, 260, 1470, 1.6, { mood: t > C.rules ? 'doubtful' : 'happy', pose: 'stand' }, crown(1));
  return { world: cam(world, 1.02 + punch(t, [C.rules], .08), 540, 1000, dx, dy), over: t > C.rules ? stamp(t, C.rules - .05, 'THE RULES', 540, 300, 120, RED) : '' };
};
// Traveling abroad? No shellfish. Too risky.
const shellfish = (t, l) => { const [dx, dy] = shake(t, [C.shellfish, C.risky], 26);
  const world = floor('#E3F4FF', '#B9DDF0') + at(740, 980, pop(t, C.abroad - .2, .35), 0, plate + at(0, -10, 1, 0, shrimp) + bigX(pop(t, C.shellfish, .25)))
    + hero(t, 270, 1470, 1.6, { mood: t > C.shellfish ? 'shocked' : 'neutral', pose: t > C.shellfish ? 'alarm' : 'stand' }, crown(1));
  return { world: cam(world, 1.02 + punch(t, [C.shellfish, C.risky], .07), 540, 1000, dx, dy),
    over: (t < C.no ? label(540, 300, 'traveling abroad?', -3, pop(t, C.traveling, .3), '#fff', 56) : t < C.risky ? stamp(t, C.no - .05, 'NO SHELLFISH', 540, 300, 100, RED) : stamp(t, C.risky - .05, 'TOO RISKY', 540, 300, 110, '#F2994A')) };
};
// Election day? You're expected not to vote at all.
const vote = (t, l) => { const [dx, dy] = shake(t, [C.not, C.all], 24), drop = prog(t, C.expected - .2, C.not);
  const world = floor(CREAM) + at(740, 1060, pop(t, C.election - .1, .35), 0, ballotBox() + (t < C.not ? at(-20, lerp(-420, -150, smooth(drop)), 1, -8, box(-60, -80, 120, 160, '#fff', 8, 6) + path('M-30 -20 l20 24 l40 -50', 'none', 8)) : '') + noSign(pop(t, C.not, .25)))
    + hero(t, 270, 1470, 1.6, { mood: t > C.not ? 'doubtful' : 'happy', pose: t > C.not ? 'shrug' : 'explain' }, crown(1));
  return { world: cam(world, 1.02 + punch(t, [C.not], .08), 540, 1000, dx, dy),
    over: (t < C.not ? stamp(t, C.election - .05, 'ELECTION DAY', 540, 300, 100, BLUE) : label(540, 300, 'stay neutral', 3, pop(t, C.not, .3), GOLD, 64)) };
};
// Someone hands you a very weird gift? Smile. Say thank you.
const gift = (t, l) => { const [dx, dy] = shake(t, [C.gift, C.smile, C.thank], 24), open = smooth(prog(t, C.weird - .1, C.gift + .1)), up = outBack(prog(t, C.gift - .05, C.gift + .35)), forced = t > C.smile;
  const world = floor('#FFE9F0', '#E8B7C8') + at(760, 1240, 1, 0, giftBox(open)) + at(760, lerp(1240, 860, up), up * .95, Math.sin(t * 5) * 6, pickle)
    + hero(t, 270, 1470, 1.6, { mood: forced ? 'happy' : 'shocked', pose: forced ? 'point' : 'alarm', rot: forced ? Math.sin(t * 30) * 1.5 : 0 }, crown(1) + (forced ? sweat : ''));
  return { world: cam(world, 1.02 + punch(t, [C.gift, C.smile, C.thank], .06), 540, 1000, dx, dy),
    over: (t < C.smile ? label(540, 300, 'a very weird gift', -3, pop(t, C.someone, .3), '#fff', 56) : t < C.say ? stamp(t, C.smile - .05, 'SMILE.', 540, 300, 120, GREEN) : stamp(t, C.say - .05, 'THANK YOU!', 540, 300, 110, PURPLE)) };
};
// Your calendar is planned months ahead.
const calendar = (t, l) => { const [dx, dy] = shake(t, [C.months], 22), month = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP'][Math.min(8, Math.floor(prog(t, C.calendar, C.ahead + .3) * 9))];
  const cols = [RED, BLUE, GREEN, GOLD, PURPLE, '#F2994A', '#E88BB0'];
  const cal = box(-300, -330, 600, 660, '#fff', 24) + box(-300, -330, 600, 120, RED, 24) + word(0, -248, 76, month, '#fff', 0)
    + many(20, i => { const c = i % 5, r = Math.floor(i / 5); return box(-260 + c * 104, -180 + r * 120, 88, 100, cols[(i * 3) % 7], 10, 5); });
  const world = floor('#EEE8FF', '#C9B8F0') + at(740, 860, pop(t, C.your - .1, .35) * .95, 3, cal) + hero(t, 260, 1470, 1.6, { mood: 'tired', pose: 'stand' }, crown(1, -10));
  return { world: cam(world, 1.02 + punch(t, [C.months], .07), 540, 1000, dx, dy), over: t > C.planned ? label(540, 280, 'planned months ahead', -3, pop(t, C.planned, .3), GOLD, 52) : '' };
};
// Can I just have a normal sandwich?
const sandwichShot = (t, l) => { const glow = pop(t, C.sandwich - .1, .4);
  const world = burst(540, 1000, t, '#FFE9B0', '#FFF4D6') + hero(t, 540, 1480, 1.9, { mood: 'happy', pose: 'explain' }, crown(1, -12)) + at(800, 1020, glow, Math.sin(t * 3) * 5, sandwich);
  return { world: cam(world, 1.02 + t * 0, 540, 1000), over: t > C.normal ? label(540, 320, 'just a normal sandwich', -3, pop(t, C.normal, .3), '#fff', 54) : '' };
};
const so = (t, l) => { const z = lerp(1.1, 2.4, smooth(prog(t, C.so - .1, C.what1 - .05)));
  return { world: cam(burst(540, 1000, t, DPURPLE, PURPLE) + hero(t, 540, 1460, 1.9, { mood: 'doubtful', pose: 'think' }, crown(1)), z, 540, 900), over: shout(t, C.so, 'SO...', 540, 420, 150, '#fff', -4, 1) }; };

const SHORT = {
  duration: 27.8, music: 'badinerie', captionY: 1560,
  gain: { whoosh: .3, fanfare: .5 },
  init() {
    const c = (w, n = 0) => cue(w, n);
    Object.assign(C, { what: c('what'), were: c('were'), royal: c('royal'), family: c('family'), castles: c('castles'), crowns: c('crowns'), everyone: c('everyone'), waving: c('waving'),
      but: c('but'), rules: c('rules'), traveling: c('traveling'), abroad: c('abroad'), no: c('no'), shellfish: c('shellfish'), risky: c('risky'), election: c('election'), expected: c('expected'), not: c('not'), all: c('all'),
      someone: c('someone'), weird: c('weird'), gift: c('gift'), smile: c('smile'), say: c('say'), thank: c('thank'), your: c('your'), calendar: c('calendar'), planned: c('planned'), months: c('months'), ahead: c('ahead'),
      can: c('can'), normal: c('normal'), sandwich: c('sandwich'), so: c('so'), what1: c('what', 1) });
  },
  shots: () => [[0, hook], [C.castles - .2, castleShot], [C.but - .2, rules], [C.traveling - .2, shellfish], [C.election - .2, vote], [C.someone - .2, gift], [C.your - .2, calendar], [C.can - .2, sandwichShot],
    [C.so - .15, so, 'cut'], [C.what1 - .05, (t, l) => hook(t, l, C.what1 - C.what), 'cut']],
  sfx: () => [['pop', 0], ['fanfare', C.royal - .05], ['whoosh', C.castles - .25], ['pop', C.castles], ['pop', C.crowns], ['whoosh', C.but - .25], ['pop', C.rules], ['whoosh', C.traveling - .25], ['pop', C.shellfish], ['pop', C.risky],
    ['whoosh', C.election - .25], ['pop', C.not], ['whoosh', C.someone - .25], ['pop', C.gift], ['pop', C.smile], ['pop', C.thank], ['whoosh', C.your - .25], ['pop', C.months], ['whoosh', C.can - .25], ['pop', C.sandwich],
    ['pop', C.so], ['fanfare', C.royal + C.what1 - C.what - .05]],
  captions: t => t > C.castles - .3 && t < C.so - .1,
};
