// Short 10, "What if you were born the monster under the bed?" About 31 s. Running joke: "Is it dark in here?" The last line is the first, so it loops.
// Engine: engine/short.js. Cue times come from words.js.
const FUR = '#F2803B', FUR2 = '#D9642A', HORN = '#FFF1C9', PURPLE = '#7B6CF6', RED = '#E5483D', BLUE = '#4AA8E0', SKIN = '#F1C9A8', NIGHT = '#2B2A55', DARK = '#17162F', WOOD = '#B67B4B', GREEN = '#57B85C';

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
// The monster ("you"): a round orange furball with two horns, one tooth and stubby feet. Centred on the face. up: arms 0..1
function monster(t, { mood = 'neutral', up = 0, badge = '' } = {}) {
  const n = 22, pts = Array.from({ length: n * 2 }, (_, i) => { const a = i * Math.PI / n - Math.PI / 2, r = i % 2 ? 1 : 1.13 + Math.sin(t * 5 + i) * .015; return `${(Math.cos(a) * 195 * r).toFixed(1)} ${(Math.sin(a) * 210 * r + 60).toFixed(1)}`; });
  const a = s => { const d = `M${s * 170} 90 Q${s * 260} ${lerp(160, 60, up)} ${s * 250} ${lerp(220, -90, up)}`; return `<path d="${d}" fill="none" stroke="${K}" stroke-width="74" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${FUR2}" stroke-width="58" stroke-linecap="round"/>`; };
  return path('M-120 -110 Q-190 -180 -150 -250 Q-110 -190 -60 -150 Z M120 -110 Q190 -180 150 -250 Q110 -190 60 -150 Z', HORN, 8) + a(-1) + a(1) + box(-120, 250, 90, 70, FUR2, 34) + box(30, 250, 90, 70, FUR2, 34) + path('M' + pts.join(' L') + ' Z', FUR, 8) + `<ellipse cx="0" cy="170" rx="100" ry="70" fill="#FFD9A8"/>` + at(0, 20, 1.15, 0, face(mood)) + (mood === 'neutral' || mood === 'sad' ? path('M8 62 l10 24 l12 -26 Z', '#fff', 5) : '')
    + (badge ? at(0, 182, 1, -4, box(-badge.length * 17 - 20, -34, badge.length * 34 + 40, 62, '#fff', 12, 6) + hand(0, 12, 38, badge)) : '');
}
const kid = dot(0, 0, 110, SKIN, 8) + path('M-110 -14 Q-110 -126 0 -126 Q110 -126 110 -14 Q60 -70 0 -60 Q-60 -70 -110 -14 Z', '#8A4B2A') + path('M-62 10 Q-42 28 -22 10 M22 10 Q42 28 62 10 M-14 50 Q0 60 14 50', 'none', 7);
// The bed from the side, with the dark gap underneath.
const bed = (c = BLUE) => box(60, 560, 60, 820, WOOD, 16) + box(960, 720, 60, 660, WOOD, 16) + box(100, 840, 880, 90, '#fff', 30) + path('M330 850 Q420 720 640 740 Q900 750 970 850 V940 H330 Z', c) + box(90, 910, 900, 50, WOOD, 12);
const pillow = box(130, 760, 250, 120, '#fff', 46);
const zzz = t => many(3, i => { const p = (t * .5 + i / 3) % 1; return fade(at(330 + p * 140, 640 - p * 180, .5 + p * .6, 10, word(0, 0, 90, 'Z', '#fff', 14)), 1 - p); });
// Under the bed: slats above, dust below. light 0..1 warms everything up.
const slats = box(-200, -300, 1480, 740, '#4A3222', 0, 10) + many(6, i => box(-100 + i * 220, 440, 130, 46, '#3A2719', 6));
const under = (t, light = 0) => `<rect x="-400" y="-400" width="1880" height="2720" fill="${DARK}"/>` + (light > 0 ? `<circle cx="540" cy="1120" r="${900 * light}" fill="#5A3D6B"/><circle cx="540" cy="1120" r="${620 * light}" fill="#8A5A6E"/><circle cx="540" cy="1120" r="${380 * light}" fill="#C98A5E"/>` : '') + slats + path('M-400 1390 H1480 V2400 H-400 Z', light > .5 ? '#6E4A3A' : '#100F22');
const dust = (t, n = 10) => many(n, i => at((i * 263) % 1080, 1400 + (i * 47) % 70, .7 + i % 3 * .25, 0, dot(34, 8, 22, '#8E8BA8', 5) + dot(-30, 12, 20, '#8E8BA8', 5) + dot(0, 0, 34, '#8E8BA8', 5)));
const SOCK = 'M-40 -120 H40 V30 Q40 60 70 80 Q110 110 70 140 H-10 Q-50 130 -46 70 Z';
const sock = path(SOCK, '#fff', 8) + path('M-40 -120 H40 V-84 H-40 Z', RED) + path('M-42 -50 H40 M-44 -20 H40', 'none', 10);
const star = (r, c, w = 8) => path(many(10, i => { const a = i * .6283 - 1.571, q = i % 2 ? r * .55 : r; return `${i ? 'L' : 'M'}${Math.cos(a) * q} ${Math.sin(a) * q} `; }) + 'Z', c, w);
const nightLight = (t, on = 1) => (on ? `<circle r="230" fill="#FFE680" opacity="${.28 + Math.sin(t * 4) * .05}"/><circle r="160" fill="#FFE680" opacity=".4"/>` : '') + star(130, on ? '#FFD34D' : '#B9B59A') + at(0, 10, .55, 0, face('happy'));
const tinyArm = (x, y0, y) => arm(x, y0, x, y, 70) + box(x - 48, y0 - 60, 96, 190, BLUE, 20) + dot(x, y + 20, 52, SKIN);
const eyesOnly = (x, y, s = 1) => at(x, y, s, 0, dot(-60, 0, 46, '#fff', 6) + dot(60, 0, 46, '#fff', 6) + `<circle cx="-60" cy="0" r="13" fill="${K}"/><circle cx="60" cy="0" r="13" fill="${K}"/>`);
const darkAsk = (t, at0, size = 110) => t > at0 ? at(540 + Math.sin(t * 40) * 3, 640, pop(t, at0, .25), -3, word(0, 0, size, 'is it dark', '#fff', 16) + word(0, size * 1.15, size, 'in here?', '#FFD34D', 16)) : '';

