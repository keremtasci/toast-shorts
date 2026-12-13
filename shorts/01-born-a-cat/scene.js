// Short 01, "What if you were born a cat?" (the first test). Engine: engine/short.js.
// ---------- the cat ("you") ----------
const FUR = '#A9B0BA', FUR2 = '#8E96A2';
function cat({ mood = 'neutral', paw = null, look = 0, shades = 0 } = {}) {
  const eye = x => ({
    neutral: dot(x, -285, 16, '#fff', 5) + `<circle cx="${x + look * 7}" cy="-283" r="8" fill="${K}"/>`,
    smug: dot(x, -285, 16, '#fff', 5) + `<circle cx="${x + 5}" cy="-280" r="7" fill="${K}"/>` + `<path d="M${x - 18} -288 H${x + 18}" stroke="${FUR}" stroke-width="16"/>` + path(`M${x - 19} -290 H${x + 19}`, 'none', 6),
    shock: dot(x, -288, 25, '#fff', 5) + `<circle cx="${x}" cy="-288" r="6" fill="${K}"/>`,
    happy: path(`M${x - 16} -280 Q${x} -302 ${x + 16} -280`, 'none', 7),
  })[mood];
  const mouth = mood === 'shock' ? `<ellipse cx="0" cy="-228" rx="13" ry="17" fill="${K}"/>` : path('M-22 -236 Q-11 -222 0 -236 Q11 -222 22 -236', 'none', 6);
  const arm = paw ? `<path d="M55 -120 L${paw[0]} ${paw[1]}" stroke="${K}" stroke-width="40" stroke-linecap="round"/><path d="M55 -120 L${paw[0]} ${paw[1]}" stroke="${FUR}" stroke-width="26" stroke-linecap="round"/>` + `<ellipse cx="${paw[0]}" cy="${paw[1]}" rx="26" ry="20" fill="${FUR}" ${S(6)}/>` : '';
  return `<path d="M95 -20 Q215 -40 190 -170 Q180 -215 140 -205" fill="none" stroke="${K}" stroke-width="38" stroke-linecap="round"/><path d="M95 -20 Q215 -40 190 -170 Q180 -215 140 -205" fill="none" stroke="${FUR2}" stroke-width="24" stroke-linecap="round"/>`
    + path('M-115 0 Q-140 -160 -45 -195 H45 Q140 -160 115 0 Z', FUR) + `<ellipse cx="-55" cy="-6" rx="38" ry="20" fill="${FUR}" ${S(6)}/><ellipse cx="55" cy="-6" rx="38" ry="20" fill="${FUR}" ${S(6)}/>` + path('M-40 -60 Q0 -40 40 -60', 'none', 5).replace(K, '#7C8490')
    + path('M-98 -330 L-82 -430 L-22 -368 Z', FUR) + path('M98 -330 L82 -430 L22 -368 Z', FUR) + `<path d="M-78 -350 L-72 -405 L-42 -372 Z M78 -350 L72 -405 L42 -372 Z" fill="#E88BB0"/>`
    + `<circle cx="0" cy="-275" r="108" fill="${FUR}" ${S()}/>` + eye(-42) + eye(42) + `<path d="M-10 -252 H10 L0 -240 Z" fill="#E88BB0" ${S(4)}/>` + mouth
    + path('M-35 -245 L-110 -258 M-35 -235 L-108 -225 M35 -245 L110 -258 M35 -235 L108 -225', 'none', 4)
    + `<path d="M-62 -176 Q0 -150 62 -176" fill="none" stroke="${K}" stroke-width="30" stroke-linecap="round"/><path d="M-62 -176 Q0 -150 62 -176" fill="none" stroke="#E5483D" stroke-width="16" stroke-linecap="round"/>` + dot(0, -150, 14, '#FFD34D', 5)
    + (shades ? `<g transform="translate(0 ${-286 - (1 - shades) * 500})">${path('M-90 -6 H90', 'none', 9)}${box(-88, -8, 76, 46, K, 18, 5)}${box(12, -8, 76, 46, K, 18, 5)}<path d="M-72 4 L-52 4 M28 4 L48 4" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>` : '')
    + arm;
}

