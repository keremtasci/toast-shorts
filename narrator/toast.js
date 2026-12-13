// Toast, the narrator. The single source for every video: never redraw him by hand.
// toast({mood, pose, mouth, blink}) returns an SVG string. `mouth` overrides the mood's mouth for lip sync.
const TOAST = (() => {
  const INK = '#1E1E1E', BREAD = '#F6C979';
  const L = `stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"`;
  const line = d => `<path d="${d}" fill="none" ${L}/>`;
  const fill = d => `<path d="${d}" fill="${INK}"/>`;

  const MOUTHS = {
    smile: line('M132 190 Q150 206 168 190'),
    flat: line('M135 196 H165'),
    frown: line('M134 200 Q150 184 166 200'),
    skew: line('M134 200 L166 190'),
    small: fill('M138 188 H162 Q160 201 150 201 Q140 201 138 188Z'),
    open: fill('M133 185 H167 Q164 208 150 208 Q136 208 133 185Z'),
    wide: fill('M124 183 H176 Q172 216 150 216 Q128 216 124 183Z'),
    round: `<ellipse cx="150" cy="198" rx="9" ry="12" fill="${INK}"/>`,
    teeth: `<rect x="132" y="187" width="36" height="15" rx="6" fill="#fff" stroke="${INK}" stroke-width="5"/>`,
  };
  const dots = [126, 174].map(x => `<ellipse cx="${x}" cy="160" rx="6.5" ry="9" fill="${INK}"/>`).join('');
  const closed = line('M117 161 H135 M165 161 H183');
  const big = [126, 174].map(x => `<circle cx="${x}" cy="158" r="15" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="${x}" cy="158" r="4.5" fill="${INK}"/>`).join('');
  const MOODS = { // [eyes, brows, mouth]
    neutral: [dots, '', 'smile'],
    happy: [line('M116 163 Q126 148 136 163 M164 163 Q174 148 184 163'), '', 'wide'],
    sad: [dots, line('M115 142 L133 133 M185 142 L167 133'), 'frown'],
    crying: [line('M116 158 Q126 168 136 158 M164 158 Q174 168 184 158') + '<path d="M120 172 V214 M180 172 V214" stroke="#4AA8E0" stroke-width="9" stroke-linecap="round"/>', line('M115 142 L133 133 M185 142 L167 133'), 'frown'],
    shocked: [big, line('M114 130 Q124 122 134 127 M186 130 Q176 122 166 127'), 'round'],
    angry: [dots, line('M113 135 L135 146 M187 135 L165 146'), 'frown'],
    doubtful: [dots, line('M114 144 H136 M164 134 Q175 124 186 132'), 'skew'],
    tired: [closed, line('M116 145 L134 141 M184 145 L166 141'), 'flat'],
  };
  const STAND = 'M128 284 V398 H110 M172 284 V398 H190';
  const POSES = { // [arms, legs, vertical shift]
    stand: ['M78 205 Q52 235 54 276 M222 205 Q248 235 246 276', STAND],
    explain: ['M78 205 Q52 235 54 276 M222 205 Q262 227 276 171', STAND],
    point: ['M78 205 Q52 235 54 276 M222 208 L288 190', STAND],
    shrug: ['M78 208 Q50 244 22 206 M222 208 Q250 244 278 206', STAND],
    alarm: ['M78 205 Q36 215 32 152 M222 205 Q264 215 268 152', STAND],
    think: ['M78 205 Q52 235 54 276 M222 212 Q272 268 186 232', STAND],
    walk: ['M78 208 Q50 236 34 262 M222 208 Q256 226 272 250', 'M134 284 L100 396 H118 M168 284 L204 396 H222'],
    sit: ['M78 208 Q40 252 112 250 M222 208 Q260 252 188 250', 'M90 272 L22 282 V258 M210 272 L278 282 V258', 114],
  };
  const BODY = 'M78 136 C40 110 66 56 110 60 H190 C234 56 260 110 222 136 V270 Q222 284 208 284 H92 Q78 284 78 270Z';

  let uid = 0;
  function toast({ mood = 'neutral', pose = 'stand', mouth, blink = false, view = '0 40 300 370', armPath, legPath, seed = 4 } = {}) {
    const [eyes, brows, m] = MOODS[mood], [arms, legs, dy = 0] = POSES[pose], id = `toast-w${uid++}`;
    return `<svg viewBox="${view}" xmlns="http://www.w3.org/2000/svg">
      <filter id="${id}" filterUnits="userSpaceOnUse" x="-20" y="0" width="340" height="430"><feTurbulence baseFrequency=".018" numOctaves="2" seed="${seed}"/><feDisplacementMap in="SourceGraphic" scale="6"/></filter>
      <g transform="translate(0 ${dy})"><g filter="url(#${id})">${line(legPath ?? legs)}<path d="${BODY}" fill="${BREAD}" ${L}/>${line(armPath ?? arms)}</g>
      ${blink ? closed : eyes}${brows}${MOUTHS[mouth || m]}</g></svg>`;
  }
  return { toast, MOODS, POSES, MOUTHS, INK, BREAD };
})();
