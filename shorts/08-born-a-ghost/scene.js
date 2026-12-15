// Short 08, "What if you were born a ghost?" About 31 s. Running joke: "Boo!" ... and nobody is scared. The last line is the first, so it loops.
// Engine: engine/short.js. Cue times come from words.js.
const WHITE = '#FAFAFF', PURPLE = '#7B6CF6', RED = '#E5483D', BLUE = '#4AA8E0', SKIN = '#F1C9A8', NIGHT = '#2B2A55', PINK = '#FFD0E0', GREEN = '#57B85C';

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
// The ghost ("you"): a sheet with a waving hem. Centred on the face. up: arms raised 0..1
function ghost(t, { mood = 'neutral', c = WHITE, up = 0, bow = 0, flowers = 0, hang = 0 } = {}) {
  const hem = many(6, i => ` q-28.4 ${50 + Math.sin(t * 6 + i) * 18} -56.7 0`);
  const a = (s) => path(`M${s * 150} 70 Q${s * 230} ${lerp(150, 20, up)} ${s * 225} ${lerp(190, -70, up)}`, 'none', 64) + `<path d="M${s * 150} 70 Q${s * 230} ${lerp(150, 20, up)} ${s * 225} ${lerp(190, -70, up)}" fill="none" stroke="${c}" stroke-width="48" stroke-linecap="round"/>`;
  return (hang ? '' : a(-1) + a(1)) + path(`M-170 290 V0 A170 180 0 0 1 170 0 V290${hem} Z`, c, 8) + `<path d="M120 20 V270" stroke="#D9DAF0" stroke-width="18" stroke-linecap="round"/>` + at(0, 20, 1, 0, face(mood))
    + (bow ? at(80, -150, 1, 18, path('M0 0 L-70 -45 V45 Z M0 0 L70 -45 V45 Z', RED) + dot(0, 0, 20, RED)) : '')
    + (flowers ? [[-110, 190], [20, 230], [100, 130], [-40, 130], [-120, -60]].map(([x, y], i) => at(x, y, .8, i * 30, flower(['#F4A6B8', '#FFD34D', '#8FD3FF'][i % 3]))).join('') : '');
}
const flower = (c) => many(5, i => dot(Math.cos(i * 1.257) * 24, Math.sin(i * 1.257) * 24, 18, c, 5)) + dot(0, 0, 13, '#FFF4D6', 5);
const sofa = (c, d) => box(120, 900, 840, 420, c, 50) + box(60, 1060, 130, 330, d, 50) + box(890, 1060, 130, 330, d, 50) + box(170, 1220, 740, 160, d, 30);
const phone = box(-50, -80, 100, 160, '#2B2F36', 18) + box(-36, -62, 72, 124, '#8FD3FF', 8, 4);

