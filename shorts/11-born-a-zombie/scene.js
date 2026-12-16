// Short 11, "What if you were born a zombie?" 30 s. Running joke: "Salad?" "Aaah!" "Gone." The last line is the first, so it loops.
// Engine: engine/short.js. Cue times come from words.js.
const GREEN = '#57B85C', LEAF = '#7CCB5B', LEAF2 = '#A7E07F', ZSKIN = '#9CCB86', PURPLE = '#7B6CF6', RED = '#E5483D', BLUE = '#4AA8E0', SKIN = '#F1C9A8', NIGHT = '#34406E', SHIRT = '#8A6BB8';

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
const room = (wall, floor) => `<rect x="-400" y="-400" width="1880" height="2720" fill="${wall}"/><rect x="-400" y="1380" width="1880" height="1000" fill="${floor}"/>` + path('M-400 1380 H1480');
const big = (t, at0, end, s, y = 340, size = 130, c = '#FFD34D', rot = -5) => t > at0 && t < end ? at(540, y, pop(t, at0, .22), rot, word(0, 0, size, s, c, 18)) : '';
const moon = (x, y, r = 90) => dot(x, y, r, '#FFF1B8') + dot(x - r * .3, y - r * .2, r * .16, '#EBD98F', 4) + dot(x + r * .35, y + r * .3, r * .22, '#EBD98F', 4);
const stars = (t) => many(22, i => `<circle cx="${(i * 311) % 1080}" cy="${(i * 173) % 900 + 40}" r="${4 + i % 3 * 2 + Math.sin(t * 3 + i) * 2}" fill="#fff" opacity=".8"/>`);
// A limb in any colour; a speech bubble; a front door (p: 0 closed, 1 open) with whoever stands inside.
const limb = (d, c, w = 56) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + 16}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const say = (t, at0, end, s, x, y, size = 80, c = '#fff', tail = -1) => t > at0 && t < end ? at(x, y, pop(t, at0, .22), -3, path(`M${tail * 60} 40 L${tail * 130} 150 L${tail * 10} 50 Z`, c) + box(-s.length * size * .3 - 40, -size * .95, s.length * size * .6 + 80, size * 1.6, c, 50) + `<path d="M${tail * 56} 44 L${tail * 14} 50" stroke="${c}" stroke-width="20"/>` + hand(0, size * .22, size, s)) : '';
const door = (p, c, inside, content = '') => box(-225, -410, 450, 790, '#6E4A2E', 10) + box(-180, -365, 360, 745, inside) + content + (p < 1 ? `<g transform="translate(-180 0) scale(${1 - p} 1)">${box(0, -365, 360, 745, c)}${box(50, -310, 260, 260, c, 14)}${box(50, 20, 260, 290, c, 14)}${dot(318, 0, 20, '#FFD34D')}</g>` : '') + box(-250, 372, 500, 40, '#B9BDC4', 8);
const heart = path('M0 30 Q-60 -20 -30 -50 Q-8 -66 0 -36 Q8 -66 30 -50 Q60 -20 0 30 Z', '#E5483D', 5);
const hearts = (t, x, y) => many(5, i => { const p = (t * .6 + i * .2) % 1; return fade(at(x + Math.sin(i * 2.3 + t) * 70, y - p * 330, .6 + p * .5, 0, heart), 1 - p); });
const sweep = (t, n = 0) => Math.sin(t * 26 + n);
// The zombie ("you"): green, stitched, one shoe. Centred on the face. pose: reach wave up hug; lost: the right arm is gone
function zombie(t, { mood = 'neutral', pose = 'reach', lost = false, dir = 1 } = {}) {
  const s = Math.sin(t * 5) * 14, d = { reach: ['M-80 190 Q60 150 ' + (250) + ' ' + (170 + s), 'M90 200 Q180 200 270 ' + (240 - s)], wave: ['M-100 190 Q-200 200 -210 300', `M100 190 Q210 150 ${230 + s * 2} 20`], up: ['M-100 190 Q-210 130 -220 -20', 'M100 190 Q210 130 220 -20'], down: ['M-100 190 Q-170 250 -160 340', 'M100 190 Q170 250 160 340'], hug: ['M-100 200 Q-120 320 -10 320', 'M100 200 Q120 320 10 320'] }[pose];
  const back = pose === 'reach' || pose === 'hug' ? '' : limb(d[0], ZSKIN) + (lost ? '' : limb(d[1], ZSKIN)), front = pose === 'reach' || pose === 'hug' ? limb(d[0], ZSKIN) + (lost ? '' : limb(d[1], ZSKIN)) : '';
  return `<g transform="scale(${dir} 1)">` + box(-95, 380, 80, 130, '#4A5A78', 14) + box(15, 380, 80, 130, '#4A5A78', 14) + box(-115, 490, 110, 46, '#6E4A2E', 22) + box(10, 494, 100, 40, ZSKIN, 20) + back
    + path('M-120 160 Q-120 110 0 110 Q120 110 120 160 V400 L80 370 L45 410 L5 372 L-35 410 L-75 372 L-120 405 Z', SHIRT) + path('M40 230 l44 40 M84 226 l-40 48', 'none', 6) + (lost ? path('M104 170 l30 12 l-14 18 l26 16 l-36 14', '#F4A6B8', 6) : '')
    + box(-140, -150, 280, 280, ZSKIN, 90, 8) + path('M-144 -60 Q-170 -190 -90 -176 L-70 -214 L-30 -178 L10 -222 L40 -176 L90 -204 L100 -160 Q160 -150 142 -60 Q100 -110 40 -104 L10 -80 L-20 -108 Q-100 -110 -144 -60 Z', '#3B4A3A')
    + `<g transform="scale(${dir} 1)">` + at(0, 22, 1.1, 0, face(mood)) + '</g>' + path('M64 78 L118 98 M74 70 L66 96 M96 78 L88 106', 'none', 6) + front + '</g>';
}
const lettuce = many(7, i => { const a = i * .9; return at(Math.cos(a) * 46, Math.sin(a) * 40, 1, i * 51, path('M-50 20 Q-74 -20 -40 -42 Q-20 -76 14 -52 Q56 -56 52 -10 Q70 26 30 40 Q-10 64 -50 20 Z', i % 2 ? LEAF : GREEN, 6)); }) + path('M-44 10 Q-50 -40 0 -46 Q50 -40 44 10 Q30 50 0 48 Q-34 50 -44 10 Z', LEAF2, 6) + path('M0 42 V-24 M0 10 L-22 -12 M0 14 L24 -8', 'none', 5);
const brain = path('M-100 20 Q-130 -40 -74 -66 Q-50 -112 0 -86 Q52 -112 78 -64 Q130 -40 100 20 Q96 70 40 62 Q0 84 -40 62 Q-96 70 -100 20 Z', '#F4A6B8') + path('M0 -80 V66 M-70 -30 Q-40 -50 -30 -16 M-74 22 Q-40 6 -26 36 M70 -30 Q40 -50 30 -16 M74 22 Q40 6 26 36', 'none', 6);
const panic = (t, i, o = {}) => limb(`M-110 180 Q-190 100 -180 ${-60 + sweep(t, i) * 30}`, SKIN, 50) + limb(`M110 180 Q190 100 180 ${-60 - sweep(t, i) * 30}`, SKIN, 50) + box(-90, 480, 70, 130, '#4A5A78', 14) + box(20, 480, 70, 130, '#4A5A78', 14) + person('wow', o);
const house = (x, w, h, c) => box(x, 1380 - h, w, h, c) + path(`M${x - 30} ${1380 - h} L${x + w / 2} ${1380 - h - 150} L${x + w + 30} ${1380 - h} Z`, '#A84A3F') + box(x + w * .18, 1380 - h + 70, w * .24, 100, '#FFE08A', 8) + box(x + w * .58, 1380 - h + 70, w * .24, 100, '#FFE08A', 8);
const aah = (t, at0, end) => t > at0 && t < end ? at(540 + Math.sin(t * 60) * 8, 330, pop(t, at0, .18), -5, word(0, 0, 230, 'AAAH!', RED, 22)) : '';
const gone = (t, at0, x = 700, y = 560) => t > at0 ? label(x, y, 'gone.', 4, pop(t, at0, .25) * 1.5) : '';

