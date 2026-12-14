// Short 06, "What if you were born a balloon?" About 33 s. Running joke: "Don't pop. Don't pop." The last line is the first, so it loops.
// Engine: engine/short.js. Cue times come from words.js.
const RED = '#E5483D', BLUE = '#4AA8E0', SKY = '#9ED8F5', ROOM = '#FFF4D6', WOOD = '#D9B98A', SKIN = '#F1C9A8', PURPLE = '#7B6CF6', ORANGE = '#F2994A', GREEN = '#57B85C';

// ---------- characters and props ----------
// Faces, centred on (0, 0). mood: neutral happy wow scared sad relieved
function face(mood, y = 0) {
  const eyes = { neutral: `<circle cx="-46" cy="${y - 40}" r="14" fill="${K}"/><circle cx="46" cy="${y - 40}" r="14" fill="${K}"/>`,
    happy: path(`M-70 ${y - 34} Q-46 ${y - 64} -22 ${y - 34} M22 ${y - 34} Q46 ${y - 64} 70 ${y - 34}`, 'none', 8),
    relieved: path(`M-70 ${y - 44} Q-46 ${y - 20} -22 ${y - 44} M22 ${y - 44} Q46 ${y - 20} 70 ${y - 44}`, 'none', 8),
    wow: dot(-46, y - 44, 24, '#fff', 6) + dot(46, y - 44, 24, '#fff', 6) + `<circle cx="-42" cy="${y - 44}" r="11" fill="${K}"/><circle cx="50" cy="${y - 44}" r="11" fill="${K}"/>`,
    scared: dot(-46, y - 40, 22, '#fff', 6) + dot(46, y - 40, 22, '#fff', 6) + `<circle cx="-46" cy="${y - 40}" r="6" fill="${K}"/><circle cx="46" cy="${y - 40}" r="6" fill="${K}"/>` + path(`M-80 ${y - 84} L-30 ${y - 72} M80 ${y - 84} L30 ${y - 72}`, 'none', 7),
    sad: `<circle cx="-46" cy="${y - 36}" r="13" fill="${K}"/><circle cx="46" cy="${y - 36}" r="13" fill="${K}"/>` + path(`M-78 ${y - 70} L-28 ${y - 82} M78 ${y - 70} L28 ${y - 82}`, 'none', 7) }[mood];
  const mouth = { happy: `<path d="M-34 ${y + 20} Q0 ${y + 70} 34 ${y + 20} Z" fill="${K}" ${S(6)}/>`, relieved: `<path d="M-30 ${y + 24} Q0 ${y + 56} 30 ${y + 24} Z" fill="${K}" ${S(6)}/>`, wow: `<ellipse cx="0" cy="${y + 40}" rx="16" ry="22" fill="${K}"/>`,
    scared: path(`M-34 ${y + 40} Q-17 ${y + 26} 0 ${y + 40} Q17 ${y + 54} 34 ${y + 40}`, 'none', 7), sad: path(`M-30 ${y + 48} Q0 ${y + 24} 30 ${y + 48}`, 'none', 7) }[mood] ?? path(`M-26 ${y + 30} Q0 ${y + 48} 26 ${y + 30}`, 'none', 7);
  return eyes + mouth + `<circle cx="-82" cy="${y + 10}" r="14" fill="#F4A6B8"/><circle cx="82" cy="${y + 10}" r="14" fill="#F4A6B8"/>`;
}
// The balloon ("you"), centred on its body. size 0..1 inflates it; the string hangs to about y 620.
function balloon({ mood = 'neutral', size = 1, c = RED, sweat = 0, hat = 0, t = 0, string = 1 } = {}) {
  const rx = lerp(60, 170, size), ry = lerp(50, 200, size), sway = Math.sin(t * 2.2) * 30;
  const drops = sweat > 0 ? many(2, i => { const q = (sweat * (1.5 + i * .4) + i * .5) % 1; return `<path d="M${rx - 10 + i * 24} ${-ry * .4 + q * 140} q-16 24 0 32 q16 -8 0 -32 Z" fill="#4AA8E0" ${S(4)} opacity="${1 - q}"/>`; }) : '';
  return (string ? path(`M0 ${ry + 24} q${40 + sway} 120 0 240 q${-40 - sway} 120 ${sway * .5} 260`, 'none', 6) : '')
    + path(`M-22 ${ry + 30} L0 ${ry - 6} L22 ${ry + 30} Z`, c, 6) + `<ellipse cx="0" cy="0" rx="${rx}" ry="${ry}" fill="${c}" ${S(8)}/>`
    + `<ellipse cx="${-rx * .45}" cy="${-ry * .5}" rx="${rx * .16}" ry="${ry * .22}" fill="#fff" opacity=".55" transform="rotate(-25 ${-rx * .45} ${-ry * .5})"/>`
    + at(0, ry * .08, size * .85, 0, face(mood)) + drops
    + (hat > 0 ? at(0, -ry + 10, hat, 8, path('M-70 0 L0 -170 L70 0 Z', PURPLE, 7) + many(3, i => dot(-30 + i * 30, -40 - i * 30, 10, '#FFD34D', 4)) + dot(0, -176, 20, '#FFD34D', 6)) : '');
}
const arm = (x0, y0, x1, y1) => `<path d="M${x0} ${y0} L${x1} ${y1}" stroke="${K}" stroke-width="130" stroke-linecap="round"/><path d="M${x0} ${y0} L${x1} ${y1}" stroke="${SKIN}" stroke-width="112" stroke-linecap="round"/>`;
const label = (x, y, s, rot = -4, p = 1, c = '#fff') => at(x, y, p, rot, box(-s.length * 21 - 30, -46, s.length * 42 + 60, 84, c, 16) + hand(0, 16, 48, s));
const room = (c = ROOM) => `<rect x="-400" y="-400" width="1880" height="2720" fill="${c}"/>` + box(40, 600, 260, 320, '#BDE6F6', 12) + path('M170 600 V920 M40 760 H300') + `<rect x="-400" y="1420" width="1880" height="1000" fill="${WOOD}"/>` + path('M-400 1420 H1480');
const bunting = () => path('M-100 180 Q540 330 1180 180', 'none', 6) + many(9, i => { const x = -20 + i * 135, y = 180 + Math.sin((i / 8) * Math.PI) * 140; return path(`M${x - 40} ${y - 6} L${x + 40} ${y - 6} L${x} ${y + 70} Z`, [RED, '#FFD34D', BLUE, GREEN][i % 4], 6); });
const cake = t => box(-200, -60, 400, 200, '#F7B6C2', 24) + box(-200, -60, 400, 60, '#fff', 24) + many(5, i => box(-140 + i * 70, -150, 20, 90, [BLUE, '#FFD34D', GREEN][i % 3], 6, 5) + `<path d="M${-130 + i * 70} -150 q-14 -24 0 -44 q14 20 0 44 Z" fill="#FFB020" ${S(4)} transform="rotate(${Math.sin(t * 9 + i) * 8} ${-130 + i * 70} -150)"/>`) + `<ellipse cx="0" cy="150" rx="260" ry="34" fill="#fff" ${S()}/>`;
const cat = (claws, t) => { const eye = (x) => dot(x, -40, 30, '#fff', 6) + `<ellipse cx="${x + 4}" cy="-40" rx="${claws ? 6 : 12}" ry="24" fill="${K}"/>`;
  return path('M-230 -60 L-200 -300 L-80 -190 Z M230 -60 L200 -300 L80 -190 Z', ORANGE, 8) + `<ellipse cx="0" cy="0" rx="250" ry="210" fill="${ORANGE}" ${S(8)}/>` + path('M-150 -150 L-110 -110 M0 -200 L0 -150 M150 -150 L110 -110', 'none', 10).replace(K, '#C96E25')
    + eye(-90) + eye(90) + path('M-20 40 L20 40 L0 62 Z', '#F4A6B8', 5) + path('M0 62 Q-30 100 -60 80 M0 62 Q30 100 60 80', 'none', 6) + path('M-120 40 H-260 M-120 70 L-250 110 M120 40 H260 M120 70 L250 110', 'none', 5); };
