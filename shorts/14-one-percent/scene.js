// Short 14, "1% battery". About 25 s. Toast is the hero, not the narrator: it opens inside the problem, no "What if you were born...".
// The new phone is at 1% too, so the last frame leads back to the first. Engine: engine/short.js. Cue times come from words.js.
const RED = '#E5483D', YEL = '#FFD34D', BLUE = '#4AA8E0', GREEN = '#57B85C', WOOD = '#D9B98A', WALL = '#FFE9BF', STEEL = '#C9D1DA', C = {};

// ---------- props ----------
// A phone centred on (0, 0), 260 x 500. `screen` is drawn inside it.
const phone = (screen, scr = '#fff', body = '#2B2F36') => box(-130, -250, 260, 500, body, 46) + box(-108, -212, 216, 424, scr, 24, 5) + path('M-30 -232 H30', 'none', 6).replace(K, '#6B7280') + screen;
const low = t => box(-74, -120, 136, 80, '#fff', 14, 9) + box(62, -96, 16, 32, K, 4, 0) + ((t * 2.5 % 1) < .6 ? box(-62, -108, 22, 56, RED, 5, 0) : '') + word(0, 100, 132, '1%', RED, 12);
const lowPhone = t => phone(low(t), '#FFE3DF');
const label = (x, y, s, size = 48, rot = -4, c = '#fff') => at(x, y, 1, rot, box(-s.length * size * .32 - 26, -size, s.length * size * .64 + 52, size * 1.6, c, 16) + hand(0, size * .26, size, s));
const room = (wall = WALL, floor = WOOD) => `<rect x="-400" y="-400" width="1880" height="2720" fill="${wall}"/><rect x="-400" y="1390" width="1880" height="1000" fill="${floor}"/>` + path('M-400 1390 H1480');
const sweat = (t, x, y, s = 1) => many(3, i => { const p = (t * 1.5 + i * .33) % 1; return fade(at(x + i * 34 * s, y + p * 150 * s, s, 0, path('M0 -20 q-18 28 0 38 q18 -10 0 -38 Z', '#8FD3FF', 5)), 1 - p); });
// Toast with one hand on an item. (hx, hy) is the hand in Toast's own 300 x 400 space; the item is drawn over it.
const spot = (x, y, s, hx, hy) => [x + (hx - 150) * s, y + (hy - 400) * s];
const holding = (t, x, y, s, o, hx, hy, item, k = 1, rot = 0) => { const [px, py] = spot(x, y, s, hx, hy);
  return T(x, y, s, { armPath: `M78 205 Q52 235 54 276 M222 205 Q262 250 ${hx} ${hy}`, ...o }, t) + at(px, py, k, rot, item); };
