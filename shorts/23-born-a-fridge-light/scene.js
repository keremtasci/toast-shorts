// Short 23, "What if you were born a fridge light?" About 32 s. Dark, door opens, "Hi! Hello! Welcome!", someone stares, closes. Twenty times a day.
// Fact: the door presses a switch, so the light really does go off when the door closes. The last line is the first, so it loops.
const RED = '#E5483D', BLUE = '#4AA8E0', YEL = '#FFD34D', GREEN = '#57B85C', PURPLE = '#7B6CF6', ORANGE = '#F2994A', NIGHT = '#0E1116';

function face(mood, y = 0) {
  const eyes = { neutral: `<circle cx="-46" cy="${y - 40}" r="14" fill="${K}"/><circle cx="46" cy="${y - 40}" r="14" fill="${K}"/>`,
    happy: path(`M-70 ${y - 34} Q-46 ${y - 64} -22 ${y - 34} M22 ${y - 34} Q46 ${y - 64} 70 ${y - 34}`, 'none', 8),
    wow: dot(-46, y - 44, 24, '#fff', 6) + dot(46, y - 44, 24, '#fff', 6) + `<circle cx="-42" cy="${y - 44}" r="11" fill="${K}"/><circle cx="50" cy="${y - 44}" r="11" fill="${K}"/>`,
    sad: `<circle cx="-46" cy="${y - 36}" r="13" fill="${K}"/><circle cx="46" cy="${y - 36}" r="13" fill="${K}"/>` + path(`M-78 ${y - 70} L-28 ${y - 82} M78 ${y - 70} L28 ${y - 82}`, 'none', 7) }[mood];
  const mouth = { happy: `<path d="M-34 ${y + 20} Q0 ${y + 70} 34 ${y + 20} Z" fill="${K}" ${S(6)}/>`, wow: `<ellipse cx="0" cy="${y + 40}" rx="16" ry="22" fill="${K}"/>`,
    sad: path(`M-30 ${y + 48} Q0 ${y + 24} 30 ${y + 48}`, 'none', 7) }[mood] ?? path(`M-26 ${y + 30} Q0 ${y + 48} 26 ${y + 30}`, 'none', 7);
  return eyes + mouth + `<circle cx="-82" cy="${y + 10}" r="14" fill="#F4A6B8"/><circle cx="82" cy="${y + 10}" r="14" fill="#F4A6B8"/>`;
}
// The bulb ("you"). Glass centred at 0,0. Off: only two white eyes show in the dark.
function bulb({ mood = 'happy', on = 1, t = 0, eyesOnly = false } = {}) {
  if (eyesOnly) { const blink = ((t + .3) % 2.6) < .12 ? .15 : 1; return `<ellipse cx="-46" cy="-30" rx="16" ry="${16 * blink}" fill="#fff"/><ellipse cx="46" cy="-30" rx="16" ry="${16 * blink}" fill="#fff"/>` + (mood === 'sad' ? `<path d="M-78 -66 L-28 -78 M78 -66 L28 -78" stroke="#fff" stroke-width="6" stroke-linecap="round"/>` : ''); }
  const rays = on > 0 ? many(12, i => { const a = i * Math.PI / 6, r0 = 200 + bob(t, 2, 10, i); return `<path d="M${Math.cos(a) * r0} ${Math.sin(a) * r0} L${Math.cos(a) * (r0 + 90)} ${Math.sin(a) * (r0 + 90)}" stroke="${YEL}" stroke-width="16" stroke-linecap="round" opacity="${on}"/>`; }) : '';
  return (on > 0 ? dot(0, 0, 330, `rgba(255,236,150,${.35 * on})`, 0) : '') + rays + box(-70, -260, 140, 110, '#C9CDD2', 14, 7) + many(3, i => path(`M-70 ${-230 + i * 30} H70`, 'none', 5))
    + dot(0, 0, 170, on > 0 ? '#FFF6C9' : '#8C939B', 8) + face(mood, 20);
}
const label = (x, y, s, rot = -4, p = 1, c = '#fff', size = 48) => at(x, y, p, rot, box(-s.length * size * .44 - 30, -size + 2, s.length * size * .88 + 60, size * 1.75, c, 16) + hand(0, size * .33, size, s));
// Inside the fridge, seen from the front with the door open.
const inside = () => `<rect x="-400" y="-400" width="1880" height="2720" fill="#E9F4FB"/>` + box(60, 120, 960, 1700, '#F7FBFF', 40, 9)
  + [820, 1160, 1500].map(y => box(80, y, 920, 26, '#BFD9EA', 8, 6)).join('')
  + box(150, 600, 110, 220, '#fff', 10, 7) + path('M150 600 L205 540 L260 600', '#fff', 7) + box(150, 680, 110, 50, BLUE, 0, 5)
  + many(4, i => `<ellipse cx="${360 + i * 62}" cy="790" rx="28" ry="36" fill="#FFF1DA" ${S(5)}/>`) + path('M660 820 L860 820 L860 700 Z', YEL, 7) + many(3, i => dot(760 + i * 30, 790 - i * 20, 8, '#E9B44C', 0))
  + box(170, 1000, 130, 160, '#C8E6A0', 30, 7) + many(3, i => path(`M${190 + i * 40} 1000 q10 -50 20 0`, '#7BC46A', 5)) + box(420, 1020, 80, 140, RED, 20, 7) + box(440, 980, 40, 40, '#fff', 8, 5) + box(620, 1040, 160, 120, '#E8D4F2', 20, 7) + box(610, 1020, 180, 30, PURPLE, 8, 6)
  + box(200, 1380, 220, 120, '#F7C4A5', 20, 7) + box(560, 1360, 140, 140, ORANGE, 70, 7);