const paw = (claws) => `<ellipse cx="0" cy="0" rx="90" ry="70" fill="${ORANGE}" ${S(8)}/>` + path('M-40 -40 V-10 M0 -50 V-16 M40 -40 V-10', 'none', 5)
  + (claws > 0 ? many(4, i => `<path d="M${-54 + i * 36} -60 l10 ${-50 * claws} l10 ${50 * claws} Z" fill="#fff" ${S(5)}/>`) + `<path d="M-60 -140 l20 20 M60 -150 l-14 24" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity="${claws}"/>` : '');
const cactus = () => box(-90, 140, 180, 160, '#C96E25', 18) + box(-110, 120, 220, 50, '#E08A44', 14) + path('M-60 140 V-160 Q-60 -220 0 -220 Q60 -220 60 -160 V140 Z', GREEN, 8)
  + path('M-60 -20 H-110 V-120 Q-110 -150 -85 -150 Q-60 -150 -60 -120 M60 30 H110 V-60 Q110 -90 85 -90 Q60 -90 60 -60', GREEN, 8)
  + many(14, i => { const x = [-40, 0, 40][i % 3], y = -190 + Math.floor(i / 3) * 70; return path(`M${x} ${y} l${i % 2 ? 18 : -18} -14`, 'none', 4); }) + path('M-110 -150 l-14 -18 M110 -90 l14 -18 M-30 -220 l-8 -22 M30 -220 l8 -22', 'none', 4);
