// Short 04, "What if you were born a smartphone?" About 37 s. Running joke: "Face down." The last line is the first, so it loops.
// Engine: engine/short.js. Cue times come from words.js.
const BODY = '#2B2F36', SCR = '#BFE6FF', ROOM = '#FFF4D6', WOOD = '#D9B98A', SKIN = '#F1C9A8', RED = '#E5483D', PURPLE = '#7B6CF6', PINK = '#E88BB0';

// ---------- characters and props ----------
// The phone ("you"), centred on (0, 0), face on the screen. mood: neutral happy wow scared sad tired relieved
function face(mood, y = 0) {
  const eyes = { neutral: `<circle cx="-46" cy="${y - 40}" r="14" fill="${K}"/><circle cx="46" cy="${y - 40}" r="14" fill="${K}"/>`,
    happy: path(`M-70 ${y - 34} Q-46 ${y - 64} -22 ${y - 34} M22 ${y - 34} Q46 ${y - 64} 70 ${y - 34}`, 'none', 8),
    relieved: path(`M-70 ${y - 44} Q-46 ${y - 20} -22 ${y - 44} M22 ${y - 44} Q46 ${y - 20} 70 ${y - 44}`, 'none', 8),
    wow: dot(-46, y - 44, 24, '#fff', 6) + dot(46, y - 44, 24, '#fff', 6) + `<circle cx="-42" cy="${y - 44}" r="11" fill="${K}"/><circle cx="50" cy="${y - 44}" r="11" fill="${K}"/>`,
    scared: dot(-46, y - 40, 22, '#fff', 6) + dot(46, y - 40, 22, '#fff', 6) + `<circle cx="-46" cy="${y - 40}" r="6" fill="${K}"/><circle cx="46" cy="${y - 40}" r="6" fill="${K}"/>` + path(`M-80 ${y - 84} L-30 ${y - 72} M80 ${y - 84} L30 ${y - 72}`, 'none', 7),
    sad: `<circle cx="-46" cy="${y - 36}" r="13" fill="${K}"/><circle cx="46" cy="${y - 36}" r="13" fill="${K}"/>` + path(`M-78 ${y - 70} L-28 ${y - 82} M78 ${y - 70} L28 ${y - 82}`, 'none', 7),
    tired: path(`M-70 ${y - 40} H-22 M22 ${y - 40} H70`, 'none', 8) + `<path d="M-66 ${y - 40} Q-46 ${y - 22} -26 ${y - 40} Z M26 ${y - 40} Q46 ${y - 22} 66 ${y - 40} Z" fill="${K}"/>` }[mood];
  const mouth = { happy: `<path d="M-34 ${y + 20} Q0 ${y + 70} 34 ${y + 20} Z" fill="${K}" ${S(6)}/>`, relieved: `<path d="M-30 ${y + 24} Q0 ${y + 56} 30 ${y + 24} Z" fill="${K}" ${S(6)}/>`, wow: `<ellipse cx="0" cy="${y + 40}" rx="16" ry="22" fill="${K}"/>`,
    scared: path(`M-34 ${y + 40} Q-17 ${y + 26} 0 ${y + 40} Q17 ${y + 54} 34 ${y + 40}`, 'none', 7), sad: path(`M-30 ${y + 48} Q0 ${y + 24} 30 ${y + 48}`, 'none', 7), tired: path(`M-20 ${y + 40} H20`, 'none', 7) }[mood] ?? path(`M-26 ${y + 30} Q0 ${y + 48} 26 ${y + 30}`, 'none', 7);
  return eyes + mouth + `<circle cx="-82" cy="${y + 10}" r="14" fill="#F4A6B8"/><circle cx="82" cy="${y + 10}" r="14" fill="#F4A6B8"/>`;
}
function phone({ mood = 'neutral', screen = null, crack = 0, film = 0, body = BODY, scr = SCR, sweat = 0, band = 0, glow = 0 } = {}) {
  const drops = sweat > 0 ? many(2, i => { const q = (sweat * (1.5 + i * .4) + i * .5) % 1; return `<path d="M${140 + i * 20} ${-150 + q * 140} q-16 24 0 32 q16 -8 0 -32 Z" fill="#4AA8E0" ${S(4)} opacity="${1 - q}"/>`; }) : '';
  const crackG = crack > 0 ? `<g opacity="${crack}">${path('M-70 -190 L-10 -100 L-70 -20 L10 40 L-50 130 M-10 -100 L70 -150 M10 40 L90 100 M10 40 L30 190 M-70 -20 L-110 10', 'none', 6)}</g>` : '';
  const filmG = film < 1 ? `<g transform="translate(${film * 520} ${-film * 120}) rotate(${film * 35})"><rect x="-118" y="-222" width="236" height="444" rx="26" fill="#fff" opacity=".45" ${S(4)}/><path d="M-80 -180 L-40 -220 M60 120 L100 80" stroke="#fff" stroke-width="10" stroke-linecap="round"/></g>` : '';
  const glowG = glow > 0 ? many(8, i => { const a = i * .785; return `<path d="M${Math.cos(a) * 300} ${Math.sin(a) * 330} L${Math.cos(a) * 380} ${Math.sin(a) * 410}" stroke="#FFD34D" stroke-width="16" stroke-linecap="round" opacity="${glow}"/>`; }) : '';
  return glowG + box(-130, -250, 260, 500, body, 46) + box(-108, -212, 216, 424, scr, 24, 5) + path('M-30 -232 H30', 'none', 6).replace(K, '#6B7280')
    + (screen ?? face(mood)) + crackG + filmG + drops
    + (band > 0 ? at(90, -200, band, 35, box(-60, -22, 120, 44, '#F2C38B', 14, 5) + box(-20, -22, 40, 44, '#E3A86B', 4, 4)) : '');
}
const phoneBack = (body = BODY) => box(-130, -250, 260, 500, body, 46) + box(30, -225, 76, 120, '#3A3F47', 22, 5) + dot(68, -195, 16, '#1E1E1E', 5) + dot(68, -138, 16, '#1E1E1E', 5) + `<circle cx="0" cy="0" r="30" fill="none" stroke="#6B7280" stroke-width="6"/>`;
const battery = (t) => { const blink = (t * 3 % 1) < .6;
  return path('M-70 -130 H-22 M22 -130 H70', 'none', 8) + box(-80, -40, 150, 80, 'none', 14, 8) + box(70, -14, 16, 28, K, 4, 0) + (blink ? box(-70, -30, 16, 60, RED, 4, 0) : '') + word(0, 140, 80, '1%', RED, 10); };
