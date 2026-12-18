// Text as outlines. The profile images are animated SVGs shown through <img>, which cannot
// load fonts, so every string is drawn from glyph outlines taken from the font files at
// build time. Each glyph is defined once per document and placed with <use>.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import opentype from 'opentype.js';

const require = createRequire(import.meta.url);
const file = (pkg, path) => join(dirname(require.resolve(`@expo-google-fonts/${pkg}/package.json`)), path);
const load = (path) => opentype.parse(readFileSync(path).buffer);

// Display: Cinzel (inscriptional capitals). Body: IBM Plex Mono, kept from the drawing identity.
export const FONTS = {
  display: load(file('cinzel', '700Bold/Cinzel_700Bold.ttf')),
  displayHeavy: load(file('cinzel', '900Black/Cinzel_900Black.ttf')),
  mono: load(file('ibm-plex-mono', '400Regular/IBMPlexMono_400Regular.ttf')),
};
const KEYS = { display: 'd', displayHeavy: 'h', mono: 'm' };

// Glyphs used by the document being built; emitted and cleared by glyphDefs().
const used = new Map();

function layout(font, content, size, spacing) {
  const glyphs = font.stringToGlyphs(String(content));
  const scale = size / font.unitsPerEm;
  const placed = [];
  let x = 0;
  glyphs.forEach((g, i) => {
    if (g.index === 0 && String(content)[i] !== undefined) throw new Error(`Missing glyph for "${String(content)[i]}" in "${content}"`);
    placed.push({ g, x });
    x += (g.advanceWidth ?? 0) * scale + spacing;
    const next = glyphs[i + 1];
    if (next) x += font.getKerningValue(g, next) * scale;
  });
  return { placed, width: Math.max(0, x - spacing) };
}

export function measure(content, { font = 'mono', size = 16, spacing = 0 } = {}) {
  return layout(FONTS[font], content, size, spacing).width;
}

const n = (v) => Number(v.toFixed(1));

// A string at baseline (x, y). anchor: start | middle | end.
// fill, stroke and strokeWidth are in sheet units; cls and attrs pass through.
export function type(x, y, content, { font = 'mono', size = 16, spacing = 0, anchor = 'start', fill, stroke, strokeWidth, cls, attrs = '' } = {}) {
  const f = FONTS[font];
  const { placed, width } = layout(f, content, size, spacing);
  const x0 = anchor === 'middle' ? x - width / 2 : anchor === 'end' ? x - width : x;
  const k = size / f.unitsPerEm;
  const uses = [];
  for (const { g, x: gx } of placed) {
    if (!g.path?.commands?.length) continue;
    const id = `${KEYS[font]}${g.index}`;
    if (!used.has(id)) {
      // Font units, y flipped: the outline sits on its baseline at the origin.
      used.set(id, g.getPath(0, 0, f.unitsPerEm).toPathData(0));
    }
    uses.push(`<use href="#${id}" x="${n((x0 + gx) / k)}"/>`);
  }
  if (!uses.length) return '';
  const a = [
    `transform="translate(${n(0)} ${n(y)}) scale(${k.toFixed(5)})"`,
    fill ? `fill="${fill}"` : '',
    stroke ? `stroke="${stroke}" stroke-width="${((strokeWidth ?? 1) / k).toFixed(1)}" stroke-linejoin="round"` : '',
    cls ? `class="${cls}"` : '',
    attrs,
  ].filter(Boolean).join(' ');
  return `<g ${a}>${uses.join('')}</g>`;
}

// The <defs> block for every glyph placed since the last call, then forget them.
export function glyphDefs() {
  const out = [...used].map(([id, d]) => `<path id="${id}" d="${d}"/>`).join('');
  used.clear();
  return out ? `<defs>${out}</defs>` : '';
}
