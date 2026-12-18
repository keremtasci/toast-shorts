// Short 19, "What if you were born a billionaire's kid?" About 28 s. Real facts, light tone:
// Bill Gates has said his kids got no phone until 14 and no phones at dinner; Warren Buffett's line is to leave children
// "enough money so that they would feel they could do anything, but not so much that they could do nothing".
// The last line is the first, so it loops.
const RED = '#E5483D', GOLD = '#FFD34D', MONEY = '#7CD992', DGREEN = '#2F8A4C', BLUE = '#4AA8E0', SKYC = '#BFE6FF', PURPLE = '#7B6CF6', DARK = '#2B2F36', CREAM = '#FFF4D6';

// ---------- props in Toast's head space: (0,0) is the top of his head, eyes near y 100, chest near y 170 ----------
const wear = (x, y, s, rot, c) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s}) translate(0 -340)">${c}</g>`;
const shades = box(-66, 78, 58, 38, DARK, 14, 6) + box(8, 78, 58, 38, DARK, 14, 6) + path('M-8 92 H8', 'none', 6) + `<path d="M-56 86 l16 0" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/>`;
const tag = box(-70, 150, 140, 56, '#fff', 10, 5) + hand(0, 188, 30, 'TRAINEE', RED);
const hat = `<path d="M-100 20 Q0 -120 100 20 Z" fill="${GOLD}" ${S(7)}/>` + box(-120, 10, 240, 26, GOLD, 12, 7);
const hero = (t, x, y, s, o, props = '') => T(x, y, s, o, t) + wear(x, y, s, o.rot || 0, props);

// ---------- set pieces ----------
const coin = (x, y, r = 40) => dot(x, y, r, GOLD, 6) + hand(x, y + r * .4, r * 1.1, '$', '#B8860B');
const rain = (t, n = 14, speed = 380) => many(n, i => { const x = (i * 211) % 1080, y = ((t * speed * (1 + i % 3 * .3) + i * 173) % 2200) - 200; return at(x, y, 1, t * 90 + i * 30, coin(0, 0, 30 + i % 3 * 8)); });
const jet = () => `<path d="M-220 0 Q-200 -40 -120 -40 H200 Q250 -40 260 0 Q250 30 200 30 H-160 Q-210 30 -220 0 Z" fill="#fff" ${S(7)}/>` + `<path d="M-40 -30 L-110 -130 H-60 L40 -30 Z" fill="${GOLD}" ${S(6)}/>`
  + `<path d="M-40 20 L-120 110 H-70 L40 20 Z" fill="${GOLD}" ${S(6)}/>` + `<path d="M180 -36 L220 -110 H250 L240 -30 Z" fill="${GOLD}" ${S(6)}/>` + many(5, i => dot(-60 + i * 50, -8, 11, BLUE, 4));
const mansion = () => box(-320, -60, 640, 400, CREAM, 10) + `<path d="M-360 -60 L0 -260 L360 -60 Z" fill="#E8D7A8" ${S(8)}/>` + many(6, i => box(-280 + i * 105, 0, 34, 340, '#fff', 6, 6))
  + box(-60, 180, 120, 160, '#8A5A2B', 10, 6) + dot(0, -140, 34, GOLD, 6);
const phone = (s = 1) => at(0, 0, s, 0, box(-90, -170, 180, 340, DARK, 30, 8) + box(-72, -140, 144, 260, BLUE, 12, 5) + dot(0, 145, 10, '#666', 3) + `<path d="M-50 -110 L10 -110" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".6"/>`);
const giftBox = open => box(-170, -20, 340, 220, RED, 14) + box(-20, -20, 40, 220, GOLD, 4, 5) + at(0, -40 - open * 160, 1, -open * 25, box(-190, -40, 380, 70, RED, 14) + box(-20, -40, 40, 70, GOLD, 4, 5)
  + path('M0 -40 Q-70 -120 -90 -60 Q-60 -40 0 -40 Q60 -40 90 -60 Q70 -120 0 -40', GOLD, 6));