const legs = (t, v = 3) => { const a = Math.sin(t * v * Math.PI) * 34; return `M134 284 L${134 - a} 396 h18 M168 284 L${168 + a} 396 h18`; };
// The charger: a white plug with two prongs, and the cable hanging from it.
const charger = t => path(`M0 60 C${bob(t, 1, 30)} 200 120 220 70 330 S-80 420 ${bob(t, 1, 40)} 480`, 'none', 26) + path(`M0 60 C${bob(t, 1, 30)} 200 120 220 70 330 S-80 420 ${bob(t, 1, 40)} 480`, 'none', 12).replace(K, '#fff') + box(-34, -104, 16, 50, '#AEB6C0', 4, 6) + box(18, -104, 16, 50, '#AEB6C0', 4, 6) + box(-60, -60, 120, 126, '#fff', 26) + path('M-10 -30 L-26 6 H6 L-4 36', 'none', 8).replace(K, GREEN);
const outlet = box(-150, -190, 300, 380, '#fff', 36, 9) + box(-70, -60, 24, 90, K, 6, 0) + box(46, -60, 24, 90, K, 6, 0) + path('M-24 96 a24 24 0 0 1 48 0 Z', K);
// The toaster, the villain: hot slots, a lever and narrow glowing eyes. look: pupils -1..1, lever 0 up, 1 down
const toaster = (t, { look = 0, lever = 0, heat = 1 } = {}) => {
  const glow = `rgb(255 ${Math.round(110 + Math.sin(t * 9) * 35)} 40)`, steam = many(4, i => { const p = (t * .7 + i * .25) % 1; return fade(path(`M${-150 + i * 100} ${-250 - p * 230} q-34 -40 0 -80 q34 -40 0 -80`, 'none', 14).replace(K, '#fff'), (1 - p) * .65 * heat); });
  const eye = s => `<g transform="translate(${s * 112} -40)"><circle r="62" fill="${YEL}" ${S(8)}/><circle cx="${look * 26}" cy="12" r="20" fill="${K}"/><path d="M${-s * 92} -14 L${s * 80} -74 L${s * 92} -120 L${-s * 92} -100 Z" fill="${STEEL}"/>${path(`M${-s * 84} -6 L${s * 78} -62`, 'none', 20)}</g>`;
  return steam + box(-210, -212, 420, 60, '#555C66', 20) + box(-170, -198, 150, 26, glow, 12, 5) + box(20, -198, 150, 26, glow, 12, 5) + box(-290, -170, 580, 380, STEEL, 80, 9) + box(290, -110, 26, 200, '#555C66', 10, 6) + box(280, -110 + lever * 130, 96, 48, RED, 18) + box(-220, 208, 90, 40, K, 12, 0) + box(130, 208, 90, 40, K, 12, 0)
    + eye(-1) + eye(1) + path('M-120 120 L-80 84 L-40 120 L0 84 L40 120 L80 84 L120 120', 'none', 12) + path('M-246 -80 V90', 'none', 14).replace(K, '#fff');
};
// The stake, always on screen: the battery.
const hud = (t, hits = []) => { const [dx, dy] = shake(t, hits, 30), b = (t * 2.5 % 1) < .6; return at(540 + dx, 180 + dy, 1 + punch(t, hits, .35), 0, box(-150, -58, 280, 116, '#fff', 28, 9) + box(130, -24, 22, 48, K, 8, 0) + (b ? box(-134, -42, 34, 84, RED, 10, 0) : '') + word(18, 30, 84, '1%', RED, 0)); };
const no = (t, at0) => t > at0 ? at(540, 560, lerp(2, 1, Math.min(1, pop(t, at0, .16))), -8, box(-200, -130, 400, 240, RED, 34, 12) + word(0, 62, 190, 'NO', '#fff', 0)) : '';

