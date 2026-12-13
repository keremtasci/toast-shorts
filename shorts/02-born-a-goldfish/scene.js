// Short 02, "What if you were born a goldfish?" About 40 s. The last line is the first line, so the short loops.
// Engine: engine/short.js. Cue times come from words.js, so a new take of the voice only needs words.js redone.
const ORANGE = '#FF8A2B', ORANGE2 = '#E8651A', WATER = '#9ED6F2', SAND = '#F2D49B', PINK = '#E88BB0';
const BX = 540, BY = 930, R = 400, TOP = BY - R * .8, WL = 690; // bowl centre, radius, rim height, water line

// ---------- characters and props ----------
// The goldfish ("you"), facing right, centred on (0, 0). mood: neutral wow scared happy chomp.
function fish({ mood = 'neutral', flip = 1, t = 0, rot = 0 } = {}) {
  const wag = Math.sin(t * 14) * 9;
  const eye = { neutral: dot(42, -16, 22, '#fff', 5) + `<circle cx="48" cy="-14" r="10" fill="${K}"/>`,
    wow: dot(42, -18, 31, '#fff', 5) + `<circle cx="44" cy="-18" r="9" fill="${K}"/><circle cx="52" cy="-26" r="5" fill="#fff"/>`,
    scared: dot(42, -16, 28, '#fff', 5) + `<circle cx="42" cy="-16" r="5" fill="${K}"/>` + path('M20 -58 L62 -48', 'none', 6),
    happy: path('M24 -14 Q42 -36 60 -14', 'none', 7), chomp: path('M24 -14 Q42 -36 60 -14', 'none', 7) }[mood];
  const mouth = { wow: `<ellipse cx="90" cy="14" rx="9" ry="12" fill="${K}"/>`, scared: path('M80 18 Q88 10 96 18', 'none', 5), chomp: `<path d="M74 4 L100 14 L74 24 Z" fill="${K}"/>` }[mood] ?? path('M78 14 Q87 22 96 12', 'none', 5);
  return `<g transform="scale(${flip} 1) rotate(${rot})"><g transform="rotate(${wag} -80 0)">${path('M-78 0 L-165 -62 Q-138 0 -165 62 Z', ORANGE2)}</g>`
    + path('M-30 -54 Q0 -118 52 -50', ORANGE2) + `<ellipse cx="0" cy="0" rx="100" ry="64" fill="${ORANGE}" ${S()}/>` + path('M-40 -30 Q-28 0 -40 30 M-10 -36 Q2 0 -10 36', 'none', 5).replace(K, '#F7B57A')
    + `<g transform="rotate(${-wag} -10 30)">${path('M-10 30 Q0 72 34 52 Z', ORANGE2, 6)}</g>` + eye + mouth + '</g>';
}
const castle = (s = 1, t = 0) => `<g transform="scale(${s})">${box(-100, -150, 200, 150, PINK, 6)}${box(-125, -235, 70, 235, PINK, 6)}${box(55, -235, 70, 235, PINK, 6)}`
  + many(3, i => box(-128 + i * 24, -255, 16, 24, PINK, 3, 5) + box(52 + i * 24, -255, 16, 24, PINK, 3, 5)) + path('M-35 0 V-70 Q0 -110 35 -70 V0', '#7A3B5C')
  + path('M90 -255 V-330', 'none', 6) + `<path d="M90 -330 Q${125 + Math.sin(t * 6) * 8} -318 140 -300 Q118 -298 90 -290 Z" fill="#FFD34D" ${S(5)}/>` + box(-110, -200, 20, 30, '#7A3B5C', 3, 4) + '</g>';
const pebble = (s = 1, look = 0) => `<g transform="scale(${s})"><ellipse cx="0" cy="-36" rx="66" ry="42" fill="#9AA0A8" ${S()}/>`
  + `<circle cx="${-20 + look * 4}" cy="-44" r="6" fill="${K}"/><circle cx="${20 + look * 4}" cy="-44" r="6" fill="${K}"/>` + path('M-36 -64 L-10 -56 M36 -64 L10 -56', 'none', 7) + path('M-12 -22 H12', 'none', 6)
  + `<path d="M-16 -4 L0 -12 L16 -4 L16 8 L0 0 L-16 8 Z" fill="#E5483D" ${S(4)}/></g>`;
