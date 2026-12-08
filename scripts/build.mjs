// Renders every profile drawing in both themes: assets/<name>-light.png and assets/<name>-dark.png,
// plus the editable SVG sources in assets/src/. Run: npm run build
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';
import { THEMES, FONT, arrow, border, box, dimension, grid, mark, svgDoc, text, titleBlock } from './lib/sheet.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const font = (pkg, file) => join(dirname(require.resolve(`@expo-google-fonts/${pkg}/package.json`)), file);
const fontFiles = [
  font('ibm-plex-sans-condensed', '400Regular/IBMPlexSansCondensed_400Regular.ttf'),
  font('ibm-plex-sans-condensed', '500Medium/IBMPlexSansCondensed_500Medium.ttf'),
  font('ibm-plex-sans-condensed', '600SemiBold/IBMPlexSansCondensed_600SemiBold.ttf'),
  font('ibm-plex-mono', '400Regular/IBMPlexMono_400Regular.ttf'),
  font('ibm-plex-mono', '500Medium/IBMPlexMono_500Medium.ttf'),
];

const readJson = (name) => JSON.parse(readFileSync(join(root, 'data', name), 'utf8'));

function write(name, svg) {
  mkdirSync(join(root, 'assets', 'src'), { recursive: true });
  writeFileSync(join(root, 'assets', 'src', `${name}.svg`), svg);
  const png = new Resvg(svg, { font: { fontFiles, loadSystemFonts: false, defaultFontFamily: FONT.sans } }).render().asPng();
  writeFileSync(join(root, 'assets', `${name}.png`), png);
  console.log(`  assets/${name}.png  ${(png.length / 1024).toFixed(0)} KB`);
}

// ── Header sheet: identity on the left, the system being built on the right ──
function header(p, t) {
  const W = 1600, H = 640;
  const frame = border(W, H, t);
  const { x1: ix1, y1: iy1 } = frame.inner;
  const focus = p.focus.map(([n, name, detail], i) => {
    const y = 356 + i * 40;
    return `${text(96, y, n, { t, size: 16, family: FONT.mono, color: t.accent })}
      ${text(136, y, name, { t, size: 19, weight: 600, spacing: 1.5 })}
      ${text(384, y, detail, { t, size: 17, family: FONT.mono, color: t.muted })}`;
  }).join('');

  const drawing = [
    box(880, 110, 170, 76, 'CLIENT', ['React · TS'], t),
    box(1110, 110, 170, 76, 'API', ['FastAPI'], t),
    box(1340, 110, 170, 76, 'POSTGRESQL', ['16'], t),
    box(1110, 290, 170, 76, 'JOB QUEUE', ['pgconveyor · Go'], t),
    box(1340, 290, 170, 76, 'WORKER', ['Python'], t, { planned: true }),
    arrow([[1050, 148], [1110, 148]], t),
    arrow([[1280, 148], [1340, 148]], t),
    arrow([[1195, 186], [1195, 290]], t, { planned: true }),
    arrow([[1280, 328], [1340, 328]], t, { planned: true }),
    arrow([[1425, 290], [1425, 186]], t, { planned: true }),
    dimension(880, 1510, 228, p.drawing.built, t, { from: 196, labelX: 1000 }),
    dimension(1110, 1510, 404, p.drawing.planned, t, { from: 376 }),
  ].join('');

  const tb = p.titleBlock;
  const block = titleBlock(1016, iy1 - 144, ix1 - 1016, [
    { h: 48, cells: [{ label: 'TITLE', value: tb.title, w: 1, size: 20, weight: 600 }] },
    { h: 48, cells: [{ label: 'DRAWN BY', value: tb.drawnBy, w: 0.5 }, { label: 'DWG NO', value: tb.number, w: 0.5, mono: true, accent: true }] },
    { h: 48, cells: [{ label: 'SCALE', value: tb.scale, w: 0.25, mono: true }, { label: 'SHEET', value: tb.sheet, w: 0.3, mono: true }, { label: 'REV', value: tb.revision, w: 0.45, mono: true }] },
  ], t);

  return svgDoc(W, H, `${grid(W, H, t)}${frame.svg}
    ${text(96, 112, 'SUBJECT', { t, size: 13, family: FONT.mono, color: t.muted, spacing: 3 })}
    ${text(92, 196, p.name, { t, size: 84, weight: 600, spacing: 2 })}
    ${text(96, 244, p.role, { t, size: 24, family: FONT.mono, weight: 500, color: t.accent, spacing: 2 })}
    ${text(96, 284, p.about, { t, size: 21, color: t.muted })}
    <line x1="96" y1="314" x2="780" y2="314" stroke="${t.ink}" stroke-width="1.5"/>
    ${focus}
    ${drawing}
    ${mark(940, iy1 - 72, 58, t, { number: '000' })}
    ${block}`);
}

// ── Project drawing: components, edges, notes and a title block from data ──
function project(d, t) {
  const W = 1600, H = 720;
  const frame = border(W, H, t, { cols: 8, rows: 4 });
  const { x0: ix0, x1: ix1, y1: iy1 } = frame.inner;
  const comps = d.components.map((c) => box(c.x, c.y, c.w, c.h, c.title, c.lines, t, { planned: c.planned })).join('');
  const edges = d.edges
    .map((e) => arrow(e.points, t, { label: e.label, labelAt: e.labelAt, labelAnchor: e.labelAnchor, planned: e.planned }))
    .join('');
  let ny = 152;
  const notes = d.notes.map((lines, i) => {
    const s = lines.map((l, j) => text(1268, ny + j * 24, l, { t, size: 15, family: FONT.mono })).join('');
    const out = `${text(1240, ny, `${i + 1}.`, { t, size: 15, family: FONT.mono, color: t.accent })}${s}`;
    ny += lines.length * 24 + 14;
    return out;
  }).join('');
  const block = titleBlock(ix0 + 520, iy1 - 96, ix1 - ix0 - 520, [
    { h: 48, cells: [{ label: 'TITLE', value: `${d.title} — ${d.subtitle}`, w: 0.72, size: 18, weight: 600 }, { label: 'DWG NO', value: d.number, w: 0.28, mono: true, accent: true }] },
    { h: 48, cells: [{ label: 'SOURCE', value: d.link, w: 0.5, mono: true, size: 16 }, { label: 'REV', value: d.revision, w: 0.25, mono: true }, { label: 'DATE', value: d.date, w: 0.25, mono: true }] },
  ], t);

  return svgDoc(W, H, `${grid(W, H, t)}${frame.svg}
    ${text(90, 104, 'SYSTEM ARRANGEMENT', { t, size: 15, family: FONT.mono, color: t.muted, spacing: 3 })}
    ${comps}${edges}
    <line x1="1220" y1="70" x2="1220" y2="${iy1 - 116}" stroke="${t.ink}" stroke-width="1.5"/>
    ${text(1240, 104, 'NOTES', { t, size: 15, family: FONT.mono, color: t.muted, spacing: 3 })}
    ${notes}
    ${block}`);
}

function avatar(t) {
  const S = 460;
  return svgDoc(S, S, `${grid(S, S, t, { minor: 20, major: 100 })}${mark(S / 2, S / 2, 170, t, { number: '000' })}`);
}

const profile = readJson('profile.json');
const projects = readJson('projects.json');
for (const [name, t] of Object.entries(THEMES)) {
  write(`header-${name}`, header(profile, t));
  for (const d of projects) write(`projects/${d.id}-${name}`, project(d, t));
}
write('avatar', avatar(THEMES.light));