// ---------- shots ----------
const C = {};
const hook = (t, l, offset = 0) => { const u = t - offset, words = [['WHAT IF YOU WERE', 340, 92, '#fff', C.what], ['BORN THE MONSTER', 460, 92, '#fff', C.the], ['UNDER THE BED?', 610, 112, '#FFD34D', C.under]];
  const zin = outBack(prog(u, 0, .45)), [dx, dy] = shake(u, [C.under], 30), wow = u > C.under;
  return { world: cam(burst(540, 1150, u, '#2B2A55', '#3B3973') + at(540, 1080, lerp(2, 1.3, zin), Math.sin(u * 3) * 5, monster(u, { mood: wow ? 'wow' : 'happy', up: wow ? 1 : .2 })), 1 + u * .03, 540, 1000, dx, dy),
    over: words.map(([s, y, z, c, w]) => at(540, y, pop(u, w, .22), 0, word(0, 0, z, s, c))).join('') + T(900, 1850, 1.05, { mood: wow ? 'shocked' : 'happy', pose: wow ? 'alarm' : 'point', rot: -4 }, t) };
};
// First night on the job: the kid sleeps on top, you are underneath with a badge.
const bedroom = t => room(NIGHT, '#5A4668') + box(680, 330, 280, 310, '#15142E', 12) + moon(820, 470, 76) + path('M820 330 V366 M820 590 V640', 'none', 8) + `<rect x="120" y="960" width="840" height="420" fill="${DARK}"/>`;
const jobShot = (t, l) => { const [dx, dy] = shake(t, [C.easy], 14);
  const world = bedroom(t) + at(540, 1150, .72, 0, monster(t, { mood: t > C.easy ? 'happy' : 'neutral', badge: 'DAY 1', up: t > C.scare && t < C.easy ? 1 : 0 })) + pillow + at(260, 750, .9, -12, kid) + bed() + zzz(t);
  return { world: cam(world, 1 + punch(t, [C.easy], .08) + l * .02, 540, 1000, dx, dy), over: (t < C.scare ? stamp(t, C.first - .05, 'FIRST NIGHT', 540, 250, 100) : '') + big(t, C.scare, C.easy, 'SCARE THE KID', 270, 110) + (t > C.easy ? label(540, 260, 'easy.', -4, pop(t, C.easy, .25)) : '') };
};
// ...is it dark in here?
const darkShot = (t, l) => ({ world: cam(under(t) + dust(t, 5) + at(540, 1110, 1, Math.sin(t * 40) * 1.5, monster(t, { mood: 'scared' })) + `<rect x="-400" y="-400" width="1880" height="2720" fill="${DARK}" opacity="${smooth(prog(t, C.but - .1, C.is0)) * .78}"/>` + (t > C.is0 ? eyesOnly(540, 1090) : ''), 1 + l * .05, 540, 1050), over: darkAsk(t, C.is0) });
// Something touches your foot! It's a sock.
const sockShot = (t, l) => { const calm = t > C.its, [dx, dy] = shake(t, [C.foot, C.aah, C.aah + .2], 36), j = t > C.aah && !calm ? -90 * Math.abs(Math.sin((t - C.aah) * 14)) : 0;
  const world = under(t, .6) + dust(t, 4) + at(430, 1080 + j, .95, 0, monster(t, { mood: calm ? 'neutral' : t > C.something ? 'wow' : 'scared', up: t > C.aah && !calm ? 1 : 0 })) + at(lerp(1150, calm ? 790 : 640, smooth(prog(t, C.something, C.foot))), calm ? 1200 : 1290, calm ? 1.3 : .9, calm ? Math.sin(t * 4) * 5 : 10, calm ? sock : path(SOCK, '#05050F', 8));
  return { world: cam(world, lerp(1, 1.12, prog(t, C.something, C.foot)) + punch(t, [C.aah], .15), 560, 1150, dx, dy), over: big(t, C.touches, C.aah, 'SOMETHING...', 620, 110, '#fff') + big(t, C.aah, C.its, 'AAAH!', 640, 220, RED) + (calm ? label(620, 620, 'a sock.', 4, pop(t, C.its, .25)) : '') };
};
// You try to growl. Grrr... achoo!
const growlShot = (t, l) => { const g = t > C.grrr && t < C.achoo, a = t > C.achoo, [dx, dy] = shake(t, [C.achoo, C.achoo + .1], 44), sh = g ? Math.sin(t * 60) * 8 : 0, u = t - C.achoo;
  const world = under(t, .6) + dust(t, a ? 3 : 10) + at(540 + sh, 1090, a ? 1.1 : 1 + prog(t, C.grrr, C.achoo) * .15, a ? 8 * Math.exp(-u * 3) : 0, monster(t, { mood: a ? 'wow' : g ? 'scared' : 'neutral', up: g ? 1 : 0 })) + (a ? many(22, i => { const b = i * .285, r = 160 + Math.min(1, u * 1.6) * (260 + i % 4 * 110); return fade(dot(540 + Math.cos(b) * r, 1130 + Math.sin(b) * r, 34 + i % 3 * 16, '#8E8BA8', 5), 1.3 - u * .6); }) : '');
  return { world: cam(world, 1 + punch(t, [C.achoo], .2), 540, 1050, dx, dy), over: (t > C.growl && !g && !a ? label(540, 640, 'scary growl', -4, pop(t, C.growl, .25)) : '') + big(t, C.grrr, C.achoo, 'GRRR...', 650, 180) + big(t, C.achoo, C.so + .9, 'ACHOO!', 650, 210, '#8FD3FF', 6) };
};
const darkShot2 = (t, l) => ({ world: cam(under(t) + at(540, 1120, .9, 0, monster(t, { mood: 'scared' })) + `<rect x="-400" y="-400" width="1880" height="2720" fill="${DARK}" opacity=".84"/>` + eyesOnly(540, 1102, .9), 1.1 - l * .04, 540, 1050), over: darkAsk(t, C.is1, 84) });
// A tiny hand comes down. You freeze. It gives you a night light.
const handShot = (t, l) => { const down = smooth(prog(t, C.tiny, C.down)), lit = t > C.night, give = smooth(prog(t, C.gives, C.night)), warm = Math.max(.35, smooth(prog(t, C.night, C.night + .4))), frozen = t > C.freeze;
  const y = lerp(380, 860, down) + give * 60;
  const world = under(t, warm) + dust(t, 4) + at(370, 1120, .95, frozen && !lit ? 0 : Math.sin(t * 4) * 2, monster(frozen && !lit ? C.freeze : t, { mood: t > C.oh ? 'happy' : lit ? 'wow' : 'scared', up: lit ? .4 : 0 })) + (give > 0 ? at(800, y + 170, .95, Math.sin(t * 3) * 5, nightLight(t, lit)) : '') + tinyArm(800, 400, y) + slats;
  return { world: cam(world, 1 + punch(t, [C.night], .1) + (frozen ? .04 : 0), 600, 1000), over: (t > C.tiny && !frozen ? label(380, 620, 'a tiny hand?!', -4, pop(t, C.tiny, .25)) : '') + big(t, C.freeze, C.gives, '*FREEZE*', 360, 130, '#8FD3FF') + (lit ? at(540, 350, pop(t, C.night, .25), -4, word(0, 0, 120, 'A NIGHT LIGHT', '#FFD34D', 18)) : '') };
};
// New job: nobody scares this kid.
const guardShot = (t, l) => { const no = t > C.nobody, [dx, dy] = shake(t, [C.nobody], 16), run = prog(t, C.nobody, C.nobody + .9);
  const world = bedroom(t) + at(780, 1180, .8, 0, nightLight(t)) + pillow + at(260, 750, .9, -12, kid) + bed(GREEN) + zzz(t) + at(400, 1180, .85, 0, monster(t, { mood: 'happy', badge: no ? 'GUARD' : 'DAY 2', up: no ? 1 : 0 })) + (run < 1 ? at(lerp(900, 1350, run), 1130, .8, 0, path('M-100 220 V0 A100 110 0 0 1 100 0 V220 q-25 -40 -50 0 q-25 -40 -50 0 q-25 -40 -50 0 q-25 -40 -50 0 Z', '#05050F', 8) + eyesOnly(0, 0, .6)) : '');
  return { world: cam(world, 1 + punch(t, [C.nobody], .1) + l * .02, 480, 1050, dx, dy), over: !no ? stamp(t, C.new - .05, 'NEW JOB', 540, 250, 120, GREEN) : at(540, 220, pop(t, C.nobody, .22), -4, word(0, 0, 100, 'NOBODY SCARES', '#fff', 18) + word(0, 115, 120, 'THIS KID', '#FFD34D', 18)) };
};
const wait = (t, l) => { const z = lerp(1.2, 2.5, smooth(prog(t, C.wait - .1, C.what1 - .05)));
  return { world: cam(burst(540, 1000, t, '#2B2A55', '#3B3973') + at(540, 980, 1, 0, monster(t, { mood: 'neutral' })), z, 540, 1000), over: shout(t, C.wait, 'WAIT...', 540, 420, 150, '#fff', -4, 2) }; };

