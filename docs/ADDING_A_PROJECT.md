# Adding a project drawing

1. Add an entry to `data/projects.json` with the next drawing number (`WFP-102`, …):
   - `components`: boxes with `x`, `y`, `w`, `h` on the 20-unit grid (drawing area x 90–1180, y 150–560), a `title` and up to three `lines`.
   - `edges`: arrows as point lists, with an optional `label` and `labelAt` position.
   - `notes`: facts for the notes column, each note a list of lines of at most 30 characters.
   - `revision`, `date`, `link`: the project's latest release, its month and the repository path.
2. Run `npm run build`. It writes `assets/projects/<id>-light.svg` and `-dark.svg`.
3. Open both SVGs in a browser, wait for the motion to settle, and check that no text crosses a line or leaves its tower.
4. In `README.md`, add the project under **The works** with the same structure as DermAI: a one-line description with links, then the `<picture>` with both themes and alt text that describes the drawing.
5. If the project introduces a technology, add it to `data/armory.json` and to `docs/EVIDENCE.md`.
6. If something in **Next quests** is now built, move it out of that table and, in the header drawing (`header()` in `scripts/build.mjs`), draw its towers and roads as built instead of planned.

Rule: only public repositories of `wilmer-FP` appear here. Team projects are labelled as such. University projects that are not public are not named or linked without permission.
