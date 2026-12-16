// Short 13, "What if you were born a vampire?" About 31 s. Running joke: "Can I come in?" The last line is the first, so it loops.
// Engine: engine/short.js. Cue times come from words.js.
const PALE = '#E6E3F4', BLACK = '#2C2A3A', RED = '#E5483D', WINE = '#A3213B', BLUE = '#4AA8E0', SKIN = '#F1C9A8', NIGHT = '#2B2F63', GOLD = '#FFD34D', GREEN = '#57B85C', WOOD = '#B67B4B', PURPLE = '#7B6CF6';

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
// The vampire ("you"): cape, widow's peak, two small fangs. Centred on the face. up: arms 0..1; wet: soaked hair and drips
function vampire(t, { mood = 'neutral', up = 0, wet = false } = {}) {
  const a = s => `M${s * 100} 190 Q${s * 190} ${lerp(240, 190, up)} ${s * 200} ${lerp(320, 10, up)}`, fangY = { happy: 56, wow: 0, scared: 0, sad: 0 }[mood] ?? 72;
  return path(`M-130 130 Q${lerp(-190, -330, up)} ${lerp(330, 200, up)} -230 520 Q-170 490 -130 520 Q-60 490 0 520 Q60 490 130 520 Q170 490 230 520 Q${lerp(190, 330, up)} ${lerp(330, 200, up)} 130 130 Z`, WINE) + box(-85, 400, 70, 130, BLACK, 12) + box(15, 400, 70, 130, BLACK, 12) + box(-110, 490, 100, 44, '#15141F', 20) + box(10, 490, 100, 44, '#15141F', 20)
    + limb(a(-1), BLACK, 50) + limb(a(1), BLACK, 50) + dot(-200, lerp(330, 0, up), 34, PALE) + dot(200, lerp(330, 0, up), 34, PALE) + box(-120, 110, 240, 320, BLACK, 60) + path('M-50 112 L0 260 L50 112 Z', '#fff')
    + path('M-120 160 Q-230 60 -190 -30 Q-150 60 -60 130 Z M120 160 Q230 60 190 -30 Q150 60 60 130 Z', RED) + path('M-128 -20 Q-190 -50 -176 10 Q-160 40 -124 30 Z M128 -20 Q190 -50 176 10 Q160 40 124 30 Z', PALE) + dot(0, 0, 134, PALE, 8) + path('M0 156 L-54 128 V184 Z M0 156 L54 128 V184 Z', RED, 6)
    + (wet ? path('M-138 20 Q-160 -150 0 -154 Q160 -150 138 20 L112 -30 L90 10 L64 -50 L34 -14 L4 -54 L-30 -10 L-58 -50 L-86 10 L-112 -30 Z', BLACK) + many(5, i => { const p = (t * 1.3 + i * .2) % 1; return fade(path(`M${-110 + i * 55} ${40 + p * 300} q-12 22 0 30 q12 -8 0 -30 Z`, '#8FD3FF', 4), 1 - p); }) : path('M-138 10 Q-160 -154 0 -156 Q160 -154 138 10 Q120 -80 60 -92 L0 -36 L-60 -92 Q-120 -80 -138 10 Z', BLACK))
    + at(0, 40, .95, 0, face(mood)) + (fangY ? path(`M-24 ${fangY} l8 26 l10 -24 Z M24 ${fangY} l-8 26 l-10 -24 Z`, '#fff', 4) : '');
}
const garlic = path('M0 -70 Q10 -40 50 -20 Q90 20 50 60 Q0 80 -50 60 Q-90 20 -50 -20 Q-10 -40 0 -70 Z', '#FBF6EA', 6) + path('M0 -40 Q-30 10 -14 66 M0 -40 Q30 10 14 66', 'none', 5);
const pizza = path('M-210 -120 Q0 -200 210 -120 L0 240 Z', '#FFD36B') + path('M-230 -110 Q0 -230 230 -110 Q226 -160 190 -176 Q0 -260 -190 -176 Q-226 -160 -230 -110 Z', '#D9954F') + at(-80, -50, .55, -20, garlic) + at(70, -60, .55, 20, garlic) + at(0, 60, .55, 0, garlic);
const nope = (t, at0) => t > at0 ? at(540, 340, pop(t, at0, .18), -6, word(0, 0, 230, 'NOPE', RED, 22)) : '';
const bread = path('M-150 30 Q-170 -50 -90 -50 H90 Q170 -50 150 30 Q0 60 -150 30 Z', '#E0A458') + path('M-90 -40 L-70 30 M-30 -44 L-10 38 M30 -44 L50 36 M90 -40 L106 28', 'none', 8) + many(7, i => `<circle cx="${-110 + i * 36}" cy="${-20 + i % 2 * 24}" r="7" fill="${GREEN}"/>`);
const granny = (mood) => box(-150, 110, 300, 420, '#E88BB0', 90) + path('M-110 150 Q0 220 110 150', 'none', 8) + dot(0, -160, 70, '#EDEDED') + dot(0, 0, 130, SKIN, 8) + path('M-134 0 Q-150 -150 0 -150 Q150 -150 134 0 Q100 -84 0 -84 Q-100 -84 -134 0 Z', '#EDEDED') + at(0, 36, .9, 0, face(mood)) + dot(-42, 0, 38, 'none', 7) + dot(42, 0, 38, 'none', 7) + path('M-4 0 H4', 'none', 7);
const rain = t => many(46, i => { const h = n => (Math.sin(i * n) * 43758.5 % 1 + 1) % 1, y = ((t * 1900 + h(12.9) * 2100) % 2100) - 100, x = i * 27 - 30 + h(78.2) * 40 - y * .08; return `<path d="M${x} ${y} l-10 74" stroke="#9FD4F5" stroke-width="7" stroke-linecap="round" opacity=".75"/>`; });
const street = (t, wall = '#8E7BB5') => room(wall, '#4B4F6E') + many(5, r => many(6, i => `<rect x="${i * 240 - 160 + (r % 2) * 120}" y="${180 + r * 250}" width="110" height="34" rx="8" fill="#000" opacity=".1"/>`)) + box(60, 620, 210, 260, '#FFE08A', 12) + path('M165 620 V880 M60 750 H270', 'none', 8);
const ask = (t, at0, end, size = 84) => say(t, at0 - .05, end, 'Can I come in?', 440, 470, size);

