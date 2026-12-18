# Visual identity — the codex

Every image in the profile is a sheet from an engineer's codex: a technical drawing kept on parchment (light theme) or on a frost-blue cyanotype (dark theme), framed and lit like a medieval manuscript. The drawing conventions carry meaning; the ornament never changes it.

## Conventions

| Element | Meaning |
|---|---|
| Tower (crenellated box), solid | A built, public component |
| Dashed tower and road | Planned, not built yet |
| Courier (dot moving along a road) | Traffic that exists today; planned roads never carry couriers |
| Accent dimension line | Groups components and names the sheet that details them |
| Sheet number `WFP-000` | The profile sheet |
| Sheet numbers `WFP-1xx` | One per project, in publication order; repeated on the wax seal |
| Title block | Title, sheet number, source, revision (the project's release) and date |
| Notes column | Facts a reviewer should know: limits, test counts, data size. Never adjectives |
| Chronicle | Numbers from the GitHub API, rendered by CI. Never typed by hand |
| Wyrm's hunt | The real contribution calendar; the wyrm only consumes days that have contributions |
| Scribe | Lines from `data/profile.json`, typed and erased by a quill; only facts that appear elsewhere in the profile |

Zones are numbered with roman numerals across and letters down, as on a drawing sheet.

## Themes

Each sheet is rendered twice and the README picks one with `prefers-color-scheme`. Tokens live in `scripts/lib/codex.mjs`.

| Token | Light (parchment) | Dark (frost cyanotype) |
|---|---|---|
| Background / edge | `#EEE4CC` / `#D9C9A3` | `#0A2440` / `#04111F` |
| Minor / major grid | `#E2D5B6` / `#CDBB93` | `#0F2F50` / `#184470` |
| Ink | `#2B2420` | `#E3EEF7` |
| Muted ink | `#6E604D` | `#8FB0CC` |
| Accent (rubric) | `#A3322A` | `#F2B544` |
| Gold (gilding) | `#E9C46A` → `#7A5513` | `#FFE9A8` → `#9C6B17` |
| Box fill | `#F5EEDB` | `#0C2A47` |
| Heraldic field | `#22406E` → `#152B4C` | `#1E4A86` → `#0F2B52` |

## Typography

- **Cinzel** (700, 900): names, titles, component headings, numerals.
- **IBM Plex Mono** (400): labels, notes, numbers, detail lines.

Both are under the SIL Open Font License. Images shown through `<img>` cannot load fonts, so `scripts/lib/type.mjs` turns every string into glyph outlines at build time; each glyph is defined once per file and placed with `<use>`.

## Crest

A flat-topped shield with a blueprint field and the interlaced **W·F** monogram, a mural crown above it and two crossed drafting dividers behind it, inside a ring of runes and protractor graduations. The runes are an invented alphabet of straight strokes (`RUNES` in `codex.mjs`); they decorate and do not encode text. `assets/avatar.png` (460 px) and `assets/avatar-1024.png` are the GitHub avatar.

## Motion

Animation is CSS inside each SVG: towers and notes rise in on load, outlines draw themselves, couriers with a halo travel the built roads, a highlight sweeps across gilded text, the rune ring turns while its runes kindle one after another, frost falls (dark) or gilded dust rises (light), the scribe's quill types its lines, and the wyrm (frost or fire) hunts across the contribution calendar. Motion runs for every visitor, including those whose system asks for reduced motion; this is a deliberate choice for the profile. The sheets are images, so a visitor can scroll past them, and no animation flashes more than three times a second.

## Rules

- Grid of 20 units; place towers and text on it.
- One accent element per area at most: the role line, the dimension lines, the sheet number.
- No icons, logos or badges of third parties. Ornament comes from the codex itself: frame, gilding, runes, seals.
- No numbers that are not backed by `docs/EVIDENCE.md` or by the GitHub API.
- Every image has alt text that describes the sheet for someone who cannot see it; dividers are decorative and have empty alt text.
