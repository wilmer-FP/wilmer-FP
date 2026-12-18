// Primitives for the codex identity: an engineering drawing kept in a medieval codex.
// The sheet, grid and title block come from the drawing identity; the frame, heraldry,
// towers and runes come from the codex. Every function returns an SVG fragment.
import { glyphDefs, measure, type } from './type.mjs';

export const THEMES = {
  // Light: iron-gall ink on parchment, rubrics in vermilion, gilding in gold.
  light: {
    name: 'light',
    bg: '#EEE4CC',
    bgEdge: '#D9C9A3',
    gridMinor: '#E2D5B6',
    gridMajor: '#CDBB93',
    ink: '#2B2420',
    muted: '#6E604D',
    accent: '#A3322A',
    gold: ['#E9C46A', '#B8862B', '#7A5513'],
    goldFlat: '#9A6B17',
    fill: '#F5EEDB',
    field: '#22406E',
    fieldDeep: '#152B4C',
    glow: '#E8B857',
    particle: '#B8862B',
    keyline: '#2B2420',
  },
  // Dark: a frost-bitten cyanotype, lit by gold.
  dark: {
    name: 'dark',
    bg: '#0A2440',
    bgEdge: '#04111F',
    gridMinor: '#0F2F50',
    gridMajor: '#184470',
    ink: '#E3EEF7',
    muted: '#8FB0CC',
    accent: '#F2B544',
    gold: ['#FFE9A8', '#E3AE45', '#9C6B17'],
    goldFlat: '#E3AE45',
    fill: '#0C2A47',
    field: '#1E4A86',
    fieldDeep: '#0F2B52',
    glow: '#7FD3FF',
    particle: '#BFE8FF',
    keyline: '#06121F',
  },
};

