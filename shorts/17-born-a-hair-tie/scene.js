// Short 17, "What if you were born a hair tie?" About 27 s. Running joke: "Where do they all go?!" ... "Found you!".
// The answer: under the bed, 48 of them, having a party. The last line is the first, so it loops.
const RED = '#E5483D', BLUE = '#4AA8E0', ROOM = '#FFF4D6', WOOD = '#D9B98A', PURPLE = '#7B6CF6', GREEN = '#57B85C', YEL = '#FFD34D', PINK = '#E88BB0', SKIN = '#F1C9A8';
const TIES = [PINK, BLUE, YEL, GREEN, PURPLE, '#F2994A'];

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
// The hair tie ("you"): a thick fabric ring with a face on the band. Centred on the ring.
function tie({ mood = 'neutral', c = PINK, glow = 0, face: showFace = true } = {}) {
  const glowG = glow > 0 ? many(8, i => { const a = i * .785; return `<path d="M${Math.cos(a) * 230} ${Math.sin(a) * 230} L${Math.cos(a) * 310} ${Math.sin(a) * 310}" stroke="${YEL}" stroke-width="16" stroke-linecap="round" opacity="${glow}"/>`; }) : '';
  return glowG + `<circle r="150" fill="none" stroke="${K}" stroke-width="100"/><circle r="150" fill="none" stroke="${c}" stroke-width="84"/>` + many(12, i => { const a = i * Math.PI / 6; return path(`M${Math.cos(a) * 112} ${Math.sin(a) * 112} L${Math.cos(a) * 188} ${Math.sin(a) * 188}`, 'none', 4); })
    + (showFace ? at(0, 150, .85, 0, `<circle r="105" fill="${c}"/>` + face(mood)) : '');
}
const label = (x, y, s, rot = -4, p = 1, c = '#fff') => at(x, y, p, rot, box(-s.length * 21 - 30, -46, s.length * 42 + 60, 84, c, 16) + hand(0, 16, 48, s));
const room = (c = ROOM) => `<rect x="-400" y="-400" width="1880" height="2720" fill="${c}"/>` + `<rect x="-400" y="1420" width="1880" height="1000" fill="${WOOD}"/>` + path('M-400 1420 H1480');
const found = (t, at0, n) => t > at0 ? at(540, 360, pop(t, at0, .25) * (1 + n * .06), n % 2 ? 5 : -5, word(0, 0, 140, 'FOUND YOU!', YEL, 18)) : '';
const where = (t, at0, end, n) => t > at0 && t < end ? at(540 + Math.sin(t * 50) * 6, 330, pop(t, at0, .2), n % 2 ? 4 : -4, word(0, 0, 100, 'WHERE DO', '#fff', 18) + word(0, 115, 116, 'THEY ALL GO?!', RED, 18)) : '';

