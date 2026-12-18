// Renders the profile sheets in both themes as animated SVG (assets/<name>-light.svg and
// assets/<name>-dark.svg) and the avatar as PNG. Run: npm run build
import { mkdirSync, writeFileSync } from 'node:fs';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';
import {
  THEMES, crest, defs, dimension, frame, gildedText, graduations, particles, roman, road,
  rule, runeLine, runeRing, seal, staticDoc, svgDoc, titleBlock, tower,
} from './lib/codex.mjs';
import { measure, type } from './lib/type.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const readJson = (name) => JSON.parse(readFileSync(join(root, 'data', name), 'utf8'));

function write(name, content) {
  const path = join(root, 'assets', name);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
  console.log(`  assets/${name}  ${(Buffer.byteLength(content) / 1024).toFixed(0)} KB`);
}

// Greedy word wrap by measured width.
function wrap(content, width, opts, sep = ' ') {
  const lines = [];
  let line = '';
  for (const word of content.split(sep)) {
    const next = line ? `${line}${sep}${word}` : word;
    if (line && measure(next, opts) > width) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

// Largest size (down to `min`) at which `content` fits in `width`.
function fit(content, width, { max, min, ...opts }) {
  let size = max;
  while (size > min && measure(content, { ...opts, size }) > width) size -= 1;
  return size;
}

// ── Header: crest, identity and the plan of the works ──────────────────────
function header(p, t) {
  const W = 1600, H = 660;
  const f = frame(W, H, t);
  const { x1: ix1, y1: iy1 } = f.inner;
  const X = 476;

  const questSize = fit(p.quest.value, 440, { font: 'display', max: 19, min: 13, spacing: 0.5 });
  const titleSize = fit(p.name, 500, { font: 'displayHeavy', max: 62, min: 40, spacing: 2 });
  const oaths = p.focus.map(([, name, detail], i) => {
    const y = 360 + i * 54;
    return `<g class="rise" style="--delay:${0.9 + i * 0.25}s">
      ${type(X, y, roman(i + 1), { font: 'display', size: 20, fill: t.accent })}
      ${type(X + 46, y, name, { font: 'display', size: 19, fill: t.ink, spacing: 1.5 })}
      ${type(X + 46, y + 22, detail, { font: 'mono', size: 15, fill: t.muted })}
    </g>`;
  }).join('');

  const towers = [
    tower(1000, 152, 140, 74, 'CLIENT', ['React · TS'], t, { delay: 0.4 }),
    tower(1190, 152, 140, 74, 'API', ['FastAPI'], t, { delay: 0.6, flag: true }),
    tower(1380, 152, 140, 74, 'POSTGRESQL', ['16'], t, { delay: 0.8, titleSize: 17 }),
    tower(1190, 324, 140, 74, 'JOB QUEUE', ['pgconveyor · Go'], t, { delay: 1.0, titleSize: 17 }),
    tower(1380, 324, 140, 74, 'WORKER', ['Python'], t, { planned: true, delay: 1.2 }),
  ].join('');
  const roads = [
    road([[1140, 189], [1190, 189]], t, { delay: 1.2, couriers: 1, speed: 40 }),
    road([[1330, 189], [1380, 189]], t, { delay: 1.4, couriers: 1, speed: 40 }),
    road([[1260, 226], [1260, 313]], t, { planned: true, delay: 1.4 }),
    road([[1330, 361], [1380, 361]], t, { planned: true, delay: 1.5 }),
    road([[1450, 313], [1450, 226]], t, { planned: true, delay: 1.6 }),
  ].join('');
  const dims = `<g class="fade" style="--delay:2s">
    ${dimension(1000, 1520, 272, p.drawing.built, t, { from: 236, labelX: 1130 })}
    ${dimension(1190, 1520, 438, p.drawing.planned, t, { from: 410 })}
  </g>`;

  const tb = p.titleBlock;
  const bx = 1040;
  const block = titleBlock(bx, iy1 - 138, ix1 - bx, [
    { cells: [{ label: 'TITLE', value: tb.title, w: 1, size: 19 }] },
    { cells: [{ label: 'DRAWN BY', value: tb.drawnBy, w: 0.5 }, { label: 'DWG NO', value: tb.number, w: 0.5, mono: true, accent: true }] },
    { cells: [{ label: 'SCALE', value: tb.scale, w: 0.25, mono: true }, { label: 'SHEET', value: tb.sheet, w: 0.3, mono: true }, { label: 'REV', value: tb.revision, w: 0.45, mono: true }] },
  ], t);

  const cx = 252, cy = 332;
  const body = `${defs(t, W, H)}
    ${particles(W, H, t, { count: 72, seed: 21 })}
    ${f.svg}
    <circle class="pulse" cx="${cx}" cy="${cy}" r="200" fill="url(#aura)"/>
    ${runeRing(cx, cy, 182, t, { count: 28, s: 0.95, seed: 5, duration: 60, kindle: 5.6 })}
    <g opacity="0.85" style="animation: spinBack 90s linear infinite; transform-origin: ${cx}px ${cy}px">${graduations(cx, cy, 140, 160, t)}</g>
    <g class="rise" style="--delay:0.1s">${crest(cx, cy + 12, 196, t)}</g>
    ${type(X, 112, p.eyebrow, { font: 'mono', size: 13, fill: t.muted, spacing: 3 })}
    ${gildedText(X - 2, 194, p.name, t, { font: 'displayHeavy', size: titleSize, spacing: 2, id: 'giltName' })}
    <g class="rise" style="--delay:0.5s">
      ${type(X, 240, p.role, { font: 'display', size: 22, fill: t.accent, spacing: 2 })}
      ${type(X, 276, p.about, { font: 'mono', size: 16.5, fill: t.muted })}
    </g>
    <g class="fade" style="--delay:0.7s">${rule(X, 950, 306, t)}</g>
    ${oaths}
    <g class="rise" style="--delay:1.8s">
      ${type(X, 548, p.quest.label, { font: 'mono', size: 12, fill: t.muted, spacing: 3 })}
      ${type(X, 576, p.quest.value, { font: 'display', size: questSize, fill: t.ink, spacing: 0.5 })}
      <path d="M${X} 590H${X + measure(p.quest.value, { font: 'display', size: questSize, spacing: 0.5 })}" stroke="${t.accent}" stroke-width="1.5" stroke-dasharray="9 6"/>
    </g>
    ${type(1000, 112, 'PLAN OF THE WORKS', { font: 'mono', size: 13, fill: t.muted, spacing: 3 })}
    ${towers}${roads}${dims}
    <g class="fade" style="--delay:2.2s">${seal(980, iy1 - 60, 34, '000', t)}</g>
    ${block}`;
  const title = `${p.name} — ${p.role}. ${p.about}. Focus: ${p.focus.map(([, n, d]) => `${n.toLowerCase()} (${d})`).join('; ')}.`;
  return svgDoc(W, H, body, { title });
}

// ── Project sheet: towers, roads, notes and a title block from data ────────
function project(d, t) {
  const W = 1600, H = 720;
  const f = frame(W, H, t);
  const { x0: ix0, x1: ix1, y1: iy1 } = f.inner;
  const towers = d.components.map((c, i) =>
    tower(c.x, c.y, c.w, c.h, c.title, c.lines, t, { planned: c.planned, delay: 0.2 + i * 0.2, flag: i === 0 })).join('');
  const roads = d.edges.map((e, i) =>
    road(e.points, t, { label: e.label, labelAt: e.labelAt, labelAnchor: e.labelAnchor, planned: e.planned, delay: 1 + i * 0.2 })).join('');
  let ny = 152;
  const notes = d.notes.map((lines, i) => {
    const s = lines.map((l, j) => type(1272, ny + j * 24, l, { font: 'mono', size: 14.5, fill: t.ink })).join('');
    const out = `<g class="rise" style="--delay:${1.4 + i * 0.2}s">${type(1240, ny, `${roman(i + 1)}.`, { font: 'display', size: 15, fill: t.accent })}${s}</g>`;
    ny += lines.length * 24 + 16;
    return out;
  }).join('');
  const bx = ix0 + 520;
  const block = titleBlock(bx, iy1 - 92, ix1 - bx, [
    { cells: [{ label: 'TITLE', value: `${d.title} — ${d.subtitle}`, w: 0.72, size: fit(`${d.title} — ${d.subtitle}`, (ix1 - bx) * 0.72 - 20, { font: 'display', max: 17, min: 12, spacing: 0.5 }) }, { label: 'DWG NO', value: d.number, w: 0.28, mono: true, accent: true }] },
    { cells: [{ label: 'SOURCE', value: d.link, w: 0.5, mono: true, size: 15 }, { label: 'REV', value: d.revision, w: 0.25, mono: true }, { label: 'DATE', value: d.date, w: 0.25, mono: true }] },
  ], t);
  const body = `${defs(t, W, H)}
    ${particles(W, H, t, { count: 26, seed: d.number.length * 7 + d.id.length })}
    ${f.svg}
    ${type(90, 106, 'PLAN OF THE WORKS', { font: 'mono', size: 14, fill: t.muted, spacing: 3 })}
    ${towers}${roads}
    <path d="M1220 72V${iy1 - 112}" stroke="${t.ink}" stroke-width="1.5"/>
    ${type(1240, 106, 'NOTES', { font: 'mono', size: 14, fill: t.muted, spacing: 3 })}
    ${notes}
    <g class="fade" style="--delay:2s">${seal(ix0 + 470, iy1 - 46, 36, d.number.replace('WFP-', ''), t)}</g>
    ${block}`;
  const title = `${d.title}: ${d.subtitle.toLowerCase()}. Components: ${d.components.map((c) => `${c.title}${c.planned ? ' (planned)' : ''} — ${c.lines.join(', ')}`).join('; ')}. Notes: ${d.notes.map((n) => n.join(' ')).join(' ')}`;
  return svgDoc(W, H, body, { title });
}

// ── Armory: the bill of materials as engraved plaques ──────────────────────
function armory(items, t) {
  const W = 1600, H = 560;
  const f = frame(W, H, t, { rows: 3 });
  const pw = 352, ph = 178, gap = 24, x0 = 60, y0 = 122;
  const plaques = items.map((it, i) => {
    const col = i % 4, row = Math.floor(i / 4);
    const x = x0 + col * (pw + gap), y = y0 + row * (ph + gap);
    const itemLines = wrap(it.items, pw - 40, { font: 'mono', size: 15 }, ' · ').map((l, j, all) => (j < all.length - 1 ? `${l} ·` : l));
    const used = wrap(it.usedIn, pw - 40, { font: 'mono', size: 13 });
    const clip = `plaque${i}`;
    return `<g class="rise" style="--delay:${0.15 * i}s">
      <rect x="${x}" y="${y}" width="${pw}" height="${ph}" fill="${t.fill}" stroke="${t.ink}" stroke-width="2"/>
      <rect x="${x + 6}" y="${y + 6}" width="${pw - 12}" height="${ph - 12}" fill="none" stroke="${t.goldFlat}" stroke-width="1"/>
      <path d="M${x + 20} ${y + 54}H${x + pw - 20}" stroke="${t.ink}" stroke-width="1"/>
      ${type(x + 20, y + 40, `${roman(i + 1)}`, { font: 'display', size: 20, fill: t.accent })}
      ${type(x + 36 + measure(roman(i + 1), { font: 'display', size: 20 }), y + 40, it.title, { font: 'display', size: 18, fill: t.ink, spacing: 1.5 })}
      ${itemLines.map((l, j) => type(x + 20, y + 82 + j * 22, l, { font: 'mono', size: 15, fill: t.ink })).join('')}
      ${type(x + 20, y + ph - 22 - (used.length - 1) * 18 - 16, 'USED IN', { font: 'mono', size: 10.5, fill: t.muted, spacing: 1 })}
      ${used.map((l, j) => type(x + 20, y + ph - 22 - (used.length - 1 - j) * 18, l, { font: 'mono', size: 13, fill: t.muted })).join('')}
      <clipPath id="${clip}"><rect x="${x}" y="${y}" width="${pw}" height="${ph}"/></clipPath>
      <g clip-path="url(#${clip})"><rect class="shine" x="${x}" y="${y}" width="120" height="${ph}" fill="url(#shine)" opacity="0.3" style="--from:-160px; --to:${pw + 40}px; --d:9s; --delay:${2 + i * 0.6}s"/></g>
    </g>`;
  }).join('');
  const body = `${defs(t, W, H)}
    ${particles(W, H, t, { count: 18, seed: 41 })}
    ${f.svg}
    ${type(60, 100, 'ARMORY', { font: 'displayHeavy', size: 26, fill: t.ink, spacing: 3 })}
    ${type(60 + measure('ARMORY', { font: 'displayHeavy', size: 26, spacing: 3 }) + 22, 99, 'BILL OF MATERIALS, EACH ITEM BACKED BY A PUBLIC REPOSITORY OR MARKED AS COURSEWORK', { font: 'mono', size: 13, fill: t.muted, spacing: 1 })}
    ${plaques}`;
  const title = `Armory (bill of materials): ${items.map((it) => `${it.title.toLowerCase()} — ${it.items}, used in ${it.usedIn}`).join('; ')}.`;
  return svgDoc(W, H, body, { title });
}

// ── Scribe: lines typed and erased one after another, with a quill and a caret ──
function scribe(lines, t) {
  const W = 1600, H = 150;
  const size = 32, X0 = 196, base = 90;
  const typeStep = 0.06, eraseStep = 0.022, hold = 1.9, gap = 0.4;
  const spans = lines.map((l) => {
    const n = [...l].length;
    return { l, n, w: measure(l, { font: 'mono', size }), type: n * typeStep, erase: n * eraseStep };
  });
  const T = spans.reduce((a, s) => a + s.type + hold + s.erase + gap, 0);
  const pc = (v) => `${((v / T) * 100).toFixed(3)}%`;
  const clips = [], texts = [], caret = ['0% { transform: translateX(0); }'];
  let t0 = 0;
  spans.forEach((sp, i) => {
    const a = t0, b = a + sp.type, c = b + hold, d = c + sp.erase;
    const steps = `steps(${sp.n}, end)`;
    clips.push(`@keyframes line${i} { 0% { transform: scaleX(0); } ${pc(a)} { transform: scaleX(0); animation-timing-function: ${steps}; } ${pc(b)} { transform: scaleX(1); animation-timing-function: linear; } ${pc(c)} { transform: scaleX(1); animation-timing-function: ${steps}; } ${pc(d)} { transform: scaleX(0); } 100% { transform: scaleX(0); } }
      .clip${i} { transform-origin: ${X0}px 0; animation: line${i} ${T.toFixed(2)}s linear infinite; ${i ? 'transform: scaleX(0);' : ''} }`);
    caret.push(`${pc(a)} { transform: translateX(0); animation-timing-function: ${steps}; } ${pc(b)} { transform: translateX(${sp.w.toFixed(1)}px); animation-timing-function: linear; } ${pc(c)} { transform: translateX(${sp.w.toFixed(1)}px); animation-timing-function: ${steps}; } ${pc(d)} { transform: translateX(0); }`);
    texts.push(`<clipPath id="cp${i}"><rect class="clip${i}" x="${X0}" y="${base - 40}" width="${sp.w + 4}" height="56"/></clipPath>
      <g clip-path="url(#cp${i})">${type(X0, base, sp.l, { font: 'mono', size, fill: t.ink })}</g>`);
    t0 = d + gap;
  });
  caret.push('100% { transform: translateX(0); }');
  const css = `${clips.join('\n')}
    @keyframes caret { ${caret.join(' ')} }
    @keyframes blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
    @keyframes scribble { 0%, 100% { transform: rotate(-4deg); } 50% { transform: rotate(5deg) translateY(-3px); } }
    .caret { animation: caret ${T.toFixed(2)}s linear infinite; }
    .caret rect { animation: blink 1s step-end infinite; }
    .quill { transform-origin: 118px 112px; animation: scribble .9s ease-in-out infinite; }
    @media (prefers-reduced-motion: reduce) { .caret { display: none; } }`;
  const lozenge = (x, y) => `<path d="M${x} ${y - 8}L${x + 8} ${y}L${x} ${y + 8}L${x - 8} ${y}Z" fill="url(#gold)" stroke="${t.ink}" stroke-width="1"/>`;
  const quill = `<g class="quill">
      <path d="M118 112C126 82 146 50 176 26C170 58 150 90 124 112Z" fill="url(#gold)" stroke="${t.keyline}" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M121 110L170 34M134 86L147 82M142 72L157 69M151 59L165 56M127 98L138 95" stroke="${t.keyline}" stroke-width="1.1" opacity="0.7"/>
      <path d="M118 112L112 126L122 116Z" fill="${t.keyline}"/>
    </g>`;
  const body = `${defs(t, W, H)}
    <rect x="16" y="16" width="${W - 32}" height="${H - 32}" fill="none" stroke="${t.ink}" stroke-width="1.5"/>
    <rect x="26" y="26" width="${W - 52}" height="${H - 52}" fill="none" stroke="${t.ink}" stroke-width="3"/>
    <rect x="33" y="33" width="${W - 66}" height="${H - 66}" fill="none" stroke="${t.goldFlat}" stroke-width="1" opacity="0.7"/>
    ${lozenge(26, 26)}${lozenge(W - 26, 26)}${lozenge(26, H - 26)}${lozenge(W - 26, H - 26)}
    ${quill}
    ${type(X0 - 34, base, '›', { font: 'mono', size, fill: t.accent })}
    ${texts.join('')}
    <g class="caret"><rect x="${X0 + 2}" y="${base - 30}" width="3" height="38" fill="${t.goldFlat}"/></g>`;
  return svgDoc(W, H, body, { title: `Scribe: ${lines.join(' / ')}`, css });
}

// ── Divider: a rune line with a glint travelling along it ──────────────────
function divider(t) {
  const W = 1600, H = 56;
  const glint = `M60 28H1540`;
  const body = `${runeLine(60, 1540, 28, t, { seed: 9 })}
    <circle class="courier" r="3.5" fill="${t.name === 'dark' ? '#FFFFFF' : t.glow}" filter="url(#soft)" style="offset-path: path('${glint}'); --d:9s; --delay:0s"/>`;
  return svgDoc(W, H, `<defs><linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.gold[0]}"/><stop offset="1" stop-color="${t.gold[2]}"/></linearGradient><filter id="soft" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="1.4"/></filter></defs>${body}`, { title: 'Section divider' });
}

// ── Avatar: the crest on a frost-blue field, rendered to PNG ───────────────
function avatar(t, S) {
  const c = S / 2;
  const body = `${defs(t, S, S)}
    <circle cx="${c}" cy="${c}" r="${S * 0.36}" fill="url(#aura)"/>
    ${runeRing(c, c, S * 0.43, t, { count: 30, s: S / 520, seed: 5 }).replace(/ style="[^"]*"/, '')}
    ${graduations(c, c, S * 0.33, S * 0.375, t)}
    ${crest(c, c + S * 0.035, S * 0.42, t, { animate: false })}`;
  return staticDoc(S, S, body);
}

const profile = readJson('profile.json');
const projects = readJson('projects.json');
const items = readJson('armory.json');
for (const [name, t] of Object.entries(THEMES)) {
  write(`header-${name}.svg`, header(profile, t));
  for (const d of projects) write(`projects/${d.id}-${name}.svg`, project(d, t));
  write(`armory-${name}.svg`, armory(items, t));
  write(`divider-${name}.svg`, divider(t));
  write(`scribe-${name}.svg`, scribe(profile.scroll, t));
}
const avatarSvg = avatar({ ...THEMES.dark, bg: '#16406F', bgEdge: '#04111F', gridMinor: '#123A62', gridMajor: '#1D4D7E' }, 1024);
write('src/avatar.svg', avatarSvg);
for (const size of [1024, 460]) {
  const png = new Resvg(avatarSvg, { fitTo: { mode: 'width', value: size } }).render().asPng();
  mkdirSync(join(root, 'assets'), { recursive: true });
  writeFileSync(join(root, 'assets', size === 460 ? 'avatar.png' : `avatar-${size}.png`), png);
  console.log(`  assets/${size === 460 ? 'avatar.png' : `avatar-${size}.png`}  ${(png.length / 1024).toFixed(0)} KB`);
}