const label = (x, y, s, rot = -4, p = 1, c = '#fff') => at(x, y, p, rot, box(-s.length * 21 - 30, -46, s.length * 42 + 60, 84, c, 16) + hand(0, 16, 48, s));
const room = (c = ROOM) => `<rect x="-400" y="-400" width="1880" height="2720" fill="${c}"/>` + box(780, 200, 260, 320, '#BDE6F6', 12) + path('M910 200 V520 M780 360 H1040') + `<rect x="-400" y="1360" width="1880" height="1000" fill="${WOOD}"/>` + path('M-400 1360 H1480') + many(5, i => path(`M${-200 + i * 330} 1360 L${-400 + i * 420} 2300`, 'none', 5));
const arm = (x0, y0, x1, y1) => `<path d="M${x0} ${y0} L${x1} ${y1}" stroke="${K}" stroke-width="130" stroke-linecap="round"/><path d="M${x0} ${y0} L${x1} ${y1}" stroke="${SKIN}" stroke-width="112" stroke-linecap="round"/>`;
const burger = () => `<ellipse cx="0" cy="90" rx="260" ry="50" fill="#fff" ${S()}/>` + path('M-170 40 Q-170 -110 0 -110 Q170 -110 170 40 Z', '#E8A34E') + box(-185, 0, 370, 40, '#7A4B2A', 20) + path('M-190 -10 L-150 10 L-110 -10 L-70 10 L-30 -10 L10 10 L50 -10 L90 10 L130 -10 L170 10', 'none', 9).replace(K, '#57B85C') + box(-170, 40, 340, 46, '#E8A34E', 22) + many(5, i => `<ellipse cx="${-90 + i * 45}" cy="${-70 + (i % 2) * 18}" rx="8" ry="4" fill="#FFF4D6"/>`);
const hearts = (t, t0, n = 6) => t < t0 ? '' : many(n, i => { const d = t - t0 - i * .12; if (d < 0) return ''; const y = 820 - d * 420, x = 540 + Math.sin(d * 4 + i) * (160 + i * 30) * (i % 2 ? 1 : -1);
  return `<path d="M0 30 C-60 -10 -40 -60 0 -30 C40 -60 60 -10 0 30 Z" transform="translate(${x} ${y}) scale(${1 + i % 3 * .3})" fill="${RED}" ${S(5)} opacity="${1 - prog(d, 1.2, 1.8)}"/>`; });
