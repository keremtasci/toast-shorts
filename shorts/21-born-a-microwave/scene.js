// Short 21, "What if you were born a microwave?" About 32 s. The joke: everyone opens the door at 0:01, so it never gets to beep.
// Payoff: someone forgets their soup, and it finally beeps three times. The last line is the first, so it loops.
const RED = '#E5483D', BLUE = '#4AA8E0', YEL = '#FFD34D', GREEN = '#57B85C', PURPLE = '#7B6CF6', ORANGE = '#F2994A', STEEL = '#D9DEE3', DARK = '#2F3A44';

function face(mood, y = 0) {
  const eyes = { neutral: `<circle cx="-46" cy="${y - 40}" r="14" fill="${K}"/><circle cx="46" cy="${y - 40}" r="14" fill="${K}"/>`,
    happy: path(`M-70 ${y - 34} Q-46 ${y - 64} -22 ${y - 34} M22 ${y - 34} Q46 ${y - 64} 70 ${y - 34}`, 'none', 8),
    wow: dot(-46, y - 44, 24, '#fff', 6) + dot(46, y - 44, 24, '#fff', 6) + `<circle cx="-42" cy="${y - 44}" r="11" fill="${K}"/><circle cx="50" cy="${y - 44}" r="11" fill="${K}"/>`,
    sad: `<circle cx="-46" cy="${y - 36}" r="13" fill="${K}"/><circle cx="46" cy="${y - 36}" r="13" fill="${K}"/>` + path(`M-78 ${y - 70} L-28 ${y - 82} M78 ${y - 70} L28 ${y - 82}`, 'none', 7),
    angry: `<circle cx="-46" cy="${y - 34}" r="13" fill="${K}"/><circle cx="46" cy="${y - 34}" r="13" fill="${K}"/>` + path(`M-78 ${y - 74} L-26 ${y - 56} M78 ${y - 74} L26 ${y - 56}`, 'none', 8) }[mood];
  const mouth = { happy: `<path d="M-34 ${y + 20} Q0 ${y + 70} 34 ${y + 20} Z" fill="${K}" ${S(6)}/>`, wow: `<ellipse cx="0" cy="${y + 40}" rx="16" ry="22" fill="${K}"/>`,
    sad: path(`M-30 ${y + 48} Q0 ${y + 24} 30 ${y + 48}`, 'none', 7), angry: path(`M-30 ${y + 40} L30 ${y + 40}`, 'none', 8) }[mood] ?? path(`M-26 ${y + 30} Q0 ${y + 48} 26 ${y + 30}`, 'none', 7);
  return eyes + mouth + `<circle cx="-82" cy="${y + 10}" r="14" fill="#F4A6B8"/><circle cx="82" cy="${y + 10}" r="14" fill="#F4A6B8"/>`;
}
// What sits on the turntable.
const ITEMS = {
  popcorn: box(-70, -60, 140, 120, '#fff', 8, 6) + box(-70, -60, 140, 120, 'none', 8, 6) + many(3, i => box(-60 + i * 44, -60, 24, 120, RED, 0, 0)) + many(5, i => dot(-56 + i * 28, -70 - (i % 2) * 16, 20, YEL, 5)),
  leftovers: path('M-100 -10 Q0 110 100 -10 Z', '#F2F2F2', 6) + path('M-80 -10 Q-40 -60 0 -20 Q40 -70 80 -10', ORANGE, 6),
  coffee: box(-55, -70, 110, 130, '#fff', 12, 6) + path('M55 -40 Q105 -20 55 20', 'none', 9) + box(-45, -60, 90, 20, '#7A4A2A', 4, 0),
  soup: path('M-110 -10 Q0 120 110 -10 Z', '#F7E9C8', 6) + box(-110, -22, 220, 24, '#E9B44C', 10, 6),
};
// The microwave ("you"). open 0..1 swings the door, disp is the clock text, item what is inside, glow for the big beep.
function mw({ mood = 'neutral', open = 0, disp = '', item = null, glow = 0, on = false } = {}) {
  const rays = glow > 0 ? many(10, i => { const a = i * Math.PI / 5; return `<path d="M${Math.cos(a) * 380} ${Math.sin(a) * 300} L${Math.cos(a) * 480} ${Math.sin(a) * 390}" stroke="${YEL}" stroke-width="20" stroke-linecap="round" opacity="${glow}"/>`; }) : '';
  const cavity = box(-270, -170, 380, 320, on ? '#FFE9A8' : '#4B5560', 14, 7) + (item ? at(-80, 90, 1, 0, ITEMS[item]) : '') + `<ellipse cx="-80" cy="120" rx="150" ry="22" fill="#B0B8C0" ${S(5)}/>`;
  const door = box(-290, -190, 420, 360, STEEL, 20, 8) + box(-250, -150, 340, 280, on ? 'rgba(255,233,168,.2)' : 'rgba(60,70,80,.3)', 12, 6) + at(-80, -10, .78, 0, face(mood)) + box(100, -120, 18, 220, '#9AA3AB', 8, 5);
  return rays + box(-330, -220, 660, 440, '#C4CBD2', 34, 9) + cavity
    + `<g transform="translate(-290 0) scale(${Math.max(.08, 1 - open * .92)} 1) translate(290 0)">${door}</g>`
    + box(160, -180, 140, 70, '#1B2A22', 10, 6) + `<text x="230" y="-128" font-size="48" font-family="Consolas" font-weight="700" fill="#5DFF8A" text-anchor="middle">${disp}</text>`
    + many(6, i => box(170 + (i % 2) * 66, -80 + Math.floor(i / 2) * 60, 52, 42, '#E7EBEF', 8, 5)) + box(170, 110, 118, 60, GREEN, 10, 6) + box(-280, 220, 80, 30, DARK, 6, 5) + box(200, 220, 80, 30, DARK, 6, 5);
}
const label = (x, y, s, rot = -4, p = 1, c = '#fff', size = 48) => at(x, y, p, rot, box(-s.length * size * .44 - 30, -size + 2, s.length * size * .88 + 60, size * 1.75, c, 16) + hand(0, size * .33, size, s));
const kitchen = (c = '#FFF4D6') => `<rect x="-400" y="-400" width="1880" height="2720" fill="${c}"/>` + many(9, i => `<rect x="${-400 + i * 240}" y="-400" width="120" height="2720" fill="#fff" opacity=".25"/>`)
  + `<rect x="-400" y="1240" width="1880" height="1200" fill="#D9B98A"/>` + path('M-400 1240 H1480') + box(-400, 1180, 1880, 70, '#EFEFEF', 0, 8);