const SHORT = {
  duration: 31, music: 'the-tightrope', captionY: 1500,
  gain: { whoosh: .3, party: .4, lamp: .7 },
  init() {
    const c = (w, n = 0) => cue(w, n);
    Object.assign(C, { what: c('what'), the: c('the'), under: c('under'), first: c('first'), scare: c('scare'), easy: c('easy'), but: c('but'), is0: c('is'), something: c('something'), touches: c('touches'), foot: c('foot'), aah: c('aah'), its: c("it's"), you1: c('you', 1), growl: c('growl'), grrr: c('grrr'), achoo: c('achoo'), so: c('so'), is1: c('is', 1),
      then: c('then'), tiny: c('tiny'), down: c('down'), freeze: c('freeze'), gives: c('gives'), night: c('night', 1), oh: c('oh'), new: c('new'), nobody: c('nobody'), wait: c('wait'), what1: c('what', 1) });
  },
  shots: () => [[0, hook], [C.first - .2, jobShot], [C.but - .2, darkShot], [C.something - .2, sockShot], [C.you1 - .2, growlShot], [C.is1 - .2, darkShot2], [C.then - .2, handShot], [C.new - .2, guardShot], [C.wait - .15, wait, 'cut'], [C.what1 - .05, (t, l) => hook(t, l, C.what1 - C.what), 'cut']],
  sfx: () => [['pop', 0], ['pop', C.under - .05], ['whoosh', C.first - .25], ['pop', C.scare], ['pop', C.easy], ['whoosh', C.but - .25], ['pop', C.is0], ['whoosh', C.something - .25], ['pop', C.aah], ['pop', C.its], ['whoosh', C.you1 - .25], ['pop', C.grrr], ['whoosh', C.achoo], ['pop', C.achoo], ['pop', C.is1], ['whoosh', C.then - .25], ['pop', C.tiny], ['pop', C.freeze], ['lamp', C.night - .1],
    ['whoosh', C.new - .25], ['party', C.nobody], ['pop', C.wait], ['pop', C.under + C.what1 - C.what - .05]],
  captions: t => t > C.first - .3 && t < C.wait - .1,
};
