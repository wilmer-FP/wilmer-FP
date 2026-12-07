# Visual identity — engineering drawing

Every image in the profile is a technical drawing sheet. The style carries meaning, so it stays consistent across drawings.

## Conventions

| Element | Meaning |
|---|---|
| Solid box and arrow | Built and public |
| Dashed box and arrow (hidden line) | Planned, not built yet |
| Red/amber dimension line | Groups components and names the drawing that details them |
| Drawing number `WFP-000` | The profile sheet |
| Drawing numbers `WFP-1xx` | One per project, in publication order |
| Title block | Title, drawing number, source, revision (the project's release) and date |
| Notes column | Facts a reviewer should know: limits, test counts, data size. Never adjectives |

## Themes

Each drawing is rendered twice and the README picks one with `prefers-color-scheme`.

| Token | Light (drafting paper) | Dark (cyanotype) |
|---|---|---|
| Background | `#F3F0E7` | `#0B3354` |
| Minor / major grid | `#E3DDCF` / `#CFC6B0` | `#14405F` / `#215179` |
| Ink | `#1E2B45` | `#E8F1F8` |
| Muted ink | `#5E6880` | `#9DB8CF` |
| Accent (redline) | `#C2412D` | `#F2B544` |
| Box fill | `#FAF8F2` | `#0E3A5E` |

## Typography

- **IBM Plex Sans Condensed** (400, 500, 600): names, titles, component headings.
- **IBM Plex Mono** (400, 500): labels, notes, numbers, the role line.

Both are under the SIL Open Font License and are embedded at render time; the PNGs do not depend on fonts installed on the viewer's machine.

## Mark

A datum-target circle: `WF` above the line, the drawing number below. `assets/avatar.png` is the 460 px version for the GitHub avatar.

## Rules

- Grid of 20 units; place boxes and text on it.
- One accent element per area at most: the role line, the dimension lines, the drawing number.
- No icons, badges, gradients or shadows.
- Every image has alt text that describes the drawing for someone who cannot see it.