const bubbles = (t, x, y, n = 6) => many(n, i => { const q = (t * .45 + i / n) % 1; return `<circle cx="${x + Math.sin(q * 9 + i) * 18}" cy="${y - q * 520}" r="${7 + i % 3 * 4}" fill="#fff" opacity="${.9 * (1 - q)}" ${S(3)}/>`; });
const label = (x, y, s, rot = -4, p = 1, c = '#fff') => at(x, y, p, rot, box(-s.length * 21 - 30, -46, s.length * 42 + 60, 84, c, 16) + hand(0, 16, 48, s));

// The whole set: table, bowl, water, sand, castle, pebble; `inside` is drawn in the water (fish, flakes).
function bowlSet(t, { inside = '', behind = '', castleS = 1, pebbleS = 1, wobble = 0, room = '#FFF4D6' } = {}) {
  const w = wobble * Math.sin(t * 30) * 14, water = `M${BX - 314} ${WL + w} Q${BX} ${WL - w * 2} ${BX + 314} ${WL - w} A${R} ${R} 0 1 1 ${BX - 314} ${WL + w} Z`;
  return `<rect x="-400" y="-400" width="1880" height="2720" fill="${room}"/>` + box(-60, 240, 300, 360, '#BDE6F6', 12) + path('M90 240 V600 M-60 420 H240') + `<rect x="-400" y="1360" width="1880" height="1000" fill="#D9B98A"/>` + path('M-400 1360 H1480')
    + box(120, 1320, 840, 46, '#B67B4B', 10) + path('M190 1366 V1700 M890 1366 V1700')
    + `<clipPath id="bowl"><path d="${water}"/></clipPath><path d="${water}" fill="${WATER}"/>`
    + `<g clip-path="url(#bowl)">${behind}<path d="M100 1215 Q540 1170 980 1215 V1400 H100 Z" fill="${SAND}" ${S(6)}/>${at(410, 1225, castleS, 0, castle(1, t))}${at(700, 1240, pebbleS, 0, pebble(1, Math.sin(t)))}`
    + `<path d="M${BX - 250} 1110 q-20 -60 0 -120 q20 -60 0 -120" fill="none" stroke="#57B85C" stroke-width="16" stroke-linecap="round"/>${inside}${bubbles(t, 820, 1180, 5)}</g>`
    + `<path d="M${BX - 240} ${TOP} A${R} ${R} 0 1 0 ${BX + 240} ${TOP}" fill="none" ${S(9)}/><ellipse cx="${BX}" cy="${TOP}" rx="240" ry="28" fill="none" ${S(9)}/>`
    + `<path d="M${BX + 250} ${BY - 210} Q${BX + 330} ${BY - 90} ${BX + 320} ${BY + 40}" stroke="#fff" stroke-width="18" stroke-linecap="round" fill="none" opacity=".8"/>`;
}
// Camera keys [time, zoom, x, y]: moves quickly (0.35 s) to each key and holds.
function camKeys(t, keys) {
  let k = keys[0].slice(1); for (const [a, ...v] of keys) { if (t < a) break; const p = smooth(prog(t, a, a + .35)), prev = k; k = prev.map((x, i) => lerp(x, v[i], p)); }
  return k;
}
const swim = (t, speed = 1.6, rx = 220, ry = 110, cy = 980) => { const a = t * speed; return [BX + Math.cos(a) * rx, cy + Math.sin(a) * ry, -Math.sin(a) >= 0 ? 1 : -1]; };
const rays = o => o <= 0 ? '' : `<g opacity="${o}">${[[440, 60], [560, 90], [690, 50]].map(([x, w]) => `<path d="M${x - w} -400 L${x + w} -400 L${x + w * 2.2} 1300 L${x - w * 2.2} 1300 Z" fill="#FFF3B0" opacity=".35"/>`).join('')}</g>`;
// A giant hand from the sky shaking a food tin; flakes fall into the water and sink.
const tin = (t, t0, t1) => { const p = smooth(prog(t, t0, t0 + .5)) * (1 - smooth(prog(t, t1, t1 + .5))), y = lerp(-500, 330, p), sh = Math.sin(t * 28) * 10 * p;
  return p <= 0 ? '' : `<g transform="translate(${720 + sh} ${y}) rotate(-28)">${path('M60 -420 L60 -60', 'none', 0)}<path d="M40 -700 L40 -120" stroke="${K}" stroke-width="130" stroke-linecap="round"/><path d="M40 -700 L40 -120" stroke="#F1C9A8" stroke-width="112" stroke-linecap="round"/>`
    + box(-70, -110, 150, 190, '#E5483D', 14) + box(-70, -110, 150, 40, '#C9CDD2', 10) + at(5, 20, .3, 0, fish({ mood: 'happy' })) + many(4, i => `<ellipse cx="${-20 + i * 24}" cy="-150" rx="20" ry="34" fill="#F1C9A8" ${S(6)}/>`) + '</g>'; };
