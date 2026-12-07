// Drawing primitives for the blueprint identity: a technical drawing sheet with a grid,
// zone-marked border, title block, boxes, arrows and dimension lines.
// Every function returns an SVG fragment; nothing here touches the file system.

export const THEMES = {
  // Light: ink on drafting paper.
  light: {
    bg: '#F3F0E7',
    gridMinor: '#E3DDCF',
    gridMajor: '#CFC6B0',
    ink: '#1E2B45',
    muted: '#5E6880',
    accent: '#C2412D',
    fill: '#FAF8F2',
  },
  // Dark: a cyanotype blueprint.
  dark: {
    bg: '#0B3354',
    gridMinor: '#14405F',
    gridMajor: '#215179',
    ink: '#E8F1F8',
    muted: '#9DB8CF',
    accent: '#F2B544',
    fill: '#0E3A5E',
  },
};

export const FONT = {
  sans: 'IBM Plex Sans Condensed',
  mono: 'IBM Plex Mono',
};

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function text(x, y, content, { t, size = 18, family = FONT.sans, weight = 400, color, anchor = 'start', spacing = 0 } = {}) {
  return `<text x="${x}" y="${y}" font-family="${family}" font-size="${size}" font-weight="${weight}" fill="${color ?? t.ink}" text-anchor="${anchor}" letter-spacing="${spacing}">${esc(content)}</text>`;
}

export function grid(w, h, t, { minor = 20, major = 100 } = {}) {
  const lines = [];
  for (let x = 0; x <= w; x += minor) lines.push(`<line x1="${x}" y1="0" x2="${x}" y2="${h}" stroke="${x % major ? t.gridMinor : t.gridMajor}" stroke-width="1"/>`);
  for (let y = 0; y <= h; y += minor) lines.push(`<line x1="0" y1="${y}" x2="${w}" y2="${y}" stroke="${y % major ? t.gridMinor : t.gridMajor}" stroke-width="1"/>`);
  return `<rect width="${w}" height="${h}" fill="${t.bg}"/>${lines.join('')}`;
}

// Double border with zone references (1..n across, A..D down), as on an engineering sheet.
export function border(w, h, t, { outer = 16, band = 24, cols = 8, rows = 4 } = {}) {
  const x0 = outer, y0 = outer, x1 = w - outer, y1 = h - outer;
  const ix0 = x0 + band, iy0 = y0 + band, ix1 = x1 - band, iy1 = y1 - band;
  const parts = [
    `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="none" stroke="${t.ink}" stroke-width="1.5"/>`,
    `<rect x="${ix0}" y="${iy0}" width="${ix1 - ix0}" height="${iy1 - iy0}" fill="none" stroke="${t.ink}" stroke-width="3"/>`,
  ];
  const cw = (ix1 - ix0) / cols, rh = (iy1 - iy0) / rows;
  for (let i = 0; i < cols; i++) {
    const cx = ix0 + cw * (i + 0.5);
    if (i > 0) {
      const x = ix0 + cw * i;
      parts.push(`<line x1="${x}" y1="${y0}" x2="${x}" y2="${iy0}" stroke="${t.ink}"/><line x1="${x}" y1="${iy1}" x2="${x}" y2="${y1}" stroke="${t.ink}"/>`);
    }
    parts.push(text(cx, y0 + band / 2 + 5, String(i + 1), { t, size: 13, family: FONT.mono, anchor: 'middle', color: t.muted }));
    parts.push(text(cx, iy1 + band / 2 + 5, String(i + 1), { t, size: 13, family: FONT.mono, anchor: 'middle', color: t.muted }));
  }
  for (let j = 0; j < rows; j++) {
    const cy = iy0 + rh * (j + 0.5) + 5;
    if (j > 0) {
      const y = iy0 + rh * j;
      parts.push(`<line x1="${x0}" y1="${y}" x2="${ix0}" y2="${y}" stroke="${t.ink}"/><line x1="${ix1}" y1="${y}" x2="${x1}" y2="${y}" stroke="${t.ink}"/>`);
    }
    const letter = String.fromCharCode(65 + j);
    parts.push(text(x0 + band / 2, cy, letter, { t, size: 13, family: FONT.mono, anchor: 'middle', color: t.muted }));
    parts.push(text(ix1 + band / 2, cy, letter, { t, size: 13, family: FONT.mono, anchor: 'middle', color: t.muted }));
  }
  return { svg: parts.join(''), inner: { x0: ix0, y0: iy0, x1: ix1, y1: iy1 } };
}