// ---------- props and places ----------
const glass = (x, y, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot} 0 -60)">${path('M-38 0 L-46 -120 H46 L38 0 Z', '#DDF0F7')}<path d="M-41 -45 L-44 -86 H44 L41 -45 Z" fill="#9ED6F2"/>${path('M-46 -120 H46', 'none', 7)}${path('M-26 -100 V-30', 'none', 6).replace(K, '#fff')}</g>`;
const shards = (x, y, d) => d < 0 || d > .8 ? '' : many(9, i => { const a = -Math.PI * (.1 + .8 * i / 8), v = 520 + (i * 137) % 300, px = x + Math.cos(a) * v * d, py = y + Math.sin(a) * v * d + 1800 * d * d; return `<path transform="translate(${px} ${py}) rotate(${i * 50 + d * 700})" d="M0 -16 L14 10 L-12 8 Z" fill="#DDF0F7" ${S(4)}/>`; }) + (d < .25 ? at(x, y - 20, outBack(d / .12), 0, many(10, i => `<path d="M${Math.cos(i * .628) * 60} ${Math.sin(i * .628) * 60} L${Math.cos(i * .628) * 120} ${Math.sin(i * .628) * 120}" stroke="#FFD34D" stroke-width="12" stroke-linecap="round"/>`)) : '');
const kitchen = (wall = '#F7E1E6') => `<rect x="-400" y="-400" width="1880" height="2720" fill="${wall}"/><rect x="-400" y="1450" width="1880" height="900" fill="#D9C2A8"/>${path('M-400 1450 H1480')}`
  + box(120, 240, 360, 420, '#BDE6F6', 12) + path('M300 240 V660 M120 450 H480') + box(640, 300, 300, 200, '#fff', 12) + many(3, i => dot(700 + i * 90, 400, 26, ['#E5483D', '#FFD34D', '#57B85C'][i], 5));
const table = () => path('M150 1180 V1450 M810 1180 V1450') + box(80, 1140, 800, 48, '#B67B4B', 10);

// A glass gets pushed off the table: reach, push, fall, crash.
function pushShot(t, day, dayAt, reach, push, fall, crash, z0, z1) {
  const r = smooth(prog(t, reach, push)), p = smooth(prog(t, push, fall)), f = prog(t, fall, crash);
  const gx = lerp(700, 875, p) + f * 45, gy = 1140 + f * f * 310, rot = f * 130;
  const cx = 320, cy = 1140, s = 1.3, pawX = (lerp(lerp(470, 640, r), 820, p) - cx) / s;
  const mood = t > crash ? 'smug' : t > push ? 'smug' : 'neutral', look = t < reach ? 1 : 0;
  const pawOn = t > reach - .05 && t < crash + .5;
  const world = kitchen() + table() + at(cx, cy, s, 0, cat({ mood, look, paw: pawOn ? [pawX, -60] : null })) + (t < crash ? glass(gx, gy, rot) : '') + shards(920, 1440, t - crash);
  const z = lerp(z0, z1, smooth(prog(t, dayAt - .2, crash))) + (t > crash ? .08 * Math.exp(-(t - crash) * 6) : 0), [dx, dy] = shake(t, [dayAt, crash]);
  return { world: cam(world, z, 680, 1150, dx, dy), over: stamp(t, dayAt, day) + shout(t, crash, 'CRASH!', 720, 1600) };
}

