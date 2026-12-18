// The wyrm's hunt: the contribution calendar as a codex sheet, with a winged wyrm that
// sweeps the grid column by column and consumes every cell that holds contributions.
// Frost in the dark theme, fire on parchment. Pure function of the calendar data.
import { defs, frame, svgDoc } from './codex.mjs';
import { measure, type } from './type.mjs';

const LEVELS = ['NONE', 'FIRST_QUARTILE', 'SECOND_QUARTILE', 'THIRD_QUARTILE', 'FOURTH_QUARTILE'];

const BEAST = {
  dark: {
    cells: ['#0F2F50', '#1E4A86', '#3F72AD', '#8FB0CC', '#E3EEF7'],
    scale: ['#E8F6FF', '#7FC4EE', '#2C6FA8'],
    horn: '#F2B544',
    eye: '#9BE7FF',
    breath: '#BFEFFF',
    flash: '#FFFFFF',
    spent: 'transparent',
    name: 'FROST',
  },
  light: {
    cells: ['#E2D5B6', '#D2BC8C', '#B8862B', '#8A5F12', '#2B2420'],
    scale: ['#F4C15A', '#C5482F', '#6E1D14'],
    horn: '#2B2420',
    eye: '#FFE08A',
    breath: '#F49A2E',
    flash: '#FFD36B',
    spent: 'transparent',
    name: 'FIRE',
  },
};

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const r1 = (v) => Math.round(v * 10) / 10;

// Level 0..4 from GitHub's quartiles, or from the count when the field is absent.
function level(day, max) {
  if (day.contributionLevel) return Math.max(0, LEVELS.indexOf(day.contributionLevel));
  if (!day.contributionCount) return 0;
  return Math.min(4, 1 + Math.floor((day.contributionCount / Math.max(1, max)) * 3.999));
}

// A smooth flight (Catmull-Rom spline) that enters from the left, glides in waves over
// empty stretches, passes through every prey cell in column order and leaves on the right.
// Returns the path and the distance along it to each prey cell.
function huntPath(prey, colX, rowY, cols, W) {
  const top = rowY(0) - 12, bottom = rowY(6) + 12, mid = (rowY(0) + rowY(6)) / 2;
  const order = [];
  const byCol = new Map();
  for (const p of prey) byCol.set(p.c, [...(byCol.get(p.c) ?? []), p]);
  [...byCol.keys()].sort((a, b) => a - b).forEach((c, i) => {
    const list = byCol.get(c).sort((a, b) => a.r - b.r);
    order.push(...(i % 2 ? list.reverse() : list));
  });
  const pts = [{ x: -90, y: mid }];
  let lastC = -1, wave = 0;
  const glide = (fromC, toC) => {
    for (let c = fromC + 4; c < toC - 1; c += 4) pts.push({ x: colX(c), y: wave++ % 2 ? bottom : top });
  };
  for (const p of order) {
    glide(lastC, p.c);
    pts.push({ x: colX(p.c), y: rowY(p.r), prey: p });
    lastC = p.c;
  }
  glide(lastC, cols + 3);
  pts.push({ x: W + 130, y: mid });

  const all = [pts[0], ...pts, pts.at(-1)];
  let d = `M${r1(pts[0].x)} ${r1(pts[0].y)}`;
  let len = 0;
  const at = new Map();
  for (let i = 1; i < all.length - 2; i++) {
    const [p0, p1, p2, p3] = [all[i - 1], all[i], all[i + 1], all[i + 2]];
    const b1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const b2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += `C${r1(b1.x)} ${r1(b1.y)} ${r1(b2.x)} ${r1(b2.y)} ${r1(p2.x)} ${r1(p2.y)}`;
    len += cubicLength(p1, b1, b2, p2);
    if (p2.prey) at.set(p2.prey.id, len);
  }
  return { d, at, length: len };
}

function cubicLength(a, b, c, e) {
  let len = 0, px = a.x, py = a.y;
  for (let i = 1; i <= 32; i++) {
    const t = i / 32, u = 1 - t;
    const x = u * u * u * a.x + 3 * u * u * t * b.x + 3 * u * t * t * c.x + t * t * t * e.x;
    const y = u * u * u * a.y + 3 * u * u * t * b.y + 3 * u * t * t * c.y + t * t * t * e.y;
    len += Math.hypot(x - px, y - py);
    px = x; py = y;
  }
  return len;
}