const dark = () => `<rect x="-400" y="-400" width="1880" height="2720" fill="${NIGHT}"/>`;
// A door wipe: o = 1 fully open, 0 closed. The door comes in from the right.
const door = o => o >= 1 ? '' : box(lerp(-400, 1080, o), -400, 1880, 2720, '#DDE3E8', 0, 10) + box(lerp(-340, 1140, o), 700, 40, 500, '#AEB8C1', 20, 7);

// ---------- shots ----------
const C = {};
const hook = (t, l, offset = 0) => { const u = t - offset, words = [['WHAT IF YOU', 340, 112, '#fff', C.what], ['WERE BORN', 470, 112, '#fff', C.were], ['A FRIDGE', 630, 140, YEL, C.fridge], ['LIGHT?', 780, 150, YEL, C.light0]];
  const zin = outBack(prog(u, 0, .45)), [dx, dy] = shake(u, [C.light0], 30), wow = u > C.light0;
  return { world: cam(burst(540, 1250, u, '#2C6E9E', '#3880B3') + at(540, 1280, lerp(1.6, 1.05, zin), Math.sin(u * 3) * 4, bulb({ mood: wow ? 'wow' : 'happy', t: u })), 1 + u * .03, 540, 1100, dx, dy),
    over: words.map(([s, y, z, c, w]) => at(540, y, pop(u, w, .22), 0, word(0, 0, z, s, c))).join('') + T(880, 1840, 1.05, { mood: wow ? 'shocked' : 'happy', pose: wow ? 'alarm' : 'point', rot: -4 }, t) };
};
// Your whole life... is in the dark. Then the door opens: Hi! Hello! Welcome!
const opens = (t, l) => { const o = smooth(prog(t, C.opens - .1, C.opens + .25)), [dx, dy] = shake(t, [C.hi0, C.hello, C.welcome], 26);
  const world = (o > 0 ? inside() + at(540, 380, 1 + punch(t, [C.hi0, C.hello, C.welcome], .15), 0, bulb({ mood: 'happy', t })) + door(o) : dark() + at(540, 380, 1, 0, bulb({ eyesOnly: true, t })));
  return { world: cam(world, 1.02, 540, 900, dx, dy),
    over: (t < C.opens - .1 && t > C.dark0 ? label(540, 900, '...in the dark', -3, pop(t, C.dark0, .3), '#fff') : '')
      + [[C.hi0, 'HI!', 800, -6, C.hello], [C.hello, 'HELLO!', 800, 5, C.welcome], [C.welcome, 'WELCOME!', 800, -4, 99]].map(([w, s, y, r, end]) => t > w && t < end ? at(540, y, pop(t, w, .2), r, word(0, 0, 150, s, YEL, 18)) : '').join('') };
};
// Someone stares at the shelves... and closes the door. Nothing.
const stare = (t, l) => { const o = 1 - smooth(prog(t, C.closes, C.door1 + .25)), [dx, dy] = shake(t, [C.door1, C.nothing], 22);
  const world = o > 0 ? inside() + at(540, 380, 1, 0, bulb({ mood: 'happy', t })) + T(540, 2380, 2.4, { mood: 'doubtful', pose: 'think' }, t) + door(o) : dark() + at(540, 380, 1, 0, bulb({ eyesOnly: true, mood: 'sad', t }));
  return { world: cam(world, 1.02 + t * .005, 540, 900, dx, dy),
    over: (o > .5 && t > C.stares ? label(540, 600, 'stares...', -4, pop(t, C.stares, .3), '#fff') : '') + (t > C.nothing ? stamp(t, C.nothing - .05, 'NOTHING.', 540, 900, 120, PURPLE) : '') };
};
// Open! Hi! Stare. Close. Twenty times a day (the door flaps open and shut). Nobody ever takes anything.
const twenty = (t, l) => { const flap = t > C.twenty && t < C.nobody - .2, n = flap ? Math.min(20, 2 + Math.floor(prog(t, C.twenty, C.day1) * 18)) : t < C.twenty ? 1 : 20;
  const o = flap ? (Math.sin(t * 22) > 0 ? 1 : 0) : t < C.close ? smooth(prog(t, C.open - .1, C.open + .15)) : t < C.twenty ? 1 - smooth(prog(t, C.close, C.close + .2)) : 1, [dx, dy] = shake(t, [C.open, C.close, C.twenty], 22);
  const world = o > 0 ? inside() + at(540, 380, 1, 0, bulb({ mood: t > C.nobody ? 'neutral' : 'happy', t })) + T(540, 2380, 2.4, { mood: t > C.nobody ? 'neutral' : 'doubtful', pose: t > C.nobody ? 'shrug' : 'think' }, t) + door(o) : dark() + at(540, 380, 1, 0, bulb({ eyesOnly: true, t }));
  return { world: cam(world, 1.02 + punch(t, [C.open, C.close], .06), 540, 900, dx, dy),
    over: [[C.open, 'OPEN!', 800, -5, YEL, C.hi1], [C.hi1, 'HI!', 800, 5, YEL, C.stare0], [C.stare0, 'STARE.', 800, -3, '#fff', C.close], [C.close, 'CLOSE.', 800, 4, '#fff', C.twenty]].map(([w, s, y, r, c, end]) => t > w && t < end ? at(540, y, pop(t, w, .2), r, word(0, 0, 140, s, c, 18)) : '').join('')
      + (t > C.twenty ? at(540, 680, pop(t, C.twenty, .25), -4, box(-300, -100, 600, 180, RED, 24) + word(0, 40, 120, `x${n} A DAY`, '#fff', 14)) : '')
      + (t > C.nobody ? label(540, 900, 'nobody takes anything', 3, pop(t, C.nobody, .3), YEL) : '') };
};
// And everyone wonders... does the light stay on when the door is closed? (a closed fridge in the kitchen)
const wonder = (t, l) => { const q = pop(t, C.does, .3), [dx, dy] = shake(t, [C.closed], 18);
  const world = `<rect x="-400" y="-400" width="1880" height="2720" fill="#FFF4D6"/>` + `<rect x="-400" y="1600" width="1880" height="900" fill="#D9B98A"/>` + path('M-400 1600 H1480')
    + box(240, 300, 600, 1320, '#E6ECF1', 40, 10) + path('M240 760 H840', 'none', 8) + box(760, 420, 30, 240, '#AEB8C1', 14, 6) + box(760, 860, 30, 340, '#AEB8C1', 14, 6)
    + at(540, 1000, q * (1 + Math.sin(t * 5) * .04), 0, word(0, 90, 420, '?', YEL, 24)) + T(880, 1840, 1.2, { mood: 'doubtful', pose: 'think' }, t);
  return { world: cam(world, 1 + t * .01, 540, 1000, dx, dy), over: t > C.wonders - .1 ? label(540, 200, 'does it stay ON?', -3, pop(t, C.does, .3), '#fff', 60) : '' };
};
// Nope. Just you. In the dark. Waiting.
const nope = (t, l) => { const [dx, dy] = shake(t, [C.nope], 30), small = lerp(1, .7, smooth(prog(t, C.dark1, C.waiting + .5)));
  return { world: cam(dark() + at(540, 900, 1.6 * small, 0, bulb({ eyesOnly: true, mood: t > C.just ? 'sad' : 'neutral', t })), 1 + punch(t, [C.nope], .1), 540, 900, dx, dy),
    over: stamp(t, C.nope - .05, 'NOPE.', 540, 360, 140, RED) + (t > C.just ? label(540, 1180, 'just you', -3, pop(t, C.just, .3), '#fff') : '') + (t > C.waiting ? at(540, 1340, pop(t, C.waiting, .3), 4, hand(0, 0, 70, 'waiting...', '#fff')) : '') };
};
const wait = (t, l) => { const z = lerp(1.2, 3, smooth(prog(t, C.wait - .1, C.what1 - .05)));
  return { world: cam(burst(540, 1000, t, '#2C6E9E', '#3880B3') + at(540, 950, .9, 0, bulb({ mood: 'neutral', on: .6, t })), z, 540, 950), over: shout(t, C.wait, 'WAIT...', 540, 420, 150, '#fff', -4, 2) }; };