const cloud = (x, y, s) => at(x, y, s, 0, path('M-160 40 Q-200 -30 -120 -50 Q-100 -130 -10 -110 Q40 -170 110 -110 Q200 -110 180 -20 Q230 40 160 60 Z', '#fff', 7));
const house = () => box(-220, -60, 440, 300, '#F7E3B5', 10) + path('M-260 -50 L0 -260 L260 -50 Z', RED, 8) + box(-40, 100, 90, 140, '#B67B4B', 8) + box(-180, 20, 100, 90, '#BDE6F6', 8) + box(90, 20, 100, 90, '#BDE6F6', 8);

// ---------- shots ----------
const C = {};
const hook = (t, l, offset = 0) => { const u = t - offset, words = [['WHAT IF YOU', 380, 112, '#fff', C.what], ['WERE BORN', 510, 112, '#fff', C.were], ['A BALLOON?', 680, 124, '#FFD34D', C.balloon]];
  const zin = outBack(prog(u, 0, .45)), [dx, dy] = shake(u, [C.balloon], 30), wow = u > C.balloon;
  return { world: cam(burst(540, 1150, u, BLUE, '#6BBBE8') + at(540, 1180 + Math.sin(u * 2) * 20, lerp(2.2, 1.35, zin), lerp(-18, 0, zin) + Math.sin(u * 3) * 4, balloon({ mood: wow ? 'wow' : 'happy', t: u })), 1 + u * .03, 540, 1000, dx, dy),
    over: words.map(([s, y, z, c, w]) => at(540, y, pop(u, w, .22), 0, word(0, 0, z, s, c))).join('') + T(880, 1840, 1.1, { mood: wow ? 'shocked' : 'happy', pose: wow ? 'alarm' : 'point', rot: -4 }, t) };
};
// Someone blows you up. Whoa, you're huge!
const inflate = (t, l) => { const g = smooth(prog(t, C.blows, C.up0 + .3)), big = smooth(prog(t, C.huge - .1, C.huge + .25)), [dx, dy] = shake(t, [C.whoa, C.huge], 24);
  const size = lerp(.15, .8, g) + big * .35, puff = t > C.blows && t < C.up0 + .4;
  const world = room() + at(540, lerp(1200, 1000, g), 1, 0, balloon({ mood: t > C.whoa ? 'wow' : g > .3 ? 'happy' : 'neutral', size, t, string: 0 }))
    + (puff ? many(3, i => { const q = (t * 3 + i / 3) % 1; return `<path d="M${470 + i * 70} ${1460 + q * 120} q-20 30 0 60" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" opacity="${1 - q}"/>`; }) : '');
  return { world: cam(world, 1 + punch(t, [C.whoa, C.huge], .08) - big * .1, 540, 1050, dx, dy),
    over: shout(t, C.blows, 'PFFF!', 540, 360, 130, '#fff', -6, 1) + (t > C.huge ? at(540, 360, pop(t, C.huge, .25) * 1.3, 5, word(0, 0, 150, 'HUGE!', '#FFD34D', 20)) : '') };
};
// The birthday party. Everyone loves you.
const party = (t, l) => { const hat = pop(t, C.birthday, .3), [dx, dy] = shake(t, [C.birthday], 18);
  const hearts = t < C.loves ? '' : many(6, i => { const d = t - C.loves - i * .12; if (d < 0) return ''; const y = 900 - d * 420, x = 540 + Math.sin(d * 4 + i) * (180 + i * 30) * (i % 2 ? 1 : -1);
    return `<path d="M0 30 C-60 -10 -40 -60 0 -30 C40 -60 60 -10 0 30 Z" transform="translate(${x} ${y}) scale(${1 + i % 3 * .3})" fill="${RED}" ${S(5)} opacity="${1 - prog(d, 1.2, 1.8)}"/>`; });
  const world = room('#FFE9F0') + bunting() + box(80, 1330, 920, 60, '#B67B4B', 12) + at(320, 1180, .9, 0, cake(t)) + at(790, 820 + Math.sin(t * 2) * 20, .95, Math.sin(t * 1.5) * 5, balloon({ mood: 'happy', hat, t }))
    + at(1000, 640, .55, 10, balloon({ c: '#FFD34D', t: t + 1 })) + at(110, 700, .5, -8, balloon({ c: GREEN, t: t + 2 }));
  return { world: cam(world, 1 + punch(t, [C.birthday, C.loves], .06), 540, 1000, dx, dy) + hearts + (t > C.birthday ? confetti(t, C.birthday, 40) : ''),
    over: stamp(t, C.birthday - .05, 'PARTY!', 540, 330, 120, PURPLE) + (t > C.everyone ? label(540, 520, 'everyone loves you', 4, pop(t, C.everyone, .3)) : '') };
};
// The cat. Claws. Don't pop. Don't pop. Phew.
const catShot = (t, l) => { const up = smooth(prog(t, C.cat - .2, C.shows + .2)), cl = smooth(prog(t, C.claws, C.claws + .25)), leave = smooth(prog(t, C.phew0, C.phew0 + .5)), safe = t > C.phew0 - .1;
  const reach = cl * (1 - leave), [dx, dy] = shake(t, [C.claws, C.pop0, C.pop1], 20), dark = t > C.claws && !safe;
  const world = room() + `<rect x="-400" y="-400" width="1880" height="2720" fill="#1E1A33" opacity="${dark ? .35 : 0}"/>`
    + at(620 + (dark ? Math.sin(t * 40) * 6 : 0), 790, .95, 0, balloon({ mood: safe ? 'relieved' : t > C.cat ? 'scared' : 'happy', hat: 1, t, sweat: dark ? t : 0 }))
    + at(380, lerp(2300, 1640, up) + leave * 600, 1.2, -6, cat(t > C.claws && !safe, t)) + at(lerp(300, 500, reach), lerp(1500, 1180, reach) + leave * 600, 1, -20, paw(reach));
  return { world: cam(world, 1.05 + punch(t, [C.claws, C.phew0], .08) + (dark ? lerp(0, .12, prog(t, C.claws, C.pop1)) : 0), 540, 900, dx, dy),
    over: shout(t, C.claws, 'CLAWS.', 540, 330, 140, RED, -5, 1) + (t > C.dont0 && !safe ? at(540, 330, pop(t, C.dont0, .2), -4, word(0, 0, 120, "DON'T POP.", '#fff', 18)) : '')
      + (t > C.dont1 && !safe ? at(540, 480, pop(t, C.dont1, .2), 5, word(0, 0, 120, "DON'T POP.", '#FFD34D', 18)) : '') + (safe ? at(540, 360, pop(t, C.phew0, .2), -4, word(0, 0, 150, 'PHEW.', GREEN, 18)) : '') };
};
// Drifting toward the cactus. Don't pop. Don't pop. Phew.
const cactusShot = (t, l) => { const drift = smooth(prog(t, C.then1, C.cactus + .4)) * .85 + smooth(prog(t, C.dont2, C.pop3 + .2)) * .12, back = smooth(prog(t, C.phew1 - .1, C.phew1 + .4)), safe = t > C.phew1 - .1;
  const x = lerp(300, 600, drift - back * .3), [dx, dy] = shake(t, [C.cactus, C.pop2, C.pop3], 22), tense = t > C.cactus && !safe;
  const world = room('#FFF0E0') + box(560, 1330, 500, 60, '#B67B4B', 12) + at(830, 1100, 1.1, 0, cactus()) + at(x + (tense ? Math.sin(t * 40) * 5 : 0), 700 + Math.sin(t * 2) * 12, .9, lerp(0, 10, drift), balloon({ mood: safe ? 'relieved' : tense ? 'scared' : 'neutral', hat: 1, t, sweat: tense ? t : 0 }));
  const z = 1 + (tense ? lerp(0, .3, smooth(prog(t, C.cactus, C.pop3))) : 0) * (1 - back);
  return { world: cam(world, z + punch(t, [C.cactus, C.phew1], .08), 700, 900, dx, dy),
    over: (t < C.dont2 ? stamp(t, C.cactus - .05, 'CACTUS', 540, 330, 110, GREEN) : '') + (t > C.dont2 && !safe ? at(540, 330, pop(t, C.dont2, .2), -4, word(0, 0, 120, "DON'T POP.", '#fff', 18)) : '')
      + (t > C.dont3 && !safe ? at(540, 480, pop(t, C.dont3, .2) * 1.15, 5, word(0, 0, 120, "DON'T POP.", '#FFD34D', 18)) : '') + (safe ? at(540, 360, pop(t, C.phew1, .2), 4, word(0, 0, 150, 'PHEW.', GREEN, 18)) : '') };
};
// The kid lets go. You fly up, over the house, over the clouds.
const flyShot = (t, l) => { const go = t > C.go1, rise = prog(t, C.go1, C.and), climb = 2600 * rise ** 1.3, [dx, dy] = shake(t, [C.go1], 20);
  const sky = `<rect x="-400" y="-400" width="1880" height="2720" fill="${SKY}"/>`;
  const ground = `<g transform="translate(0 ${climb})">${`<rect x="-400" y="1500" width="1880" height="1000" fill="#7CC46E"/>` + path('M-400 1500 H1480') + at(760, 1300, 1, 0, house()) + (go ? '' : arm(-300, 1900, 420, 1320))
    + many(5, i => cloud(-100 + i * 330, -400 - i * 520, 1.1)) + many(4, i => cloud(80 + i * 300, -1500 - i * 300, .9))}</g>`;
  const world = sky + ground + at(540 + Math.sin(t * 1.3) * 40, lerp(820, 760, rise), .9, Math.sin(t * 2) * 6, balloon({ mood: go ? 'wow' : 'happy', hat: 1, t }));
  return { world: cam(world, 1 + punch(t, [C.go1], .06), 540, 960, dx, dy) + (go ? many(10, i => { const x = (i * 197) % 1080, y = ((i * 331 + t * 1800) % 2200) - 200; return `<path d="M${x} ${y} V${y + 260}" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".5"/>`; }) : ''),
    over: (go && t < C.over0 ? shout(t, C.go1, 'OOPS.', 540, 330, 140, '#fff', -5, 1.2) : '') + (t > C.over0 && t < C.over1 ? label(540, 360, 'over the house', -4, pop(t, C.over0, .3)) : '')
      + (t > C.over1 ? label(540, 360, 'over the clouds', 4, pop(t, C.over1, .3)) : '') };
};
// Above the clouds, another balloon. Hi. Honestly? Not a bad party.
const meetShot = (t, l) => { const inB = smooth(prog(t, C.another - .3, C.balloon1 + .3)), [dx, dy] = shake(t, [C.hi], 14), z = lerp(1, 1.1, smooth(prog(t, C.hi, C.party1)));
  const world = burst(540, 900, t, '#FFB37A', '#FFC99A') + many(4, i => cloud(-80 + i * 380, 1450 + (i % 2) * 120, 1.3)) + at(380, 920 + Math.sin(t * 2) * 16, .85, -6, balloon({ mood: t > C.hi ? 'happy' : 'wow', hat: 1, t }))
    + at(lerp(1500, 760, inB), 880 + Math.sin(t * 2 + 1) * 16, .85, 6, balloon({ mood: 'happy', c: BLUE, t: t + 1 }));
  return { world: cam(world, z, 540, 960, dx, dy) + (t > C.not ? confetti(t, C.not, 50) : ''),
    over: (t > C.hi ? at(820, 540, pop(t, C.hi, .25), 4, box(-110, -80, 220, 130, '#fff', 30) + path('M-30 50 L-60 110 L10 50', '#fff') + word(0, 20, 90, 'HI.', K, 0)) : '')
      + (t > C.not ? stamp(t, C.not - .05, 'NOT A BAD PARTY', 540, 330, 80, PURPLE) : '') + (t > C.honestly ? T(200, 1830, 1.1, { mood: 'happy', pose: 'shrug', rot: 5 }, t) : '') };
};
const wait = (t, l) => { const z = lerp(1.2, 3.2, smooth(prog(t, C.wait - .1, C.what1 - .05)));
  return { world: cam(burst(540, 1000, t, BLUE, '#6BBBE8') + at(540, 1000, 1.1, 0, balloon({ mood: 'neutral', t, string: 0 })), z, 540, 980), over: shout(t, C.wait, 'WAIT...', 540, 420, 150, '#fff', -4, 2) }; };