const brick = () => box(-90, -230, 180, 460, '#8B9099', 24) + box(-60, -190, 120, 90, '#A8D5A2', 8, 5) + many(9, i => box(-60 + (i % 3) * 44, -60 + Math.floor(i / 3) * 56, 32, 38, '#C9CDD2', 6, 4)) + box(40, -330, 28, 110, '#555', 10, 5)
  + path('M-34 -150 H-10 M10 -150 H34', 'none', 6);
const flip = () => box(-90, -10, 180, 220, '#9AA6C2', 30) + box(-90, -230, 180, 220, '#9AA6C2', 30) + box(-60, -200, 120, 150, '#CFE9F7', 10, 5) + `<circle cx="-24" cy="-140" r="8" fill="${K}"/><circle cx="24" cy="-140" r="8" fill="${K}"/>` + path('M-14 -100 H14', 'none', 5) + many(6, i => box(-50 + (i % 3) * 36, 30 + Math.floor(i / 3) * 50, 26, 34, '#C9CDD2', 6, 4));
const cable = t => path(`M-260 60 C-160 -120 -40 200 40 20 S 200 -140 140 60 S -80 160 -20 -60 S 180 40 260 -40`, 'none', 26).replace(`stroke-width="26"`, `stroke-width="26"`) + path(`M-260 60 C-160 -120 -40 200 40 20 S 200 -140 140 60 S -80 160 -20 -60 S 180 40 260 -40`, 'none', 12).replace(K, '#fff') + box(250, -70, 60, 50, '#fff', 8, 6) + box(-300, 40, 50, 46, '#fff', 8, 6);
// Camera keys [time, zoom, x, y]: moves quickly (0.35 s) to each key and holds.
function camKeys(t, keys) {
  let k = keys[0].slice(1); for (const [a, ...v] of keys) { if (t < a) break; const p = smooth(prog(t, a, a + .35)), prev = k; k = prev.map((x, i) => lerp(x, v[i], p)); }
  return k;
}

