// Short 03, "What if you were born a snowflake?" About 36 s. Running joke: "Totally fine." The last line is the first, so it loops.
// Engine: engine/short.js. Cue times come from words.js.
const SKY = '#BFE3F7', ICE = '#DFF3FF', SKIN = '#F1C9A8', RED = '#E5483D', BLUE = '#4AA8E0', PINKT = '#F28AA0';

// ---------- characters and props ----------
// The snowflake ("you"), centred on (0, 0). The arms spin, the face stays level. mood: neutral happy wow scared deadpan sleepy
function flake({ mood = 'neutral', rot = 0, sweat = 0, crown = 0 } = {}) {
  const arm = 'M0 -40 V-150 M0 -82 L-36 -112 M0 -82 L36 -112 M0 -122 L-22 -146 M0 -122 L22 -146';
  const arms = many(6, i => `<g transform="rotate(${i * 60})"><path d="${arm}" fill="none" stroke="${K}" stroke-width="32" stroke-linecap="round" stroke-linejoin="round"/><path d="${arm}" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/></g>`);
  const eyes = { neutral: `<circle cx="-22" cy="-10" r="9" fill="${K}"/><circle cx="22" cy="-10" r="9" fill="${K}"/>`,
    happy: path('M-34 -6 Q-22 -24 -10 -6 M10 -6 Q22 -24 34 -6', 'none', 6),
    wow: dot(-22, -12, 15, '#fff', 5) + dot(22, -12, 15, '#fff', 5) + `<circle cx="-20" cy="-12" r="7" fill="${K}"/><circle cx="24" cy="-12" r="7" fill="${K}"/>`,
    scared: dot(-22, -10, 14, '#fff', 5) + dot(22, -10, 14, '#fff', 5) + `<circle cx="-22" cy="-10" r="4" fill="${K}"/><circle cx="22" cy="-10" r="4" fill="${K}"/>` + path('M-38 -38 L-10 -30 M38 -38 L10 -30', 'none', 5),
    deadpan: path('M-34 -10 H-10 M10 -10 H34', 'none', 6) + `<circle cx="-22" cy="-4" r="5" fill="${K}"/><circle cx="22" cy="-4" r="5" fill="${K}"/>`,
    sleepy: path('M-34 -8 Q-22 4 -10 -8 M10 -8 Q22 4 34 -8', 'none', 6) }[mood];
  const mouth = { happy: `<path d="M-18 14 Q0 42 18 14 Z" fill="${K}" ${S(5)}/>`, wow: `<ellipse cx="0" cy="24" rx="9" ry="13" fill="${K}"/>`,
    scared: path('M-18 26 Q-9 16 0 26 Q9 36 18 26', 'none', 5), deadpan: path('M-12 24 H12', 'none', 5) }[mood] ?? path('M-14 18 Q0 30 14 18', 'none', 5);
  const drops = sweat > 0 ? many(2, i => { const q = (sweat * (1.4 + i * .3) + i * .5) % 1; return `<path d="M${50 + i * 14} ${-40 + q * 90} q-12 18 0 24 q12 -6 0 -24 Z" fill="${BLUE}" ${S(4)} opacity="${1 - q}"/>`; }) : '';
  const crownG = crown > 0 ? at(0, -205, crown, 0, path('M-60 30 L-66 -30 L-32 0 L0 -44 L32 0 L66 -30 L60 30 Z', '#FFD34D') + dot(0, 4, 8, RED, 4)) : '';
  return `<g transform="rotate(${rot})">${arms}</g>${dot(0, 0, 62, '#fff')}<circle cx="-40" cy="14" r="9" fill="#F4A6B8"/><circle cx="40" cy="14" r="9" fill="#F4A6B8"/>` + eyes + mouth + drops + crownG;
}
const cloud = (c = '#fff') => path('M-200 60 Q-260 60 -250 0 Q-250 -70 -170 -60 Q-150 -140 -60 -120 Q0 -190 80 -130 Q170 -160 190 -70 Q270 -60 250 10 Q250 60 190 60 Z', c);
// Background snowfall, drifting down (or rushing up when you fall: speed < 0).
const snowfall = (t, speed = 120, n = 34, o = .9) => many(n, i => { const y = (((i * 263) % 2400) + t * speed) % 2400 - 300, x = (i * 397) % 1080 + Math.sin(t + i) * 30;
  return `<circle cx="${x}" cy="${speed < 0 ? 2100 - ((((i * 263) % 2400) - t * speed) % 2400) : y}" r="${6 + i % 3 * 4}" fill="#fff" opacity="${o}"/>`; });