const bigX = p => p <= 0 ? '' : at(0, 0, p, 0, `<path d="M-160 -160 L160 160 M160 -160 L-160 160" stroke="${RED}" stroke-width="44" stroke-linecap="round"/>`);
const noSign = p => p <= 0 ? '' : at(0, 0, p, 0, `<circle r="150" fill="none" stroke="${RED}" stroke-width="28"/>` + `<path d="M-106 -106 L106 106" stroke="${RED}" stroke-width="28" stroke-linecap="round"/>`);
const label = (x, y, s, rot = -4, p = 1, c = '#fff', size = 48) => at(x, y, p, rot, box(-s.length * size * .44 - 30, -size * .95, s.length * size * .88 + 60, size * 1.75, c, 16) + hand(0, size * .33, size, s));
const floor = (c, f = '#D9B98A', y = 1420) => `<rect x="-400" y="-400" width="1880" height="2720" fill="${c}"/>` + `<rect x="-400" y="${y}" width="1880" height="1000" fill="${f}"/>` + path(`M-400 ${y} H1480`);

// ---------- shots ----------
const C = {};
const hook = (t, l, offset = 0) => { const u = t - offset, words = [['WHAT IF YOU', 330, 104, '#fff', C.what], ['WERE BORN A', 450, 104, '#fff', C.were], ["BILLIONAIRE'S", 600, 126, MONEY, C.bill], ['KID?', 740, 150, MONEY, C.kid]];
  const wow = u > C.bill, zin = outBack(prog(u, 0, .45)), [dx, dy] = shake(u, [C.bill], 28);
  const world = burst(540, 1300, u, '#1F5E3A', '#2A7449') + rain(u, 12, 320) + hero(u, 540, 1800, lerp(2.7, 2.1, zin), { mood: wow ? 'shocked' : 'happy', pose: wow ? 'alarm' : 'point', rot: Math.sin(u * 3) * 3 }, shades);
  return { world: cam(world, 1 + u * .02, 540, 1300, dx, dy), over: words.map(([s, y, z, c, w]) => at(540, y, pop(u, w, .22), 0, word(0, 0, z, s, c))).join('') };
};
// Private jet? Sure. Giant house? Obviously.
const luxury = (t, l) => { const [dx, dy] = shake(t, [C.sure, C.giant, C.obviously], 18), fly = prog(t, C.private - .3, C.giant + .4), house = pop(t, C.giant - .1, .4);
  const world = floor(SKYC, '#9BD17E') + many(3, i => at(200 + i * 340, 300 + i * 60, 1, 0, `<ellipse rx="110" ry="44" fill="#fff"/>`)) + at(700, 1060, house * .9, 0, mansion())
    + (fly > 0 && fly < 1 ? at(lerp(-300, 1400, fly), 700 - fly * 160, .9, -8, jet()) : '') + hero(t, 290, 1460, 1.7, { mood: 'happy', pose: t > C.giant ? 'point' : 'stand' }, shades);
  return { world: cam(world, 1.02 + punch(t, [C.sure, C.obviously], .06), 540, 1000, dx, dy),
    over: (t > C.private && t < C.giant ? label(540, 330, 'private jet?', -3, pop(t, C.private, .3), '#fff', 60) : '') + (t > C.sure && t < C.giant ? stamp(t, C.sure - .05, 'SURE!', 540, 500, 110, DGREEN) : '')
      + (t > C.giant && t < C.obviously ? label(540, 330, 'giant house?', 3, pop(t, C.giant, .3), '#fff', 60) : '') + (t > C.obviously ? stamp(t, C.obviously - .05, 'OBVIOUSLY', 540, 340, 110, DGREEN) : '') };
};
// A brand new phone? Nope.
const noPhone = (t, l) => { const [dx, dy] = shake(t, [C.phone, C.nope], 30), open = smooth(prog(t, C.phone - .3, C.phone + .1)), up = outBack(prog(t, C.phone - .1, C.phone + .3));
  const world = floor('#EDE6FF', '#C9B8F0') + at(740, 1250, 1, 0, giftBox(open)) + at(740, lerp(1250, 820, up), up, 0, phone(1.1) + bigX(pop(t, C.nope, .25)))
    + hero(t, 270, 1460, 1.7, { mood: t > C.nope ? 'sad' : 'happy', pose: t > C.nope ? 'shrug' : 'alarm' }, shades);
  return { world: cam(world, 1.03 + punch(t, [C.nope], .1), 540, 1000, dx, dy),
    over: (t < C.nope ? label(540, 330, 'a brand new phone?', -3, pop(t, C.brand, .3), GOLD, 58) : stamp(t, C.nope - .05, 'NOPE', 540, 330, 140, RED)) };
};
// No phone until 14 (Bill Gates' rule), and no phones at dinner.
const rule = (t, l) => { const [dx, dy] = shake(t, [C.fourteen, C.dinner], 24), age = Math.round(lerp(8, 14, prog(t, C.didnt, C.fourteen))), atDinner = t > C.and0 - .1;
  const cal = box(-200, -230, 400, 430, '#fff', 24) + box(-200, -230, 400, 110, RED, 24) + hand(0, -150, 52, 'AGE', '#fff') + word(0, 140, 240, String(age), age === 14 ? RED : DARK, 0);
  const table = box(80, 1180, 920, 60, '#8A5A2B', 10) + box(140, 1240, 40, 200, '#8A5A2B', 6) + box(900, 1240, 40, 200, '#8A5A2B', 6) + `<ellipse cx="760" cy="1160" rx="150" ry="36" fill="#fff" ${S(6)}/>` + `<ellipse cx="760" cy="1150" rx="70" ry="16" fill="#F2994A"/>`;
  const world = floor(CREAM) + (atDinner ? table + at(760, 820, .9, 0, phone(.75) + noSign(pop(t, C.phones1, .3))) : at(760, 820, pop(t, C.one, .35), 0, cal))
    + hero(t, 280, 1460, 1.7, { mood: atDinner ? 'doubtful' : t > C.fourteen ? 'shocked' : 'neutral', pose: atDinner ? 'explain' : 'stand' }, shades);
  return { world: cam(world, 1.03 + punch(t, [C.fourteen, C.dinner], .07), 540, 1000, dx, dy),
    over: (!atDinner ? (t > C.fourteen ? stamp(t, C.fourteen - .05, 'NO PHONE TILL 14', 540, 320, 84, RED) : label(540, 320, "Bill Gates' kids", -3, pop(t, C.richest, .3), '#fff', 54)) : '')
      + (atDinner ? stamp(t, C.phones1 - .05, 'NO PHONES AT DINNER', 540, 320, 70, PURPLE) : '') };
};
// Enough money to do anything... but not enough to do nothing (Warren Buffett).
const quote = (t, l) => { const [dx, dy] = shake(t, [C.anything, C.nothing], 22), tilt = t > C.nothing ? -8 : t > C.anything ? 8 : 0;
  const bag = `<path d="M-120 60 Q-150 -60 -50 -110 L-70 -150 H70 L50 -110 Q150 -60 120 60 Q110 130 0 130 Q-110 130 -120 60 Z" fill="${MONEY}" ${S(8)}/>` + hand(0, 50, 120, '$', DGREEN);
  const world = floor('#E7F7EA', '#A9DDB4') + at(780, 1020, 1.4, tilt + Math.sin(t * 4) * 2, bag) + hero(t, 270, 1460, 1.7, { mood: t > C.nothing ? 'doubtful' : 'happy', pose: 'think' }, shades);
  return { world: cam(world, 1.02 + punch(t, [C.anything, C.nothing], .06), 540, 1000, dx, dy),
    over: label(540, 260, 'Warren Buffett says', -2, pop(t, C.billionaire, .3), '#fff', 46)
      + (t > C.enough0 ? at(540, 430, pop(t, C.enough0, .25), 0, word(0, 0, 76, 'ENOUGH TO DO', DGREEN) + word(0, 90, 96, 'ANYTHING', GOLD)) : '')
      + (t > C.not0 ? at(540, 660, pop(t, C.not0, .25), 0, word(0, 0, 70, 'NOT ENOUGH TO DO', RED) + word(0, 90, 96, 'NOTHING', '#fff')) : '') };
};
// So you're rich... but you still need a job?
const job = (t, l) => { const [dx, dy] = shake(t, [C.rich, C.job], 30);
  const sign = box(-230, -140, 460, 280, '#fff', 20, 8) + word(0, -30, 70, 'HELP', RED, 0) + word(0, 70, 70, 'WANTED', RED, 0);
  const world = floor('#FFF1D6', '#D9B98A') + at(780, 780, pop(t, C.job - .2, .35), 6, sign) + (t > C.job ? at(820, 1220, 1, -10, box(-14, -300, 28, 320, '#8A5A2B', 8, 6) + box(-90, 20, 180, 80, '#6EC1E4', 14, 6)) : '')
    + hero(t, 300, 1460, 1.75, { mood: t > C.job ? 'shocked' : 'happy', pose: t > C.job ? 'alarm' : 'stand' }, shades + (t > C.job ? tag : ''));
  return { world: cam(world, 1.03 + punch(t, [C.rich, C.job], .08), 540, 1000, dx, dy) + (t > C.rich && t < C.but1 ? rain(t, 10, 500) : ''),
    over: (t > C.rich && t < C.job ? stamp(t, C.rich - .05, 'RICH...', 540, 330, 120, DGREEN) : '') + (t > C.job ? stamp(t, C.job - .05, 'STILL NEED A JOB?', 540, 330, 78, RED) : '') };
};
const wait = (t, l) => { const z = lerp(1.1, 2.4, smooth(prog(t, C.wait - .1, C.what1 - .05)));
  return { world: cam(burst(540, 1000, t, '#1F5E3A', '#2A7449') + hero(t, 540, 1460, 1.9, { mood: 'doubtful', pose: 'think' }, shades), z, 540, 900), over: shout(t, C.wait, 'WAIT...', 540, 420, 150, '#fff', -4, 1) }; };