// ---------- shots ----------
const C = {};
const hook = (t, l, offset = 0) => { const u = t - offset, words = [['WHAT IF YOU', 380, 112, '#fff', C.what], ['WERE BORN', 510, 112, '#fff', C.were], ['A SMARTPHONE?', 680, 118, '#FFD34D', C.smartphone]];
  const zin = outBack(prog(u, 0, .45)), [dx, dy] = shake(u, [C.smartphone], 30), wow = u > C.smartphone;
  return { world: cam(burst(540, 1150, u, PURPLE, '#9C90FA') + at(540, 1250, lerp(2.4, 1.55, zin), lerp(-18, 0, zin) + Math.sin(u * 3) * 4, phone({ mood: wow ? 'wow' : 'happy' })), 1 + u * .03, 540, 1000, dx, dy),
    over: words.map(([s, y, z, c, w]) => at(540, y, pop(u, w, .22), 0, word(0, 0, z, s, c))).join('') + T(880, 1840, 1.1, { mood: wow ? 'shocked' : 'happy', pose: wow ? 'alarm' : 'point', rot: -4 }, t) };
};
// Day one: out of the box, the plastic peels off. Best feeling ever. Hearts.
const unbox = (t, l) => { const rise = smooth(prog(t, C.someone - .3, C.someone + .3)), film = smooth(prog(t, C.peels, C.plastic + .3)), best = t > C.best, [dx, dy] = shake(t, [C.best, C.love], 18);
  const world = room() + box(160, 1320, 760, 46, '#B67B4B', 10) + '<clipPath id="bx"><rect x="-400" y="-400" width="1880" height="1740"/></clipPath><g clip-path="url(#bx)">' + at(540, lerp(1420, 900, rise), 1.05, 0, phone({ mood: t > C.love ? 'happy' : best ? 'happy' : film > 0 ? 'wow' : 'neutral', film, glow: best && t < C.love ? 1 : 0 })) + '</g>'
    + path('M280 1140 L200 1040 M800 1140 L880 1040', 'none', 9) + box(280, 1140, 520, 200, '#fff', 14) + hand(540, 1260, 54, 'PHONE');
  return { world: cam(world, 1.05 + punch(t, [C.best, C.love], .08), 540, 900, dx, dy) + hearts(t, C.love),
    over: stamp(t, C.day - .05, 'DAY 1', 540, 300, 110, '#57B85C') + (best && t < C.they ? at(540, 330, pop(t, C.best, .25), -4, word(0, 0, 96, 'BEST FEELING', '#FFD34D', 18) + word(0, 96, 96, 'EVER', '#fff', 18)) : '') };
};
// A hundred photos of lunch: the flash goes off faster and faster, the counter runs up.
const photos = (t, l) => { const p = prog(t, C.take, C.lunch + .4), n = Math.max(1, Math.round(1 + 99 * p ** 2)), rate = lerp(2, 12, p), fl = t > C.take && (t * rate % 1) < .18;
  const world = room('#FFF0E0') + box(60, 1300, 960, 46, '#B67B4B', 10) + at(540, 1220, 1.1, 0, burger()) + arm(1300, 100, 760, 520) + at(620, 560, .9, -12, phone({ mood: 'happy' }));
  return { world: cam(world, 1 + punch(t, [C.hundred], .08), 540, 900) + (fl ? `<rect width="1080" height="1920" fill="#fff" opacity=".7"/>` : ''),
    over: (t > C.take ? at(540, 280, 1 + (fl ? .06 : 0), -4, box(-300, -80, 600, 120, RED, 20) + word(0, 10, 90, 'PHOTO #' + n, '#fff', 0)) : '') + (t > C.lunch ? label(540, 1560, 'of lunch', -3, pop(t, C.lunch, .3)) : '') };
};
// Dropped. Face down. (again: the second drop, a band-aid after.)
const dropShot = (again, t, l) => { const drop = again ? C.drop1 : C.drop, land = again ? C.face1 - .12 : C.face - .12, up = again ? C.still - .1 : C.phew - .1;
  const fall = prog(t, drop, land), y = lerp(560, 1220, fall ** 2), rot = lerp(0, again ? 450 : 270, fall), down = t >= land && t < up;
  const [dx, dy] = shake(t, [land], again ? 44 : 32), stand = smooth(prog(t, up, up + .25));
  const p = t < land ? (rot % 360 > 90 && rot % 360 < 270 ? phoneBack() : phone({ mood: t > drop ? 'scared' : 'happy' })) : null;
  const you = t < land ? at(540, y, .9, rot, p) : down ? at(540, 1290, .9, 90, phoneBack()) + many(5, i => `<path d="M${380 + i * 80} 1350 l${-20 + i * 10} -40" ${S(6)} opacity="${1 - prog(t, land, land + .5)}"/>`)
    : at(540, lerp(1290, 1050, stand), .9, lerp(90, 0, stand), phone({ mood: again ? 'happy' : t > C.crack ? 'happy' : 'relieved', band: again ? pop(t, C.still, .3) : 0 }));
  const world = room() + (t < drop + .15 ? arm(1300, -100, 700, 420) : arm(1300, -100, 820, 300 - (t - drop) * 400)) + you;
  return { world: cam(world, (again ? 1.15 : 1.05) + punch(t, [land], .1), 540, 1100, dx, dy),
    over: (again && t < C.face1 ? stamp(t, C.again - .05, 'AGAIN', 540, 300, 110, RED) : '') + (down ? at(540, again ? 520 : 420, pop(t, land + .05, .2) * (again ? 1.25 : 1), again ? 5 : -5, word(0, 0, 130, 'FACE DOWN.', again ? '#FFD34D' : '#fff', 18)) : '')
      + (!again && t > C.phew ? at(540, 420, pop(t, C.phew, .2), -4, word(0, 0, 140, 'PHEW.', '#57B85C', 18)) : '') + (!again && t > C.crack ? label(540, 640, 'no crack', 4, pop(t, C.crack, .3)) : '')
      + (again && t > C.still ? at(540, 420, pop(t, C.still, .2), -4, word(0, 0, 130, 'STILL FINE!', '#FFD34D', 18)) : '') };
};
// Battery: one percent. Panic.
const batteryShot = (t, l) => { const panic = t > C.charger, run = panic ? Math.sin(t * 9) * 260 : 0, [dx, dy] = shake(t, [C.battery, C.charger, C.charger1], 24), dark = t < C.charger ? .55 : .3;
  const world = room() + `<rect x="-400" y="-400" width="1880" height="2720" fill="#1E1A33" opacity="${dark}"/>` + at(540 + run, 980, panic ? 1.15 : 1.4, panic ? Math.sin(t * 18) * 8 : 0, phone({ screen: panic ? face('scared') : battery(t), scr: panic ? SCR : '#2F3A4A', sweat: panic ? t : 0 }));
  return { world: cam(world, 1 + punch(t, [C.battery, C.charger], .1), 540, 980, dx, dy),
    over: shout(t, C.charger, 'CHARGER!', 540, 420, 150, '#FFD34D', -6, .9) + (t > C.where ? at(540, 420, pop(t, C.where, .2), 4, word(0, 0, 120, 'WHERE IS IT?!', '#fff', 18)) : '')
      + (panic ? T(230, 1830, 1.2, { mood: 'shocked', pose: 'alarm', rot: 5 }, t) : '') };
};
// A new phone comes out (shiny, pink). You get pushed off, into the drawer.
const newPhone = (t, l) => { const inP = smooth(prog(t, C.new - .2, C.new + .25)), [dx, dy] = shake(t, [C.new], 20);
  const world = burst(540, 1000, t, '#3B3366', '#4A4080') + at(lerp(1500, 680, inP), 950, 1.15, 0, phone({ mood: 'happy', body: PINK, scr: '#FFF3B0', glow: inP })) + at(lerp(540, 250, inP), 1050, .8, -8, phone({ mood: t > C.new ? 'sad' : 'neutral' }));
  return { world: cam(world, 1, 540, 1000, dx, dy), over: stamp(t, C.new - .05, 'NEW!', 680, 300, 120, PINK) };
};
// Inside the drawer: old phones and a mystery cable. Then it opens again, and you are back.
const drawer = (t, l) => { const shut = smooth(prog(t, C.cable + .1, C.cable + .5)) * (1 - smooth(prog(t, C.opens - .3, C.opens + .1))), open = t > C.opens - .3;
  const newIn = smooth(prog(t, C.new1 - .2, C.new1 + .2)), flipUp = smooth(prog(t, C.cracked - .15, C.cracked + .05)), lift = smooth(prog(t, C.back - .25, C.back + .3)), [dx, dy] = shake(t, [C.cracked, C.back], 26);
  const youG = at(540, lerp(1040, 880, lift), lerp(.62, .95, lift), lerp(-6, 0, lift), phone({ mood: lift > 0 ? 'happy' : open ? 'wow' : 'sad' }));
  const newG = newIn > 0 ? at(lerp(1400, 820, newIn), 1150, .6, flipUp > .5 ? 10 : 80, flipUp > .5 ? phone({ mood: 'sad', body: PINK, scr: '#FFF3B0', crack: 1 }) : phoneBack(PINK)) : '';
  const world = `<rect x="-400" y="-400" width="1880" height="2720" fill="#8A5A34"/>` + box(40, 300, 1000, 1300, '#B67B4B', 30, 10) + many(4, i => path(`M60 ${520 + i * 300} H1020`, 'none', 5).replace(K, '#9C6A40'))
    + at(230, 780, .65, -14, brick()) + at(840, 760, .7, 12, flip()) + at(540, 1330, .9, 0, cable(t)) + youG + newG
    + (open ? `<g opacity="${.6 * smooth(prog(t, C.opens - .3, C.opens + .3))}">${[[300, 70], [540, 110], [780, 70]].map(([x, w]) => `<path d="M${x - w} -400 L${x + w} -400 L${x + w * 2} 1900 L${x - w * 2} 1900 Z" fill="#FFF3B0" opacity=".45"/>`).join('')}</g>` : '');
  const z = lerp(1, 1.12, smooth(prog(t, C.go, C.cable)));
  return { world: cam(world, z + punch(t, [C.cracked, C.back], .1), 540, 1000, dx, dy) + `<rect x="0" y="0" width="1080" height="${shut * 1920}" fill="${K}" opacity=".92"/>` + (lift > .3 ? confetti(t, C.back, 60) : ''),
    over: (t > C.old && t < C.cable + .3 ? label(260, 1020, 'old phones', -6, pop(t, C.old, .3)) : '') + (t > C.mystery && t < C.cable + .3 ? label(700, 1210, 'mystery cable', 3, pop(t, C.mystery, .3)) : '')
      + (newIn > 0 && t < C.cracked ? at(540, 420, pop(t, C.face2, .2), -5, word(0, 0, 130, 'FACE DOWN.', '#fff', 18)) : '') + shout(t, C.cracked, 'CRACKED.', 540, 420, 140, RED, 5, .9)
      + (t > C.back ? at(540, 400, pop(t, C.back, .25), -4, word(0, 0, 140, "YOU'RE BACK!", '#FFD34D', 18)) : '') };
};
const wait = (t, l) => { const z = lerp(1.3, 3.4, smooth(prog(t, C.wait - .1, C.what1 - .05)));
  return { world: cam(burst(540, 1000, t, PURPLE, '#9C90FA') + at(540, 1000, 1.2, 0, phone({ mood: 'neutral' })), z, 540, 960), over: shout(t, C.wait, 'WAIT...', 540, 420, 150, '#fff', -4, 2) }; };