// ---------- shots ----------
const C = {};
const hook = (t, l, offset = 0) => { const u = t - offset, words = [['WHAT IF YOU', 340, 108, '#fff', C.what], ['WERE BORN', 470, 108, '#fff', C.were], ['A ZOMBIE?', 630, 150, '#8BE36B', C.zombie]];
  const zin = outBack(prog(u, 0, .45)), [dx, dy] = shake(u, [C.zombie], 30), wow = u > C.zombie;
  return { world: cam(burst(540, 1150, u, '#D9772B', '#E98B3A') + at(500, 990, lerp(2, 1.2, zin), Math.sin(u * 3) * 5, zombie(u, { mood: wow ? 'wow' : 'happy', pose: wow ? 'up' : 'wave' })), 1 + u * .03, 540, 1000, dx, dy),
    over: words.map(([s, y, z, c, w]) => at(540, y, pop(u, w, .22), 0, word(0, 0, z, s, c, 18))).join('') + T(900, 1850, 1.05, { mood: wow ? 'shocked' : 'happy', pose: wow ? 'alarm' : 'point', rot: -4 }, t) };
};
// Everyone screams. Everyone runs.
const runShot = (t, l) => { const run = prog(t, C.runs - .1, C.runs + .8), [dx, dy] = shake(t, [C.screams, C.runs], 26), hop = i => -Math.abs(Math.sin(t * 13 + i)) * 40 * (run > 0 ? 1 : .4);
  const folk = [[170, -1, '#E88BB0', '#5B3A29'], [900, 1, BLUE, '#2B2B2B'], [330, -1, '#FFD34D', '#A84A3F'], [760, 1, GREEN, '#E0B25A']];
  const world = room(NIGHT, '#59617F') + moon(820, 330, 70) + house(-60, 340, 420, '#C98A5E') + house(370, 330, 520, '#8E9CC9') + house(800, 360, 400, '#D9A05B') + at(540, 960, .8, 0, zombie(t, { mood: run > .4 ? 'sad' : 'happy', pose: run > .4 ? 'down' : 'wave' }))
    + folk.map(([x, d, c, h], i) => at(x + d * run * run * 1100, (i < 2 ? 1150 : 1010) + hop(i), i < 2 ? .62 : .5, d * run * 10, t > C.screams ? panic(t, i, { shirt: c, hair: h }) : box(-90, 480, 70, 130, '#4A5A78', 14) + box(20, 480, 70, 130, '#4A5A78', 14) + person('neutral', { shirt: c, hair: h }))).join('');
  return { world: cam(world, 1 + punch(t, [C.screams], .1) + l * .02, 540, 1000, dx, dy), over: aah(t, C.screams, C.everyone1 - .1) + big(t, C.runs, 99, '*RUNS*', 330, 170, '#fff') };
};
// Brains? Ew. You're a vegetarian.
const ewShot = (t, l) => { const ew = t > C.ew, veg = t > C.vegetarian, [dx, dy] = shake(t, [C.ew, C.vegetarian], 18);
  const bubble = dot(560, 900, 22, '#fff') + dot(640, 830, 34, '#fff') + path('M560 640 Q520 520 650 510 Q720 420 840 480 Q980 470 970 590 Q1040 700 920 750 Q840 830 740 780 Q580 800 560 640 Z', '#fff');
  const world = burst(540, 1100, t, '#4B5A8C', '#56669C') + at(330, 1010, 1.05, veg ? Math.sin(t * 6) * 4 : 0, zombie(t, { mood: veg ? 'happy' : ew ? 'sad' : 'neutral', pose: veg ? 'up' : 'down' })) + bubble + at(770, 640, veg ? pop(t, C.vegetarian, .25) * 1.2 : 1.1, Math.sin(t * 4) * 5, veg ? lettuce : brain) + (ew && !veg ? at(770, 640, pop(t, C.ew, .2), 0, path('M-120 -120 L120 120 M120 -120 L-120 120', 'none', 48) + `<path d="M-120 -120 L120 120 M120 -120 L-120 120" stroke="${RED}" stroke-width="32" stroke-linecap="round"/>`) : '');
  return { world: cam(world, 1 + punch(t, [C.ew, C.vegetarian], .08), 540, 900, dx, dy), over: (!ew ? big(t, C.brains, 99, 'BRAINS?', 330, 160, '#F4A6B8') : '') + big(t, C.ew, C.youre - .05, 'EW.', 330, 220, '#fff') + stamp(t, C.vegetarian, 'VEGETARIAN', 540, 300, 110, GREEN) };
};
// You knock on a door. Salad? Aaah! Gone.
const doorShot = (t, l) => { const open = smooth(prog(t, C.salad0 - .45, C.salad0 - .15)) * (1 - smooth(prog(t, C.gone0 - .12, C.gone0))), a = t > C.aaah0, [dx, dy] = shake(t, [C.aaah0, C.gone0], 34), knock = t > C.knock - .1 && t < C.knock + .7 ? Math.abs(sweep(t)) * 16 : 0;
  const world = room('#F3D9B8', '#7FB56B') + box(-60, 520, 200, 260, '#BFE6F7', 12) + path('M40 520 V780 M-60 650 H140') + at(720, 1000, 1, 0, door(open, '#3E8FB0', '#FFE9B8', open > .05 ? at(0, -120, .92, a ? Math.sin(t * 50) * 4 : 0, person(a ? 'wow' : 'happy', { shirt: '#E88BB0', hair: '#A84A3F' })) : '')) + at(250 + knock, 930, .95, 0, zombie(t, { mood: t > C.gone0 ? 'sad' : a ? 'wow' : 'happy', pose: t > C.gone0 ? 'down' : 'reach' }));
  return { world: cam(world, 1 + punch(t, [C.aaah0, C.gone0], .12) + l * .012, 560, 950, dx, dy), over: big(t, C.knock, C.salad0 - .4, 'KNOCK KNOCK', 320, 120, '#fff') + say(t, C.salad0 - .05, C.aaah0, 'Salad?', 360, 540, 100) + aah(t, C.aaah0, C.gone0) + gone(t, C.gone0, 540, 420) };
};
// You try the supermarket. Salad? Aaah! Gone.
const marketShot = (t, l) => { const a = t > C.aaah1, run = prog(t, C.aaah1 + .25, C.aaah1 + .9), [dx, dy] = shake(t, [C.aaah1], 34);
  const shelf = y => box(-100, y, 1280, 30, '#B67B4B') + many(9, i => { const x = i * 140 - 10; return (i + y / 10) % 3 < 1 ? dot(x, y - 44, 42, '#E5483D', 6) : (i + y / 10) % 3 < 2 ? box(x - 40, y - 104, 80, 100, '#FFD34D', 10, 6) : path(`M${x - 24} ${y - 6} L${x} ${y - 120} L${x + 24} ${y - 6} Z`, '#F2803B', 6); });
  const cart = path('M-170 -130 H-130 L-90 60 H130 L160 -80 H-118', '#DDE1E6', 10) + path('M-70 -70 L-50 50 M0 -76 V56 M70 -78 L56 54', 'none', 6) + dot(-70, 110, 26, '#4A5A78') + dot(100, 110, 26, '#4A5A78');
  const world = room('#DDF1E4', '#C9CDD2') + shelf(620) + shelf(820) + shelf(1020) + at(800 + run * run * 900, 980 - Math.abs(Math.sin(t * 13)) * 30 * (a ? 1 : 0), .85, run * 12, a ? panic(t, 2, { shirt: '#FFD34D', hair: '#2B2B2B' }) : box(-90, 480, 70, 130, '#4A5A78', 14) + box(20, 480, 70, 130, '#4A5A78', 14) + person('neutral', { shirt: '#FFD34D', hair: '#2B2B2B' })) + at(640, 1270, 1, a ? Math.sin((t - C.aaah1) * 9) * 10 * Math.exp(-(t - C.aaah1) * 1.5) : 0, cart) + at(lerp(-200, 240, smooth(prog(t, C.you2, C.supermarket))), 940, .95, 0, zombie(t, { mood: t > C.gone1 ? 'sad' : a ? 'wow' : 'happy', pose: t > C.gone1 ? 'down' : 'reach' }));
  return { world: cam(world, 1 + punch(t, [C.aaah1], .12) + l * .012, 560, 950, dx, dy), over: stamp(t, C.supermarket - .1, 'SUPERMARKET', 540, 280, 100, BLUE) && t < C.salad1 - .1 ? stamp(t, C.supermarket - .1, 'SUPERMARKET', 540, 280, 100, BLUE) : say(t, C.salad1 - .05, C.aaah1, 'Salad?', 400, 500, 100) + aah(t, C.aaah1, C.gone1) + gone(t, C.gone1, 700, 420) };
};
// Even your arm leaves: it drops off and walks away on its fingers, with a suitcase.
const armShot = (t, l) => { const off = t > C.arm, fall = prog(t, C.arm, C.arm + .25), walk = smooth(prog(t, C.arm + .35, C.arm + 1.7)), step = Math.sin(t * 24) * 14;
  const walker = many(4, i => limb(`M${30 + i * 8} 60 L${-20 + i * 34} ${120 + (i % 2 ? step : -step)}`, ZSKIN, 18)) + limb('M30 -150 Q60 -40 40 50', ZSKIN, 60) + path('M0 -190 l22 16 l18 -18 l20 18 l22 -14', '#F4A6B8', 6) + box(100, 10, 120, 100, '#B67B4B', 14) + path('M135 10 V-16 H185 V10', 'none', 10);
  const world = room(NIGHT, '#59617F') + moon(230, 480, 80) + stars(t) + at(330, 960, 1.05, 0, zombie(t, { mood: off ? 'sad' : 'neutral', pose: 'down', lost: off })) + (off ? at(lerp(520, 1250, walk), lerp(1150, 1330, fall) - Math.abs(step) * .5, 1.15, fall < 1 ? -fall * 12 : Math.sin(t * 12) * 5, walker) : '');
  return { world: cam(world, 1 + punch(t, [C.arm], .1), 540, 1050), over: (off ? say(t, C.arm + .35, 99, 'bye.', lerp(700, 900, walk), 980, 70, '#fff', 1) : '') + (t < C.arm ? '' : big(t, C.arm, 99, 'SERIOUSLY?', 330, 130, '#fff')) };
};
// One little kid doesn't run. Salad? They hand you a lettuce.
const kidShot = (t, l) => { const give = smooth(prog(t, C.hand, C.lettuce)), got = t > C.lettuce, [dx, dy] = shake(t, [C.lettuce], 18);
  const kid = box(-70, 470, 60, 110, '#4A5A78', 14) + box(10, 470, 60, 110, '#4A5A78', 14) + limb('M110 190 Q170 260 150 320', SKIN, 46) + person(t > C.hand ? 'happy' : 'neutral', { shirt: '#FFD34D', hair: '#E0812B' }) + path('M-130 -90 Q-120 -190 0 -186 Q120 -190 130 -90 Z', RED) + path('M-130 -90 H-200', 'none', 22);
  const world = `<rect x="-400" y="-400" width="1880" height="2720" fill="#AEE3F5"/>` + dot(200, 360, 90, '#FFD34D') + path('M-400 1200 Q200 1080 1480 1220 V2400 H-400 Z', '#8CCB6A') + at(300, 920, .95, 0, zombie(t, { mood: got ? 'happy' : t > C.hand ? 'wow' : t > C.run ? 'neutral' : 'sad', pose: 'down', lost: true })) + at(800, 1090, .66, 0, kid) + (t > C.hand ? limb(`M735 1215 L${lerp(700, 590, give)} 1200`, SKIN, 32) + at(lerp(680, 540, give), 1150, (got ? 1.2 : .95) * pop(t, C.hand, .25), Math.sin(t * 4) * 5, lettuce) : '');
  return { world: cam(world, lerp(1, 1.12, smooth(prog(t, C.run, C.lettuce))) + punch(t, [C.lettuce], .1), 560, 1080, dx, dy), over: (t > C.kid && t < C.salad2 - .1 ? label(760, 760, 'still here', 4, pop(t, C.doesnt, .25) * 1.25) : '') + say(t, C.salad2 - .05, C.they - .1, 'salad?', 440, 560, 80) + (got ? stamp(t, C.lettuce, 'A LETTUCE!', 540, 300, 120, GREEN) : '') };
};
// Best day of your death.
const bestShot = (t, l) => { const m = Math.abs(Math.sin(t * 9)) * 10;
  const kid = person('happy', { shirt: '#FFD34D', hair: '#E0812B' }) + path('M-130 -90 Q-120 -190 0 -186 Q120 -190 130 -90 Z', RED) + path('M130 -90 H200', 'none', 22);
  const world = `<rect x="-400" y="-400" width="1880" height="2720" fill="#FFB37A"/>` + dot(560, 900, 290, '#FFD98A') + at(360, 900 + m, .95, -3, zombie(t, { mood: 'happy', pose: 'hug', lost: true })) + at(380, 1170 + m, .95, 0, lettuce) + at(760, 1080 - m, .66, 4, kid) + at(760, 1250 - m, .55, 0, lettuce) + path('M-400 1330 Q300 1250 1480 1340 V2400 H-400 Z', '#7DB35C') + hearts(t, 560, 800);
  return { world: cam(world, 1 + l * .04, 540, 1000), over: stamp(t, C.best - .05, 'BEST DAY', 540, 260, 130, GREEN) + (t > C.death - .3 ? label(540, 430, 'of your death', 4, pop(t, C.death - .25, .25), '#FFD34D') : '') };
};
const wait = (t, l) => { const z = lerp(1.2, 2.4, smooth(prog(t, C.wait - .1, C.what1 - .05)));
  return { world: cam(burst(540, 1000, t, '#D9772B', '#E98B3A') + at(540, 1000, 1, 0, zombie(t, { mood: 'neutral', pose: 'down' })), z, 540, 1000), over: shout(t, C.wait, 'WAIT...', 540, 420, 150, '#fff', -4, 2) }; };

