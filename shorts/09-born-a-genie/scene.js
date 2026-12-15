// Short 09, "What if you were born a genie?" About 31 s. Running joke: "That's your wish?!" The last line is the first, so it loops.
// Engine: engine/short.js. Cue times come from words.js.
const CORAL = '#FF8E72', CORAL2 = '#E8694C', GOLD = '#F2C94C', GOLD2 = '#D9A52B', PURPLE = '#7B6CF6', RED = '#E5483D', BLUE = '#4AA8E0', SKIN = '#F1C9A8', GREEN = '#57B85C', TEAL = '#2E9E98', BREAD = '#E8B36B';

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
// A person: head centred on (0, 0), shirt below.
const person = (mood, { hair = '#5B3A29', shirt = BLUE } = {}) => box(-140, 100, 280, 420, shirt, 70) + dot(0, 0, 130, SKIN, 8) + path('M-132 -10 Q-140 -150 0 -150 Q140 -150 132 -10 Q90 -80 0 -76 Q-90 -80 -132 -10 Z', hair) + at(0, 34, .75, 0, face(mood));
const label = (x, y, s, rot = -4, p = 1, c = '#fff') => at(x, y, p, rot, box(-s.length * 15 - 34, -46, s.length * 30 + 68, 84, c, 16) + hand(0, 16, 48, s));
const arm = (x0, y0, x1, y1, w = 112) => `<path d="M${x0} ${y0} L${x1} ${y1}" stroke="${K}" stroke-width="${w + 16}" stroke-linecap="round"/><path d="M${x0} ${y0} L${x1} ${y1}" stroke="${SKIN}" stroke-width="${w}" stroke-linecap="round"/>`;
const room = (wall, floor) => `<rect x="-400" y="-400" width="1880" height="2720" fill="${wall}"/><rect x="-400" y="1380" width="1880" height="1000" fill="${floor}"/>` + path('M-400 1380 H1480');
const big = (t, at0, end, s, y = 340, size = 130, c = '#FFD34D', rot = -5) => t > at0 && t < end ? at(540, y, pop(t, at0, .22), rot, word(0, 0, size, s, c, 18)) : '';
const moon = (x, y, r = 90) => dot(x, y, r, '#FFF1B8') + dot(x - r * .3, y - r * .2, r * .16, '#EBD98F', 4) + dot(x + r * .35, y + r * .3, r * .22, '#EBD98F', 4);
const stars = (t) => many(22, i => `<circle cx="${(i * 311) % 1080}" cy="${(i * 173) % 900 + 40}" r="${4 + i % 3 * 2 + Math.sin(t * 3 + i) * 2}" fill="#fff" opacity=".8"/>`);
// The genie ("you"): a coral puff of smoke with a curly moustache and a tiny teal hat. Centred on the face. up: arms 0..1, beard 0..1
function genie(t, { mood = 'neutral', up = 0, beard = 0, tears = 0, tail = 1 } = {}) {
  const w = Math.sin(t * 4) * 24, a = s => { const d = `M${s * 130} 150 Q${s * 250} ${lerp(230, 110, up)} ${s * 230} ${lerp(300, -60, up)}`; return `<path d="${d}" fill="none" stroke="${K}" stroke-width="72" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${CORAL}" stroke-width="56" stroke-linecap="round"/>` + dot(s * 230, lerp(290, -50, up), 34, GOLD, 6); };
  return (tail ? path(`M-120 240 Q-130 400 ${-20 + w} 440 Q${90 + w} 480 ${10 - w} 560 Q${150 + w} 520 ${110 + w} 430 Q100 380 120 240 Z`, CORAL2, 8) : '') + a(-1) + a(1) + box(-150, 100, 300, 190, CORAL, 80, 8) + box(-130, 240, 260, 44, GOLD, 20) + dot(0, 0, 150, CORAL, 8)
    + path('M-90 -118 Q-80 -210 0 -216 Q80 -210 90 -118 Z', TEAL) + box(-104, -140, 208, 36, GOLD, 16) + dot(0, -224, 18, GOLD) + at(0, 14, 1, 0, face(mood))
    + (beard > 0 ? `<g transform="translate(0 70) scale(1 ${beard})">${path('M-90 0 Q-120 200 -40 360 Q0 430 40 360 Q120 200 90 0 Q0 60 -90 0 Z', '#F4F4F8')}</g>` : path('M0 26 Q-40 4 -74 26 Q-96 36 -104 12 M0 26 Q40 4 74 26 Q96 36 104 12', 'none', 11))
    + (tears ? many(2, i => `<path d="M${i ? 60 : -60} ${20 + ((t * 80) % 70)} q-16 26 0 34 q16 -8 0 -34 Z" fill="#8FD3FF" ${S(5)}/>`) : '');
}
const lamp = path('M-260 -14 H220 Q290 -60 370 -90 Q330 -10 290 60 Q230 190 60 200 H-60 Q-260 190 -260 -14 Z', GOLD, 9) + path('M-200 -10 Q0 -130 200 -10 Z', GOLD2, 8) + dot(0, -92, 24, GOLD) + path('M-256 20 Q-400 -20 -380 80 Q-360 150 -230 120', 'none', 30) + `<path d="M-256 20 Q-400 -20 -380 80 Q-360 150 -230 120" fill="none" stroke="${GOLD2}" stroke-width="14"/>` + box(-110, 196, 220, 40, GOLD2, 14) + `<path d="M-180 50 Q-150 100 -80 112" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" opacity=".7"/>`;
const charger = box(-40, -100, 18, 42, '#C9CDD2', 4, 6) + box(22, -100, 18, 42, '#C9CDD2', 4, 6) + path('M0 60 Q10 160 100 150 Q200 130 190 220', 'none', 18) + `<path d="M0 60 Q10 160 100 150 Q200 130 190 220" fill="none" stroke="#fff" stroke-width="7"/>` + box(-70, -60, 140, 120, '#fff', 24, 8) + path('M8 -34 L-20 8 H0 L-8 40 L22 -4 H2 Z', '#FFD34D', 5);
const sandwich = path('M-170 70 L0 -110 L170 70 Z', BREAD, 8) + path('M-176 70 H176 L160 100 Q120 130 80 100 Q40 130 0 100 Q-40 130 -80 100 Q-120 130 -160 100 Z', GREEN, 7) + box(-166, 106, 332, 30, RED, 12) + box(-176, 134, 352, 48, BREAD, 18);
const half = s => `<g transform="scale(${s} 1)">${path('M0 70 L0 -110 L150 70 Z', BREAD, 8) + path('M0 70 H156 L140 100 Q110 126 80 100 Q40 126 0 100 Z', GREEN, 7) + box(0, 106, 146, 30, RED, 10) + box(0, 134, 156, 46, BREAD, 16)}</g>`;
const smoke = (t, t0, x, y) => { const p = prog(t, t0, t0 + .6); return p <= 0 || p >= 1 ? '' : fade(many(10, i => { const a = i * .628; return dot(x + Math.cos(a) * 300 * p, y + Math.sin(a) * 260 * p, 90 * (1 - p * .5), '#FFE3DA', 6); }), 1 - p); };
const desk = room('#E7F0FF', '#D9B98A') + box(50, 520, 180, 200, '#BFE8FF', 12) + path('M140 520 V720 M50 620 H230', 'none', 8);
const friend = mood => person(mood, { hair: '#2B2F36', shirt: GREEN });