const SHORT = {
  duration: 37.1, music: 'silly-snickerdoodle', captionY: 1500,
  gain: { whoosh: .3, party: .45, sprinkle: .45, shutter: .55, thud: .9, beep: .5, drawer: .7, crack: .8 },
  init() {
    const c = (w, n = 0) => cue(w, n);
    Object.assign(C, { what: c('what'), were: c('were'), smartphone: c('smartphone'), day: c('day'), someone: c('someone'), peels: c('peels'), plastic: c('plastic'), best: c('best'), love: c('love'), they: c('they', 1), take: c('take'), hundred: c('hundred'), lunch: c('lunch'),
      then: c('then'), drop: c('drop'), face: c('face'), phew: c('phew'), crack: c('crack'), drop1: c('drop', 1), again: c('again'), face1: c('face', 1), still: c('still'), battery: c('battery'), charger: c('charger'), where: c('where'), charger1: c('charger', 1),
      then1: c('then', 1), new: c('new'), go: c('go'), old: c('old'), mystery: c('mystery'), cable: c('cable'), but: c('but'), opens: c('opens'), new1: c('new', 1), face2: c('face', 2), cracked: c('cracked'), back: c('back'), wait: c('wait'), what1: c('what', 1) });
  },
  shots: () => [[0, hook], [C.day - .2, unbox], [C.they - .2, photos], [C.then - .2, (t, l) => dropShot(false, t, l)], [C.drop1 - .35, (t, l) => dropShot(true, t, l)], [C.battery - .2, batteryShot], [C.then1 - .2, newPhone], [C.go - .2, drawer], [C.wait - .15, wait, 'cut'], [C.what1 - .05, (t, l) => hook(t, l, C.what1 - C.what), 'cut']],
  sfx: () => [['pop', 0], ['pop', C.smartphone - .05], ['whoosh', C.day - .25], ['pop', C.day], ['whoosh', C.peels], ['sprinkle', C.best], ['pop', C.love], ['whoosh', C.they - .25], ['shutter', C.take + .1], ['shutter', C.hundred], ['shutter', C.photos ?? C.hundred + .5], ['whoosh', C.then - .25],
    ['thud', C.face - .12], ['pop', C.phew], ['whoosh', C.drop1 - .4], ['pop', C.again], ['thud', C.face1 - .12], ['pop', C.still], ['whoosh', C.battery - .25], ['beep', C.battery], ['pop', C.charger], ['whoosh', C.then1 - .25], ['sprinkle', C.new], ['whoosh', C.go - .25], ['drawer', C.cable + .2],
    ['drawer', C.opens - .3], ['thud', C.face2 - .1], ['crack', C.cracked], ['party', C.back], ['pop', C.wait], ['pop', C.smartphone + C.what1 - C.what - .05]],
  captions: t => t > C.day - .3 && t < C.wait - .1,
};