const ground = (c = '#fff') => `<path d="M-400 1420 Q200 1330 540 1395 Q900 1460 1480 1370 V2400 H-400 Z" fill="${c}" ${S()}/>`;
const sky = (c = SKY) => `<rect x="-3000" y="-5000" width="7000" height="10000" fill="${c}"/>`;
const label = (x, y, s, rot = -4, p = 1, c = '#fff') => at(x, y, p, rot, box(-s.length * 21 - 30, -46, s.length * 42 + 60, 84, c, 16) + hand(0, 16, 48, s));
// The kid's face, big. tongue 0..1 sticks the tongue down; look moves the pupils.
const kidFace = (tongue = 0, look = 0, mood = 'happy') => { const L = tongue * 330;
  return dot(0, 0, 290, SKIN) + `<circle cx="-170" cy="70" r="34" fill="#F4A6B8"/><circle cx="170" cy="70" r="34" fill="#F4A6B8"/>`
    + dot(-100, -30, 40, '#fff', 6) + dot(100, -30, 40, '#fff', 6) + `<circle cx="${-100 + look * 10}" cy="${-22 + Math.abs(look) * 8}" r="20" fill="${K}"/><circle cx="${100 + look * 10}" cy="${-22 + Math.abs(look) * 8}" r="20" fill="${K}"/>`
    + (tongue > 0 ? `<path d="M-60 120 Q0 140 60 120 L52 ${130 + L} Q0 ${170 + L} -52 ${130 + L} Z" fill="${PINKT}" ${S(8)}/>` + path(`M0 135 V${110 + L}`, 'none', 5) + `<ellipse cx="0" cy="122" rx="74" ry="34" fill="${K}"/><path d="M-50 118 Q0 140 50 118 L46 ${126 + L} Q0 ${160 + L} -46 ${126 + L} Z" fill="${PINKT}"/>`
      : mood === 'wow' ? `<ellipse cx="0" cy="130" rx="40" ry="50" fill="${K}"/>` : `<path d="M-80 100 Q0 190 80 100 Z" fill="${K}" ${S(6)}/>`)
    + `<path d="M-300 -60 Q-300 -330 0 -330 Q300 -330 300 -60 Z" fill="${RED}" ${S(8)}/>` + box(-320, -110, 640, 90, '#fff', 40, 8) + dot(0, -340, 60, '#fff', 8)
    + many(5, i => path(`M${-220 + i * 110} -280 V-130`, 'none', 6).replace(K, '#B8322A'));
};
const mitten = () => `<path d="M-150 -30 Q-270 -60 -240 -150 Q-210 -220 -150 -130" fill="${RED}" ${S(8)}/>` + `<path d="M-160 210 V-80 Q-160 -250 0 -250 Q160 -250 160 -80 V210 Z" fill="${RED}" ${S(8)}/>`
  + many(3, i => path(`M-110 ${-140 + i * 90} L-60 ${-100 + i * 90} L-10 ${-140 + i * 90} L40 ${-100 + i * 90} L90 ${-140 + i * 90}`, 'none', 7).replace(K, '#fff')) + box(-185, 180, 370, 100, '#fff', 40, 8);