// ---------- shots ----------
const C = {};
const hook = (t, l, offset = 0) => { const u = t - offset, words = [['WHAT IF YOU', 380, 112, '#fff', C.what], ['WERE BORN', 510, 112, '#fff', C.were], ['A GENIE?', 680, 150, '#FFD34D', C.genie]];
  const zin = outBack(prog(u, 0, .45)), [dx, dy] = shake(u, [C.genie], 30), wow = u > C.genie;
  return { world: cam(burst(540, 1150, u, '#237F7A', '#2E9E98') + at(540, 1060, lerp(2, 1.15, zin), Math.sin(u * 3) * 5, genie(u, { mood: wow ? 'wow' : 'happy', up: wow ? 1 : .2 })), 1 + u * .03, 540, 1000, dx, dy),
    over: words.map(([s, y, z, c, w]) => at(540, y, pop(u, w, .22), 0, word(0, 0, z, s, c))).join('') + T(900, 1850, 1.05, { mood: wow ? 'shocked' : 'happy', pose: wow ? 'alarm' : 'point', rot: -4 }, t) };
};
// Inside the lamp: small sofa, no rent, low ceiling. Then a thousand years go by.
const inside = `<rect x="-400" y="-400" width="1880" height="2720" fill="#8A6416"/>` + path('M60 1400 V760 Q60 480 540 480 Q1020 480 1020 760 V1400 Z', '#FFE08A', 10) + path('M60 1400 H1020 V1440 H60 Z', GOLD2) + box(800, 760, 170, 130, '#fff', 8) + path('M815 875 L860 810 L890 850 L920 800 L955 875 Z', GREEN, 4);
const couch = c => box(240, 1160, 600, 220, c, 50) + box(200, 1230, 110, 170, c, 40) + box(770, 1230, 110, 170, c, 40);
const lampRoom = (t, l) => { const bump = t > C.ceiling, hop = bump ? -150 * Math.abs(Math.sin((t - C.ceiling) * 7)) * Math.exp(-(t - C.ceiling) * 1.2) : 0, [dx, dy] = shake(t, [C.low], 20);
  const world = inside + at(540, 1000 + hop, .95, 0, genie(t, { mood: t > C.low ? 'sad' : t > C.free ? 'happy' : 'neutral', up: bump ? .6 : 0, tail: 0 })) + couch(PURPLE) + (t > C.low ? at(540, 690, pop(t, C.low, .2), 0, many(3, i => at(-140 + i * 140, -30 - (i === 1 ? 40 : 0), 1, t * 120, path('M0 -34 L10 -10 L34 0 L10 10 L0 34 L-10 10 L-34 0 L-10 -10 Z', '#fff', 5)))) : '');
  return { world: cam(world, 1 + punch(t, [C.low], .1), 540, 950, dx, dy),
    over: (t < C.rent ? stamp(t, C.lamp - .05, 'HOME SWEET LAMP', 540, 300, 84, TEAL) : '') + big(t, C.rent, C.the0, 'RENT: $0', 340, 140, '#8FE3A0') + (t > C.the0 ? label(540, 330, 'ceiling: low', 4, pop(t, C.the0, .25)) : '') };
};
const yearsShot = (t, l) => { const p = prog(t, C.one, C.years + .2), n = Math.round(p * p * 1000);
  const world = inside + path('M70 700 Q200 720 240 540 M70 620 Q160 640 180 570 M70 800 Q260 760 320 515', 'none', 5) + couch('#8C83C9') + at(540, 1000, .95, 0, genie(t, { mood: 'sad', beard: p > .1 ? smooth(p) : 0, tail: 0 }));
  return { world: cam(world, 1.05 + p * .12, 540, 950), over: at(540, 300, 1 + Math.sin(t * 40) * .02, -3, word(0, 0, 170, n, '#FFD34D', 20)) + word(540, 410, 70, n === 1 ? 'YEAR' : 'YEARS', '#fff') + T(930, 1890, .9, { mood: 'tired', pose: 'stand' }, t) };
};
// Someone rubs the lamp. Poof!
const rubShot = (t, l) => { const out = smooth(prog(t, C.lamp1, C.lamp1 + .35)), r = t > C.rubs - .1 && t < C.lamp1 ? Math.sin(t * 26) * 70 : 0, [dx, dy] = shake(t, [C.lamp1], 34);
  const world = burst(540, 1100, t, '#3B3366', '#4A4080') + (out > 0 ? at(800, lerp(1080, 720, out), out * .95, Math.sin(t * 3) * 4, genie(t, { mood: 'happy', up: 1 })) : '') + at(470 + r * .15, 1180, 1.1, r * .05, lamp) + (t > C.someone ? arm(-160, 1500, 330 + r, 1180) : '') + smoke(t, C.lamp1, 800, 900);
  return { world: cam(world, 1 + punch(t, [C.lamp1], .14), 540, 1000, dx, dy), over: t < C.lamp1 ? big(t, C.finally, 99, 'FINALLY!', 360, 170) : at(400, 360, pop(t, C.lamp1, .2), -6, word(0, 0, 190, 'POOF!', '#FFD34D', 20)) };
};
// Three wishes! Gold? A castle? The moon?
const bigShot = (t, l) => { const [dx, dy] = shake(t, [C.gold, C.castle, C.moon], 18);
  const gold = many(9, i => dot(-120 + (i % 5) * 60 + (i > 4 ? 30 : 0), i > 4 ? -10 : 40, 36, GOLD)), castle = box(-120, -60, 240, 160, '#C9CDD2') + box(-150, -120, 70, 220, '#DDE1E6') + box(80, -120, 70, 220, '#DDE1E6') + path('M-160 -120 L-115 -200 L-70 -120 Z M70 -120 L115 -200 L160 -120 Z', RED) + path('M-34 100 V30 Q0 -10 34 30 V100 Z', '#5B3A29');
  const world = burst(540, 1150, t, '#237F7A', '#2E9E98') + at(540, 1080, 1.05, Math.sin(t * 5) * 5, genie(t, { mood: 'happy', up: 1 })) + at(210, 700, pop(t, C.gold, .25) * 1.1, -6, gold) + at(540, 620, pop(t, C.castle, .25) * 1.1, 0, castle) + at(880, 690, pop(t, C.moon, .25), 0, moon(0, 0, 120));
  return { world: cam(world, 1 + punch(t, [C.gold, C.castle, C.moon], .06), 540, 1000, dx, dy), over: stamp(t, C.three - .05, '3 WISHES!', 540, 290, 120) };
};
const wishCry = (t, at0, n) => t > at0 ? at(540 + Math.sin(t * 50) * 5, 330, pop(t, at0, .2) * (1 + n * .12), n ? 5 : -5, word(0, 0, 110, "THAT'S", '#fff', 18) + word(0, 120, 120, 'YOUR WISH?!', RED, 18)) : '';
// Wish one: a phone charger.
const chargerShot = (t, l) => { const cry = t > C.thats0, [dx, dy] = shake(t, [C.phone, C.thats0], 24);
  const world = desk + at(280, 1030, .95, 0, friend(t > C.phone ? 'happy' : 'neutral')) + at(800, 900, .95, cry ? Math.sin(t * 30) * 3 : 0, genie(t, { mood: cry ? 'wow' : t > C.phone ? 'neutral' : 'happy', up: cry ? 1 : 0 })) + (t > C.phone ? at(510, 1130, pop(t, C.phone, .25) * 1.1, Math.sin(t * 4) * 8, charger) : '') + smoke(t, C.phone, 510, 1130);
  return { world: cam(world, 1 + punch(t, [C.phone, C.thats0], .1), 540, 1000, dx, dy), over: (!cry ? stamp(t, C.they - .05, 'WISH 1', 540, 290, 120, PURPLE) : '') + (t > C.phone && !cry ? label(540, 560, 'a charger', -4, pop(t, C.phone, .25)) : '') + wishCry(t, C.thats0, 0) };
};
// Wish two: a sandwich.
const sandwichShot = (t, l) => { const cry = t > C.thats1, [dx, dy] = shake(t, [C.sandwich, C.thats1], 28);
  const world = desk + at(280, 1030, .95, 0, friend('happy')) + at(800, 900, cry ? 1.1 : .95, cry ? Math.sin(t * 40) * 5 : 0, genie(t, { mood: cry ? 'wow' : 'neutral', up: cry ? 1 : 0 })) + (t > C.sandwich ? at(510, 1230, pop(t, C.sandwich, .25) * .85, Math.sin(t * 4) * 5, sandwich) : '') + smoke(t, C.sandwich, 510, 1230);
  return { world: cam(world, 1 + punch(t, [C.sandwich, C.thats1], .12), 540, 1000, dx, dy), over: (!cry ? stamp(t, C.wish1 - .05, 'WISH 2', 540, 290, 120, PURPLE) : '') + (t > C.sandwich && !cry ? label(540, 560, 'a sandwich', 4, pop(t, C.sandwich, .25)) : '') + wishCry(t, C.thats1, 1) };
};
// Wish three: someone to share it with.
const shareShot = (t, l) => { const give = smooth(prog(t, C.share - .1, C.with)), moved = t > C.thats2;
  const world = desk + at(270, 1030, .95, 0, friend('happy')) + at(820, 960, .95, 0, genie(t, { mood: moved ? 'happy' : give > .3 ? 'wow' : 'neutral', tears: moved })) + at(400, 1230, .85, 0, half(-1)) + at(lerp(410, 640, give), 1230 - Math.sin(give * 3.14) * 60, .85, 0, half(1));
  return { world: cam(world, lerp(1, 1.12, give), 560, 1080), over: (t < C.share ? stamp(t, C.wish2 - .05, 'WISH 3', 540, 290, 120, PURPLE) : '') + (t > C.share && !moved ? label(540, 400, 'you get half', -4, pop(t, C.share, .25), '#FFD34D') : '') + (moved ? at(540, 360, pop(t, C.thats2, .3), -3, word(0, 0, 84, "that's...", '#fff', 16) + word(0, 100, 84, 'your wish?', '#FFB3C7', 16)) : '') };
};
// Best sandwich in a thousand years.
const bestShot = (t, l) => { const munch = Math.abs(Math.sin(t * 9)) * 10;
  const world = `<rect x="-400" y="-400" width="1880" height="2720" fill="#FFB37A"/>` + dot(540, 900, 300, '#FFD98A') + path('M-400 1280 Q300 1180 1480 1300 V2400 H-400 Z', '#E8975A') + at(330, 950 + munch, .85, -4, friend('happy')) + at(760, 920 - munch, .85, 4, genie(t, { mood: 'happy', tail: 0 })) + at(540, 1290, 1, 0, lamp) + at(390, 1170 + munch, .55, 10, half(-1)) + at(690, 1150 - munch, .55, -10, half(1))
    + many(5, i => { const p = (t * .6 + i * .2) % 1; return fade(at(540 + Math.sin(i * 2.3 + t) * 60, 850 - p * 330, .5 + p * .4, 0, path('M0 30 Q-60 -20 -30 -50 Q-8 -66 0 -36 Q8 -66 30 -50 Q60 -20 0 30 Z', RED, 5)), 1 - p); });
  return { world: cam(world, 1 + l * .03, 540, 1000), over: stamp(t, C.best - .05, 'BEST SANDWICH', 540, 270, 96, TEAL) + (t > C.thousand1 ? label(540, 420, 'in 1,000 years', 4, pop(t, C.thousand1, .25), '#FFD34D') : '') };
};
const wait = (t, l) => { const z = lerp(1.2, 2.5, smooth(prog(t, C.wait - .1, C.what1 - .05)));
  return { world: cam(burst(540, 1000, t, '#237F7A', '#2E9E98') + at(540, 1000, 1, 0, genie(t, { mood: 'neutral' })), z, 540, 1000), over: shout(t, C.wait, 'WAIT...', 540, 420, 150, '#fff', -4, 2) }; };

