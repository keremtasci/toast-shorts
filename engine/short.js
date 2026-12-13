// Shared engine for every Toast Short: 1080x1920, 24 fps, every frame a pure function of time.
// A short's scene.js defines `SHORT = { duration, music, init(), shots(), sfx(), captions(t) }`; see DESIGN.md.
const K = '#1E1E1E', FPS = 24, W = 1080, H = 1920;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const prog = (t, a, b) => clamp((t - a) / (b - a));
const lerp = (a, b, p) => a + (b - a) * p;
const smooth = p => p * p * (3 - 2 * p);
const outBack = p => p <= 0 ? 0 : p >= 1 ? 1 : 1 + 2.7 * (p - 1) ** 3 + 1.7 * (p - 1) ** 2;
const pop = (t, at, dur = .3) => outBack(prog(t, at, at + dur));
const bob = (t, speed = 1, amp = 1, phase = 0) => Math.sin(t * speed * Math.PI * 2 + phase) * amp;
const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const S = (w = 7) => `stroke="${K}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const path = (d, fill = 'none', w = 7) => `<path d="${d}" fill="${fill}" ${S(w)}/>`;
const box = (x, y, w, h, fill, r = 0, sw = 7) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${S(sw)}/>`;
const dot = (x, y, r, fill, sw = 7) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${S(sw)}/>`;
const at = (x, y, s, rot, c) => s <= 0.001 ? '' : `<g transform="translate(${x} ${y}) scale(${s}) rotate(${rot})">${c}</g>`;
const fade = (c, o) => o <= 0 ? '' : `<g opacity="${Math.min(1, o)}">${c}</g>`;
// Big outlined caps (titles, stamps, captions) and handwriting (notes, labels).
const word = (x, y, size, s, fill = '#fff', sw = 14) => `<text x="${x}" y="${y}" font-size="${size}" font-family="Segoe UI Black" font-weight="900" fill="${fill}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round" paint-order="stroke" text-anchor="middle">${s}</text>`;
const hand = (x, y, size, s, fill = K) => `<text x="${x}" y="${y}" font-size="${size}" font-family="Segoe Print" font-weight="900" fill="${fill}" text-anchor="middle">${s}</text>`;

// Cue times from the narration's word timings (words.js): cue('glass', 1) is the start of the second "glass".
const norm = s => s.replace(/[^\w']/g, '').toLowerCase();
const cue = (w, nth = 0) => { for (const [a, , s] of WORDS) if (norm(s) === w && nth-- === 0) return a; throw new Error('No word ' + w); };
const cueEnd = (w, nth = 0) => { for (const [, b, s] of WORDS) if (norm(s) === w && nth-- === 0) return b; throw new Error('No word ' + w); };

// ---------- motion ----------
// A hit at each time in `hits` that dies out in about 0.4 s.
const shake = (t, hits, amp = 22) => hits.reduce(([x, y], h) => { const d = t - h; if (d < 0 || d > .4) return [x, y]; const e = amp * Math.exp(-d * 11); return [x + Math.sin(d * 90) * e, y + Math.cos(d * 70) * e]; }, [0, 0]);
const cam = (c, z, cx, cy, dx = 0, dy = 0) => `<g transform="translate(${cx + dx} ${cy + dy}) scale(${z}) translate(${-cx} ${-cy})">${c}</g>`;
// A camera punch: a quick extra zoom at `at` that settles back.
const punch = (t, hits, amt = .08) => hits.reduce((z, h) => z + (t > h ? amt * Math.exp(-(t - h) * 6) : 0), 0);
const burst = (cx, cy, t, c1, c2, n = 16) => `<rect x="-400" y="-400" width="1880" height="2720" fill="${c1}"/>` + many(n, i => { const a = (i / n) * Math.PI * 2 + t * .35, b = a + Math.PI / n; return `<path d="M${cx} ${cy} L${cx + Math.cos(a) * 2400} ${cy + Math.sin(a) * 2400} L${cx + Math.cos(b) * 2400} ${cy + Math.sin(b) * 2400} Z" fill="${c2}"/>`; });
const speedLines = (o, dir = 1) => o <= 0 ? '' : `<g opacity="${o}">${many(14, i => { const y = (i * 151) % H, x = (i * 397) % W; return `<path d="M${x - dir * 300} ${y} H${x + dir * 300}" stroke="#fff" stroke-width="${10 + i % 3 * 8}" stroke-linecap="round"/>`; })}</g>`;
const confetti = (t, t0, n = 40) => t < t0 ? '' : many(n, i => { const d = t - t0, x = (i * 271) % W + bob(t, .7, 30, i), y = -60 + d * (700 + i % 5 * 160) - ((i * 97) % 500); return y < -60 || y > H ? '' : `<rect x="${x}" y="${y}" width="22" height="34" fill="${['#E5483D', '#FFD34D', '#4AA8E0', '#57B85C', '#E88BB0'][i % 5]}" transform="rotate(${d * 300 + i * 40} ${x} ${y})"/>`; });
// A red card that slams in from big to normal, used for "DAY 1", "10 MINUTES LATER"...
const stamp = (t, at0, s, x = 540, y = 300, size = 110, c = '#E5483D') => { const p = pop(t, at0, .25), w = s.length * size * .62 + 90; return p ? at(x, y, lerp(2.4, 1, Math.min(1, p)), -6, box(-w / 2, -size * .82, w, size * 1.55, c, 24, 9) + word(0, size * .36, size, s, '#fff', 0)) : ''; };
const shout = (t, at0, s, x, y, size = 130, fill = '#FFD34D', rot = 6, life = .8) => { const p = pop(t, at0, .2), o = 1 - prog(t, at0 + life - .25, at0 + life); return p && o > 0 ? fade(at(x, y, p, rot, word(0, 0, size, s, fill, 18)), o) : ''; };

// ---------- Toast, the narrator (narrator/toast.js, never redrawn) ----------
const loud = t => ENVELOPE[Math.floor(clamp(t, 0, 1e6) * FPS / 2) * 2] || 0;
function toastAt(x, y, s, { rot = 0, level = 0, rest, ...opts }, seed = 4) {
  const mouth = level > .62 ? 'wide' : level > .34 ? 'open' : level > .12 ? 'small' : rest;
  const svg = TOAST.toast({ ...opts, mouth, seed, view: '-30 0 360 420' }).replace('<svg ', '<svg x="-30" y="0" width="360" height="420" ');
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s}) translate(0 -230) translate(-150 -170)">${svg}</g>`;
}
const T = (x, y, s, o, t) => toastAt(x, y, s, { level: loud(t), blink: ((t + .4) % 3.1) < .13, ...o });