const coal = (x, y, r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${K}"/>`;
// The snowman, built ball by ball (b0 b1 b2 are 0..1 pops). melt 0..1 squashes it into a slump.
function snowman({ b0 = 1, b1 = 1, b2 = 1, melt = 0, inside = '', face = 'happy' } = {}) {
  const sy = 1 - melt * .45, sx = 1 + melt * .35;
  const head = b2 > 0 ? at(0, -560 + melt * 120, b2, melt * 18, dot(0, 0, 110, '#fff') + coal(-38, -20) + coal(38, -20) + `<path d="M0 10 L120 ${30 + melt * 40} L0 38 Z" fill="#FF8A2B" ${S(6)}/>`
    + (face === 'happy' ? many(5, i => coal(-48 + i * 24, 60 + Math.abs(i - 2) * -8, 7)) : path('M-40 68 Q0 52 40 68', 'none', 7)) + box(-90, -130, 180, 26, K, 6, 0) + box(-60, -250, 120, 130, K, 10, 0) + box(-60, -170, 120, 26, RED, 0, 0)) : '';
  const mid = b1 > 0 ? at(0, -330, b1, 0, dot(0, 0, 165, '#fff') + coal(0, -90, 13) + coal(0, 60, 13) + inside) : '';
  const arms = b1 >= 1 ? path(`M-150 -360 L-300 ${-470 + melt * 200} M-250 ${-440 + melt * 170} L-300 ${-400 + melt * 170} M150 -360 L300 ${-470 + melt * 200} M250 ${-440 + melt * 170} L300 ${-520 + melt * 170}`, 'none', 14).replace(K, '#7A4B2A') : '';
  return `<g transform="scale(${sx} ${sy})">${arms}${b0 > 0 ? at(0, -40, b0, 0, dot(0, 0, 220, '#fff')) : ''}${mid}${head}</g>` + (melt > 0 ? `<ellipse cx="0" cy="190" rx="${230 + melt * 200}" ry="${40 + melt * 20}" fill="${ICE}" ${S(6)}/>`.replace('cy="190"', `cy="${170 - melt * 10}"`) : '');
}
const sun = (t, p = 1) => p <= 0 ? '' : at(0, 0, p, 0, `<g transform="rotate(${t * 30})">${many(12, i => `<path d="M0 -170 L0 -240" transform="rotate(${i * 30})" ${S(14)} stroke="#FFB020"/>`)}</g>` + dot(0, 0, 140, '#FFD34D', 8)
  + `<path d="M-100 -30 H100" ${S(10)}/>` + box(-100, -40, 90, 60, K, 22, 0) + box(10, -40, 90, 60, K, 22, 0) + `<path d="M-50 60 Q0 100 50 60" fill="none" ${S(9)}/>`);
// Camera keys [time, zoom, x, y]: moves quickly (0.35 s) to each key and holds.
function camKeys(t, keys) {
  let k = keys[0].slice(1); for (const [a, ...v] of keys) { if (t < a) break; const p = smooth(prog(t, a, a + .35)), prev = k; k = prev.map((x, i) => lerp(x, v[i], p)); }
  return k;
}

// ---------- shots ----------
const C = {};
// Title card, also the last shot (offset = when its "what" starts), so the end runs straight into the start.
const hook = (t, l, offset = 0) => { const u = t - offset, words = [['WHAT IF YOU', 380, 112, '#fff', C.what], ['WERE BORN', 510, 112, '#fff', C.were], ['A SNOWFLAKE?', 680, 128, '#FFD34D', C.snowflake]];
  const zin = outBack(prog(u, 0, .45)), [dx, dy] = shake(u, [C.snowflake], 30), wow = u > C.snowflake;
  return { world: cam(burst(540, 1150, u, BLUE, '#7CC4EC') + snowfall(u, 160, 30) + at(540, 1220, lerp(3.2, 2.1, zin), 0, flake({ mood: wow ? 'wow' : 'happy', rot: u * 35 })), 1 + u * .03, 540, 1000, dx, dy),
    over: words.map(([s, y, z, c, w]) => at(540, y, pop(u, w, .22), 0, word(0, 0, z, s, c))).join('') + T(880, 1840, 1.1, { mood: wow ? 'shocked' : 'happy', pose: wow ? 'alarm' : 'point', rot: -4 }, t) };
};
// Falling: the clouds and snow rush past upward, you stay in the middle.
const fall = (t, l) => { const d = t - C.you, cloudY = 480 - Math.max(0, d) * 700, fine = t > C.totally, [dx, dy] = shake(t, [C.no, C.totally], 20);
  const world = sky() + snowfall(t, -900, 30, .7) + many(9, i => `<path d="M${120 + i * 110} ${((i * 337 - t * 2400) % 1900 + 1900) % 1900} v160" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".7"/>`)
    + at(540, cloudY, 1.6, 0, cloud()) + at(280, cloudY + 650, .9, 0, cloud()) + at(860, cloudY + 1250, 1.1, 0, cloud())
    + at(540 + Math.sin(t * 3) * 60, 900, 1.25, Math.sin(t * 2) * 10, flake({ mood: fine ? 'happy' : t > C.fall ? 'scared' : 'wow', rot: t * (fine ? 90 : 240) }));
  return { world: cam(world, 1 + punch(t, [C.no, C.totally]), 540, 900, dx, dy),
    over: (t < C.totally - .1 ? stamp(t, C.no - .05, 'NO PARACHUTE', 540, 330, 84, RED) : '') + (fine ? label(540, 1200, 'totally fine', -4, pop(t, C.totally, .3)) : '') };
};
// "One of a kind" (a crown), then the camera pulls back on a whole sky of the exact same flake.
const kind = (t, l) => { const z = lerp(1, .42, smooth(prog(t, C.so - .1, C.snowflake2 + .5))), dead = t > C.so;
  const grid = many(9 * 17, i => { const c = i % 9 - 4, r = Math.floor(i / 9) - 8; return c === 0 && r === 0 ? '' : at(540 + c * 330 + (r % 2) * 165, 900 + r * 300, .95, 0, flake({ mood: 'deadpan', rot: 12 + Math.sin(t * 2 + i) * 4 })); });
  const world = sky() + (dead ? grid : '') + at(540, 900, 1.3, 0, flake({ mood: dead ? 'deadpan' : 'happy', rot: 12, crown: dead ? 1 - prog(t, C.every, C.every + .4) : pop(t, C.one, .3) }))
    + (t > C.one && !dead ? many(8, i => { const a = i * .785 + t; return `<path d="M${540 + Math.cos(a) * 240} ${900 + Math.sin(a) * 240} l18 -18 l18 18 l-18 18 Z" fill="#FFD34D" ${S(4)}/>`; }) : '');
  const strike = prog(t, C.snowflake2 - .2, C.snowflake2 + .2);
  return { world: cam(world, z, 540, 900),
    over: (t > C.one ? at(540, 330, pop(t, C.one, .25), -4, word(0, 0, 118, 'ONE OF A KIND', '#FFD34D', 18) + (strike > 0 ? `<path d="M-420 -40 L${-420 + strike * 840} -30" stroke="${RED}" stroke-width="26" stroke-linecap="round"/>` : '')) : '')
      + (dead ? T(220, 1830, 1.2, { mood: 'doubtful', pose: 'shrug', rot: 5 }, t) : '') };
};
// The mitten and the kid. tongue: the kid tries to eat you and misses.
const mittenShot = (t, l) => { const land = smooth(prog(t, C.land - .1, C.mitten + .3)), kidIn = smooth(prog(t, C.kid - .3, C.kid + .2)), tg = smooth(prog(t, C.tongue - .35, C.tongue + .1)) * (1 - smooth(prog(t, C.missed + .4, C.missed + .8)));
  const dodge = smooth(prog(t, C.missed - .25, C.missed)), best = t > C.best && t < C.then, [dx, dy] = shake(t, [C.best, C.missed], 26);
  const fx = 540 + dodge * 170, fy = lerp(-200, 860, land) - (best ? Math.abs(Math.sin(t * 9)) * 40 : 0) - dodge * 30, mood = t > C.totally1 ? 'happy' : t > C.then && t < C.missed ? 'scared' : best ? 'happy' : land < 1 ? 'wow' : 'wow';
  const world = sky() + snowfall(t, 140) + ground() + at(540, 1150, 1, 0, mitten()) + at(fx, fy, .9, 0, flake({ mood, rot: (1 - land) * 300 + dodge * 120 }))
    + (kidIn > 0 ? at(540, lerp(-500, t > C.then ? 330 : 280, kidIn), .82, 0, kidFace(tg, dodge * -1.2, t > C.tongue && t < C.missed + .4 ? 'wow' : 'happy')) : '');
  const z = t > C.then ? lerp(1, 1.18, smooth(prog(t, C.then, C.tongue))) : 1;
  return { world: cam(world, z + punch(t, [C.best, C.missed], .1), 540, 800, dx, dy),
    over: (best ? at(540, 590, pop(t, C.best, .25), -5, word(0, 0, 100, 'BEST DAY', '#FFD34D', 18) + word(0, 100, 100, 'OF YOUR LIFE!', '#fff', 18)) : '') + confetti(t, C.best, 50)
      + shout(t, C.missed, 'MISSED!', 540, 640, 150, '#FFD34D', -6, 1) + (t > C.totally1 ? label(690, 1040, 'totally fine', 6, pop(t, C.totally1, .3)) : '') };
};
// Building the snowman: you are in the belly, with a very important job (a medal).
const buildShot = (t, l) => { const [z, cx, cy] = camKeys(t, [[0, .9, 540, 1000], [C.belly - .2, 1.7, 540, 1000]]), [dx, dy] = shake(t, [C.build, C.snowman, C.very], 16);
  const medal = t > C.important ? at(0, 70, pop(t, C.important, .3), 0, path('M-20 -50 L0 0 L20 -50', 'none', 6).replace(K, BLUE) + dot(0, 18, 24, '#FFD34D', 6) + hand(0, 28, 26, '1')) : '';
  const you = at(0, 0, .5, 0, flake({ mood: t > C.very ? 'happy' : 'wow', rot: 0 }) + medal);
  const world = sky() + snowfall(t, 110) + ground() + at(540, 1330, 1, 0, snowman({ b0: pop(t, C.build - .05, .35), b1: pop(t, C.snowman - .05, .35), b2: pop(t, C.snowman + .35, .35), inside: you }));
  return { world: cam(world, z + punch(t, [C.belly, C.very], .08), cx, cy, dx, dy),
    over: stamp(t, C.now - .05, 'NEW JOB', 540, 330, 100, '#57B85C') + (t > C.belly && t < C.very ? label(540, 1220, 'you', -3, pop(t, C.belly, .25)) : '') + (t > C.very ? label(540, 1200, 'very important job', -3, pop(t, C.very, .3)) : '') };
};
// The sun comes out: it gets warm, everything slumps, you sweat. "Totally fine!"
const meltShot = (t, l) => { const sunP = pop(t, C.sun - .15, .4), melt = smooth(prog(t, C.melting - .3, C.totally2 + 1)), panic = t > C.totally2, [dx, dy] = shake(t, [C.sun, C.melting, C.totally2, C.totally2 + .3, C.totally2 + .6], panic ? 30 : 18);
  const you = at(0, 0, .5, 0, flake({ mood: panic ? 'happy' : 'scared', sweat: t, rot: Math.sin(t * 30) * (panic ? 8 : 0) }));
  const warm = `<rect x="-400" y="-3000" width="1880" height="5400" fill="#FFE29A" opacity="${smooth(prog(t, C.sun, C.melting))}"/>`;
  const world = sky() + warm + ground() + at(840, 280, 1, 0, sun(t, sunP)) + at(540, 1330, 1, 0, snowman({ melt, inside: you, face: t > C.melting ? 'sad' : 'happy' }));
  return { world: cam(world, 1.15 + punch(t, [C.melting, C.totally2], .1), 560, 980, dx, dy),
    over: shout(t, C.melting, 'MELTING!', 520, 560, 140, RED, -5, 1.2) + (panic ? at(540, 560, pop(t, C.totally2, .2), 4 + Math.sin(t * 30) * 3, word(0, 0, 120, 'TOTALLY FINE!', '#FFD34D', 18)) : '') + (panic ? T(230, 1830, 1.2, { mood: 'shocked', pose: 'alarm', rot: 5 }, t) : '') };
};
// A puddle. Then you float up as a tiny drop, all the way back to the cloud.
const puddleShot = (t, l) => { const up = smooth(prog(t, C.float - .1, C.cloud1 + .1)), dropY = lerp(1150, -1150, up), cy = lerp(1150, -1150, up);
  const drop = up > 0 ? at(540 + Math.sin(t * 5) * 40, dropY, .9, 0, `<path d="M0 -80 Q60 0 50 30 Q40 80 0 80 Q-40 80 -50 30 Q-60 0 0 -80 Z" fill="${ICE}" ${S()}/>` + `<circle cx="-16" cy="20" r="7" fill="${K}"/><circle cx="16" cy="20" r="7" fill="${K}"/>` + path('M-10 44 Q0 54 10 44', 'none', 5)) : '';
  const puddle = `<ellipse cx="540" cy="1260" rx="320" ry="70" fill="${ICE}" ${S()}/>` + (up <= 0 ? path('M470 1250 Q490 1266 510 1250 M570 1250 Q590 1266 610 1250', 'none', 6) + path('M520 1285 H560', 'none', 5) : '')
    + `<path d="M700 1250 L800 1262 L700 1276 Z" fill="#FF8A2B" ${S(5)}/>` + box(340, 1238, 110, 22, K, 4, 0) + coal(640, 1290, 11) + coal(420, 1300, 11);
  const world = sky() + `<rect x="-400" y="-3000" width="1880" height="5400" fill="#FFE29A" opacity="${.6 * (1 - up)}"/>` + snowfall(t, 60, 20, .5) + ground() + puddle + at(540, -1350, 1.5, 0, cloud()) + at(220, -700, .8, 0, cloud()) + at(880, -250, .9, 0, cloud()) + drop;
  return { world: cam(world, 1.4, 540, cy, 0, 1000 - cy), over: (t < C.float ? stamp(t, C.puddle - .05, 'PUDDLE.', 540, 330, 110, BLUE) : '') + (up > .1 && up < .7 ? at(540, 330, 1, -4, word(0, 0, 110, 'UP, UP, UP...', '#fff', 18)) : '') };
};
const wait = (t, l) => { const z = lerp(1.2, 3.6, smooth(prog(t, C.wait - .1, C.what1 - .05)));
  return { world: cam(sky() + snowfall(t, 120) + at(540, 900, 1.6, 0, cloud()) + at(540, 1080, .5, 0, flake({ mood: 'neutral', rot: t * 40 })), z, 540, 1000), over: shout(t, C.wait, 'WAIT...', 540, 420, 150, '#fff', -4, 2) }; };

const SHORT = {
  duration: 35.9, music: 'snowfall', captionY: 1500,
  gain: { whoosh: .3, chime: .45, party: .45, slurp: .7, melt: .6 },
  init() {
    const c = (w, n = 0) => cue(w, n);
    Object.assign(C, { what: c('what'), were: c('were'), snowflake: c('snowflake'), you: c('fall') - .1, fall: c('fall'), no: c('no'), parachute: c('parachute'), totally: c('totally'), everyone: c('everyone'), one: c('one'), so: c('so'), every: c('every'), snowflake2: c('snowflake', 1),
      land: c('land'), mitten: c('mitten'), kid: c('kid'), best: c('best'), then: c('then'), tongue: c('tongue'), missed: c('missed'), totally1: c('totally', 1), now: c('now'), build: c('build'), snowman: c('snowman'), belly: c('belly'), very: c('very'), important: c('important'),
      then1: c('then', 1), sun: c('sun'), melting: c('melting'), totally2: c('totally', 2), puddle: c('puddle'), then2: c('then', 2), float: c('float'), cloud1: c('cloud', 1), wait: c('wait'), what1: c('what', 1) });
  },
  shots: () => [[0, hook], [C.you - .2, fall], [C.everyone - .2, kind], [C.land - .25, mittenShot], [C.now - .2, buildShot], [C.then1 - .2, meltShot], [C.puddle - .35, puddleShot], [C.wait - .15, wait, 'cut'], [C.what1 - .05, (t, l) => hook(t, l, C.what1 - C.what), 'cut']],
  sfx: () => [['pop', 0], ['chime', C.snowflake - .05], ['whoosh', C.you - .25], ['pop', C.no], ['pop', C.totally], ['whoosh', C.everyone - .25], ['chime', C.one], ['pop', C.so], ['whoosh', C.land - .3], ['pop', C.mitten], ['pop', C.kid], ['party', C.best],
    ['slurp', C.missed - .3], ['pop', C.totally1], ['whoosh', C.now - .25], ['pop', C.build], ['pop', C.snowman], ['pop', C.snowman + .35], ['chime', C.important], ['whoosh', C.then1 - .25], ['melt', C.melting], ['pop', C.totally2], ['whoosh', C.puddle - .4], ['chime', C.float], ['pop', C.wait], ['chime', C.snowflake + C.what1 - C.what - .05]],
  captions: t => t > C.you - .3 && t < C.wait - .1,
};