const clock = sec => `0:0${Math.max(0, Math.min(9, sec))}`;

// ---------- shots ----------
const C = {};
const hook = (t, l, offset = 0) => { const u = t - offset, words = [['WHAT IF YOU', 360, 112, '#fff', C.what], ['WERE BORN', 490, 112, '#fff', C.were], ['A MICROWAVE?', 650, 132, YEL, C.micro]];
  const zin = outBack(prog(u, 0, .45)), [dx, dy] = shake(u, [C.micro], 30), wow = u > C.micro;
  return { world: cam(burst(540, 1150, u, '#3E7CB1', '#4F8FC6') + at(540, 1140, lerp(1.9, 1.15, zin), lerp(-14, 0, zin) + Math.sin(u * 3) * 3, mw({ mood: wow ? 'wow' : 'happy', disp: '0:30', on: true, item: 'popcorn' })), 1 + u * .03, 540, 1000, dx, dy),
    over: words.map(([s, y, z, c, w]) => at(540, y, pop(u, w, .22), 0, word(0, 0, z, s, c))).join('') + T(880, 1840, 1.1, { mood: wow ? 'shocked' : 'happy', pose: wow ? 'alarm' : 'point', rot: -4 }, t) };
};
// One job: count down and beep. Three, two, one... click, the door opens at 0:01.
const job = (t, l) => { const n = t < C.three ? 3 : t < C.two ? 3 : t < C.one1 ? 2 : 1, clicked = t > C.click0, open = smooth(prog(t, C.click0 - .05, C.click0 + .15)), [dx, dy] = shake(t, [C.job, C.click0], 22);
  const disp = t < C.three ? '0:03' : clock(n);
  return { world: cam(kitchen() + at(540, 960, 1.25, 0, mw({ mood: clicked ? 'sad' : t > C.three ? 'wow' : 'happy', open, disp, item: 'leftovers', on: !clicked })), 1.02 + punch(t, [C.job, C.three, C.two, C.one1, C.click0], .05), 540, 960, dx, dy),
    over: (t < C.three ? stamp(t, C.one0 - .05, 'ONE JOB', 540, 320, 110, RED) : '') + (t > C.count && t < C.three ? label(540, 540, 'count down... and BEEP', -3, pop(t, C.count, .3), YEL) : '')
      + [[C.three, '3'], [C.two, '2'], [C.one1, '1']].map(([w, s]) => t > w && t < w + .7 && !clicked ? at(540, 400, pop(t, w, .2), 0, word(0, 0, 220, s, YEL, 20)) : '').join('')
      + shout(t, C.click0, 'CLICK.', 540, 330, 150, '#fff', -5, 1.2)
      + (t > C.opens - .1 ? label(540, 540, 'opened at 0:01', 3, pop(t, C.opens - .1, .3), '#fff') : '')
      + T(870, 1850, .85, { mood: clicked ? 'sad' : 'happy', pose: clicked ? 'shrug' : 'point' }, t) };
};
// Every. Single. Time.
const every = (t, l) => { const [dx, dy] = shake(t, [C.every, C.single, C.time], 24);
  return { world: cam(burst(540, 1000, t, '#C64A3E', '#D85B4E') + at(540, 1150, 1.1, Math.sin(t * 30) * (t > C.time ? 1.5 : 0), mw({ mood: 'angry', open: 1, disp: '0:01' })), 1 + punch(t, [C.every, C.single, C.time], .07), 540, 1100, dx, dy),
    over: [[C.every, 'EVERY.', 320], [C.single, 'SINGLE.', 470], [C.time, 'TIME.', 620]].map(([w, s, y]) => at(540, y, pop(t, w, .2), 0, word(0, 0, 140, s, '#fff', 18))).join('') };
};
// Popcorn? Click. Leftovers? Click. Coffee? Click.
const foods = (t, l) => { const steps = [['popcorn', C.popcorn, C.click1], ['leftovers', C.left, C.click2], ['coffee', C.coffee, C.click3]], k = t < C.left - .1 ? 0 : t < C.coffee - .1 ? 1 : 2, [it, w, ck] = steps[k];
  const open = smooth(prog(t, ck - .05, ck + .12)), [dx, dy] = shake(t, [C.click1, C.click2, C.click3], 20);
  return { world: cam(kitchen('#FFEFE0') + at(540, 960, 1.25, 0, mw({ mood: t > ck ? 'sad' : 'neutral', open, disp: t > ck ? '0:01' : '0:02', item: it, on: t < ck })), 1.03 + punch(t, [C.popcorn, C.left, C.coffee], .06), 540, 960, dx, dy),
    over: label(540, 330, it.toUpperCase() + '?', k % 2 ? 4 : -4, pop(t, w - .05, .25), YEL, 70) + shout(t, ck, 'CLICK.', 540, 520, 130, '#fff', k % 2 ? -5 : 5, .9) };
};
// Your whole life, you just want to beep.
const dream = (t, l) => { const p = smooth(prog(t, C.want - .2, C.want + .4));
  const bubble = at(560, 520, p, 0, dot(0, 0, 220, '#fff', 8) + dot(-200, 210, 40, '#fff', 7) + dot(-250, 290, 22, '#fff', 6) + word(0, 30, 120, 'BEEP', GREEN, 14) + many(5, i => at(-150 + i * 75, -130 + (i % 2) * 30, .5 + bob(t, 1, .08, i), 0, `<path d="M0 30 C-60 -20 -20 -60 0 -25 C20 -60 60 -20 0 30Z" fill="${RED}" ${S(5)}/>`)));
  return { world: cam(kitchen('#E8EEFF') + at(380, 1260, 1, 0, mw({ mood: 'sad', open: 0, disp: '0:01' })), 1 + t * .01, 540, 1000), over: bubble + (t > C.whole ? label(540, 300, 'your whole life', -3, pop(t, C.whole, .3), '#fff') : '') };
};
// Then one day... someone forgets their soup. 0:00. BEEP! BEEP! BEEP! Best. Day. Ever.
const soup = (t, l) => { const done = t > C.beep2 - .05, n = Math.max(0, Math.ceil((C.beep2 - t) / ((C.beep2 - C.forgets) / 3))), [dx, dy] = shake(t, [C.beep2, C.beep3, C.beep4], 34), glow = done ? .6 + .4 * Math.sin(t * 20) : 0;
  const world = kitchen(t > C.beep2 ? '#FFF0A8' : '#F3EAFF') + at(540, 960, 1.3, done ? Math.sin(t * 40) * 2 : 0, mw({ mood: done ? 'happy' : 'wow', disp: t < C.forgets ? '0:03' : clock(Math.min(3, n)), item: 'soup', on: true, glow }));
  return { world: cam(world, 1.02 + punch(t, [C.beep2, C.beep3, C.beep4], .08), 540, 960, dx, dy) + (t > C.best ? confetti(t, C.best, 60) : ''),
    over: (t < C.forgets ? stamp(t, C.then - .05, 'ONE DAY...', 540, 320, 100, PURPLE) : '') + (t > C.forgets && t < C.beep2 ? label(540, 340, 'forgot their soup', -4, pop(t, C.forgets, .3), YEL) : '')
      + [[C.beep2, 300, -6], [C.beep3, 460, 5], [C.beep4, 620, -4]].map(([w, y, r]) => t > w && t < C.best ? at(540, y, pop(t, w, .18), r, word(0, 0, 150, 'BEEP!', GREEN, 18)) : '').join('')
      + [[C.best, 'BEST.', 320], [C.day, 'DAY.', 470], [C.ever, 'EVER.', 620]].map(([w, s, y]) => t > w ? at(540, y, pop(t, w, .2), 0, word(0, 0, 140, s, YEL, 18)) : '').join('')
      + (t > C.best ? T(200, 1840, 1, { mood: 'happy', pose: 'point', rot: 5 }, t) : '') };
};
const wait = (t, l) => { const z = lerp(1.2, 3, smooth(prog(t, C.wait - .1, C.what1 - .05)));
  return { world: cam(burst(540, 1000, t, '#3E7CB1', '#4F8FC6') + at(540, 950, .9, 0, mw({ mood: 'neutral', disp: '0:01' })), z, 540, 950), over: shout(t, C.wait, 'WAIT...', 540, 420, 150, '#fff', -4, 2) }; };

