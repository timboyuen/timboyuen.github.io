#!/usr/bin/env node
// GitHub code stats, including PRIVATE repos (names shown: approved by Timbo).
// Needs a token in env CODE_STATS_TOKEN (GitHub Actions secret). Without one it keeps the previous file.
//
// Token: GitHub -> Settings -> Developer settings -> Fine-grained tokens -> Generate
//   Repository access: All repositories
//   Permissions (read-only): Metadata, Contents
// Save it in the site repo: Settings -> Secrets and variables -> Actions -> New secret "CODE_STATS_TOKEN".
//
// Writes src/data/generated/codestats.json. Lines = additions - deletions over each repo's history
// (GitHub "code frequency" stats, by everyone; your own share is in `mineAdded`).

import fs from 'node:fs';

const OUT = 'src/data/generated/codestats.json';
const TOKEN = process.env.CODE_STATS_TOKEN;
const USER = 'timboyuen';
const EXCLUDE = new Set(['timboyuen.github.io']); // repos to hide

if (!TOKEN) { console.warn('CODE_STATS_TOKEN not set; keeping previous code stats.'); process.exit(0); }

const H = { Authorization: `Bearer ${TOKEN}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'personal-site-stats' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function gh(path, retry202 = false) {
  for (let i = 0; i < 6; i++) {
    const res = await fetch(`https://api.github.com${path}`, { headers: H });
    if (res.status === 202 && retry202) { await sleep(3000); continue; } // stats being computed
    if (res.status === 204) return [];
    if (!res.ok) throw new Error(`${path}: ${res.status}`);
    return res.json();
  }
  return null;
}

async function paged(path) {
  const all = [];
  for (let p = 1; ; p++) {
    const page = await gh(`${path}${path.includes('?') ? '&' : '?'}per_page=100&page=${p}`);
    all.push(...page);
    if (page.length < 100) return all;
  }
}

const repos = (await paged('/user/repos?affiliation=owner,collaborator,organization_member&visibility=all'))
  .filter((r) => !r.fork && !EXCLUDE.has(r.name));

const out = [];
for (const r of repos) {
  const [languages, contributors, freq, contribStats] = await Promise.all([
    gh(`/repos/${r.full_name}/languages`).catch(() => ({})),
    gh(`/repos/${r.full_name}/contributors?anon=1&per_page=100`).catch(() => []),
    gh(`/repos/${r.full_name}/stats/code_frequency`, true).catch(() => null),
    gh(`/repos/${r.full_name}/stats/contributors`, true).catch(() => null),
  ]);
  let added = 0, deleted = 0;
  if (Array.isArray(freq)) for (const [, a, d] of freq) { added += a; deleted += -d; }
  let mineAdded = 0, myCommits = 0;
  if (Array.isArray(contribStats)) {
    const me = contribStats.find((c) => c.author?.login?.toLowerCase() === USER);
    if (me) { myCommits = me.total; for (const w of me.weeks) mineAdded += w.a; }
  }
  out.push({
    name: r.name,
    private: r.private,
    url: r.private ? null : r.html_url,
    description: r.description || '',
    primary: r.language,
    languages,
    contributors: Array.isArray(contributors) ? contributors.length : 0,
    linesAdded: added,
    linesNet: added - deleted,
    mineAdded,
    myCommits,
    pushed: r.pushed_at?.slice(0, 10),
  });
  console.log(`  ${r.name}: ${added} added, ${Array.isArray(contributors) ? contributors.length : 0} contributors`);
}

const langTotals = {};
for (const r of out) for (const [l, b] of Object.entries(r.languages)) langTotals[l] = (langTotals[l] || 0) + b;

fs.mkdirSync('src/data/generated', { recursive: true });
fs.writeFileSync(OUT, JSON.stringify({ updated: new Date().toISOString(), sample: false, repos: out.sort((a, b) => b.linesAdded - a.linesAdded), languages: langTotals }, null, 2));
console.log(`Code stats: ${out.length} repos -> ${OUT}`);
