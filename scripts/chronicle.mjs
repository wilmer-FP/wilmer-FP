// Renders the chronicle sheet (live GitHub numbers) and the wyrm's hunt over the
// contribution calendar, in both themes.
// In CI: GITHUB_TOKEN=... node scripts/chronicle.mjs <login> <out-dir>
// Offline: node scripts/chronicle.mjs --fixture <file.json> <out-dir>  (layout checks only)
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { THEMES, defs, fitSize, frame, particles, svgDoc } from './lib/codex.mjs';
import { measure, type } from './lib/type.mjs';
import { wyrmSheet } from './lib/wyrm.mjs';

const QUERY = `query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar { totalContributions weeks { contributionDays { date contributionCount contributionLevel } } }
    }
    repositories(ownerAffiliations: OWNER, isFork: false, privacy: PUBLIC, first: 100) {
      totalCount
      nodes { stargazerCount languages(first: 10, orderBy: { field: SIZE, direction: DESC }) { edges { size node { name } } } }
    }
  }
}`;

async function fetchUser(login, token) {
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: `bearer ${token}`, 'Content-Type': 'application/json', 'User-Agent': 'wilmer-fp-profile' },
    body: JSON.stringify({ query: QUERY, variables: { login } }),
  });
  if (!res.ok) throw new Error(`GitHub API ${res.status}: ${await res.text()}`);
  const body = await res.json();
  if (body.errors?.length) throw new Error(body.errors.map((e) => e.message).join('; '));
  if (!body.data?.user) throw new Error(`User ${login} not found`);
  return body.data.user;
}

// Turns the API response into the numbers shown on the sheet.
export function summarize(user) {
  const days = user.contributionsCollection.contributionCalendar.weeks.flatMap((w) => w.contributionDays);
  let longest = 0, run = 0;
  for (const d of days) {
    run = d.contributionCount > 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
  }
  const bytes = new Map();
  for (const repo of user.repositories.nodes) {
    for (const { size, node } of repo.languages.edges) bytes.set(node.name, (bytes.get(node.name) ?? 0) + size);
  }
  const total = [...bytes.values()].reduce((a, b) => a + b, 0);
  const languages = [...bytes]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, size]) => ({ name, share: total ? size / total : 0 }));
  return {
    repositories: user.repositories.totalCount,
    contributions: user.contributionsCollection.contributionCalendar.totalContributions,
    longestStreak: longest,
    stars: user.repositories.nodes.reduce((a, r) => a + r.stargazerCount, 0),
    languages,
    asOf: days.at(-1)?.date ?? new Date().toISOString().slice(0, 10),
  };
}