// The wyrm, drawn facing +x at the origin: head, winged body of tapering scales, tail.
function head(b, k) {
  return `<g>
    <path class="breath" d="M24 0L66-15Q76 0 66 15Z" fill="url(#breath)"/>
    <path d="M-6-7L-24-19L-15-4ZM-6 7L-24 19L-15 4Z" fill="${b.horn}" stroke="${k}" stroke-width="1.2" stroke-linejoin="round"/>
    <path d="M-12 0L-9-8L8-9L21-4L26 0L21 4L8 9L-9 8Z" fill="url(#scale)" stroke="${k}" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M9 3.5L23 2" stroke="${k}" stroke-width="1.2"/>
    <circle class="eye" cx="7" cy="-4" r="2.6" fill="${b.eye}" stroke="${k}" stroke-width="0.8"/>
    <circle cx="7" cy="4" r="2.6" fill="${b.eye}" stroke="${k}" stroke-width="0.8"/>
  </g>`;
}

function scale(i, n, k) {
  const h = 9 - (i / n) * 6, w = 8 - (i / n) * 3;
  return `<path d="M${-w} 0L0 ${-h}L${w} 0L0 ${h}Z" fill="url(#scale)" stroke="${k}" stroke-width="1.3" stroke-linejoin="round"/>
    <path d="M${-w * 0.4} 0L0 ${-h * 0.4}L${w * 0.4} 0L0 ${h * 0.4}Z" fill="${k}" opacity="0.35"/>`;
}

function wings(b, k) {
  const wing = 'M-3-5L-20-40L-12-33L-5-44L1-31L9-38L7-7Z';
  return `<g class="wing"><path d="${wing}" fill="url(#scale)" fill-opacity="0.85" stroke="${k}" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M-3-6L-12-33M1-8L-5-42M5-7L9-36" stroke="${k}" stroke-width="0.9" opacity="0.6"/></g>
    <g class="wing"><path d="${wing}" transform="scale(1 -1)" fill="url(#scale)" fill-opacity="0.85" stroke="${k}" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M-3 6L-12 33M1 8L-5 42M5 7L9 36" stroke="${k}" stroke-width="0.9" opacity="0.6"/></g>`;
}

function tail(k) {
  return `<path d="M-14 0L0-6L4 0L0 6Z" fill="url(#scale)" stroke="${k}" stroke-width="1.2" stroke-linejoin="round"/>`;
}