// Deterministic pseudo-random numbers, so every build produces the same file.
export function random(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let r = Math.imul(a ^ (a >>> 15), 1 | a);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
export const roman = (n) => ROMAN[n - 1] ?? String(n);

// ── Document, shared definitions and motion ─────────────────────────────────

// Shared gradients and filters. `id` prefixes keep several themes apart if inlined together.
export function defs(t, w, h) {
  const [g0, g1, g2] = t.gold;
  return `<defs>
    <radialGradient id="vignette" cx="50%" cy="45%" r="75%">
      <stop offset="0.55" stop-color="${t.bg}"/><stop offset="1" stop-color="${t.bgEdge}"/>
    </radialGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${g0}"/><stop offset="0.55" stop-color="${g1}"/><stop offset="1" stop-color="${g2}"/>
    </linearGradient>
    <linearGradient id="goldText" gradientUnits="userSpaceOnUse" x1="0" y1="-720" x2="0" y2="20">
      <stop offset="0" stop-color="${g0}"/><stop offset="0.6" stop-color="${g1}"/><stop offset="1" stop-color="${g2}"/>
    </linearGradient>
    <linearGradient id="field" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${t.field}"/><stop offset="1" stop-color="${t.fieldDeep}"/>
    </linearGradient>
    <linearGradient id="shine" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity="0"/>
      <stop offset="0.5" stop-color="#FFFFFF" stop-opacity="0.75"/>
      <stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="aura">
      <stop offset="0" stop-color="${t.glow}" stop-opacity="0.45"/>
      <stop offset="1" stop-color="${t.glow}" stop-opacity="0"/>
    </radialGradient>
    <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4"/></filter>
    <pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse">
      ${[20, 40, 60, 80].map((p) => `<path d="M${p} 0V100M0 ${p}H100" stroke="${t.gridMinor}" stroke-width="1"/>`).join('')}
      <path d="M0 0V100M0 0H100" stroke="${t.gridMajor}" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#vignette)"/>
  <rect width="${w}" height="${h}" fill="url(#grid)" opacity="0.85"/>`;
}

// Keyframes used across the sheets. Everything stops for readers who ask for reduced motion.
export const MOTION = `
  @keyframes draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
  @keyframes rise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
  @keyframes fade { from { opacity: 0; } to { opacity: 1; } }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes spinBack { to { transform: rotate(-360deg); } }
  @keyframes sweep { 0%, 55% { transform: translateX(var(--from)); } 100% { transform: translateX(var(--to)); } }
  @keyframes travel { from { offset-distance: 0%; } to { offset-distance: 100%; } }
  @keyframes pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
  @keyframes flicker { 0%, 100% { opacity: 0.8; } 20% { opacity: 1; } 45% { opacity: 0.62; } 70% { opacity: 0.95; } }
  @keyframes wave { 0%, 100% { transform: skewY(0deg) scaleX(1); } 50% { transform: skewY(-7deg) scaleX(0.92); } }
  @keyframes kindle { 0%, 100% { opacity: 0; } 6% { opacity: 1; } 22% { opacity: 0; } }
  @keyframes halo { 0%, 100% { opacity: 0.25; transform: scale(0.7); } 50% { opacity: 0.7; transform: scale(1.25); } }
  @keyframes fall { from { transform: translate(0, -40px); opacity: 0; } 12% { opacity: var(--o); } 88% { opacity: var(--o); } to { transform: translate(var(--dx), var(--dy)); opacity: 0; } }
  .draw { stroke-dasharray: 1; stroke-dashoffset: 1; animation: draw var(--d, 1.6s) cubic-bezier(.6,.1,.3,1) var(--delay, 0s) forwards; }
  .rise { opacity: 0; animation: rise .9s ease-out var(--delay, 0s) forwards; }
  .fade { opacity: 0; animation: fade 1.2s ease-out var(--delay, 0s) forwards; }
  .courier { offset-rotate: 0deg; animation: travel var(--d, 2.4s) linear var(--delay, 0s) infinite; }
  .kindle { opacity: 0; animation: kindle var(--d) linear var(--delay) infinite; }
  .pulse { animation: pulse 3.2s ease-in-out infinite; }
  .flicker { animation: flicker 2.6s ease-in-out infinite; }
  .shine { animation: sweep var(--d, 6s) ease-in-out var(--delay, 0s) infinite; }
  .particle { opacity: 0; animation: fall var(--d) linear var(--delay) infinite; }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation: none !important; }
    .draw { stroke-dashoffset: 0; } .rise, .fade { opacity: 1; } .particle, .courier, .shine, .kindle { display: none; }
  }`;

export const svgDoc = (w, h, body, { title, css = '' } = {}) =>
  svgOpen(w, h, title) + `<style>${MOTION}${css}</style>${body}${glyphDefs()}</svg>`;

const svgOpen = (w, h, title) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img"${title ? ` aria-label="${esc(title)}"` : ''}>` +
  (title ? `<title>${esc(title)}</title>` : '');

// A static document (no motion), for images rendered to PNG.
export const staticDoc = (w, h, body) => svgOpen(w, h) + `${body}${glyphDefs()}</svg>`;

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ── Frame ───────────────────────────────────────────────────────────────────

// Double frame with zone references (roman numerals across, letters down) and gilded corners.
export function frame(w, h, t, { outer = 16, band = 26, cols = 8, rows = 4 } = {}) {
  const x0 = outer, y0 = outer, x1 = w - outer, y1 = h - outer;
  const ix0 = x0 + band, iy0 = y0 + band, ix1 = x1 - band, iy1 = y1 - band;
  const p = [
    `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="none" stroke="${t.ink}" stroke-width="1.5"/>`,
    `<rect x="${ix0}" y="${iy0}" width="${ix1 - ix0}" height="${iy1 - iy0}" fill="none" stroke="${t.ink}" stroke-width="3"/>`,
    `<rect x="${ix0 + 6}" y="${iy0 + 6}" width="${ix1 - ix0 - 12}" height="${iy1 - iy0 - 12}" fill="none" stroke="${t.goldFlat}" stroke-width="1" opacity="0.7"/>`,
  ];
  const cw = (ix1 - ix0) / cols, rh = (iy1 - iy0) / rows;
  const label = (x, y, s) => type(x, y, s, { font: 'display', size: 12, anchor: 'middle', fill: t.muted, spacing: 1 });
  for (let i = 0; i < cols; i++) {
    if (i > 0) {
      const x = ix0 + cw * i;
      p.push(`<path d="M${x} ${y0}V${iy0}M${x} ${iy1}V${y1}" stroke="${t.ink}" stroke-width="1"/>`);
    }
    const cx = ix0 + cw * (i + 0.5);
    p.push(label(cx, y0 + band / 2 + 4.5, roman(i + 1)), label(cx, iy1 + band / 2 + 4.5, roman(i + 1)));
  }
  for (let j = 0; j < rows; j++) {
    if (j > 0) {
      const y = iy0 + rh * j;
      p.push(`<path d="M${x0} ${y}H${ix0}M${ix1} ${y}H${x1}" stroke="${t.ink}" stroke-width="1"/>`);
    }
    const cy = iy0 + rh * (j + 0.5) + 4.5;
    const letter = String.fromCharCode(65 + j);
    p.push(label(x0 + band / 2, cy, letter), label(ix1 + band / 2, cy, letter));
  }
  for (const [cx, cy] of [[x0 + band / 2, y0 + band / 2], [x1 - band / 2, y0 + band / 2], [x0 + band / 2, y1 - band / 2], [x1 - band / 2, y1 - band / 2]]) {
    p.push(`<rect x="${cx - band / 2}" y="${cy - band / 2}" width="${band}" height="${band}" fill="${t.fill}" stroke="${t.ink}" stroke-width="1.5"/>`);
    p.push(`<path d="M${cx} ${cy - 8}L${cx + 8} ${cy}L${cx} ${cy + 8}L${cx - 8} ${cy}Z" fill="url(#gold)" stroke="${t.ink}" stroke-width="1"/>`);
  }
  return { svg: p.join(''), inner: { x0: ix0, y0: iy0, x1: ix1, y1: iy1 } };
}

// A gilded rule with a lozenge in the middle.
export function rule(x1, x2, y, t, { lozenge = true } = {}) {
  const m = lozenge ? (x1 + x2) / 2 : x2 + 1000;
  if (!lozenge) {
    return `<path d="M${x1} ${y}H${x2}" stroke="${t.ink}" stroke-width="1.5"/><path d="M${x1} ${y + 4}H${x2}" stroke="${t.goldFlat}" stroke-width="1" opacity="0.8"/>`;
  }
  return `<path d="M${x1} ${y}H${m - 14}M${m + 14} ${y}H${x2}" stroke="${t.ink}" stroke-width="1.5"/>
    <path d="M${x1} ${y + 4}H${m - 18}M${m + 18} ${y + 4}H${x2}" stroke="${t.goldFlat}" stroke-width="1" opacity="0.8"/>
    <path d="M${m} ${y - 7}L${m + 9} ${y + 2}L${m} ${y + 11}L${m - 9} ${y + 2}Z" fill="url(#gold)" stroke="${t.ink}" stroke-width="1"/>`;
}

// ── Runes ───────────────────────────────────────────────────────────────────
// An invented runic alphabet drawn from straight strokes on a 10 × 16 cell.
const RUNES = [
  [[5, 0, 5, 16], [5, 3, 10, 0], [5, 8, 10, 5]],
  [[2, 0, 2, 16], [2, 0, 9, 4], [9, 4, 2, 8], [2, 8, 9, 12], [9, 12, 2, 16]],
  [[1, 0, 1, 16], [9, 0, 9, 16], [1, 4, 9, 10]],
  [[5, 0, 5, 16], [0, 5, 5, 0], [10, 5, 5, 0]],
  [[0, 0, 10, 16], [10, 0, 0, 16]],
  [[5, 0, 5, 16], [0, 4, 10, 4], [0, 12, 10, 12]],
  [[0, 2, 5, 8], [5, 8, 10, 2], [5, 8, 5, 16]],
  [[2, 0, 2, 16], [2, 2, 9, 8], [9, 8, 2, 14]],
  [[5, 0, 0, 8], [0, 8, 5, 16], [5, 16, 10, 8], [10, 8, 5, 0]],
  [[1, 16, 1, 0], [1, 0, 9, 6], [9, 6, 9, 16]],
  [[5, 0, 5, 16], [0, 10, 5, 16], [10, 10, 5, 16]],
  [[0, 0, 5, 6], [5, 6, 10, 0], [0, 16, 5, 10], [5, 10, 10, 16]],
];

// One rune with its top-left corner at (x, y), scaled by s.
export function rune(i, x, y, s, t, { stroke } = {}) {
  const d = RUNES[i % RUNES.length].map(([a, b, c, e]) => `M${x + a * s} ${y + b * s}L${x + c * s} ${y + e * s}`).join('');
  return `<path d="${d}" stroke="${stroke ?? t.goldFlat}" stroke-width="${Math.max(1, s * 1.3)}" stroke-linecap="round" fill="none"/>`;
}

// A ring of runes around (cx, cy), spinning slowly.
export function runeRing(cx, cy, r, t, { count = 24, s = 1, seed = 7, reverse = false, duration = 120, stroke, kindle = 0 } = {}) {
  const next = random(seed);
  const glyphs = [];
  const lights = [];
  for (let i = 0; i < count; i++) {
    const a = (360 / count) * i;
    const g = Math.floor(next() * RUNES.length);
    glyphs.push(`<g transform="rotate(${a} ${cx} ${cy})">${rune(g, cx - 5 * s, cy - r - 8 * s, s, t, { stroke })}</g>`);
    if (kindle) {
      const delay = ((kindle / count) * i).toFixed(2);
      lights.push(`<g class="kindle" style="--d:${kindle}s; --delay:${delay}s" transform="rotate(${a} ${cx} ${cy})">${rune(g, cx - 5 * s, cy - r - 8 * s, s, t, { stroke: t.glow })}</g>`);
    }
  }
  const anim = `animation: ${reverse ? 'spinBack' : 'spin'} ${duration}s linear infinite; transform-origin: ${cx}px ${cy}px;`;
  return `<g style="${anim}">
    <circle cx="${cx}" cy="${cy}" r="${r + 12 * s}" fill="none" stroke="${t.ink}" stroke-width="1.5"/>
    <circle cx="${cx}" cy="${cy}" r="${r - 12 * s}" fill="none" stroke="${t.ink}" stroke-width="1"/>
    ${glyphs.join('')}
    ${lights.length ? `<g filter="url(#soft)">${lights.join('')}</g><g>${lights.join('')}</g>` : ''}
  </g>`;
}

// Protractor graduations between r1 and r2: a long tick every 30°, short ones every 6°.
export function graduations(cx, cy, r1, r2, t, { stroke } = {}) {
  const d = [];
  for (let a = 0; a < 360; a += 6) {
    const rad = (a * Math.PI) / 180, long = a % 30 === 0;
    const ra = long ? r1 : r1 + (r2 - r1) * 0.55;
    d.push(`M${cx + Math.cos(rad) * ra} ${cy + Math.sin(rad) * ra}L${cx + Math.cos(rad) * r2} ${cy + Math.sin(rad) * r2}`);
  }
  return `<path d="${d.join('')}" stroke="${stroke ?? t.muted}" stroke-width="1.5" opacity="0.8"/>`;
}

// A line of runes with a glint passing along it: used as a section divider.
export function runeLine(x1, x2, y, t, { seed = 3, s = 0.9 } = {}) {
  const next = random(seed);
  const m = (x1 + x2) / 2;
  const glyphs = [];
  for (let i = -4; i <= 4; i++) glyphs.push(rune(Math.floor(next() * RUNES.length), m + i * 22 - 5 * s, y - 8 * s, s, t));
  return `${rule(x1, m - 110, y, t, { lozenge: false })}
    ${rule(m + 110, x2, y, t, { lozenge: false })}
    ${glyphs.join('')}`;
}

// ── Heraldry ────────────────────────────────────────────────────────────────

// Outline of a flat-topped shield with a rounded base, centred on cx, top at y.
export function shieldPath(cx, y, w, h) {
  const x0 = cx - w / 2, x1 = cx + w / 2;
  const n = w * 0.06;
  return `M${x0} ${y}H${cx - n}L${cx} ${y + n * 0.9}L${cx + n} ${y}H${x1}V${y + h * 0.52}` +
    `C${x1} ${y + h * 0.82} ${cx + w * 0.22} ${y + h * 0.94} ${cx} ${y + h}` +
    `C${cx - w * 0.22} ${y + h * 0.94} ${x0} ${y + h * 0.82} ${x0} ${y + h * 0.52}Z`;
}

// A drafting divider drawn as a blade: pivot ring at the top, two legs closing to a point.
function divider(t, len, s) {
  const ring = 13 * s, legW = 9 * s;
  return `<g>
    <path d="M${-legW} ${ring}L${-1.5 * s} ${len}L0 ${len + 10 * s}L${1.5 * s} ${len}L${legW} ${ring}Z" fill="url(#gold)" stroke="${t.keyline}" stroke-width="${1.6 * s}" stroke-linejoin="round"/>
    <path d="M0 ${ring + 4 * s}V${len - 6 * s}" stroke="${t.keyline}" stroke-width="${1.2 * s}" opacity="0.6"/>
    <circle cx="0" cy="0" r="${ring}" fill="url(#gold)" stroke="${t.keyline}" stroke-width="${1.6 * s}"/>
    <circle cx="0" cy="0" r="${ring * 0.42}" fill="${t.fieldDeep}" stroke="${t.keyline}" stroke-width="${1.2 * s}"/>
    <path d="M${-ring * 1.7} ${ring * 2.1}H${ring * 1.7}" stroke="${t.keyline}" stroke-width="${10 * s}" stroke-linecap="round"/>
    <path d="M${-ring * 1.7} ${ring * 2.1}H${ring * 1.7}" stroke="url(#gold)" stroke-width="${6 * s}" stroke-linecap="round"/>
  </g>`;
}

// A mural crown: a crenellated wall with masonry joints, centred on cx with its base at y.
function muralCrown(cx, y, w, h, t) {
  const x0 = cx - w / 2, merl = 5, mw = w / (merl * 2 - 1), mh = h * 0.32;
  let d = `M${x0} ${y}V${y - h + mh}`;
  for (let i = 0; i < merl; i++) {
    const xa = x0 + i * 2 * mw;
    d += `V${y - h}H${xa + mw}V${y - h + mh}`;
    if (i < merl - 1) d += `H${xa + 2 * mw}`;
  }
  d += `V${y}Z`;
  const joints = [];
  const rowH = (h - mh) / 2;
  for (let r = 0; r < 2; r++) {
    const yy = y - rowH * (r + 1);
    joints.push(`M${x0} ${yy}H${x0 + w}`);
    for (let k = 1; k < 6; k++) {
      const xx = x0 + (w / 6) * k + (r % 2 ? w / 12 : 0);
      if (xx < x0 + w) joints.push(`M${xx} ${yy}V${yy + rowH}`);
    }
  }
  const gate = `M${cx - w * 0.07} ${y}V${y - rowH * 1.2}A${w * 0.07} ${w * 0.07} 0 0 1 ${cx + w * 0.07} ${y - rowH * 1.2}V${y}Z`;
  return `<path d="${d}" fill="url(#gold)" stroke="${t.keyline}" stroke-width="2" stroke-linejoin="round"/>
    <path d="${joints.join('')}" stroke="${t.keyline}" stroke-width="1" opacity="0.55"/>
    <path d="${gate}" fill="${t.fieldDeep}" stroke="${t.keyline}" stroke-width="1.5"/>`;
}

// The crest: shield with a W·F monogram over a blueprint field, a mural crown above,
// and two crossed dividers behind it. Sized by `w`, the shield width.
export function crest(cx, cy, w, t, { animate = true } = {}) {
  const s = w / 220;
  const h = w * 1.18;
  const top = cy - h / 2 + 18 * s;
  const shield = shieldPath(cx, top, w, h);
  const inner = shieldPath(cx, top + 11 * s, w - 22 * s, h - 22 * s);
  const fieldGrid = [];
  for (let k = -5; k <= 5; k++) {
    fieldGrid.push(`M${cx + k * 20 * s} ${top}V${top + h}`, `M${cx - w / 2} ${top + 20 * s * (k + 6)}H${cx + w / 2}`);
  }
  const legLen = h * 1.42;
  const dividers = [-40, 40].map((a) =>
    `<g transform="translate(${cx} ${cy + h * 0.05}) rotate(${a}) translate(0 ${-legLen * 0.52})">${divider(t, legLen, s)}</g>`).join('');
  const mono = monogram(cx, top + h * 0.6, w * 0.6, t);
  const shine = animate
    ? `<clipPath id="shieldClip"><path d="${inner}"/></clipPath>
       <g clip-path="url(#shieldClip)"><rect class="shine" x="${cx - w * 0.5}" y="${top}" width="${w * 0.35}" height="${h}" fill="url(#shine)" opacity="0.35" style="--from:${-w * 0.9}px; --to:${w * 1.4}px; --d:7s; --delay:1.5s"/></g>`
    : '';
  return `<g>
    ${dividers}
    <path d="${shield}" fill="url(#gold)" stroke="${t.keyline}" stroke-width="${3 * s}" stroke-linejoin="round"/>
    <path d="${inner}" fill="url(#field)" stroke="${t.keyline}" stroke-width="${2 * s}"/>
    <clipPath id="fieldClip"><path d="${inner}"/></clipPath>
    <path clip-path="url(#fieldClip)" d="${fieldGrid.join('')}" stroke="#FFFFFF" stroke-opacity="0.09" stroke-width="${1 * s}"/>
    <path clip-path="url(#fieldClip)" d="M${cx} ${top}V${top + h}M${cx - w / 2} ${top + h * 0.36}H${cx + w / 2}" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="${1.2 * s}" stroke-dasharray="${10 * s} ${5 * s}"/>
    ${mono}
    ${shine}
    ${muralCrown(cx, top + 2 * s, w * 0.62, 48 * s, t)}
  </g>`;
}

// W and F interlaced: the W in gold, the F laid over it with a dark keyline.
export function monogram(cx, baseline, width, t) {
  const size = width * 0.78, fSize = size * 0.86;
  const w = type(cx - size * 0.16, baseline, 'W', { font: 'displayHeavy', size, anchor: 'middle', fill: 'url(#gold)', stroke: t.keyline, strokeWidth: size * 0.05, attrs: 'paint-order="stroke"' });
  const f = type(cx + size * 0.42, baseline + size * 0.06, 'F', { font: 'displayHeavy', size: fSize, anchor: 'middle', fill: '#F7EFD9', stroke: t.keyline, strokeWidth: fSize * 0.07, attrs: 'paint-order="stroke"' });
  return `${w}${f}`;
}

// Largest size, from max down to min in half steps, at which `content` fits in `width`.
export function fitSize(content, width, { max, min, ...opts }) {
  let size = max;
  while (size > min && measure(content, { ...opts, size }) > width) size -= 0.5;
  return size;
}

// ── Drawing elements ────────────────────────────────────────────────────────

// A component drawn as a tower: crenellated top, body, title and detail lines.
// `planned` uses hidden (dashed) lines and no fill; `flag` raises a pennant.
export function tower(x, y, w, h, title, lines, t, { planned = false, flag = false, delay = 0, titleSize = 19 } = {}) {
  const n = Math.max(3, Math.round(w / 34));
  const mw = w / (n * 2 - 1), mh = 11;
  let d = `M${x} ${y + h}V${y}`;
  for (let i = 0; i < n; i++) {
    const xa = x + i * 2 * mw;
    d += `V${y - mh}H${xa + mw}V${y}`;
    if (i < n - 1) d += `H${xa + 2 * mw}`;
  }
  d += `V${y + h}Z`;
  const dash = planned ? ' stroke-dasharray="9 6"' : '';
  const body = planned
    ? `<path d="${d}" fill="none" stroke="${t.muted}" stroke-width="2"${dash}/>`
    : `<path d="${d}" fill="${t.fill}" stroke="${t.ink}" stroke-width="2"/>
       <rect class="draw" pathLength="1" x="${x + 5}" y="${y + 5}" width="${w - 10}" height="${h - 10}" fill="none" stroke="${t.goldFlat}" stroke-width="1" opacity="0.8" style="--delay:${delay}s; --d:1.8s"/>`;
  const pennant = flag && !planned
    ? `<path d="M${x + w - mw / 2} ${y - mh}V${y - mh - 34}" stroke="${t.ink}" stroke-width="2"/>
       <path class="wave" d="M${x + w - mw / 2} ${y - mh - 34}L${x + w - mw / 2 + 30} ${y - mh - 27}L${x + w - mw / 2} ${y - mh - 20}Z" fill="${t.accent}" stroke="${t.ink}" stroke-width="1.2" style="transform-origin:${x + w - mw / 2}px ${y - mh - 27}px; animation: wave 2.2s ease-in-out infinite"/>`
    : '';
  const titleFill = planned ? t.muted : t.ink;
  const size = fitSize(title, w - 26, { font: 'display', spacing: 1, max: titleSize, min: 12 });
  const detail = lines.map((l, i) => type(x + 14, y + 52 + i * 21, l, { font: 'mono', size: fitSize(l, w - 24, { font: 'mono', max: 14, min: 10 }), fill: t.muted })).join('');
  return `<g class="rise" style="--delay:${delay}s">${body}${pennant}
    ${type(x + 14, y + 27, title, { font: 'display', size, fill: titleFill, spacing: 1 })}${detail}</g>`;
}

// A road between components. Built roads carry couriers; planned roads are dashed and empty.
export function road(points, t, { planned = false, label, labelAt, labelAnchor = 'middle', delay = 0, couriers = 2, speed = 120 } = {}) {
  const d = points.map(([px, py], i) => `${i ? 'L' : 'M'}${px} ${py}`).join(' ');
  const [ax, ay] = points.at(-1);
  const [bx, by] = points.at(-2);
  const ang = Math.atan2(ay - by, ax - bx);
  const head = [ang + 2.7, ang - 2.7].map((a) => `${ax + 12 * Math.cos(a)},${ay + 12 * Math.sin(a)}`).join(' ');
  const color = planned ? t.muted : t.ink;
  const len = points.slice(1).reduce((acc, [px, py], i) => acc + Math.hypot(px - points[i][0], py - points[i][1]), 0);
  const parts = planned
    ? [`<path d="${d}" fill="none" stroke="${color}" stroke-width="2" stroke-dasharray="9 6"/>`]
    : [`<path class="draw" pathLength="1" d="${d}" fill="none" stroke="${color}" stroke-width="2" style="--delay:${delay}s; --d:1s"/>`];
  parts.push(`<polygon class="fade" points="${ax},${ay} ${head}" fill="${color}" style="--delay:${delay + (planned ? 0 : 0.8)}s"/>`);
  if (!planned) {
    const dur = Math.max(1.4, len / speed);
    for (let i = 0; i < couriers; i++) {
      parts.push(`<g class="courier" style="offset-path: path('${d}'); --d:${dur.toFixed(2)}s; --delay:${(delay + 1.2 + (dur / couriers) * i).toFixed(2)}s"><circle r="10" fill="${t.glow}" opacity="0.35" filter="url(#soft)" style="animation: halo 1.2s ease-in-out infinite"/><circle r="4.5" fill="${t.accent}" stroke="${t.ink}" stroke-width="1"/></g>`);
    }
  }
  if (label) parts.push(type(labelAt[0], labelAt[1], label, { font: 'mono', size: 12.5, fill: t.muted, anchor: labelAnchor, spacing: 1 }));
  return parts.join('');
}

// Horizontal dimension line between x1 and x2 at height y, with a centred label.
export function dimension(x1, x2, y, label, t, { from = y - 30, labelX = (x1 + x2) / 2 } = {}) {
  const tick = (x) => `<path d="M${x - 6} ${y + 6}L${x + 6} ${y - 6}" stroke="${t.accent}" stroke-width="2"/>`;
  const lw = measure(label, { font: 'mono', size: 12.5, spacing: 1 });
  return `<path d="M${x1} ${from}V${y + 10}M${x2} ${from}V${y + 10}" stroke="${t.accent}" stroke-width="1"/>
    <path d="M${x1} ${y}H${x2}" stroke="${t.accent}" stroke-width="1.5"/>${tick(x1)}${tick(x2)}
    <rect x="${labelX - lw / 2 - 10}" y="${y - 11}" width="${lw + 20}" height="22" fill="${t.bg}"/>
    ${type(labelX, y + 4.5, label, { font: 'mono', size: 12.5, anchor: 'middle', fill: t.accent, spacing: 1 })}`;
}

// Title block: rows of cells; each cell = { label, value, w (fraction), mono?, accent?, size? }.
export function titleBlock(x, y, width, rows, t) {
  const p = [];
  let cy = y;
  for (const row of rows) {
    const h = row.h ?? 46;
    let cx = x;
    for (const c of row.cells) {
      const cw = width * c.w;
      p.push(`<rect x="${cx}" y="${cy}" width="${cw}" height="${h}" fill="${t.fill}" stroke="${t.ink}" stroke-width="1.5"/>`);
      p.push(type(cx + 10, cy + 15, c.label, { font: 'mono', size: 10.5, fill: t.muted, spacing: 1 }));
      p.push(type(cx + 10, cy + h - 11, c.value, { font: c.mono ? 'mono' : 'display', size: c.size ?? 17, fill: c.accent ? t.accent : t.ink, spacing: c.mono ? 0 : 0.5 }));
      cx += cw;
    }
    cy += h;
  }
  p.push(`<rect x="${x}" y="${y}" width="${width}" height="${cy - y}" fill="none" stroke="${t.ink}" stroke-width="3"/>`);
  return p.join('');
}

// A wax seal with a short inscription, used to stamp drawing numbers.
export function seal(cx, cy, r, label, t) {
  const blobs = [];
  for (let i = 0; i < 14; i++) {
    const a = (Math.PI * 2 * i) / 14;
    blobs.push(`${cx + Math.cos(a) * r * 1.06},${cy + Math.sin(a) * r * 1.06}`);
    const b = a + Math.PI / 14;
    blobs.push(`${cx + Math.cos(b) * r * 0.94},${cy + Math.sin(b) * r * 0.94}`);
  }
  return `<g>
    <polygon points="${blobs.join(' ')}" fill="${t.name === 'dark' ? '#8E2A22' : '#A3322A'}" stroke="${t.ink}" stroke-width="1.5" stroke-linejoin="round"/>
    <circle cx="${cx}" cy="${cy}" r="${r * 0.74}" fill="none" stroke="#F3D7C4" stroke-opacity="0.7" stroke-width="1.5"/>
    ${type(cx, cy + r * 0.16, label, { font: 'display', size: r * 0.46, anchor: 'middle', fill: '#F7E6D8' })}
  </g>`;
}

// Drifting particles: frost in the dark theme, gilded dust on parchment.
export function particles(w, h, t, { count = 36, seed = 11, region } = {}) {
  const next = random(seed);
  const [rx, ry, rw, rh] = region ?? [0, 0, w, h];
  const dark = t.name === 'dark';
  const out = [];
  for (let i = 0; i < count; i++) {
    const x = rx + next() * rw;
    const y = ry + next() * rh * (dark ? 0.4 : 1);
    const size = 1 + next() * (dark ? 2.6 : 1.8);
    const dur = (dark ? 9 : 12) + next() * 10;
    const delay = -next() * dur;
    const dx = (next() - 0.5) * 120;
    const dy = dark ? rh * (0.5 + next() * 0.6) : -(60 + next() * 140);
    const o = (0.35 + next() * 0.55).toFixed(2);
    const shape = dark && size > 2.6
      ? `<path d="M${x} ${y - size * 1.6}V${y + size * 1.6}M${x - size * 1.4} ${y - size * 0.8}L${x + size * 1.4} ${y + size * 0.8}M${x - size * 1.4} ${y + size * 0.8}L${x + size * 1.4} ${y - size * 0.8}" stroke="${t.particle}" stroke-width="0.9" stroke-linecap="round"/>`
      : `<circle cx="${x}" cy="${y}" r="${size}" fill="${t.particle}"/>`;
    out.push(`<g class="particle" style="--d:${dur.toFixed(1)}s; --delay:${delay.toFixed(1)}s; --dx:${dx.toFixed(0)}px; --dy:${dy.toFixed(0)}px; --o:${o}">${shape}</g>`);
  }
  return `<g pointer-events="none">${out.join('')}</g>`;
}

// Text that catches the light: the string in gold with a highlight sweeping across it.
export function gildedText(x, y, content, t, { font = 'displayHeavy', size = 64, spacing = 2, anchor = 'start', id = 'gilt', delay = 2 } = {}) {
  const width = measure(content, { font, size, spacing });
  const x0 = anchor === 'middle' ? x - width / 2 : anchor === 'end' ? x - width : x;
  const glyphs = (o) => type(x, y, content, { font, size, spacing, anchor, ...o });
  return `<g class="rise" style="--delay:0.2s">
    <g transform="translate(2 3)" opacity="${t.name === 'dark' ? 0.6 : 0.2}">${glyphs({ fill: t.keyline })}</g>
    ${glyphs({ fill: 'url(#goldText)', stroke: t.keyline, strokeWidth: size * 0.035, attrs: 'paint-order="stroke"' })}
    <mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">${glyphs({ fill: '#FFFFFF' })}</mask>
    <g mask="url(#${id})"><rect class="shine" x="${x0}" y="${y - size}" width="${size * 1.4}" height="${size * 1.3}" fill="url(#shine)" style="--from:${-size * 1.6}px; --to:${width + size * 0.4}px; --d:6.5s; --delay:${delay}s"/></g>
  </g>`;
}