// ---------- shots ----------
const C = {};
const hook = (t, l, offset = 0) => { const u = t - offset, words = [['WHAT IF YOU', 340, 108, '#fff', C.what], ['WERE BORN', 470, 108, '#fff', C.were], ['A VAMPIRE?', 630, 144, GOLD, C.vampire]];
  const zin = outBack(prog(u, 0, .45)), [dx, dy] = shake(u, [C.vampire], 30), wow = u > C.vampire;
  return { world: cam(burst(540, 1150, u, '#B5304A', '#C6425B') + at(500, 1000, lerp(2, 1.2, zin), Math.sin(u * 3) * 5, vampire(u, { mood: wow ? 'wow' : 'happy', up: wow ? 1 : .2 })), 1 + u * .03, 540, 1000, dx, dy),
    over: words.map(([s, y, z, c, w]) => at(540, y, pop(u, w, .22), 0, word(0, 0, z, s, c, 18))).join('') + T(900, 1850, 1.05, { mood: wow ? 'shocked' : 'happy', pose: wow ? 'alarm' : 'point', rot: -4 }, t) };
};
// You look amazing. Probably. The mirror won't say.
const mirrorShot = (t, l) => { const m = t > C.mirror, z = smooth(prog(t, C.probably, C.mirror + .2)), comb = path('M-70 -20 H70 V10 H-70 Z M-56 10 V44 M-34 10 V44 M-12 10 V44 M10 10 V44 M32 10 V44 M54 10 V44', BLUE, 7);
  const glass = box(700, 1150, 140, 230, WOOD, 12) + `<ellipse cx="770" cy="850" rx="230" ry="330" fill="${GOLD}" ${S(9)}/><ellipse cx="770" cy="850" rx="190" ry="290" fill="#CDEBF7" ${S(7)}/><path d="M650 780 L770 640 M670 880 L850 670" stroke="#fff" stroke-width="18" stroke-linecap="round" opacity=".8"/>`;
  const world = room('#6B4A86', '#4B3560') + glass + at(770, 900 + Math.sin(t * 6) * 8, .9, -20 + Math.sin(t * 8) * 8, comb) + at(290, 960, 1.05, Math.sin(t * 3) * 3, vampire(t, { mood: m ? 'sad' : t > C.probably ? 'neutral' : 'happy', up: t > C.amazing && t < C.probably ? .9 : .1 })) + (t > C.amazing && t < C.probably ? '' : at(500, 1290 + Math.sin(t * 6) * 8, .8, -20 + Math.sin(t * 8) * 8, comb))
    + (t > C.amazing && t < C.probably ? many(6, i => { const a = i * 1.05 + t; return at(300 + Math.cos(a) * 330, 900 + Math.sin(a) * 330, .5 + Math.sin(t * 8 + i) * .2, t * 60, path('M0 -60 Q8 -8 60 0 Q8 8 0 60 Q-8 8 -60 0 Q-8 -8 0 -60 Z', GOLD, 6)); }) : '');
  return { world: cam(world, 1 + z * .16, lerp(540, 700, z), 950), over: t < C.probably ? big(t, C.amazing, 99, 'AMAZING!', 320, 160) : !m ? label(540, 320, 'probably.', -4, pop(t, C.probably, .25) * 1.4) : label(640, 330, 'nobody here', 4, pop(t, C.wont, .25) * 1.3) };
};
// Garlic pizza? Nope.
const pizzaShot = (t, l) => { const n = t > C.nope0, [dx, dy] = shake(t, [C.nope0], 30), near = smooth(prog(t, C.garlic, C.nope0));
  const world = burst(540, 1050, t, '#D98A2B', '#E89A3C') + at(lerp(830, 770, near), 1090, 1.1, Math.sin(t * 4) * 4, pizza) + many(3, i => fade(path(`M${690 + i * 80} ${830 - (t * 90 + i * 40) % 100} q-30 -35 0 -70 q30 -35 0 -70`, 'none', 14), .35)) + at(lerp(290, n ? 230 : 340, n ? smooth(prog(t, C.nope0, C.nope0 + .2)) : near), 930, 1, n ? -14 : near * 8, vampire(t, { mood: n ? 'wow' : 'happy', up: n ? 1 : .1 }));
  return { world: cam(world, 1 + punch(t, [C.nope0], .14), 540, 1000, dx, dy), over: n ? nope(t, C.nope0) : stamp(t, C.garlic, 'GARLIC PIZZA', 540, 290, 105, '#D9672B') };
};
// Sunny beach? Nope: sunglasses and smoke.
const beachShot = (t, l) => { const n = t > C.nope1, [dx, dy] = shake(t, [C.nope1], 30);
  const world = `<rect x="-400" y="-400" width="1880" height="2720" fill="#8EDBF5"/>` + many(12, i => at(850, 620, 1, i * 30 + t * 30, path('M0 -170 L24 -230 L-24 -230 Z', '#FFB03B', 6))) + dot(850, 620, 140, GOLD) + at(850, 630, .9, 0, face('happy')) + path('M-400 980 H1480 V1300 H-400 Z', '#3E9BD0') + path('M-400 1200 Q200 1140 1480 1230 V2400 H-400 Z', '#F5DDA0')
    + at(390, 940, 1.05, n ? Math.sin(t * 50) * 3 : 0, vampire(t, { mood: n ? 'scared' : 'happy', up: n ? 1 : .3 }) + path('M-130 -20 H130', 'none', 14) + path('M-100 -22 H-12 Q-14 36 -56 36 Q-98 36 -100 -22 Z M100 -22 H12 Q14 36 56 36 Q98 36 100 -22 Z', K)) + (n ? many(9, i => { const p = (t * 1.1 + i * .11) % 1; return fade(dot(390 + Math.sin(i * 2.1) * 150 + p * 30, 860 - p * 420, 34 + p * 46, '#B9BDC4', 5), 1 - p); }) : '');
  return { world: cam(world, 1 + punch(t, [C.nope1], .14), 480, 1000, dx, dy), over: n ? nope(t, C.nope1) : stamp(t, C.sunny, 'SUNNY BEACH', 540, 270, 110, BLUE) };
};
// You can't enter a house without an invitation: he bounces off thin air.
const ruleShot = (t, l) => { const hit = [C.enter, C.house + .05], last = hit.filter(h => t > h).at(-1), d = last === undefined ? 0 : t - last, back = last === undefined ? 0 : Math.sin(Math.min(1, d * 2.6) * 3.14) * 110, [dx, dy] = shake(t, hit, 34), inv = t > C.without;
  const world = street(t) + moon(170, 470, 70) + at(780, 1000, 1, 0, door(1, RED, '#FFE9B8', box(-100, 200, 200, 24, WOOD) + path('M-76 224 V380 M76 224 V380', 'none', 12) + at(0, 150, .7, 0, garlic))) + at(lerp(-100, 330, smooth(prog(t, C.and - .2, C.enter))) - back, 930, 1, -back * .12, vampire(t, { mood: inv ? 'sad' : last !== undefined && d < .4 ? 'wow' : 'neutral', up: last !== undefined && d < .4 ? 1 : .1 })) + (last !== undefined && d < .35 ? at(580, 930, 1 + d * 2, d * 60, path('M0 -110 L24 -34 L100 -50 L40 4 L96 66 L20 44 L0 120 L-20 44 L-96 66 L-40 4 L-100 -50 L-24 -34 Z', '#fff')) : '');
  return { world: cam(world, 1 + l * .02, 560, 950, dx, dy), over: !inv ? (last !== undefined ? big(t, last, last + .9, 'BONK!', 330, 180, '#fff') : '') : stamp(t, C.without, 'INVITE ONLY', 540, 290, 115, PURPLE) };
};
// Can I come in? No. Can I come in? We're not buying anything.
const askShot = (t, l) => { const second = t > C.can1 - .25, open = second ? smooth(prog(t, C.were1 - .2, C.were1)) * (1 - smooth(prog(t, C.anything + .35, C.anything + .5))) : smooth(prog(t, C.no - .15, C.no)) * (1 - smooth(prog(t, C.no + .35, C.no + .45))), [dx, dy] = shake(t, [C.no, C.no + .45, C.anything + .5], 26);
  const world = street(t, second ? '#5E8C86' : '#8E7BB5') + at(770, 1000, 1, 0, door(open, second ? GREEN : BLUE, '#FFE9B8', open > .05 ? at(0, -110, .92, 0, person(second ? 'neutral' : 'sad', second ? { shirt: GOLD, hair: '#2B2B2B' } : { shirt: '#F2803B', hair: '#A84A3F' })) : '')) + at(250, 930, 1, Math.sin(t * 3) * 2, vampire(t, { mood: (second ? t > C.were1 : t > C.no) ? 'sad' : 'happy', up: .1 }));
  return { world: cam(world, 1 + punch(t, [C.no], .12) + l * .01, 560, 950, dx, dy), over: ask(t, C.can0, C.no - .1) + (second ? ask(t, C.can1, C.were1 - .15) : big(t, C.no, C.can1 - .25, 'NO.', 340, 230, RED)) + (t > C.were1 ? at(540, 310, pop(t, C.were1, .22), -4, word(0, 0, 96, "WE'RE NOT BUYING", '#fff', 18) + word(0, 130, 120, 'ANYTHING', GOLD, 18)) : '') };
};
// Then it rains. Can I come in?
const rainShot = (t, l) => { const fl = t > C.rains && (t - C.rains) < .13, q = t > C.can2 - .1;
  const world = street(t, '#4A4F7A') + at(770, 1000, 1, 0, door(0, WINE, '#FFE9B8')) + `<ellipse cx="310" cy="1480" rx="${240 * smooth(prog(t, C.rains, C.can2 + .6))}" ry="30" fill="#8FC9EE" opacity=".8"/>` + at(310, 940, q ? 1.06 : 1, Math.sin(t * 46) * 1.4, vampire(t, { mood: 'sad', wet: t > C.rains })) + (t > C.then ? rain(t) : '') + (fl ? `<rect x="-400" y="-400" width="1880" height="2720" fill="#fff" opacity=".4"/>` : '');
  return { world: cam(world, 1 + l * .05, 420, 950), over: !q ? (t > C.rains ? at(540, 330, pop(t, C.rains, .22), -4, word(0, 0, 150, 'GREAT.', '#8FD3FF', 20)) : '') : say(t, C.can2 - .05, 99, 'can i come in?', 500, 480, 60) };
};
// A little old lady opens the door. Come in, dear! You're so pale.
const ladyShot = (t, l) => { const open = smooth(prog(t, C.opens, C.door)), came = t > C.come, pale = t > C.youre, [dx, dy] = shake(t, [C.come], 16);
  const world = street(t, '#4A4F7A') + (open > 0 ? `<path d="M560 640 L180 1380 L120 1700 L1100 1700 L920 1380 V640 Z" fill="#FFE9A8" opacity="${open * .3}"/>` : '') + at(770, 1000, 1, 0, door(open, WINE, '#FFE9B8', open > .05 ? at(0, -70, .84, came ? Math.sin(t * 7) * 3 : 0, granny('happy')) : '')) + at(pale ? 340 : 270, 940, 1, 0, vampire(t, { mood: came ? (pale ? 'wow' : 'happy') : open > .4 ? 'wow' : 'sad', wet: true, up: came && !pale ? .6 : 0 })) + (pale ? limb('M680 1110 Q580 1060 470 985', SKIN, 44) : '') + rain(t);
  return { world: cam(world, 1 + (came ? .06 : 0) + punch(t, [C.come], .1), 560, 950, dx, dy), over: came ? (pale ? say(t, C.youre, 99, 'so pale!', 580, 440, 90, '#FFD9E6', 1) : at(540, 320, pop(t, C.come, .22), -4, word(0, 0, 112, 'COME IN, DEAR!', GOLD, 18))) : '' };
};
// Eat! It's... garlic bread.
const dinnerShot = (t, l) => { const g = t > C.garlic1, [dx, dy] = shake(t, [C.eat, C.garlic1], 26);
  const world = room('#F0C9A0', '#B67B4B') + box(60, 420, 220, 240, NIGHT, 12) + at(300, 900, 1, g ? Math.sin(t * 50) * 3 : 0, vampire(t, { mood: g ? 'scared' : t > C.its ? 'wow' : 'happy', up: .05 })) + at(790, 880, .95, Math.sin(t * 5) * 3, granny('happy')) + box(-60, 1290, 1200, 80, WOOD, 20) + box(-20, 1370, 1120, 600, '#9A6238', 0)
    + at(540, 1270, pop(t, C.eat - .05, .25), 0, `<ellipse cx="0" cy="30" rx="250" ry="46" fill="#fff" ${S(7)}/>` + at(0, -10, 1.25, 0, bread) + (g ? at(-210, -20, .7, -10, garlic) + at(210, -20, .7, 10, garlic) : '')) + many(3, i => fade(path(`M${460 + i * 80} ${1150 - (t * 60 + i * 30) % 70} q-26 -34 0 -68 q26 -34 0 -68`, 'none', 10), .4));
  return { world: cam(world, 1 + punch(t, [C.eat, C.garlic1], .1) + (g ? .05 : 0), 480, 1000, dx, dy), over: g ? stamp(t, C.garlic1, 'GARLIC BREAD', 540, 290, 105, RED) : big(t, C.eat, 99, 'EAT!', 330, 200) };
};
const wait = (t, l) => { const z = lerp(1.2, 2.4, smooth(prog(t, C.wait - .1, C.what1 - .05)));
  return { world: cam(burst(540, 1000, t, '#B5304A', '#C6425B') + at(540, 1000, 1, 0, vampire(t, { mood: 'neutral' })), z, 540, 1000), over: shout(t, C.wait, 'WAIT...', 540, 420, 150, '#fff', -4, 2) }; };