// ---------- captions ----------
// Word by word, up to three words a line, the spoken word yellow and bigger. Breaks at punctuation and pauses.
let GROUPS;
function captions(t, y = 1330) {
  if (!GROUPS) { GROUPS = []; let g = []; WORDS.forEach((w, i) => { g.push(w); const gap = WORDS[i + 1] ? WORDS[i + 1][0] - w[1] : 9; if (g.length === 3 || /[.?:!,]$/.test(w[2]) || gap > .3) { GROUPS.push(g); g = []; } }); }
  const k0 = GROUPS.findIndex((gr, i) => t >= gr[0][0] - .05 && t < Math.min(gr.at(-1)[1] + .35, (GROUPS[i + 1]?.[0][0] ?? 99) - .05));
  if (k0 < 0) return '';
  const words = GROUPS[k0].map(([a, , s]) => [a, s.replace(/[.,:]/g, '').toUpperCase()]), raw = words.map(([, s]) => s.length * 60 + 34);
  const k = Math.min(1, 960 / raw.reduce((a, b) => a + b, 0)), sizes = raw.map(v => v * k); let x = 540 - sizes.reduce((a, b) => a + b, 0) / 2;
  return words.map(([a, s], i) => { const cx = x + sizes[i] / 2; x += sizes[i]; const on = t >= a && (i === words.length - 1 || t < words[i + 1][0]), p = pop(t, a, .18);
    return p ? at(cx, y, (on ? 1.12 : 1) * p * k, 0, word(0, 0, 84, s, on ? '#FFD34D' : '#fff', 16)) : ''; }).join('');
}

// ---------- frame ----------
let READY = false;
function renderAt(t) {
  if (!READY) { SHORT.init?.(); READY = true; }
  const shots = SHORT.shots(); let i = shots.length - 1; while (shots[i][0] > t) i--;
  const { world, over = '' } = shots[i][1](t, t - shots[i][0]), since = t - shots[i][0], whip = i && shots[i][2] !== 'cut' ? 1 - smooth(prog(since, 0, .16)) : 0;
  const flash = i && since < .08 ? `<rect width="${W}" height="${H}" fill="#fff" opacity="${.6 * (1 - since / .08)}"/>` : '';
  const bar = `<rect x="0" y="0" width="${W * t / SHORT.duration}" height="14" fill="#E5483D"/>`;
  document.getElementById('stage').innerHTML = `<filter id="w" filterUnits="userSpaceOnUse" x="-400" y="-400" width="1880" height="2720"><feTurbulence baseFrequency=".012" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter>
    <rect width="${W}" height="${H}" fill="${K}"/><g transform="translate(${whip * 700} 0)"><g filter="url(#w)">${world}</g>${over}</g>${speedLines(whip, -1)}${flash}${SHORT.captions?.(t) ? captions(t, SHORT.captionY) : ''}${bar}`;
}
const META = () => { if (!READY) { SHORT.init?.(); READY = true; } return JSON.stringify({ duration: SHORT.duration, music: SHORT.music, sfx: SHORT.sfx(), gain: SHORT.gain || {} }); };
