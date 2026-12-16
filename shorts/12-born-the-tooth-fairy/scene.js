// Short 12, "What if you were born the tooth fairy?" About 29 s. Running joke: "Don't wake up." The last line is the first, so it loops.
// Engine: engine/short.js. Cue times come from words.js.
const PINK = '#F08CB4', DRESS = '#B58CF0', RED = '#E5483D', BLUE = '#4AA8E0', SKIN = '#F1C9A8', NIGHT = '#2E3F78', GREEN = '#57B85C', GOLD = '#FFD34D', WOOD = '#B67B4B';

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
const toothP = 'M-60 -50 Q-60 -92 -22 -84 Q0 -76 22 -84 Q60 -92 60 -50 Q60 -10 44 30 Q36 84 20 80 Q8 74 0 30 Q-8 74 -20 80 Q-36 84 -44 30 Q-60 -10 -60 -50 Z';
const tooth = path(toothP, '#fff') + path('M-34 -54 Q-38 -30 -30 -8', 'none', 5);
const star5 = (r, c, w = 6) => path(many(10, i => { const a = i * .6283 - 1.571, q = i % 2 ? r * .5 : r; return `${i ? 'L' : 'M'}${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)} `; }) + 'Z', c, w);
// The tooth fairy ("you"): pink bun, tooth crown, wings, wand. Centred on the face. up: arms 0..1
function fairy(t, { mood = 'neutral', up = 0, wand = true, flap = 1 } = {}) {
  const f = 1 + Math.sin(t * 34) * .1 * flap, a = s => `M${s * 90} 190 Q${s * 190} ${lerp(230, 180, up)} ${s * 200} ${lerp(300, 20, up)}`;
  return `<g transform="scale(${f} 1)" opacity=".92">` + path('M-60 170 Q-260 -60 -330 40 Q-360 160 -90 220 Z M60 170 Q260 -60 330 40 Q360 160 90 220 Z', '#CFF1FF') + path('M-70 220 Q-260 240 -240 340 Q-160 390 -60 270 Z M70 220 Q260 240 240 340 Q160 390 60 270 Z', '#E6F8FF') + '</g>'
    + limb('M-40 380 V450', SKIN, 34) + limb('M40 380 V450', SKIN, 34) + limb(a(-1), SKIN, 44) + limb(a(1), SKIN, 44) + (wand ? at(200, lerp(300, 20, up), 1, 14, path('M0 40 V-110', 'none', 16) + at(0, -140, 1, t * 40, star5(54, GOLD))) : '')
    + path('M-70 120 H70 L150 380 Q120 410 90 384 Q60 412 30 386 Q0 414 -30 386 Q-60 412 -90 384 Q-120 410 -150 380 Z', DRESS) + dot(0, -176, 66, PINK) + dot(0, 0, 132, SKIN, 8) + path('M-136 10 Q-150 -150 0 -150 Q150 -150 136 10 Q110 -70 20 -92 Q-90 -70 -136 10 Z', PINK)
    + path('M-70 -128 L-84 -200 L-40 -168 L0 -220 L40 -168 L84 -200 L70 -128 Q0 -150 -70 -128 Z', GOLD) + at(0, -164, .32, 0, path(toothP, '#fff', 14)) + at(0, 34, .95, 0, face(mood));
}
// The sleeping kid's head.
const sleeper = dot(0, 0, 130, SKIN, 8) + path('M-132 -10 Q-140 -150 0 -150 Q140 -150 132 -10 Q90 -80 0 -76 Q-90 -80 -132 -10 Z', '#8A4B2A') + path('M-74 8 Q-50 30 -26 8 M26 8 Q50 30 74 8', 'none', 8) + `<ellipse cx="0" cy="64" rx="18" ry="14" fill="${K}"/>`;
const bill = box(-170, -80, 340, 160, '#8FD19A', 12) + box(-146, -58, 292, 116, '#B9E6BF', 8, 5) + dot(0, 0, 46, '#8FD19A', 6) + word(0, 18, 50, '$100', '#fff', 10);
const coin = dot(0, 0, 80, GOLD) + dot(0, 0, 58, '#F2B93B', 5) + word(0, 26, 76, '1', '#fff', 10);
const zzz = (t, x, y) => many(3, i => { const p = (t * .5 + i / 3) % 1; return fade(at(x + p * 140, y - p * 180, .5 + p * .6, 10, word(0, 0, 90, 'Z', '#fff', 14)), 1 - p); });
const nightRoom = t => room(NIGHT, '#4B4A86') + box(60, 330, 260, 300, '#15142E', 12) + moon(190, 470, 70) + path('M190 330 V380 M190 560 V630', 'none', 8);
// The big bed and pillow, from the front.
const bedTop = box(-60, 760, 1200, 560, WOOD, 60) + box(40, 1180, 1000, 500, '#fff', 40);
const pillow = (dy = 0) => path(`M130 1240 Q90 ${960 - dy} 190 ${930 - dy} Q540 ${890 - dy * .4} 890 930 Q990 970 950 1240 Q540 1290 130 1240 Z`, '#fff', 8) + path('M200 1180 Q230 1140 220 1090 M880 1180 Q850 1140 860 1090', 'none', 6);
const blanket = path('M-60 1330 Q540 1250 1140 1330 V2000 H-60 Z', BLUE, 8) + path('M-60 1410 Q540 1330 1140 1410', 'none', 8);
const hush = (t, at0, y = 340) => t > at0 ? at(540 + Math.sin(t * 40) * 3, y, pop(t, at0, .25), -3, word(0, 0, 110, "don't", '#fff', 16) + word(0, 120, 120, 'wake up...', GOLD, 16)) : '';