export function chronicle(s, t) {
  const W = 1600, H = 460;
  const f = frame(W, H, t, { rows: 2 });
  const stats = [
    [s.repositories, 'PUBLIC REPOSITORIES'],
    [s.contributions, 'CONTRIBUTIONS · LAST 12 MONTHS'],
    [s.longestStreak, 'LONGEST STREAK · DAYS'],
    [s.stars, 'STARS ON PUBLIC REPOSITORIES'],
  ];
  const pw = 330, ph = 120;
  const plaques = stats.map(([value, label], i) => {
    const x = 60 + (i % 2) * (pw + 22), y = 128 + Math.floor(i / 2) * (ph + 22);
    return `<g class="rise" style="--delay:${0.2 + i * 0.15}s">
      <rect x="${x}" y="${y}" width="${pw}" height="${ph}" fill="${t.fill}" stroke="${t.ink}" stroke-width="2"/>
      <rect x="${x + 6}" y="${y + 6}" width="${pw - 12}" height="${ph - 12}" fill="none" stroke="${t.goldFlat}" stroke-width="1"/>
      ${type(x + 22, y + 66, String(value), { font: 'displayHeavy', size: 46, fill: 'url(#gold)', stroke: t.keyline, strokeWidth: 1.4, attrs: 'paint-order="stroke"' })}
      ${type(x + 22, y + 96, label, { font: 'mono', size: fitSize(label, pw - 44, { font: 'mono', max: 12.5, min: 10, spacing: 1 }), fill: t.muted, spacing: 1 })}
    </g>`;
  }).join('');

  const lx = 800, lw = 740, barX = lx + 190, barW = lw - 190 - 80;
  const bars = s.languages.map(({ name, share }, i) => {
    const y = 150 + i * 42;
    const w = Math.max(2, barW * share);
    const pct = `${(share * 100).toFixed(1)} %`;
    return `<g class="rise" style="--delay:${0.6 + i * 0.12}s">
      ${type(lx, y + 14, name, { font: 'display', size: fitSize(name, 176, { font: 'display', max: 17, min: 11, spacing: 0.5 }), fill: t.ink, spacing: 0.5 })}
      <rect x="${barX}" y="${y}" width="${barW}" height="18" fill="none" stroke="${t.ink}" stroke-width="1" opacity="0.35"/>
      <rect x="${barX}" y="${y}" width="${w.toFixed(1)}" height="18" fill="url(#gold)" stroke="${t.keyline}" stroke-width="1" style="transform-box: fill-box; transform-origin: left; animation: grow 1.4s cubic-bezier(.3,.7,.2,1) ${(0.8 + i * 0.12).toFixed(2)}s both"/>
      ${type(lx + lw, y + 14, pct, { font: 'mono', size: 14, fill: t.muted, anchor: 'end' })}
    </g>`;
  }).join('');

  const heading = 'CHRONICLE';
  const sub = `LIVE FROM THE GITHUB API · AS OF ${s.asOf}`;
  const body = `${defs(t, W, H)}
    ${particles(W, H, t, { count: 16, seed: 77 })}
    ${f.svg}
    ${type(60, 100, heading, { font: 'displayHeavy', size: 26, fill: t.ink, spacing: 3 })}
    ${type(60 + measure(heading, { font: 'displayHeavy', size: 26, spacing: 3 }) + 22, 99, sub, { font: 'mono', size: 13, fill: t.muted, spacing: 1 })}
    <path d="M770 124V390" stroke="${t.ink}" stroke-width="1.5"/>
    ${type(lx, 124, 'LANGUAGES · SHARE OF CODE BYTES IN PUBLIC REPOSITORIES', { font: 'mono', size: 12, fill: t.muted, spacing: 1 })}
    ${plaques}${bars}`;
  const title = `Chronicle as of ${s.asOf}: ${stats.map(([v, l]) => `${v} ${l.toLowerCase()}`).join(', ')}. Languages: ${s.languages.map((l) => `${l.name} ${(l.share * 100).toFixed(1)}%`).join(', ')}.`;
  return svgDoc(W, H, body, { title, css: '@keyframes grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }' });
}

async function main() {
  const args = process.argv.slice(2);
  let user, out;
  if (args[0] === '--fixture') {
    user = JSON.parse(readFileSync(args[1], 'utf8'));
    out = args[2];
  } else {
    const [login, dir] = args;
    const token = process.env.GITHUB_TOKEN;
    if (!login || !dir || !token) throw new Error('usage: GITHUB_TOKEN=... node scripts/chronicle.mjs <login> <out-dir>');
    user = await fetchUser(login, token);
    out = dir;
  }
  const summary = summarize(user);
  mkdirSync(out, { recursive: true });
  const { weeks, totalContributions } = user.contributionsCollection.contributionCalendar;
  for (const [name, t] of Object.entries(THEMES)) {
    writeFileSync(join(out, `chronicle-${name}.svg`), chronicle(summary, t));
    writeFileSync(join(out, `wyrm-${name}.svg`), wyrmSheet(weeks, totalContributions, t));
  }
  console.log(JSON.stringify(summary));
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  main().catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}