// ---------- shots ----------
const C = {};
const hook = (t, l, offset = 0) => { const u = t - offset, words = [['WHAT IF YOU', 360, 112, '#fff', C.what], ['WERE BORN', 490, 112, '#fff', C.were], ['A HAIR TIE?', 650, 140, YEL, C.hair]];
  const zin = outBack(prog(u, 0, .45)), [dx, dy] = shake(u, [C.hair], 30), wow = u > C.hair;
  return { world: cam(burst(540, 1150, u, '#C2577F', '#D66B93') + at(540, 1080, lerp(2, 1.1, zin), lerp(-18, 0, zin) + Math.sin(u * 3) * 5, tie({ mood: wow ? 'wow' : 'happy' })), 1 + u * .03, 540, 1000, dx, dy),
    over: words.map(([s, y, z, c, w]) => at(540, y, pop(u, w, .22), 0, word(0, 0, z, s, c))).join('') + T(880, 1840, 1.1, { mood: wow ? 'shocked' : 'happy', pose: wow ? 'alarm' : 'point', rot: -4 }, t) };
};
// A pack of fifty. By Friday, one left: the ties on the card vanish one by one.
const pack = (t, l) => { const [dx, dy] = shake(t, [C.fifty, C.friday, C.left], 16), gone = prog(t, C.by, C.left), left = Math.max(1, Math.round(50 - gone * 49));
  const card = box(190, 420, 700, 1000, '#fff', 30, 9) + hand(540, 520, 64, 'HAIR TIES x50', PINK) + many(50, i => { const c = i % 5, r = Math.floor(i / 5), here = i < left;
    return here ? at(290 + c * 125, 640 + r * 74, .2, 0, tie({ c: TIES[i % 6], face: i === 0, mood: t > C.left ? 'sad' : 'happy' })) : dot(290 + c * 125, 640 + r * 74, 10, '#eee', 3); });
  return { world: cam(burst(540, 960, t, '#C2577F', '#D66B93') + card, 1 + punch(t, [C.fifty, C.left], .06) + (t > C.left ? .25 * smooth(prog(t, C.left, C.left + .5)) : 0), 290, 650, dx, dy),
    over: (t > C.friday ? stamp(t, C.friday - .05, 'FRIDAY', 540, 300, 110, PURPLE) : stamp(t, C.fifty - .05, 'MONDAY', 540, 300, 110, GREEN)) + (t > C.left ? label(540, 1660, `${left} left`, -3, pop(t, C.left, .3), YEL) : '')
      + T(860, 1840, .85, { mood: t > C.left ? 'shocked' : 'happy', pose: t > C.left ? 'alarm' : 'point' }, t) };
};
// Every morning: someone in front of the mirror, hair everywhere, no tie.
const morning = (t, l) => { const [dx, dy] = shake(t, [C.where0, C.go0], 26), panic = t > C.yells;
  const world = room('#E8F4FF') + box(240, 260, 600, 780, '#CFE8F7', 300, 10) + `<path d="M380 360 L520 300" stroke="#fff" stroke-width="30" stroke-linecap="round" opacity=".7"/>` + box(-100, 1100, 1280, 80, '#fff', 10) + box(160, 1180, 760, 240, '#B9D6EA', 10)
    + many(14, i => path(`M${300 + i * 34} 800 q${(i % 2 ? 30 : -30)} 100 ${i % 3 * 20 - 20} 220`, 'none', 9));
  return { world: cam(world, 1 + punch(t, [C.where0], .1) + (panic ? .05 : 0), 540, 900, dx, dy),
    over: (t < C.where0 ? stamp(t, C.every - .05, 'EVERY MORNING', 540, 300, 90, '#F2994A') : '') + where(t, C.where0, 99, 0)
      + T(800, 1840, 1.15, { mood: panic ? 'shocked' : 'neutral', pose: panic ? 'alarm' : 'stand', rot: panic ? Math.sin(t * 20) * 4 : 0 }, t) };
};
// One is on the doorknob. Found you!
const door = (t, l) => { const up = smooth(prog(t, C.found0 - .2, C.found0 + .2)), [dx, dy] = shake(t, [C.door, C.found0], 22);
  const world = room('#FFF0E0') + box(200, 200, 680, 1240, '#B67B4B', 16, 10) + box(260, 260, 560, 520, '#C88D5C', 10, 6) + box(260, 840, 560, 520, '#C88D5C', 10, 6)
    + dot(760, 860, 46, YEL, 8) + at(lerp(760, 540, up), lerp(880, 700, up), lerp(.4, .55, up), lerp(-20, 0, up), tie({ mood: up > 0 ? 'happy' : 'wow', c: BLUE, glow: up > .5 ? 1 : 0 }));
  return { world: cam(world, 1.05 + punch(t, [C.door, C.found0], .08), 650, 900, dx, dy) + (up > .3 ? confetti(t, C.found0, 40) : ''),
    over: (t < C.found0 ? label(540, 560, 'the doorknob', -4, pop(t, C.door, .3)) : '') + found(t, C.found0, 0) };
};
// Next morning. One is on the wrist (it was there all along). Found you!
const wrist = (t, l) => { const up = smooth(prog(t, C.found1 - .2, C.found1 + .2)), [dx, dy] = shake(t, [C.where1, C.found1], 22);
  const world = room('#F3EAFF') + `<path d="M-200 1500 L560 860" stroke="${K}" stroke-width="240" stroke-linecap="round"/><path d="M-200 1500 L560 860" stroke="${SKIN}" stroke-width="222" stroke-linecap="round"/>` + dot(600, 820, 130, SKIN, 10)
    + at(360, 1030, .6, -40, `<ellipse rx="170" ry="70" fill="none" stroke="${K}" stroke-width="70"/><ellipse rx="170" ry="70" fill="none" stroke="${GREEN}" stroke-width="54"/>`)
    + at(lerp(360, 600, up), lerp(1030, 640, up), up * .5, 0, tie({ mood: 'happy', c: GREEN, glow: up > .5 ? 1 : 0 }));
  return { world: cam(world, 1.05 + punch(t, [C.where1, C.found1], .08), 500, 1000, dx, dy) + (up > .3 ? confetti(t, C.found1, 50) : ''),
    over: (t < C.where1 ? stamp(t, C.next0 - .05, 'NEXT MORNING', 540, 300, 90, '#F2994A') : '') + where(t, C.where1, C.wrist - .1, 1)
      + (t > C.wrist - .1 && t < C.found1 ? label(560, 560, 'your wrist!', 4, pop(t, C.wrist - .1, .3), YEL) : '') + found(t, C.found1, 1) };
};
// Next morning. Under the bed: 48 hair ties, a disco ball, a party. Found you!
const bed = (t, l) => { const lift = smooth(prog(t, C.bed - .1, C.bed + .4)), n = Math.round(48 * smooth(prog(t, C.forty - .1, C.forty + .6))), party = t > C.party - .1, [dx, dy] = shake(t, [C.where2, C.forty, C.found2], 22);
  const crowd = many(n, i => { const c = i % 12, r = Math.floor(i / 12), x = 120 + c * 76 + (r % 2) * 38, y = 1180 + r * 70, hop = party ? Math.abs(Math.sin(t * 8 + i)) * 26 : 0; return at(x, y - hop, .16, party ? Math.sin(t * 6 + i) * 15 : 0, tie({ c: TIES[i % 6], face: i % 4 === 0, mood: 'happy' })); });
  const world = room('#2A2340') + (party ? many(8, i => `<path d="M540 920 L${120 + i * 120} 1440" stroke="${TIES[(i + Math.floor(t * 6)) % 6]}" stroke-width="40" opacity=".35"/>`) : '')
    + crowd + (party ? at(540, 940, 1, t * 90, dot(0, 0, 50, '#C9CDD2', 7) + many(6, i => box(-40 + (i % 3) * 30, -40 + Math.floor(i / 3) * 40, 20, 20, '#fff', 3, 0))) : '')
    + at(540, 980 - lift * 520, 1, -lift * 8, box(-560, -120, 1120, 140, '#6A5BE0', 20, 9) + box(-560, -320, 1120, 200, '#fff', 30, 9) + box(-520, 20, 60, 140, '#4A3FB0', 6, 7) + box(460, 20, 60, 140, '#4A3FB0', 6, 7));
  return { world: cam(world, 1.05 + punch(t, [C.forty, C.found2], .08), 540, 1150, dx, dy) + (t > C.found2 ? confetti(t, C.found2, 70) : ''),
    over: (t < C.where2 ? stamp(t, C.next1 - .05, 'NEXT MORNING', 540, 300, 90, '#F2994A') : '') + where(t, C.where2, C.bed - .1, 0)
      + (t > C.bed - .1 && t < C.forty ? label(540, 560, 'under the bed...', -4, pop(t, C.bed - .1, .3)) : '') + (t > C.forty && t < C.found2 ? at(540, 360, pop(t, C.forty, .22), -5, word(0, 0, 150, '48?!', PINK, 18)) : '')
      + (t > C.party && t < C.found2 ? at(540, 560, pop(t, C.party, .22), 5, word(0, 0, 100, 'PARTY!', YEL, 16)) : '') + found(t, C.found2, 2)
      + (t > C.found2 ? T(230, 1830, 1.1, { mood: 'happy', pose: 'point', rot: 5 }, t) : '') };
};
const wait = (t, l) => { const z = lerp(1.2, 3, smooth(prog(t, C.wait - .1, C.what1 - .05)));
  return { world: cam(burst(540, 1000, t, '#C2577F', '#D66B93') + at(540, 950, .9, 0, tie({ mood: 'neutral' })), z, 540, 950), over: shout(t, C.wait, 'WAIT...', 540, 420, 150, '#fff', -4, 2) }; };