const SHORT = {
  duration: 32.2, music: 'silly-snickerdoodle', captionY: 1500,
  gain: { whoosh: .3, party: .45, beep: .7, ding: .6 },
  init() {
    const c = (w, n = 0) => cue(w, n);
    Object.assign(C, { what: c('what'), were: c('were'), micro: c('microwave'), you0: c('you', 1), one0: c('one'), job: c('job'), count: c('count'), three: c('three'), two: c('two'), one1: c('one', 1), click0: c('click'),
      opens: c('opens'), every: c('every'), single: c('single'), time: c('time'), popcorn: c('popcorn'), click1: c('click', 1), left: c('leftovers'), click2: c('click', 2), coffee: c('coffee'), click3: c('click', 3),
      your: c('your'), whole: c('whole'), want: c('want'), then: c('then'), forgets: c('forgets'), beep2: c('beep', 2), beep3: c('beep', 3), beep4: c('beep', 4), best: c('best'), day: c('day', 1), ever: c('ever'),
      wait: c('wait'), what1: c('what', 1) });
  },
  shots: () => [[0, hook], [C.you0 - .2, job], [C.every - .15, every], [C.popcorn - .2, foods], [C.your - .2, dream], [C.then - .2, soup], [C.wait - .15, wait, 'cut'], [C.what1 - .05, (t, l) => hook(t, l, C.what1 - C.what), 'cut']],
  sfx: () => [['pop', 0], ['pop', C.micro - .05], ['whoosh', C.you0 - .25], ['pop', C.job], ['ding', C.three], ['ding', C.two], ['ding', C.one1], ['pop', C.click0], ['whoosh', C.every - .2], ['pop', C.every], ['pop', C.single], ['pop', C.time],
    ['whoosh', C.popcorn - .25], ['pop', C.click1], ['pop', C.click2], ['pop', C.click3], ['whoosh', C.your - .25], ['pop', C.want], ['whoosh', C.then - .25], ['pop', C.forgets],
    ['beep', C.beep2], ['beep', C.beep3], ['beep', C.beep4], ['party', C.best], ['pop', C.wait], ['pop', C.micro + C.what1 - C.what - .05]],
  captions: t => t > C.you0 - .3 && t < C.wait - .1 && !(t > C.every - .15 && t < C.popcorn - .2) && !(t > C.beep2 - .05 && t < C.wait),
};