const flakes = (t, t0, n = 26) => t < t0 ? '' : many(n, i => { const d = t - t0 - (i % 9) * .09; if (d < 0) return ''; const x = 600 + ((i * 97) % 200) - 100 + Math.sin(d * 3 + i) * 30, y0 = 420 + d * 900, y = y0 < WL ? y0 : WL + (y0 - WL) * .18;
  return y > 1200 ? '' : `<rect x="${x}" y="${y}" width="16" height="16" rx="3" fill="${['#FFD34D', '#E8651A', '#E5483D'][i % 3]}" transform="rotate(${i * 40 + d * 90} ${x} ${y})" ${S(3)}/>`; });

// ---------- shots ----------
const C = {};
// Title card, also the last shot (offset = when its "what" starts), so the end runs straight into the start.
const hook = (t, l, offset = 0) => { const u = t - offset, words = [['WHAT IF YOU', 380, 112, '#fff', C.what], ['WERE BORN', 510, 112, '#fff', C.were], ['A GOLDFISH?', 680, 136, ORANGE, C.goldfish]];
  const zin = outBack(prog(u, 0, .45)), [dx, dy] = shake(u, [C.goldfish], 30);
  return { world: cam(burst(540, 1150, u, '#4AA8E0', '#7CC4EC') + bubbles(u, 200, 1500, 8) + bubbles(u + .5, 880, 1600, 6) + at(470, 1250, lerp(3.2, 2, zin), lerp(-20, 0, zin), fish({ mood: u > C.goldfish ? 'wow' : 'neutral', t: u, rot: Math.sin(u * 3) * 5 })), 1 + u * .03, 540, 1000, dx, dy),
    over: words.map(([s, y, z, c, w]) => at(540, y, pop(u, w, .22), 0, word(0, 0, z, s, c))).join('') + T(880, 1840, 1.1, { mood: u > C.goldfish ? 'shocked' : 'happy', pose: u > C.goldfish ? 'alarm' : 'point', rot: -4 }, t) };
};
const palace = (t, l) => { const [z, cx, cy] = camKeys(t, [[0, 1, 540, 960], [C.palace, 1.06, 540, 900], [C.castle - .2, 1.45, 410, 1080], [C.very - .1, 1.9, 700, 1170]]);
  const [fx, fy, f] = swim(t, 1.1, 200, 70, 900), [dx, dy] = shake(t, [C.good, C.palace], 18);
  const world = bowlSet(t, { inside: at(fx, fy, .8, 0, fish({ mood: 'happy', flip: f, t })), castleS: pop(t, C.castle - .1, .35), pebbleS: pop(t, C.pebble - .25, .35) });
  const crown = t > C.palace ? at(540, 520 - Math.sin(t * 4) * 8, pop(t, C.palace, .3), 0, path('M-110 40 L-120 -60 L-60 -10 L0 -80 L60 -10 L120 -60 L110 40 Z', '#FFD34D') + many(3, i => dot(-60 + i * 60, 10, 12, ['#E5483D', '#4AA8E0', '#57B85C'][i], 5))) : '';
  const tags = label(260, 610, 'glass bowl', -6, pop(t, C.one, .3) * (1 - prog(t, C.castle - .3, C.castle - .1))) + (t > C.serious ? label(700, 1020, 'very serious', 5, pop(t, C.serious, .3)) : '');
  return { world: cam(world + crown + tags, z + punch(t, [C.palace]), cx, cy, dx, dy), over: t < C.one ? stamp(t, C.good, 'GOOD NEWS', 540, 300, 100, '#57B85C') : '' };
};
const tour = (t, l) => { const stops = [[C.castle2, 410, 1080, 'CASTLE.'], [C.pebble2, 700, 1170, 'PEBBLE.'], [C.castle3, 410, 1080, 'CASTLE!']];
  const [z, cx, cy] = camKeys(t, [[0, 1, 540, 960], ...stops.map(([a, x, y]) => [a - .15, 1.5, x, y])]), [dx, dy] = shake(t, [C.castle3, C.wow], 22);
  const near = t > C.castle2 - .5, fpos = near ? (() => { let s = stops[0]; for (const st of stops) if (t > st[0] - .5) s = st; return [s[1] + 170, s[2] - 60, -1]; })() : swim(t, 3.2, 230, 110, 960);
  const mood = t > C.castle3 ? 'wow' : 'neutral', world = bowlSet(t, { inside: at(fpos[0], fpos[1], .8, 0, fish({ mood, flip: fpos[2], t })) + (t < C.castle2 ? speedLines(.5) : '') });
  const sparkle = t > C.castle3 ? at(410, 900, pop(t, C.castle3, .3), t * 20, many(8, i => `<path d="M${Math.cos(i * .785) * 90} ${Math.sin(i * .785) * 90} L${Math.cos(i * .785) * 150} ${Math.sin(i * .785) * 150}" stroke="#FFD34D" stroke-width="14" stroke-linecap="round"/>`)) : '';
  const raise = smooth(prog(t, C.who - .15, C.who + .25)) * (1 - smooth(prog(t, C.then - .5, C.then - .2)));
  return { world: cam(world + sparkle, z + punch(t, stops.map(s => s[0]), .1), cx, cy, dx, dy),
    over: (t < C.castle2 - .2 ? stamp(t, C.world - .05, 'WORLD TOUR', 540, 300, 96, '#4AA8E0') : '') + stops.map(([a, , , s], i) => t > a && t < (stops[i + 1]?.[0] ?? 99) ? at(540, 520, pop(t, a, .2), i % 2 ? 4 : -4, word(0, 0, 130, s, i === 2 ? '#FFD34D' : '#fff', 16)) : '').join('')
      + shout(t, C.wow, 'WOW', 540, 700, 170, ORANGE, -6, 1.2) + (raise > 0 ? T(lerp(1300, 860, raise), 1800, 1.1, { mood: 'happy', pose: 'explain', rot: -8 }, t) + (t > C.built ? label(800, 1330, 'me!', 6, pop(t, C.built, .25)) : '') : '') };
};
const feed = (again, t, l) => { const open = again ? C.sky2 : C.sky, food = again ? C.sky2 + .5 : C.food, best = again ? C.best2 : C.best, end = again ? C.someone : C.ten;
  const fy = lerp(980, 760, smooth(prog(t, food + .2, food + .9))), [fx] = swim(t, .8, 120, 0, 0), chomp = t > food + .6 && (t * 6 % 1) < .5;
  const [dx, dy] = shake(t, [best], again ? 34 : 24), z = lerp(again ? 1.1 : 1, again ? 1.35 : 1.2, smooth(prog(t, open, best))) + punch(t, [best], .12);
  const world = bowlSet(t, { inside: at(fx, fy, .85, 0, fish({ mood: t > best ? 'happy' : chomp ? 'chomp' : t > open ? 'wow' : 'neutral', t, rot: -12 })) + flakes(t, food), room: again ? '#FFE9C2' : '#FFF4D6' }) + rays(again ? .9 : smooth(prog(t, C.heaven - .2, C.heaven + .3))) + tin(t, open - .2, end - 1.3);
  return { world: cam(world, z, 560, 820, dx, dy), over: (again && t < best - .2 ? stamp(t, C.ten - .05, '10 MINUTES LATER', 540, 300, 76, '#4AA8E0') : '')
    + (t > best ? at(540, again ? 560 : 330, pop(t, best, .25), again ? 5 : -5, word(0, 0, again ? 118 : 100, 'BEST DAY', '#FFD34D', 18) + word(0, again ? 120 : 100, again ? 118 : 100, 'OF YOUR LIFE' + (again ? '!' : ''), '#fff', 18)) : '') + confetti(t, best, again ? 70 : 40) };
};
const quake = (t, l) => { const taps = [C.taps, C.glass2], hit = taps.reduce((m, a) => Math.max(m, Math.exp(-Math.max(0, t - a) * 9) * (t > a - .15 ? 1 : 0)), 0);
  const fin = lerp(1500, 948, smooth(prog(t, C.someone - .2, C.taps - .1))) - hit * 30 + smooth(prog(t, C.quake + .4, C.quake + 1)) * 600;
  const quakeOn = t > C.quake && t < C.hide + .6, [dx, dy] = shake(t, [...taps, C.quake, C.quake + .3, C.quake + .6], quakeOn ? 40 : 18);
  const hideP = smooth(prog(t, C.hide - .1, C.castle4 - .1)), fx = lerp(560, 330, hideP), fy = lerp(950, 1130, hideP);
  const fishG = at(fx, fy, .8, 0, fish({ mood: 'scared', flip: -1, t: t * 2, rot: quakeOn ? Math.sin(t * 40) * 6 : 0 }));
  const rings = taps.map(a => t > a && t < a + .5 ? many(3, i => `<circle cx="940" cy="900" r="${(t - a) * 300 + i * 30}" fill="none" stroke="#fff" stroke-width="8" opacity="${1 - (t - a) * 2}"/>`) : '').join('');
  const world = bowlSet(t, { wobble: quakeOn ? 1 : 0, behind: hideP >= 1 ? fishG : '', inside: hideP < 1 ? fishG : '' }) + rings + `<path d="M1600 900 L${fin} 900" stroke="${K}" stroke-width="96" stroke-linecap="round"/><path d="M1600 900 L${fin} 900" stroke="#F1C9A8" stroke-width="80" stroke-linecap="round"/>` + path(`M${fin + 20} 880 Q${fin + 4} 900 ${fin + 20} 920`, 'none', 5);
  const tail = hideP >= 1 ? at(250, 1160, .8, Math.sin(t * 30) * 8, path('M0 0 L-80 -50 Q-64 0 -80 50 Z', ORANGE2)) : '';
  return { world: cam(world + tail, 1.08 + (quakeOn ? .08 : 0), 640, 960, dx, dy), over: shout(t, C.quake, 'EARTHQUAKE!', 540, 420, 118, '#E5483D', -5, 1.4) };
};
const comeOut = (t, l) => { const peek = smooth(prog(t, C.come - .2, C.castle5 - .1)), [dx, dy] = shake(t, [C.castle5, C.wow2], 20), wow = t > C.castle5;
  const world = bowlSet(t, { inside: at(lerp(250, 470, peek), lerp(1140, 960, peek), .8, 0, fish({ mood: wow ? 'wow' : 'neutral', t, rot: -lerp(20, 0, peek) })) });
  const z = lerp(1.6, 1.3, smooth(prog(t, C.castle5 - .3, C.castle5))) + punch(t, [C.castle5, C.wow2], .1);
  return { world: cam(world, z, 420, 1040, dx, dy), over: (wow ? at(540, 400, pop(t, C.castle5, .2), -4, word(0, 0, 150, 'CASTLE!', '#FFD34D', 18)) : '') + shout(t, C.wow2, 'WOW', 540, 620, 170, ORANGE, 6, 1.1) + (t > C.who2 ? label(540, 800, 'who built this?!', -3, pop(t, C.who2, .25)) : '') };
};
const notBad = (t, l) => { const [fx, fy, f] = swim(t, 1.2, 160, 60, 900);
  return { world: cam(bowlSet(t, { inside: at(fx, fy, .7, 0, fish({ mood: 'happy', flip: f, t })) }), .82, 560, 1000), over: T(260, 1820, 1.35, { mood: 'happy', pose: t > C.not ? 'shrug' : 'explain', rot: 4 }, t) + (t > C.not ? label(700, 1560, 'not a bad life', -5, pop(t, C.not, .3)) : '') };
};
const wait = (t, l) => { const z = lerp(1.6, 4.5, smooth(prog(t, C.wait - .1, C.what2 - .05)));
  return { world: cam(bowlSet(t, { inside: at(560, 960, .9, 0, fish({ mood: 'neutral', t })) }), z, 600, 945), over: shout(t, C.wait, 'WAIT...', 540, 420, 150, '#fff', -4, 2) }; };