const SHORT = {
  duration: 30.9, music: 'the-tightrope', captionY: 1570,
  gain: { whoosh: .3, party: .4, wahwah: .35, knock: .5, thunder: .45 },
  init() {
    const c = (w, n = 0) => cue(w, n);
    Object.assign(C, { what: c('what'), were: c('were'), vampire: c('vampire'), you1: c('you', 1), amazing: c('amazing'), probably: c('probably'), mirror: c('mirror'), wont: c("won't"), garlic: c('garlic'), nope0: c('nope'), sunny: c('sunny'), nope1: c('nope', 1), and: c('and'), enter: c('enter'), house: c('house'), without: c('without'),
      can0: c('can'), no: c('no'), can1: c('can', 1), were1: c("we're"), anything: c('anything'), then: c('then'), rains: c('rains'), can2: c('can', 2), a1: c('little') - .18, opens: c('opens'), door: c('door'), come: c('come', 3), youre: c("you're"), eat: c('eat'), its: c("it's"), garlic1: c('garlic', 1), wait: c('wait'), what1: c('what', 1) });
  },
  shots: () => [[0, hook], [C.you1 - .2, mirrorShot], [C.garlic - .2, pizzaShot], [C.sunny - .2, beachShot], [C.and - .2, ruleShot], [C.can0 - .3, askShot], [C.then - .2, rainShot], [C.a1 - .2, ladyShot], [C.eat - .2, dinnerShot], [C.wait - .15, wait, 'cut'], [C.what1 - .05, (t, l) => hook(t, l, C.what1 - C.what), 'cut']],
  sfx: () => [['pop', 0], ['pop', C.vampire - .05], ['whoosh', C.you1 - .25], ['pop', C.amazing], ['pop', C.probably], ['whoosh', C.garlic - .25], ['pop', C.nope0], ['whoosh', C.sunny - .25], ['pop', C.nope1], ['whoosh', C.and - .25], ['pop', C.enter], ['pop', C.house + .05], ['pop', C.without], ['knock', C.can0 - .75], ['pop', C.no], ['wahwah', C.anything + .4], ['whoosh', C.then - .25], ['thunder', C.rains], ['whoosh', C.a1 - .25], ['party', C.come], ['whoosh', C.eat - .25], ['pop', C.eat], ['wahwah', C.garlic1 + .45], ['pop', C.wait], ['pop', C.vampire + C.what1 - C.what - .05]],
  captions: t => t > C.you1 - .3 && t < C.wait - .1,
};