const SHORT = {
  duration: 30.9, music: 'badinerie', captionY: 1500,
  gain: { whoosh: .3, party: .4, poof: .55, ding: .45, wahwah: .35 },
  init() {
    const c = (w, n = 0) => cue(w, n);
    Object.assign(C, { what: c('what'), were: c('were'), genie: c('genie'), you0: c('you', 1), lamp: c('lamp'), rent: c('rent'), free: c('free'), the0: c('the'), ceiling: c('ceiling'), low: c('low'), you1: c('you', 2), one: c('one'), years: c('years'), finally: c('finally'), someone: c('someone'), rubs: c('rubs'), lamp1: c('lamp', 1),
      three: c('three'), gold: c('gold'), castle: c('castle'), moon: c('moon'), they: c('they'), phone: c('phone'), thats0: c("that's"), wish1: c('wish', 1), sandwich: c('sandwich'), thats1: c("that's", 1), wish2: c('wish', 3), share: c('share'), with: c('with'), thats2: c("that's", 2), best: c('best'), thousand1: c('thousand', 1), wait: c('wait', 1), what1: c('what', 1) });
  },
  shots: () => [[0, hook], [C.you0 - .2, lampRoom], [C.you1 - .2, yearsShot], [C.finally - .2, rubShot], [C.three - .2, bigShot], [C.they - .2, chargerShot], [C.wish1 - .1, sandwichShot], [C.wish2 - .1, shareShot], [C.best - .2, bestShot], [C.wait - .15, wait, 'cut'], [C.what1 - .05, (t, l) => hook(t, l, C.what1 - C.what), 'cut']],
  sfx: () => [['pop', 0], ['pop', C.genie - .05], ['whoosh', C.you0 - .25], ['pop', C.rent], ['ding', C.free], ['pop', C.low], ['whoosh', C.you1 - .25], ['wahwah', C.years + .2], ['whoosh', C.finally - .25], ['poof', C.lamp1], ['whoosh', C.three - .25], ['pop', C.gold], ['pop', C.castle], ['pop', C.moon],
    ['whoosh', C.they - .25], ['poof', C.phone], ['pop', C.thats0], ['whoosh', C.wish1 - .15], ['poof', C.sandwich], ['pop', C.thats1], ['whoosh', C.wish2 - .15], ['pop', C.share], ['ding', C.thats2], ['whoosh', C.best - .25], ['party', C.best], ['pop', C.wait], ['pop', C.genie + C.what1 - C.what - .05]],
  captions: t => t > C.you0 - .3 && t < C.wait - .1,
};