// ---------- shots ----------
// Frame 0 already shows the whole problem: the 1% screen and Toast's face.
function hook(t) {
  const [dx, dy] = shake(t, [0, C.one], 26), big = pop(t, C.one, .25);
  return { world: cam(burst(540, 900, t * .6, '#F26B5E', '#E5483D') + holding(t, 350, 1640, 2.35, { mood: 'shocked', blink: false }, 300, 190, lowPhone(t), 1.35 + big * .22 + bob(t, 1, .02), 6) + sweat(t, 60, 900, 1.2), 1 + t * .02 + punch(t, [0, C.one], .12), 600, 1000, dx, dy),
    over: at(540, 340, 1 + punch(t, [C.move], .25), -4, word(0, -40, 150, 'NOBODY', '#fff', 22) + word(0, 110, 190, 'MOVE!', YEL, 24)) };
}
function sneak(t, l) {
  const x = 220 + l * 130, step = Math.abs(Math.sin(l * 2.2 * Math.PI)) * 16;
  return { world: cam(room('#CFE0F5', '#B79BD1') + box(700, 420, 260, 330, '#24345E', 14) + dot(860, 520, 44, '#FFF1B8') + path('M830 420 V750 M700 585 H960', 'none', 6)
    + holding(t, x, 1420 - step, 2.1, { mood: 'doubtful', legPath: legs(l, 2.2) }, 292, 170, lowPhone(t), .62, 8) + sweat(t, x - 260, 760), 1.02 + l * .03, 540, 1000),
    over: hud(t) + stamp(t, C.find, 'FIND CHARGER', 540, 400, 92, BLUE) };
}
// Toast's mom is a whole loaf.
const mom = path('M-92 30 V-30 Q-120 -90 -60 -96 Q-30 -120 0 -100 Q30 -120 60 -96 Q120 -90 92 -30 V30 Q92 44 76 44 H-76 Q-92 44 -92 30 Z', '#E0A458', 6) + path('M-40 -84 L-56 -56 M6 -88 L-10 -60 M52 -84 L36 -56', 'none', 6) + `<circle cx="-28" cy="-16" r="8" fill="${K}"/><circle cx="28" cy="-16" r="8" fill="${K}"/>` + path('M-18 8 Q0 26 18 8', 'none', 6);
function momCall(t, l) {
  const buzz = Math.sin(t * 70) * 9, ring = many(3, i => { const p = (t * 1.6 + i / 3) % 1; return `<circle cx="540" cy="900" r="${420 + p * 420}" fill="none" stroke="#fff" stroke-width="16" opacity="${(1 - p) * .8}"/>`; });
  if (t < C.not - .08) return { world: `<rect x="-400" y="-400" width="1880" height="2720" fill="${GREEN}"/>` + ring + at(540 + buzz, 900, 2.05 * pop(l + .12, 0, .2), buzz * .3, phone(at(0, -70, .86, 0, mom) + word(0, 48, 72, 'MOM', '#fff', 10) + hand(0, 94, 27, 'incoming call', '#fff') + dot(-54, 156, 34, RED, 5) + dot(54, 156, 34, GREEN, 5) + path('M-68 148 Q-54 134 -40 148 M40 148 Q54 162 68 148', 'none', 8).replace(K, '#fff'), '#34506E')), over: hud(t, [C.moms, C.calling]) };
  const [dx, dy] = shake(t, [C.not, C.now, C.mom], 26);
  return { world: cam(burst(540, 900, t, '#F9A23B', '#F28C28') + holding(t, 400, 1640, 2.5, { mood: 'angry', blink: false }, 298, 180, at(buzz, 0, 1, 0, phone(at(0, -70, .86, 0, mom) + word(0, 48, 72, 'MOM', '#fff', 10) + dot(-54, 156, 34, RED, 5) + dot(54, 156, 34, GREEN, 5), '#34506E')), .95, 12), 1.04 + punch(t, [C.not, C.mom], .12), 450, 950, dx, dy), over: hud(t) + stamp(t, C.mom, 'NOT NOW!', 540, 440, 130) };
}
function update(t, l) {
  const [dx, dy] = shake(t, [C.upd, C.now2], 24), a = t * 5, spin = path(`M${Math.cos(a) * 54} ${-90 + Math.sin(a) * 54} A54 54 0 1 1 ${Math.cos(a + 5) * 54} ${-90 + Math.sin(a + 5) * 54}`, 'none', 14).replace(K, BLUE);
  return { world: cam(`<rect x="-400" y="-400" width="1880" height="2720" fill="#B9DDF2"/><rect x="-400" y="1390" width="1880" height="1000" fill="#7FB4D6"/>` + path('M-400 1390 H1480') + at(350, 880, 1.75, -5, phone(spin + hand(0, 26, 36, 'Updating...') + box(-84, 62, 168, 34, '#fff', 14, 5) + box(-80, 66, 8 + prog(l, 0, 1.7) * 14, 26, BLUE, 8, 0) + hand(0, 142, 25, '47 hours left')))
    + T(830, 1440, 1.75, { mood: 'shocked', pose: 'alarm', blink: false }, t) + sweat(t, 940, 760), 1.02 + punch(t, [C.upd, C.now2], .14), 540, 900, dx, dy), over: hud(t, [C.upd]) };
}
// Three hard cuts, one joke each.
function couch(t, l) {
  const kick = Math.sin(t * 30) * 26, [dx, dy] = shake(t, [C.no0], 24), cushion = i => at(300 + i * 480, 560 - Math.sin(prog(l, 0, .9) * Math.PI) * 190 + i * 60, 1, l * 400 * (i ? 1 : -1), box(-130, -90, 260, 180, YEL, 40));
  return { world: cam(room('#F9D9C8', '#B98B6B') + box(90, 820, 900, 420, RED, 80, 9) + cushion(0) + cushion(1)
    + `<g transform="rotate(180 540 900)">${T(540, 1170, 1.75, { mood: 'shocked', legPath: `M128 284 L${128 + kick} 398 h-18 M172 284 L${172 - kick} 398 h18` }, 0)}</g>` + box(40, 960, 160, 400, '#C93C32', 60, 9) + box(880, 960, 160, 400, '#C93C32', 60, 9) + box(170, 1090, 740, 240, '#C93C32', 40, 9) + path('M540 1096 V1320'), 1.04, 540, 1000, dx, dy), over: hud(t) + no(t, C.no0) };
}
function drawer(t, l) {
  const o = outBack(prog(l, 0, .3)), [dx, dy] = shake(t, [C.no1], 24), junk = (x, y, c, r) => at(x, y - Math.sin(prog(l, .1, .9) * Math.PI) * 270, 1, r + l * 300, c);
  return { world: cam(room('#D5EBD3', '#A9825C') + T(540, 1190, 1.8, { mood: 'doubtful', pose: 'alarm' }, t) + junk(260, 800, box(-44, -60, 88, 120, '#9AA6C2', 14), 20) + junk(540, 620, path('M-60 0 Q-30 -60 0 0 T60 0', 'none', 18).replace(K, '#fff') + path('M-60 0 Q-30 -60 0 0 T60 0', 'none', 6), 0) + junk(820, 800, box(-26, -60, 52, 120, YEL, 8) + box(-14, -78, 28, 20, K, 4, 0), -20)
    + box(150, 960, 780, 420, '#B67B4B', 18, 9) + box(150 - 30 * o, 960 + 60 * o, 780 + 60 * o, 230, '#CF945F', 18, 9) + dot(540, 1076 + 60 * o, 28, YEL) , 1.04, 540, 1000, dx, dy), over: hud(t) + no(t, C.no1) };
}
function fridge(t, l) {
  const why = t > C.why, [dx, dy] = shake(t, [C.fridge], 16);
  const z = why ? lerp(1.02, 1.26, smooth(prog(t, C.why, C.why + .9))) : 1.02;
  return { world: cam(room('#BFE3E0', '#8FB8B4') + box(80, 380, 500, 1040, '#EAF3F7', 40, 9) + box(120, 420, 420, 960, '#FFF8DC', 20) + path('M120 700 H540 M120 980 H540') + box(160, 600, 150, 94, YEL, 10) + hand(235, 662, 34, 'butter') + box(370, 560, 110, 134, '#B93A5B', 18) + box(362, 540, 126, 34, '#fff', 8) + hand(425, 645, 38, 'jam', '#fff')
    + dot(240, 920, 52, '#8BC34A') + box(350, 800, 100, 174, '#fff', 12) + hand(400, 900, 34, 'milk') + box(170, 1200, 320, 174, '#CFE9F7', 16) + box(580, 380, 110, 1040, '#D5E3EA', 30, 9) + path('M640 800 V960', 'none', 16)
    + T(800, 1450, 1.95, why ? { mood: 'doubtful', pose: 'shrug' } : { mood: 'shocked', pose: 'alarm' }, t) + (why ? at(800, 640, pop(t, C.why, .25), 10, word(0, 0, 170, '?', YEL, 18)) : ''), z, 760, 1050, dx, dy), over: hud(t) };
}
function found(t) {
  const [dx, dy] = shake(t, [C.ch1, C.yes], 18), hop = Math.abs(Math.sin((t - C.ch1) * 8)) * 60;
  return { world: cam(burst(540, 900, t * 2, '#8ED081', GREEN) + holding(t, 440, 1500 - hop, 2.3, { mood: 'happy', armPath: 'M78 205 Q36 215 32 120 M222 205 Q284 190 292 110' }, 292, 110, charger(t), 1.25, 8) + confetti(t, C.yes - .05), 1.03 + punch(t, [C.ch1, C.yes], .14), 540, 950, dx, dy), over: hud(t) + stamp(t, C.yes, 'YES!', 430, 420, 170, BLUE) };
}
function march(t, l) {
  const x = 230 + l * 190, step = Math.abs(Math.sin(l * 4 * Math.PI)) * 26;
  return { world: cam(room() + box(120, 480, 230, 280, '#fff', 8) + path('M140 740 L210 600 L270 680 L300 640 L334 740 Z', GREEN, 5)
    + holding(t, x, 1430 - step, 1.95, { mood: 'happy', legPath: legs(l, 4) }, 296, 180, charger(t), .85, 0) + path(`M${880 + bob(t, 2, 16)} 620 h110 m-44 -44 l44 44 l-44 44`, 'none', 22).replace(K, RED) + label(880, 530, 'outlet', 52, 4), 1.02, 540, 1000), over: hud(t) };
}
function taken(t, l) {
  if (t < C.its - .1) return { world: cam(burst(540, 900, t * .4, '#8D7BD8', '#7B6CF6') + T(540, 2050, 3.9, { mood: 'shocked', blink: false }, t), 1 + smooth(prog(l, 0, .9)) * .16, 540, 1150), over: hud(t) };
  const d = t - C.its, [dx, dy] = shake(t, [C.taken], 20), cord = 'M540 900 C560 1140 760 1180 900 1120 S1120 1020 1260 1060';
  return { world: cam(`<rect x="-400" y="-400" width="1880" height="2720" fill="${WALL}"/><rect x="-400" y="1500" width="1880" height="900" fill="${WOOD}"/>` + path('M-400 1500 H1480') + at(540, 900, 1.5, 0, outlet) + path(cord, 'none', 44) + path(cord, 'none', 26).replace(K, '#555C66') + box(430, 770, 220, 220, '#2B2F36', 50, 9), 1.06 + punch(t, [C.taken], .16), 540, 900, dx - smooth(prog(d, .55, 1.1)) * 260, dy), over: hud(t) + stamp(t, C.taken, 'TAKEN', 540, 420, 150) };
}
const dark = t => burst(540, 820, t * .3, '#7A3A63', '#642C50') + `<rect x="-400" y="1390" width="1880" height="1000" fill="#9A5A7E"/>` + path('M-400 1390 H1480');
function reveal(t, l) {
  const p = smooth(prog(l, 0, .9)), [dx, dy] = shake(t, [C.toaster, C.toaster + .3], 34);
  return { world: cam(dark(t) + at(540, 960 + (1 - p) * 520, 1.45, 0, toaster(t)) + T(540, 1640, .8, { mood: 'shocked', pose: 'alarm', blink: false }, t), 1.02 + p * .06 + punch(t, [C.toaster], .12), 540, 1000, dx, dy), over: at(540, 330, pop(t, C.toaster, .25), -4, word(0, -130, 110, 'BY A', '#fff', 20) + word(0, 20, 180, 'TOASTER', YEL, 24)) };
}
function buddy(t, l) {
  const clack = C.buddy + .45, down = t > clack ? 1 : 0, [dx, dy] = shake(t, [clack], 30), w = Math.sin(t * 14) * 22;
  return { world: cam(dark(t) + at(360, 1000, 1.05, 0, toaster(t, { look: .9, lever: down })) + T(860, 1440, 1.5, { mood: t > clack ? 'shocked' : 'doubtful', blink: false, armPath: `M78 205 Q36 200 ${30 + w} 120 M222 205 Q248 235 246 276` }, t) + sweat(t, 960, 900) + shout(t, clack, 'CLACK!', 420, 640, 120, YEL, -8, .6), 1.04 + punch(t, [clack], .12), 560, 1050, dx, dy), over: hud(t) };
}
function leave(t) {
  const r = prog(t, C.ill - .05, C.ill + .6), run = t > C.ill - .05, x = lerp(660, 1500, r * r), puff = run ? many(5, i => fade(dot(lerp(560, 800, i / 4), 1400 - i % 2 * 40, 40 + r * 60 + i * 6, '#fff', 6), 1 - r)) : '';
  const drop = clamp((t - C.ill) / .35), phoneY = lerp(1000, 1400, drop * drop);
  return { world: cam(dark(t) + at(250, 1010, .85, 0, toaster(t, { look: lerp(.4, 1, r) })) + T(x, 1440, 1.7, run ? { mood: 'happy', legPath: legs(t, 9), rot: 12 } : { mood: 'neutral', pose: 'shrug' }, t) + puff + (run ? at(700, phoneY, .5, lerp(0, 84, drop), lowPhone(t)) : ''), 1.03 + punch(t, [C.you], .08), 560, 1050), over: hud(t) };
}
// The new phone. It is at 1% too, and the last frame is nearly the first one again.
function newPhone(t, l) {
  const bad = t > C.bad, [dx, dy] = shake(t, [C.bad], 30), shine = many(8, i => { const a = i * .785 + t; return `<path d="M${Math.cos(a) * 190} ${Math.sin(a) * 290} L${Math.cos(a) * 250} ${Math.sin(a) * 360}" stroke="#fff" stroke-width="16" stroke-linecap="round"/>`; });
  return { world: cam((bad ? burst(540, 900, t * .6, '#F26B5E', '#E5483D') : burst(540, 900, t, '#8CCBEE', BLUE)) + holding(t, 350, 1640, 2.35, { mood: bad ? 'shocked' : 'happy', blink: false }, 300, 190, (bad ? '' : shine) + (bad ? lowPhone(t) : phone(word(0, 20, 72, 'NEW', BLUE, 10), '#fff')), 1.35, 6), 1.02 + punch(t, [C.newp, C.bad], .12), 600, 1000, dx, dy), over: bad ? '' : stamp(t, C.newp, 'NEW PHONE!', 540, 340, 130, GREEN) };
}