// ---------- shots ----------
const C = {};
const hook = t => { const words = [['WHAT IF YOU', 380, 112, '#fff', cue('what')], ['WERE BORN', 510, 112, '#fff', cue('were')], ['A CAT?', 700, 210, '#E5483D', C.cat]];
  const zin = outBack(prog(t, 0, .45)), [dx, dy] = shake(t, [C.cat], 30);
  return { world: cam(burst(540, 1150, t, '#FFD34D', '#FFE58A') + at(430, 1600, lerp(2.6, 1.55, zin), lerp(-25, 0, zin), cat({ mood: t > C.cat ? 'shock' : 'neutral', look: Math.sin(t * 3) })), 1 + t * .03, 540, 1000, dx, dy),
    over: words.map(([s, y, z, c, w]) => at(540, y, pop(t, w, .22), 0, word(0, 0, z, s, c))).join('') + T(880, 1840, 1.1, { mood: t > C.cat ? 'shocked' : 'happy', pose: t > C.cat ? 'alarm' : 'point', rot: -4 }, t) };
};
const day1 = t => pushShot(t, 'DAY 1', C.d1, C.push - .1, C.push + .45, C.table - .15, C.table + .2, 1.0, 1.1);
const day2 = t => pushShot(t, 'DAY 2', C.d2, C.d2 + .45, C.another, C.another + .3, C.glass2 - .05, 1.06, 1.16);
const day3 = t => { const list = smooth(prog(t, C.they - .1, C.they + .35)), strike = prog(t, C.glasses, C.glasses + .3), shock = t > C.glasses + .15;
  const q = pop(t, C.d3 + .5), [dx, dy] = shake(t, [C.d3, C.glasses + .15], 26);
  const world = kitchen('#E9DDF2') + table() + at(320, 1140, 1.3, 0, cat({ mood: shock ? 'shock' : 'neutral', look: Math.sin(t * 5) })) + (q && !list ? at(640, 760, q, 8, word(0, 0, 220, '?', '#E5483D', 16)) : '');
  const paper = list ? at(lerp(1500, 690, list), 560, 1, 4, box(-250, -260, 500, 560, '#FFF8E0', 10) + hand(0, -175, 54, 'SHOPPING', '#E5483D') + [['milk', -70], ['tuna', 30], ['GLASSES', 140]].map(([s, y]) => hand(-10, y, 60, s)).join('')
    + `<path d="M-150 115 H${-150 + 300 * strike}" stroke="#E5483D" stroke-width="16" stroke-linecap="round"/>`) : '';
  const z = shock ? 1.25 + .1 * Math.exp(-(t - C.glasses - .15) * 7) : lerp(1.05, 1.15, prog(t, C.d3, C.glasses));
  return { world: cam(world + paper, z, shock ? 560 : 640, shock ? 900 : 1050, dx, dy), over: t < C.they - .1 ? stamp(t, C.d3, 'DAY 3') : '' };
};
const dream = t => { const sh = smooth(prog(t, C.living - .55, C.living - .15)), [dx, dy] = shake(t, [C.living - .15], 18);
  return { world: cam(burst(540, 1000, t, '#FFB84D', '#FFD34D') + table() + at(470, 1140, 1.45, 0, cat({ mood: 'smug', shades: sh })), 1.05 + (t - C.d3) * .02, 540, 1000, dx, dy),
    over: at(540, 250, pop(t, C.living, .25), -4, word(0, 0, 118, 'LIVING', '#fff')) + at(540, 400, pop(t, C.dream, .25), 3, word(0, 0, 150, 'THE DREAM', '#FFD34D', 18))
      + T(lerp(-200, 210, outBack(prog(t, C.living - .35, C.living + .15))), 1790, 1.15, { mood: 'happy', pose: 'shrug', rot: 6 }, t) };
};


const SHORT = {
  duration: 12.4, music: 'silly-snickerdoodle', gain: { glass: .55, meow: .6 },
  init() {
    Object.assign(C, { cat: cue('cat'), d1: cue('day'), push: cue('push'), table: cueEnd('table'), d2: cue('day', 1), another: cue('another'), d3: cue('day', 2), they: cue('they'), glasses: cue('glasses'), living: cue('living'), dream: cue('dream') });
    C.glass2 = cueEnd('glass', 1);
  },
  shots: () => [[0, hook], [C.d1 - .25, day1], [C.d2 - .2, day2], [C.d3 - .2, day3], [C.glasses + .9, dream]],
  sfx: () => [['pop', 0], ['pop', C.cat - .05], ['pop', C.d1], ['glass', C.table + .15], ['pop', C.d2], ['glass', C.glass2 - .1], ['pop', C.d3], ['pop', C.glasses + .12], ['meow', C.dream + .3]],
  captions: t => t > C.d1 - .3 && t < C.living - .1,
};