// ---------- shots ----------
const C = {};
const hook = (t, l, offset = 0) => { const u = t - offset, words = [['WHAT IF YOU', 380, 112, '#fff', C.what], ['WERE BORN', 510, 112, '#fff', C.were], ['A GHOST?', 680, 150, '#FFD34D', C.ghost]];
  const zin = outBack(prog(u, 0, .45)), [dx, dy] = shake(u, [C.ghost], 30), wow = u > C.ghost;
  return { world: cam(burst(540, 1150, u, '#5A4BC8', '#7B6CF6') + at(540, 1080 + Math.sin(u * 4) * 20, lerp(2, 1.25, zin), Math.sin(u * 3) * 5, ghost(u, { mood: wow ? 'wow' : 'happy', up: wow ? 1 : .3 })), 1 + u * .03, 540, 1000, dx, dy),
    over: words.map(([s, y, z, c, w]) => at(540, y, pop(u, w, .22), 0, word(0, 0, z, s, c))).join('') + T(890, 1840, 1.1, { mood: wow ? 'shocked' : 'happy', pose: wow ? 'alarm' : 'point', rot: -4 }, t) };
};
// One job: scare people. Somebody is on the sofa with a phone and does not look up.
const jobShot = (t, l) => { const up = smooth(prog(t, C.boo0 - .25, C.boo0 + .05)), after = t > C.nothing, [dx, dy] = shake(t, [C.boo0], 30);
  const world = room('#4B4A86', '#7A5A48') + box(60, 470, 230, 280, '#2B2A55', 12) + moon(175, 590, 55) + at(540, lerp(1050, 660, Math.max(up, .35 * prog(t, C.scare, C.scare + .3))), 1, after ? 8 : 0, ghost(t, { mood: after ? 'sad' : up > .5 ? 'happy' : 'neutral', up: after ? 0 : up }))
    + sofa(GREEN, '#469A4B') + at(540, 1000, .85, 0, person('neutral', { shirt: '#F2994A' })) + arm(420, 1260, 500, 1240, 60) + at(560, 1240, 1, -8, phone);
  return { world: cam(world, 1 + punch(t, [C.boo0], .12), 540, 900, dx, dy),
    over: (t < C.scare ? stamp(t, C.one - .05, 'ONE JOB', 540, 300, 120) : '') + big(t, C.scare, C.boo0, 'SCARE PEOPLE') + big(t, C.boo0, C.nothing, 'BOO!', 340, 220) + (after ? label(540, 330, 'nothing.', -4, pop(t, C.nothing, .25)) : '') };
};
// They think you're a bedsheet: a hand picks you up by the top.
const sheetShot = (t, l) => { const lift = smooth(prog(t, C.they0, C.bedsheet)), sw = Math.sin(t * 5) * 9 * lift, [dx, dy] = shake(t, [C.bedsheet], 18);
  const world = room('#FFE7C2', '#D9B98A') + box(90, 1160, 900, 240, '#B67B4B', 20) + box(110, 1080, 860, 130, '#8FD3FF', 40) + box(150, 1010, 240, 120, '#fff', 40) + `<g transform="rotate(${sw} 540 300)">${at(540, lerp(960, 760, lift), 1.05, 0, ghost(t, { mood: lift > .5 ? 'scared' : 'neutral', hang: 1 }))}${arm(900, -100, 560, lerp(720, 540, lift))}${dot(548, lerp(740, 560, lift), 62, SKIN)}</g>`;
  return { world: cam(world, 1.02 + punch(t, [C.bedsheet], .08), 540, 850, dx, dy), over: t > C.bedsheet ? label(540, 300, '"a bedsheet"', -5, pop(t, C.bedsheet, .25), '#FFD34D') : '' };
};
// So they wash you. Round and round and round.
const washShot = (t, l) => { const u = Math.max(0, t - C.wash), spin = u * 260 + u * u * 110, j = u > .4 ? Math.sin(t * 70) * 9 : 0;
  const world = room('#CFEFF5', '#9CC7D1') + at(540 + j, 900, 1, j * .15, box(-400, -520, 800, 1060, '#fff', 50, 10) + box(-360, -480, 720, 140, '#E6EAF0', 24) + dot(250, -410, 44, '#C9CDD2') + box(-320, -440, 240, 60, '#2B2F36', 10) + hand(-200, -394, 40, 'SHEETS', '#8FE3A0')
    + dot(0, 110, 330, '#C9CDD2', 10) + dot(0, 110, 270, '#4AA8E0', 10) + '<clipPath id="ws"><circle cx="0" cy="110" r="264"/></clipPath><g clip-path="url(#ws)">' + `<g transform="translate(0 110) rotate(${spin})">${at(0, 40, .85, 0, ghost(t, { mood: 'scared' }))}</g>` + many(14, i => dot(Math.cos(t * 5 + i * 1.3) * (90 + i * 13), 110 + Math.sin(t * 5 + i * 1.3) * (90 + i * 13), 14 + i % 4 * 8, '#fff', 4)) + '</g>' + `<path d="M-180 -20 Q-120 -110 -20 -130" fill="none" stroke="#fff" stroke-width="22" stroke-linecap="round" opacity=".8"/>`);
  const r = [C.round0, C.round1, C.round2].filter(a => t > a);
  return { world: cam(world, 1 + punch(t, [C.round0, C.round1, C.round2], .07), 540, 950), over: r.length ? at(540, 270, pop(t, r.at(-1), .2) * (.85 + r.length * .15), [-6, 6, -6][r.length - 1], word(0, 0, 150, 'ROUND', '#FFD34D', 18)) : stamp(t, C.wash - .05, 'WASH DAY', 540, 270, 110, BLUE) };
};
// On the washing line, smelling like flowers.
const lineShot = (t, l) => { const sw = Math.sin(t * 2.4) * 6;
  const world = `<rect x="-400" y="-400" width="1880" height="2720" fill="#BFE8FF"/>` + dot(930, 180, 90, '#FFD34D') + path('M-400 1300 Q300 1200 1480 1320 V2400 H-400 Z', '#8FD67A') + path('M-100 560 Q540 640 1180 560', 'none', 10)
    + `<g transform="rotate(${sw} 540 600)">${at(540, 800, 1.15, 0, ghost(t, { mood: 'sad', hang: 1, flowers: t > C.flowers - .1 }))}</g>` + box(400, 570, 34, 100, '#F2C94C', 8) + box(650, 570, 34, 100, '#F2C94C', 8) + at(170, 620, 1, sw, path('M-70 0 H70 L60 150 L20 150 L0 60 L-20 150 L-60 150 Z', RED))
    + many(9, i => at(60 + i * 125, 1360 + i % 3 * 60, 1, i * 20, flower(['#F4A6B8', '#FFD34D', '#fff'][i % 3])));
  return { world: cam(world, 1 + l * .03, 540, 900), over: t > C.smell ? at(540, 330, pop(t, C.flowers, .25), -4, word(0, 0, 110, 'SO FRESH', '#F4A6B8', 18)) : '' };
};
// Try again. Boo! They fold you.
const foldShot = (t, l) => { const up = smooth(prog(t, C.boo1 - .25, C.boo1)), f = smooth(prog(t, C.fold - .1, C.fold + .25)), [dx, dy] = shake(t, [C.boo1, C.fold], 26);
  const folded = box(-190, 60, 380, 70, '#8FD3FF', 24) + box(-190, 0, 380, 70, '#F4A6B8', 24) + box(-190, -190, 380, 200, WHITE, 30, 8) + path('M-186 -60 Q0 -40 186 -60', 'none', 5) + at(0, -110, .8, 0, face('sad'));
  const world = room('#FFF0E0', '#D9B98A') + box(160, 1180, 760, 60, '#B67B4B', 12) + box(200, 1240, 50, 300, '#B67B4B', 8) + box(830, 1240, 50, 300, '#B67B4B', 8) + (f < .5 ? at(540, 860, 1.05, 0, `<g transform="scale(${1 + f * .5} ${1 - f * 1.4})">${ghost(t, { mood: 'happy', up })}</g>`) : at(540, 1048, 1, 0, folded) + (t < C.fold + .6 ? arm(1200, 900, 760, 1010) + arm(-120, 900, 320, 1010) : ''));
  return { world: cam(world, 1.04 + punch(t, [C.boo1, C.fold], .1), 540, 950, dx, dy), over: (t < C.boo1 ? stamp(t, C.try0 - .05, 'TRY AGAIN', 540, 300, 110, PURPLE) : '') + big(t, C.boo1, C.fold, 'BOO!', 340, 220) + (f > .5 ? label(540, 560, 'folded.', -4, pop(t, C.fold + .2, .25)) : '') + (f > .5 ? T(930, 1890, .9, { mood: 'shocked', pose: 'shrug' }, t) : '') };
};
// Midnight, a dark hallway, one last try.
const midnightShot = (t, l) => { const z = lerp(1, 1.3, smooth(prog(t, C.one1, C.please)));
  const world = `<rect x="-400" y="-400" width="1880" height="2720" fill="${NIGHT}"/>` + path('M-400 1380 H1480 V2400 H-400 Z', '#1F1E40') + box(640, 560, 340, 820, '#5B3A29', 12) + dot(700, 990, 18, '#FFD34D') + path('M640 560 L760 600 V1400 L640 1380', '#15142E') + dot(250, 560, 120, '#FFF4D6') + path(`M250 560 V480 M250 560 V500`, 'none', 12) + hand(250, 730, 44, '12:00', '#fff')
    + at(390, 1080 + Math.sin(t * 3) * 10, .9, 4, ghost(t, { mood: t > C.boo2 ? 'scared' : 'sad', up: t > C.boo2 ? .5 : 0 }));
  return { world: cam(world, z, 420, 1050), over: (t < C.boo2 ? stamp(t, C.midnight - .05, 'MIDNIGHT', 540, 300, 120, PURPLE) : '') + (t > C.boo2 ? at(540, 370, pop(t, C.boo2, .25), -4, word(0, 0, 90, 'boo...', '#fff', 16)) : '') + (t > C.please ? at(600, 480, pop(t, C.please, .25), 3, word(0, 0, 80, 'please?', '#FFD34D', 16)) : '') };
};
// AAAH! Someone screamed! You did it!
const screamShot = (t, l) => { const won = t > C.someone, [dx, dy] = shake(t, [C.aaah, C.aaah + .2, C.aaah + .4, C.did], 40), j = won ? Math.abs(Math.sin(t * 9)) * -60 : 0;
  return { world: cam(burst(540, 1050, t * (won ? 1 : 4), won ? '#E0A82E' : '#B3261E', won ? '#F2C94C' : '#E5483D') + at(540, 1000 + j, 1.25, won ? Math.sin(t * 9) * 6 : 0, ghost(t, { mood: won ? 'happy' : 'wow', up: 1 })), 1 + punch(t, [C.aaah, C.did], .15), 540, 1000, dx, dy) + (won ? confetti(t, C.someone, 60) : ''),
    over: big(t, C.aaah, C.someone, 'AAAH!', 420, 240, '#fff') + big(t, C.someone, C.did, 'A SCREAM!', 400, 140) + big(t, C.did, 99, 'YOU DID IT!', 400, 140, '#fff', 5) + T(930, 1890, .9, { mood: won ? 'happy' : 'shocked', pose: 'alarm' }, t) };
};
// It's another ghost. Best night ever.
const friendShot = (t, l) => { const best = t > C.best, slide = smooth(prog(t, C.its - .1, C.another)), j = best ? Math.abs(Math.sin(t * 8)) * -50 : 0;
  const world = `<rect x="-400" y="-400" width="1880" height="2720" fill="${NIGHT}"/>` + stars(t) + moon(540, 560, 130) + path('M-400 1380 Q540 1260 1480 1380 V2400 H-400 Z', '#4B4A86')
    + at(310, 1030 + j, .95, best ? 8 : 0, ghost(t, { mood: best ? 'happy' : t > C.another ? 'wow' : 'neutral', up: best ? 1 : 0 })) + at(lerp(1300, 770, slide), 1030 + (best ? j : Math.sin(t * 50) * 5), .95, best ? -8 : 0, ghost(t + 1, { mood: best ? 'happy' : 'scared', c: PINK, bow: 1, up: best ? 1 : .4 }));
  return { world: cam(world, 1 + punch(t, [C.another, C.best], .08), 540, 950) + (best ? confetti(t, C.best, 50) : ''), over: (t > C.another && !best ? big(t, C.another, 99, 'ANOTHER GHOST', 340, 104, '#FFD0E0') : '') + (best ? stamp(t, C.best - .05, 'BEST NIGHT EVER', 540, 320, 92, PURPLE) : '') };
};
const wait = (t, l) => { const z = lerp(1.2, 2.6, smooth(prog(t, C.wait - .1, C.what1 - .05)));
  return { world: cam(burst(540, 1000, t, '#5A4BC8', '#7B6CF6') + at(540, 1000, 1, 0, ghost(t, { mood: 'neutral' })), z, 540, 1000), over: shout(t, C.wait, 'WAIT...', 540, 420, 150, '#fff', -4, 2) }; };