// ---------- shots ----------
const C = {};
const hook = (t, l, offset = 0) => { const u = t - offset, words = [['WHAT IF YOU', 340, 108, '#fff', C.what], ['WERE BORN THE', 465, 100, '#fff', C.were], ['TOOTH FAIRY?', 620, 132, GOLD, C.tooth]];
  const zin = outBack(prog(u, 0, .45)), [dx, dy] = shake(u, [C.tooth], 30), wow = u > C.tooth;
  return { world: cam(burst(540, 1150, u, '#3A86C8', '#4C97D8') + at(500, 1040 + Math.sin(u * 5) * 14, lerp(2, 1.15, zin), Math.sin(u * 3) * 5, fairy(u, { mood: wow ? 'wow' : 'happy', up: wow ? 1 : .3 })), 1 + u * .03, 540, 1000, dx, dy),
    over: words.map(([s, y, z, c, w]) => at(540, y, pop(u, w, .22), 0, word(0, 0, z, s, c, 18))).join('') + T(900, 1850, 1.05, { mood: wow ? 'shocked' : 'happy', pose: wow ? 'alarm' : 'point', rot: -4 }, t) };
};
// First night. One tooth. One coin. Easy.
const jobShot = (t, l) => { const [dx, dy] = shake(t, [C.one0, C.one1, C.easy], 14), e = t > C.easy;
  const world = nightRoom(t) + at(lerp(1300, 540, smooth(prog(t, C.first - .2, C.night))), 760 + Math.sin(t * 5) * 22, .95, Math.sin(t * 3) * 4, fairy(t, { mood: e || t < C.one0 ? 'happy' : 'neutral', up: e ? 1 : .2 })) + at(230, 1290, pop(t, C.one0, .25) * 1.4, -8, tooth) + at(850, 1290, pop(t, C.one1, .25) * 1.3, 8, coin) + (t > C.one1 ? at(540, 1300, pop(t, C.one1, .25), 0, path('M-90 0 H80 M40 -44 L90 0 L40 44', 'none', 24)) : '');
  return { world: cam(world, 1 + punch(t, [C.one0, C.one1, C.easy], .06) + l * .012, 540, 1000, dx, dy), over: t < C.easy ? stamp(t, C.first - .05, 'FIRST NIGHT', 600, 270, 100) : at(540, 280, pop(t, C.easy, .25), -5, word(0, 0, 190, 'EASY!', GOLD, 20)) };
};
// The pillow is so heavy. Don't wake up.
const heavyShot = (t, l) => { const q = t > C.dont0, lift = q ? 70 : smooth(prog(t, C.pillow, C.heavy)) * 120 + (t > C.so ? Math.sin(t * 50) * 10 : 0);
  const world = nightRoom(t) + bedTop + at(600, 900 - lift * .2, 1.15, q ? 6 : 2, sleeper) + pillow(lift) + at(440, 1250, .5, -20, tooth) + blanket + at(260, 900 - lift * .5, .7, q ? 0 : -14 + Math.sin(t * 40) * 2, fairy(q ? C.dont0 : t, { mood: q ? 'scared' : 'sad', up: .7, wand: false })) + zzz(t, 780, 700);
  return { world: cam(world, 1.05 + (q ? .08 : 0) + l * .012, 440, 1050), over: q ? hush(t, C.dont0) : big(t, C.so, 99, 'SO HEAVY', 330, 150, '#fff') };
};
// The kid rolls over. You're a pancake. Don't wake up.
const rollShot = (t, l) => { const r = smooth(prog(t, C.rolls, C.over + .15)), sq = t > C.over + .1, q = t > C.dont1, [dx, dy] = shake(t, [C.over + .1], 44), x = lerp(760, 360, r);
  const world = nightRoom(t) + bedTop + pillow() + (sq ? `<g transform="translate(360 1150) scale(1.15 .24)">${fairy(t, { mood: 'scared', up: .2, wand: false, flap: .3 })}</g>` : at(320, 900, .6, 0, fairy(t, { mood: 'wow', up: 1, wand: false }))) + at(x, 940 - Math.sin(r * 3.14) * 90, 1.25, -r * 360 + 5, sleeper) + blanket + zzz(t, lerp(880, 600, r), 720);
  return { world: cam(world, 1 + punch(t, [C.over + .1], .2) + (q ? .06 : 0), 420, 1050, dx, dy), over: q ? hush(t, C.dont1) : sq ? (t < C.youre ? big(t, C.over + .1, 99, 'SQUISH!', 340, 170, RED) : label(620, 430, 'you, a pancake', -4, pop(t, C.pancake - .1, .25), GOLD)) : big(t, C.kid, 99, 'OH NO...', 340, 140, '#fff') };
};
// You forgot the coins. All you have is a hundred dollars. Fine.
const coinShot = (t, l) => { const has = t > C.hundred0 - .1, fine = t > C.fine, [dx, dy] = shake(t, [C.forgot, C.hundred0], 26), p = fine ? smooth(prog(t, C.fine, C.fine + .5)) : 0;
  const bag = at(800, 1120, 1.2, Math.sin(t * 14) * 8, path('M-110 -60 Q-160 120 -60 130 H60 Q160 120 110 -60 Q60 -90 0 -60 Q-60 -90 -110 -60 Z', '#C98A5E') + path('M-96 -60 Q0 -20 96 -60', 'none', 8) + word(0, 70, 90, '$', GOLD, 10)) + at(800 + Math.sin(t * 5) * 90, 870 - l * 60, .9, Math.sin(t * 20) * 20, path('M0 0 Q-60 -50 -56 10 Q-40 40 0 10 Q40 40 56 10 Q60 -50 0 0 Z', '#D9D2C0', 6) + path('M0 -12 V22', 'none', 10));
  const world = burst(540, 1000, t, '#34407E', '#3F4C90') + at(370, 900, 1.05, has ? 0 : sweep(t) * 2, fairy(t, { mood: fine ? 'neutral' : has ? 'sad' : 'wow', up: has ? .4 : 1, wand: false })) + (has ? at(lerp(760, 800, p), lerp(1080, 1280, p), pop(t, C.hundred0 - .1, .25) * 1.35, 6 + Math.sin(t * 4) * 3, bill) : bag);
  return { world: cam(world, 1 + punch(t, [C.forgot, C.hundred0], .1), 540, 1000, dx, dy), over: fine ? label(560, 330, 'fine.', -4, pop(t, C.fine, .25) * 1.6) : has ? big(t, C.hundred0 - .1, 99, 'ONLY $100', 330, 150, '#8BE39A') : big(t, C.forgot, 99, 'NO COINS!', 330, 160, RED) };
};
// Next morning: a hundred dollars?!
const morningShot = (t, l) => { const y = t > C.a100, [dx, dy] = shake(t, [C.a100, C.dollars1], 36), j = y ? -Math.abs(Math.sin(t * 9)) * 90 : 0;
  const world = room('#FFE9B8', '#F2B98A') + box(60, 330, 260, 300, '#AEE3F5', 12) + dot(190, 470, 60, GOLD) + path('M190 330 V400 M190 540 V630', 'none', 8) + bedTop + pillow() + at(540, 900 + j, 1, y ? Math.sin(t * 9) * 5 : 0, limb(`M-110 170 Q-200 80 -190 ${y ? -120 : 120}`, SKIN, 50) + limb(`M110 170 Q200 80 190 ${y ? -120 : 120}`, SKIN, 50) + person(y ? 'wow' : 'neutral', { hair: '#8A4B2A', shirt: GREEN }) + (y ? at(0, -240, 1.25, Math.sin(t * 12) * 4, bill) : '')) + blanket;
  return { world: cam(world, 1 + punch(t, [C.a100], .16), 540, 950, dx, dy), over: y ? confetti(t, C.a100, 36) + at(540 + Math.sin(t * 50) * 5, 300, pop(t, C.hundred1, .2), 4, word(0, 0, 220, '$100?!', '#8BE39A', 22)) : stamp(t, C.next - .05, 'NEXT MORNING', 540, 240, 95, BLUE) };
};
// That night, the whole town has a loose tooth.
const townShot = (t, l) => { const loose = t > C.loose - .1, cols = [GREEN, '#F2803B', '#B58CF0'], [dx, dy] = shake(t, [C.loose], 20);
  const head = i => dot(0, 0, 62, i % 2 ? SKIN : '#D9A37A', 6) + path('M-62 -6 Q-66 -72 0 -72 Q66 -72 62 -6 Q30 -40 -62 -6 Z', ['#5B3A29', '#2B2B2B', '#E0B25A'][i % 3], 6) + `<circle cx="-22" cy="-8" r="7" fill="${K}"/><circle cx="22" cy="-8" r="7" fill="${K}"/>` + path('M-34 18 Q0 58 34 18 Z', '#8C2F39', 5) + at(0, 30, .2, loose ? sweep(t, i) * 28 : 0, path(toothP, '#fff', 14));
  const world = `<rect x="-400" y="-400" width="1880" height="2720" fill="${NIGHT}"/>` + stars(t) + moon(880, 470, 80) + many(3, i => at(i * 360, -(i % 2) * 70, 1, 0, box(10, 780, 340, 900, cols[i]) + path('M-14 780 L180 610 L374 780 Z', '#A84A3F'))) + many(6, i => { const x = 180 + (i % 3) * 360, y = 930 - (i % 3 % 2) * 70 + (i > 2 ? 290 : 0); return box(x - 105, y - 105, 210, 210, '#FFE9A8', 12) + at(x, y + 16, pop(t, C.whole + i * .09, .2) * 1.15, 0, head(i)); }) + path('M-400 1440 H1480 V2400 H-400 Z', '#59617F')
    + at(540, 480 + Math.sin(t * 5) * 14, .5, 0, fairy(t, { mood: loose ? 'scared' : 'neutral', up: loose ? .6 : 0 }));
  return { world: cam(world, 1 + l * .03, 540, 950, dx, dy), over: !loose ? stamp(t, C.that - .02, 'THAT NIGHT', 540, 250, 110, '#7B6CF6') : at(540, 270, pop(t, C.loose - .1, .22), -4, word(0, 0, 120, 'WIGGLE WIGGLE', GOLD, 18)) };
};
// Even Grandpa. All of them.
const grandpaShot = (t, l) => { const all = t > C.all, [dx, dy] = shake(t, [C.grandpa, C.all], 24);
  const gp = box(-140, 100, 280, 420, '#8E9CC9', 70) + dot(0, 0, 134, SKIN, 8) + dot(-132, -20, 44, '#EDEDED') + dot(132, -20, 44, '#EDEDED') + path('M-70 -60 Q-50 -80 -24 -62 M24 -62 Q50 -80 70 -60', 'none', 12) + dot(-46, -10, 34, '#fff', 8) + dot(46, -10, 34, '#fff', 8) + path('M-12 -10 H12', 'none', 8) + `<circle cx="-46" cy="-10" r="10" fill="${K}"/><circle cx="46" cy="-10" r="10" fill="${K}"/>` + (all ? path('M-44 66 Q0 96 44 66 Q0 74 -44 66 Z', '#8C2F39', 6) : path('M-46 58 Q0 110 46 58 Z', '#fff') + path('M-16 62 V80 M16 62 V80', 'none', 5));
  const jaw = s => path(`M-130 0 Q-120 ${s * 80} 0 ${s * 84} Q120 ${s * 80} 130 0 Q0 ${s * 34} -130 0 Z`, '#F58CA0') + many(8, i => at(-105 + i * 30, s * (10 + 20 * Math.sin((i + .5) / 8 * 3.14)), 1, 0, box(-14, s > 0 ? -30 : 0, 28, 32, '#fff', 8, 5)));
  const clack = all ? Math.abs(Math.sin(t * 16)) * 34 : 0, teeth = at(0, -26 - clack, 1, 0, jaw(-1)) + at(0, 26, 1, 0, jaw(1));
  const world = burst(540, 1000, t, '#34407E', '#3F4C90') + at(330, 860, 1.15, all ? 0 : 3, gp) + (all ? at(760, 1180, pop(t, C.all, .25) * 1.2, 4, teeth) : '') + at(830, 700 + Math.sin(t * 5) * 14, .6, 0, fairy(t, { mood: all ? 'wow' : 'scared', up: all ? 1 : .2, wand: false }));
  return { world: cam(world, 1 + punch(t, [C.grandpa, C.all], .1), 540, 1000, dx, dy), over: all ? at(540, 310, pop(t, C.all, .22), -4, word(0, 0, 150, 'ALL OF THEM', '#fff', 20)) + label(740, 1400, "that's $3,200", 4, pop(t, C.all + .3, .25), '#8BE39A') : stamp(t, C.grandpa - .1, 'EVEN GRANDPA', 540, 290, 105, RED) };
};
const wait = (t, l) => { const z = lerp(1.2, 2.4, smooth(prog(t, C.wait - .1, C.what1 - .05)));
  return { world: cam(burst(540, 1000, t, '#3A86C8', '#4C97D8') + at(540, 1000, 1, 0, fairy(t, { mood: 'neutral' })), z, 540, 1000), over: shout(t, C.wait, 'WAIT...', 540, 420, 150, '#fff', -4, 2) }; };