const SHORT = {
  duration: 25.3, music: 'the-tightrope', captionY: 1570,
  gain: { whoosh: .3, party: .4, buzz: .22, beep: 1.6, sting: .8, toaster: .7, fridge: 1.4, drawer: .9, off: .4 },
  init() {
    const c = (w, n = 0) => cue(w, n);
    Object.assign(C, { move: c('move'), one: c('one'), okay: c('okay'), find: c('find'), moms: c("mom's"), calling: c('calling'), not: c('not'), now: c('now'), mom: c('mom'), an: c('an'), upd: c('update'), now2: c('now', 1), couch: c('couch'), no0: c('no'), drawer: c('drawer'), no1: c('no', 1), fridge: c('fridge'), why: c('why'),
      ch1: c('charger', 1), yes: c('yes'), now3: c('now', 2), oh: c('oh'), its: c("it's"), taken: c('taken'), by: c('by'), toaster: c('toaster'), hey: c('hey'), buddy: c('buddy'), you: c('you'), ill: c("i'll"), newp: 23.72, bad: 24.5 });
  },
  shots: () => [[0, hook], [C.okay - .2, sneak], [C.moms - .15, momCall], [C.an - .12, update], [C.couch - .1, couch, 'cut'], [C.drawer - .08, drawer, 'cut'], [C.fridge - .08, fridge, 'cut'], [C.ch1 - .08, found, 'cut'], [C.now3 - .15, march], [C.oh - .12, taken, 'cut'], [C.by - .08, reveal, 'cut'], [C.hey - .15, buddy, 'cut'], [C.you - .1, leave, 'cut'], [C.newp - .05, newPhone]],
  sfx: () => [['beep', .02], ['pop', C.one], ['whoosh', C.okay - .25], ['pop', C.find], ['buzz', C.moms - .15], ['pop', C.mom], ['whoosh', C.an - .17], ['off', C.upd + .1], ['pop', C.couch - .08], ['pop', C.no0], ['drawer', C.drawer - .1], ['pop', C.no1], ['fridge', C.fridge - .1], ['party', C.yes], ['whoosh', C.now3 - .2], ['pop', C.taken], ['sting', C.by - .02], ['toaster', C.buddy + .42], ['whoosh', C.ill], ['party', C.newp], ['beep', C.bad]],
  captions: t => t > C.okay - .1 && t < C.newp - .05 && !(t > C.by - .1 && t < C.hey - .15),
};