const SHORT = {
  duration: 32.4, music: 'the-tightrope', captionY: 1500,
  gain: { whoosh: .3, fridge: .6, lamp: .6 },
  init() {
    const c = (w, n = 0) => cue(w, n);
    Object.assign(C, { what: c('what'), were: c('were'), fridge: c('fridge'), light0: c('light'), your: c('your'), dark0: c('dark'), opens: c('opens'), hi0: c('hi'), hello: c('hello'), welcome: c('welcome'),
      someone: c('someone'), stares: c('stares'), closes: c('closes'), door1: c('door', 1), nothing: c('nothing'), open: c('open'), hi1: c('hi', 1), stare0: c('stare'), close: c('close'), twenty: c('twenty'), day1: c('day'),
      nobody: c('nobody'), and: c('and', 1), wonders: c('wonders'), does: c('does'), closed: c('closed'), nope: c('nope'), just: c('just'), dark1: c('dark', 1), waiting: c('waiting'), wait: c('wait'), what1: c('what', 1) });
  },
  shots: () => [[0, hook], [C.your - .2, opens], [C.someone - .2, stare], [C.open - .2, twenty], [C.and - .2, wonder], [C.nope - .15, nope, 'cut'], [C.wait - .15, wait, 'cut'], [C.what1 - .05, (t, l) => hook(t, l, C.what1 - C.what), 'cut']],
  sfx: () => [['pop', 0], ['lamp', C.light0 - .05], ['whoosh', C.your - .25], ['fridge', C.opens - .1], ['lamp', C.opens], ['pop', C.hi0], ['pop', C.hello], ['pop', C.welcome], ['fridge', C.closes], ['pop', C.nothing],
    ['fridge', C.open - .1], ['pop', C.hi1], ['pop', C.stare0], ['fridge', C.close], ['pop', C.twenty], ['pop', C.nobody], ['whoosh', C.and - .25], ['pop', C.does], ['pop', C.nope], ['pop', C.waiting], ['pop', C.wait], ['lamp', C.light0 + C.what1 - C.what - .05]],
  captions: t => t > C.your - .3 && t < C.wait - .1,
};