const SHORT = {
  duration: 30, music: 'silly-snickerdoodle', captionY: 1570,
  gain: { whoosh: .3, party: .4, wahwah: .35, knock: .5, crunch: .5 },
  init() {
    const c = (w, n = 0) => cue(w, n);
    Object.assign(C, { what: c('what'), were: c('were'), zombie: c('zombie'), everyone0: c('everyone'), screams: c('screams'), everyone1: c('everyone', 1), runs: c('runs'), brains: c('brains'), ew: c('ew'), youre: c("you're"), vegetarian: c('vegetarian'), you1: c('you', 1), knock: c('knock'), salad0: c('salad'), aaah0: c('aaah'), gone0: c('gone'),
      you2: c('you', 2), supermarket: c('supermarket'), salad1: c('salad', 1), aaah1: c('aaah', 1), gone1: c('gone', 1), even: c('even'), arm: c('arm'), then: c('then'), kid: c('kid'), doesnt: c("doesn't"), run: c('run'), salad2: c('salad', 2), they: c('they'), hand: c('hand'), lettuce: c('lettuce'), best: c('best'), death: c('death'), wait: c('wait'), what1: c('what', 1) });
  },
  shots: () => [[0, hook], [C.everyone0 - .2, runShot], [C.brains - .2, ewShot], [C.you1 - .2, doorShot], [C.you2 - .2, marketShot], [C.even - .2, armShot], [C.then - .2, kidShot], [C.best - .2, bestShot], [C.wait - .15, wait, 'cut'], [C.what1 - .05, (t, l) => hook(t, l, C.what1 - C.what), 'cut']],
  sfx: () => [['pop', 0], ['pop', C.zombie - .05], ['whoosh', C.everyone0 - .25], ['pop', C.screams], ['whoosh', C.runs], ['pop', C.brains], ['pop', C.ew], ['pop', C.vegetarian], ['whoosh', C.you1 - .25], ['knock', C.knock - .05], ['pop', C.aaah0], ['wahwah', C.gone0], ['whoosh', C.you2 - .25], ['pop', C.supermarket], ['pop', C.aaah1], ['wahwah', C.gone1], ['whoosh', C.even - .25], ['pop', C.arm],
    ['whoosh', C.then - .25], ['pop', C.hand], ['party', C.lettuce], ['whoosh', C.best - .25], ['crunch', C.best + .1], ['pop', C.wait], ['pop', C.zombie + C.what1 - C.what - .05]],
  captions: t => t > C.everyone0 - .3 && t < C.wait - .1,
};