export function wyrmSheet(weeks, total, t) {
  const b = BEAST[t.name];
  const k = t.keyline;
  const W = 1600, H = 400;
  const f = frame(W, H, t, { rows: 2 });
  const cols = weeks.length;
  const pitch = 25, cell = 19;
  const x0 = Math.round((W - cols * pitch) / 2), y0 = 136;
  const colX = (c) => x0 + c * pitch + cell / 2;
  const rowY = (r) => y0 + r * pitch + cell / 2;
  const max = Math.max(1, ...weeks.flatMap((w) => w.contributionDays.map((d) => d.contributionCount)));
  const grid = [];
  const labels = [];
  let lastMonth = -1;
  weeks.forEach((week, c) => {
    const first = week.contributionDays[0];
    if (first) {
      const m = Number(first.date.slice(5, 7)) - 1;
      if (m !== lastMonth && c < cols - 2) {
        labels.push(type(colX(c) - cell / 2, y0 - 14, MONTHS[m], { font: 'mono', size: 12, fill: t.muted, spacing: 1 }));
        lastMonth = m;
      }
    }
    for (const day of week.contributionDays) {
      const r = new Date(`${day.date}T00:00:00Z`).getUTCDay();
      grid.push({ id: `c${c}_${r}`, c, r, lv: level(day, max) });
    }
  });
  const prey = grid.filter((g) => g.lv > 0);
  const path = huntPath(prey, colX, rowY, cols, W);

  const speed = 380;
  const segments = 15, gap = 19, size = 1.6;
  const lagStep = gap / speed;
  const travel = path.length / speed;
  const T = travel + segments * lagStep + 2.5;
  const pct = (s) => ((s / T) * 100).toFixed(3);

  const keyframes = [];
  const cells = grid.map((g) => {
    const x = colX(g.c) - cell / 2, y = rowY(g.r) - cell / 2;
    if (!g.lv) return `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" rx="4" fill="${b.cells[0]}"/>`;
    const at = path.at.get(g.id) / speed;
    const p0 = pct(Math.max(0, at - 0.05)), p1 = pct(at + 0.08), p2 = pct(at + 0.6);
    keyframes.push(`@keyframes ${g.id}{0%,${p0}%{fill:${b.cells[g.lv]};transform:none}${p1}%{fill:${b.flash};transform:scale(1.4)}${p2}%,96%{fill:${b.spent};transform:none}100%{fill:${b.cells[g.lv]}}}`);
    return `<rect class="prey" x="${x}" y="${y}" width="${cell}" height="${cell}" rx="4" fill="${b.cells[g.lv]}" style="animation-name:${g.id}"/>`;
  });

  const body = [];
  const seg = (delay, inner) => `<g class="seg" style="animation-delay:${delay.toFixed(3)}s"><g transform="scale(${size})">${inner}</g></g>`;
  body.push(seg((segments + 1) * lagStep, tail(k)));
  for (let i = segments; i >= 1; i--) {
    const extra = i === 3 ? wings(b, k) : '';
    body.push(seg(i * lagStep, `${extra}${scale(i, segments, k)}`));
  }
  body.push(seg(0, head(b, k)));

  const legendX = W - 60 - 5 * (cell + 6) - 120;
  const legend = `${type(legendX, H - 66, 'LESS', { font: 'mono', size: 12, fill: t.muted, spacing: 1 })}
    ${b.cells.map((c, i) => `<rect x="${legendX + 46 + i * (cell + 6)}" y="${H - 80}" width="${cell}" height="${cell}" rx="4" fill="${c}"/>`).join('')}
    ${type(legendX + 46 + 5 * (cell + 6) + 6, H - 66, 'MORE', { font: 'mono', size: 12, fill: t.muted, spacing: 1 })}`;
  const heading = `THE ${b.name} WYRM'S HUNT`;
  const sub = `${total} CONTRIBUTIONS IN THE LAST YEAR`;

  const css = `
    @keyframes hunt { 0% { offset-distance: 0px; } ${pct(travel)}%, 100% { offset-distance: ${path.length.toFixed(1)}px; } }
    @keyframes flap { from { transform: scaleY(1); } to { transform: scaleY(0.3); } }
    @keyframes breathe { 0%, 100% { transform: scaleX(0.55); opacity: 0.55; } 50% { transform: scaleX(1); opacity: 0.95; } }
    .seg { offset-path: path('${path.d}'); offset-rotate: auto; animation: hunt ${T.toFixed(2)}s linear infinite; }
    .wing { transform-box: view-box; transform-origin: 0 0; animation: flap .42s ease-in-out infinite alternate; }
    .breath { transform-origin: 24px 0; animation: breathe .5s ease-in-out infinite; }
    .prey { transform-box: fill-box; transform-origin: center; animation-duration: ${T.toFixed(2)}s; animation-timing-function: linear; animation-iteration-count: infinite; }
    ${keyframes.join('')}
    @media (prefers-reduced-motion: reduce) { .seg { display: none; } }`;

  const svg = `${defs(t, W, H)}
    <defs>
      <linearGradient id="scale" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b.scale[0]}"/><stop offset="0.55" stop-color="${b.scale[1]}"/><stop offset="1" stop-color="${b.scale[2]}"/></linearGradient>
      <linearGradient id="breath" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${b.breath}" stop-opacity="0.95"/><stop offset="1" stop-color="${b.breath}" stop-opacity="0"/></linearGradient>
    </defs>
    ${f.svg}
    ${type(60, 98, heading, { font: 'displayHeavy', size: 24, fill: t.ink, spacing: 3 })}
    ${type(60 + measure(heading, { font: 'displayHeavy', size: 24, spacing: 3 }) + 22, 97, sub, { font: 'mono', size: 13, fill: t.muted, spacing: 1 })}
    ${labels.join('')}
    ${cells.join('')}
    ${legend}
    <g>${body.join('')}</g>`;
  const title = `The ${b.name.toLowerCase()} wyrm's hunt: the contribution calendar of the last year (${total} contributions), swept column by column by a winged wyrm that consumes every day with contributions.`;
  return svgDoc(W, H, svg, { title, css });
}