const SHORT = {
  duration: 27.1, music: 'badinerie', captionY: 1500,
  gain: { whoosh: .3, party: .45, jingle: .6, cushion: .8 },
  init() {
    const c = (w, n = 0) => cue(w, n);
    Object.assign(C, { what: c('what'), were: c('were'), hair: c('hair'), you0: c('you', 1), fifty: c('fifty'), by: c('by'), friday: c('friday'), left: c('left'), every: c('every'), yells: c('yells'), where0: c('where'), go0: c('go'),
      one0: c('one', 1), door: c('doorknob'), found0: c('found'), next0: c('next'), where1: c('where', 1), wrist: c('wrist'), found1: c('found', 1), next1: c('next', 1), where2: c('where', 2), bed: c('bed'), forty: c('fortyeight'), party: c('party'),
      found2: c('found', 2), wait: c('wait'), what1: c('what', 1) });
  },
  shots: () => [[0, hook], [C.you0 - .2, pack], [C.every - .2, morning], [C.one0 - .2, door], [C.next0 - .2, wrist], [C.next1 - .2, bed], [C.wait - .15, wait, 'cut'], [C.what1 - .05, (t, l) => hook(t, l, C.what1 - C.what), 'cut']],
  sfx: () => [['pop', 0], ['pop', C.hair - .05], ['whoosh', C.you0 - .25], ['pop', C.fifty], ['pop', C.friday], ['pop', C.left], ['whoosh', C.every - .25], ['pop', C.where0],
    ['whoosh', C.one0 - .25], ['pop', C.door], ['party', C.found0], ['whoosh', C.next0 - .25], ['pop', C.where1], ['pop', C.wrist], ['party', C.found1],
    ['whoosh', C.next1 - .25], ['pop', C.where2], ['cushion', C.bed - .1], ['pop', C.forty], ['jingle', C.party], ['party', C.found2], ['pop', C.wait], ['pop', C.hair + C.what1 - C.what - .05]],
  captions: t => t > C.you0 - .3 && t < C.wait - .1,
};