const SHORT = {
  duration: 29.2, music: 'badinerie', captionY: 1570,
  gain: { whoosh: .3, party: .4, ding: .4, lamp: .5, wahwah: .35 },
  init() {
    const c = (w, n = 0) => cue(w, n);
    Object.assign(C, { what: c('what'), were: c('were'), tooth: c('tooth'), first: c('first'), night: c('night'), one0: c('one'), one1: c('one', 1), easy: c('easy'), but: c('but'), pillow: c('pillow'), so: c('so'), heavy: c('heavy'), dont0: c("don't"), kid: c('kid'), the2: c('the', 2), rolls: c('rolls'), over: c('over'), youre: c("you're"), pancake: c('pancake'), dont1: c("don't", 1),
      and: c('and'), forgot: c('forgot'), hundred0: c('hundred'), fine: c('fine'), next: c('next'), a100: c('hundred', 1) - .1, hundred1: c('hundred', 1), dollars1: c('dollars', 1), that: c('that'), whole: c('whole'), loose: c('loose'), even: c('even'), grandpa: c('grandpa'), all: c('all', 1), wait: c('wait'), what1: c('what', 1) });
  },
  shots: () => [[0, hook], [C.first - .2, jobShot], [C.but - .2, heavyShot], [C.the2 - .15, rollShot], [C.and - .2, coinShot], [C.next - .2, morningShot], [C.that - .05, townShot], [C.even - .2, grandpaShot], [C.wait - .15, wait, 'cut'], [C.what1 - .05, (t, l) => hook(t, l, C.what1 - C.what), 'cut']],
  sfx: () => [['pop', 0], ['pop', C.tooth - .05], ['lamp', C.first - .25], ['pop', C.one0], ['ding', C.one1], ['pop', C.easy], ['whoosh', C.but - .25], ['pop', C.dont0], ['whoosh', C.rolls], ['pop', C.over + .1], ['wahwah', C.youre], ['whoosh', C.and - .25], ['pop', C.forgot], ['ding', C.hundred0 - .1], ['pop', C.fine], ['whoosh', C.next - .25], ['party', C.a100], ['whoosh', C.that - .1], ['pop', C.whole], ['pop', C.loose], ['whoosh', C.even - .25], ['pop', C.grandpa], ['ding', C.all], ['pop', C.wait], ['pop', C.tooth + C.what1 - C.what - .05]],
  captions: t => t > C.first - .3 && t < C.wait - .1,
};