const SHORT = {
  duration: 30.8, music: 'silly-snickerdoodle', captionY: 1500,
  gain: { whoosh: .3, party: .45, washer: .45, wahwah: .4 },
  init() {
    const c = (w, n = 0) => cue(w, n);
    Object.assign(C, { what: c('what'), were: c('were'), ghost: c('ghost'), you0: c('you', 1), one: c('one'), scare: c('scare'), boo0: c('boo'), nothing: c('nothing'), they0: c('they'), bedsheet: c('bedsheet'), so: c('so'), wash: c('wash'), round0: c('round'), round1: c('round', 1), round2: c('round', 2),
      now: c('now'), smell: c('smell'), flowers: c('flowers'), try0: c('try'), boo1: c('boo', 1), fold: c('fold'), midnight: c('midnight'), one1: c('one', 1), boo2: c('boo', 2), please: c('please'), aaah: c('aaah'), someone: c('someone'), did: c('did'), its: c("it's"), another: c('another'), best: c('best'), wait: c('wait'), what1: c('what', 1) });
  },
  shots: () => [[0, hook], [C.you0 - .2, jobShot], [C.they0 - .2, sheetShot], [C.so - .1, washShot], [C.now - .2, lineShot], [C.try0 - .3, foldShot], [C.midnight - .2, midnightShot], [C.aaah - .05, screamShot, 'cut'], [C.its - .2, friendShot], [C.wait - .15, wait, 'cut'], [C.what1 - .05, (t, l) => hook(t, l, C.what1 - C.what), 'cut']],
  sfx: () => [['pop', 0], ['pop', C.ghost - .05], ['whoosh', C.you0 - .25], ['pop', C.one], ['pop', C.boo0], ['wahwah', C.nothing + .1], ['whoosh', C.they0 - .25], ['pop', C.bedsheet], ['whoosh', C.so - .15], ['washer', C.wash + .3], ['pop', C.round0], ['pop', C.round1], ['pop', C.round2], ['whoosh', C.now - .25], ['pop', C.flowers],
    ['whoosh', C.try0 - .35], ['pop', C.boo1], ['whoosh', C.fold - .1], ['pop', C.fold + .2], ['whoosh', C.midnight - .25], ['pop', C.please], ['party', C.someone], ['pop', C.did], ['whoosh', C.its - .25], ['pop', C.another], ['party', C.best], ['pop', C.wait], ['pop', C.ghost + C.what1 - C.what - .05]],
  captions: t => t > C.you0 - .3 && t < C.wait - .1,
};