// Title block: rows of cells, each cell = { label, value, w } (w as a fraction of the row).
export function titleBlock(x, y, width, rows, t) {
  const parts = [];
  let cy = y;
  for (const row of rows) {
    const h = row.h ?? 48;
    let cx = x;
    for (const cell of row.cells) {
      const cw = width * cell.w;
      parts.push(`<rect x="${cx}" y="${cy}" width="${cw}" height="${h}" fill="${t.fill}" stroke="${t.ink}" stroke-width="1.5"/>`);
      parts.push(text(cx + 10, cy + 16, cell.label, { t, size: 11, family: FONT.mono, color: t.muted, spacing: 1 }));
      parts.push(text(cx + 10, cy + h - 12, cell.value, { t, size: cell.size ?? 18, weight: cell.weight ?? 500, family: cell.mono ? FONT.mono : FONT.sans, color: cell.accent ? t.accent : t.ink }));
      cx += cw;
    }
    cy += h;
  }
  parts.push(`<rect x="${x}" y="${y}" width="${width}" height="${cy - y}" fill="none" stroke="${t.ink}" stroke-width="3"/>`);
  return parts.join('');
}

// A component box: a title and optional detail lines. `planned` draws it with hidden (dashed) lines.
export function box(x, y, w, h, title, lines, t, { planned = false, titleSize = 20 } = {}) {
  const dash = planned ? ' stroke-dasharray="10 6"' : '';
  const parts = [
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${planned ? 'none' : t.fill}" stroke="${t.ink}" stroke-width="2"${dash}/>`,
    text(x + 14, y + 28, title, { t, size: titleSize, weight: 600, spacing: 1.5, color: planned ? t.muted : t.ink }),
  ];
  lines.forEach((line, i) => parts.push(text(x + 14, y + 54 + i * 22, line, { t, size: 15, family: FONT.mono, color: t.muted })));
  return parts.join('');
}

export function arrow(points, t, { planned = false, label, labelAt, labelAnchor = 'middle' } = {}) {
  const d = points.map(([px, py], i) => `${i ? 'L' : 'M'}${px} ${py}`).join(' ');
  const [ax, ay] = points.at(-1);
  const [bx, by] = points.at(-2);
  const ang = Math.atan2(ay - by, ax - bx);
  const head = [ang + 2.7, ang - 2.7].map((a) => `${ax + 12 * Math.cos(a)},${ay + 12 * Math.sin(a)}`).join(' ');
  const dash = planned ? ' stroke-dasharray="10 6"' : '';
  const parts = [
    `<path d="${d}" fill="none" stroke="${planned ? t.muted : t.ink}" stroke-width="2"${dash}/>`,
    `<polygon points="${ax},${ay} ${head}" fill="${planned ? t.muted : t.ink}"/>`,
  ];
  if (label) parts.push(text(labelAt[0], labelAt[1], label, { t, size: 13, family: FONT.mono, color: t.muted, anchor: labelAnchor, spacing: 1 }));
  return parts.join('');
}

// Horizontal dimension line between x1 and x2 at height y, with extension lines and a centered label.
export function dimension(x1, x2, y, label, t, { from = y - 30, labelX = (x1 + x2) / 2 } = {}) {
  const tick = (x) => `<line x1="${x - 6}" y1="${y + 6}" x2="${x + 6}" y2="${y - 6}" stroke="${t.accent}" stroke-width="2"/>`;
  return `<line x1="${x1}" y1="${from}" x2="${x1}" y2="${y + 10}" stroke="${t.accent}" stroke-width="1"/>
    <line x1="${x2}" y1="${from}" x2="${x2}" y2="${y + 10}" stroke="${t.accent}" stroke-width="1"/>
    <line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${t.accent}" stroke-width="1.5"/>
    ${tick(x1)}${tick(x2)}
    <rect x="${labelX - label.length * 4.6 - 10}" y="${y - 11}" width="${label.length * 9.2 + 20}" height="22" fill="${t.bg}"/>
    ${text(labelX, y + 5, label, { t, size: 13, family: FONT.mono, anchor: 'middle', color: t.accent, spacing: 1 })}`;
}

// Identity mark: a datum-target symbol (circle split in two) with the initials and a drawing number.
export function mark(cx, cy, r, t, { number = '000' } = {}) {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${t.fill}" stroke="${t.ink}" stroke-width="${Math.max(2, r / 16)}"/>
    <line x1="${cx - r}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="${t.ink}" stroke-width="${Math.max(1.5, r / 22)}"/>
    ${text(cx, cy - r * 0.18, 'WF', { t, size: r * 0.62, weight: 600, anchor: 'middle', spacing: r * 0.03 })}
    ${text(cx, cy + r * 0.56, number, { t, size: r * 0.4, family: FONT.mono, anchor: 'middle', color: t.accent })}`;
}

export const svgDoc = (w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`;