const SHORT = {
  duration: 28.3, music: 'high-class', captionY: 1560,
  gain: { whoosh: .3, cash: .6 },
  init() {
    const c = (w, n = 0) => cue(w, n);
    Object.assign(C, { what: c('what'), were: c('were'), bill: c("billionaire's"), kid: c('kid'), private: c('private'), sure: c('sure'), giant: c('giant'), obviously: c('obviously'),
      a1: c('a', 1), brand: c('brand'), phone: c('phone'), nope: c('nope'), one: c('one'), richest: c('richest'), didnt: c("didn't"), fourteen: c('fourteen'), and0: c('and'), phones1: c('phones', 1), dinner: c('dinner'),
      another: c('another'), billionaire: c('billionaire'), enough0: c('enough'), anything: c('anything'), but0: c('but'), not0: c('not'), nothing: c('nothing'), so: c('so'), rich: c('rich'), but1: c('but', 1), job: c('job'),
      wait: c('wait'), what1: c('what', 1) });
  },
  shots: () => [[0, hook], [C.private - .2, luxury], [C.a1 - .2, noPhone], [C.one - .2, rule], [C.another - .2, quote], [C.so - .2, job], [C.wait - .15, wait, 'cut'], [C.what1 - .05, (t, l) => hook(t, l, C.what1 - C.what), 'cut']],
  sfx: () => [['pop', 0], ['cash', C.bill - .05], ['whoosh', C.private - .25], ['whoosh', C.private], ['pop', C.sure], ['pop', C.giant], ['cash', C.obviously], ['whoosh', C.a1 - .25], ['pop', C.phone], ['pop', C.nope],
    ['whoosh', C.one - .25], ['pop', C.fourteen], ['pop', C.phones1], ['whoosh', C.another - .25], ['pop', C.anything], ['pop', C.nothing], ['whoosh', C.so - .25], ['cash', C.rich], ['pop', C.job],
    ['pop', C.wait], ['cash', C.bill + C.what1 - C.what - .05]],
  captions: t => t > C.private - .3 && t < C.wait - .1,
};