const SHORT = {
  duration: 33.3, music: 'the-tightrope', captionY: 1500,
  gain: { whoosh: .3, party: .45, sprinkle: .45, inflate: .7, squeak: .6, rise: .6 },
  init() {
    const c = (w, n = 0) => cue(w, n);
    Object.assign(C, { what: c('what'), were: c('were'), balloon: c('balloon'), someone: c('someone'), blows: c('blows'), up0: c('up'), whoa: c('whoa'), huge: c('huge'), go0: c('go'), birthday: c('birthday'), everyone: c('everyone'), loves: c('loves'),
      then0: c('then'), cat: c('cat'), shows: c('shows'), claws: c('claws'), dont0: c("don't"), pop0: c('pop'), dont1: c("don't", 1), pop1: c('pop', 1), phew0: c('phew'),
      then1: c('then', 1), cactus: c('cactus'), dont2: c("don't", 2), pop2: c('pop', 2), dont3: c("don't", 3), pop3: c('pop', 3), phew1: c('phew', 1),
      then2: c('then', 2), kid: c('kid'), go1: c('go', 1), over0: c('over'), over1: c('over', 1), and: c('and'), another: c('another'), balloon1: c('balloon', 1), hi: c('hi'), honestly: c('honestly'), not: c('not'), party1: c('party', 1), wait: c('wait'), what1: c('what', 1) });
  },
  shots: () => [[0, hook], [C.someone - .2, inflate], [C.go0 - .2, party], [C.then0 - .2, catShot], [C.then1 - .2, cactusShot], [C.then2 - .2, flyShot], [C.and - .2, meetShot], [C.wait - .15, wait, 'cut'], [C.what1 - .05, (t, l) => hook(t, l, C.what1 - C.what), 'cut']],
  sfx: () => [['pop', 0], ['pop', C.balloon - .05], ['whoosh', C.someone - .25], ['inflate', C.blows], ['pop', C.huge], ['whoosh', C.go0 - .25], ['party', C.birthday], ['sprinkle', C.loves], ['whoosh', C.then0 - .25], ['pop', C.claws],
    ['squeak', C.dont0], ['squeak', C.dont1], ['pop', C.phew0], ['whoosh', C.then1 - .25], ['pop', C.cactus], ['squeak', C.dont2], ['squeak', C.dont3], ['pop', C.phew1], ['whoosh', C.then2 - .25], ['rise', C.go1],
    ['whoosh', C.and - .25], ['pop', C.hi], ['party', C.not], ['pop', C.wait], ['pop', C.balloon + C.what1 - C.what - .05]],
  captions: t => t > C.someone - .3 && t < C.wait - .1,
};