const SHORT = {
  duration: 39.4, music: 'silly-snickerdoodle', captionY: 1470,
  gain: { whoosh: .3, bubbles: .4, sprinkle: .45, party: .45, tap: .8, rumble: .6 },
  init() {
    const c = (w, n = 0) => cue(w, n);
    Object.assign(C, { what: c('what'), were: c('were'), goldfish: c('goldfish'), good: c('good'), palace: c('palace'), one: c('one'), castle: c('castle'), very: c('very'), serious: c('serious'), pebble: c('pebble'),
      every: c('every'), world: c('world'), castle2: c('castle', 1), pebble2: c('pebble', 1), castle3: c('castle', 2), wow: c('wow'), who: c('who'), built: c('built'), then: c('then'), sky: c('sky'), food: c('food'), heaven: c('heaven'), best: c('best'),
      ten: c('ten'), sky2: c('sky', 1), best2: c('best', 1), someone: c('someone'), taps: c('taps'), glass2: c('glass', 1), quake: c('earthquake'), hide: c('hide'), castle4: c('castle', 3), come: c('come'), castle5: c('castle', 4), wow2: c('wow', 1), who2: c('who', 1),
      honestly: c('honestly'), not: c('not'), wait: c('wait'), what2: c('what', 1) });
  },
  shots: () => [[0, hook], [C.good - .2, palace], [C.every - .2, tour], [C.then - .2, (t, l) => feed(false, t, l)], [C.ten - .2, (t, l) => feed(true, t, l)], [C.someone - .2, quake], [C.come - .55, comeOut], [C.honestly - .3, notBad], [C.wait - .15, wait, 'cut'], [C.what2 - .05, (t, l) => hook(t, l, C.what2 - C.what), 'cut']],
  sfx: () => [['pop', 0], ['pop', C.goldfish - .05], ['whoosh', C.good - .25], ['pop', C.good], ['pop', C.palace], ['pop', C.castle - .1], ['pop', C.pebble - .25], ['whoosh', C.every - .25], ['bubbles', C.every], ['pop', C.world], ['pop', C.castle2], ['pop', C.pebble2], ['pop', C.castle3],
    ['whoosh', C.then - .25], ['sprinkle', C.food], ['party', C.best], ['whoosh', C.ten - .25], ['sprinkle', C.sky2 + .5], ['party', C.best2], ['whoosh', C.someone - .25], ['tap', C.taps - .05], ['tap', C.glass2 - .05], ['rumble', C.quake], ['bubbles', C.come], ['pop', C.castle5], ['whoosh', C.honestly - .35], ['pop', C.wait], ['pop', C.goldfish + C.what2 - C.what - .05]],
  captions: t => t > C.good - .3 && t < C.not - .05,
};
