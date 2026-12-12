#!/usr/bin/env node
// Research digest: newest papers on your topics from arXiv (+ Nature RSS).
// Runs in GitHub Actions on a schedule; writes src/data/generated/digest.json.
// On any network failure it keeps the previous file, so the site never breaks.
//
// Edit QUERIES to change what's tracked. arXiv API docs: https://info.arxiv.org/help/api/

import fs from 'node:fs';

const OUT = 'src/data/generated/digest.json';
const PER_QUERY = 8;
const QUERIES = [
  { topic: 'Visual SLAM', q: 'abs:SLAM AND (cat:cs.CV OR cat:cs.RO)' },
  { topic: 'Gaussian splatting & neural fields', q: '(abs:"gaussian splatting" OR abs:"neural radiance") AND cat:cs.CV' },
  { topic: 'Visual odometry & pose', q: '(abs:"visual odometry" OR abs:"visual-inertial") AND (cat:cs.CV OR cat:cs.RO)' },
  { topic: 'Edge AI', q: '(abs:"edge device" OR abs:"on-device" OR abs:"embedded") AND abs:inference AND cat:cs.CV' },
];
const NATURE_FEEDS = [
  { topic: 'Nature Machine Intelligence', url: 'https://www.nature.com/natmachintell.rss' },
];

const decode = (s) => s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const tag = (xml, t) => { const m = xml.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`)); return m ? decode(m[1]) : ''; };

async function arxiv({ topic, q }) {
  const url = `https://export.arxiv.org/api/query?search_query=${encodeURIComponent(q)}&sortBy=submittedDate&sortOrder=descending&max_results=${PER_QUERY}`;
  const res = await fetch(url, { headers: { 'User-Agent': 'personal-site-digest/1.0' } });
  if (!res.ok) throw new Error(`arXiv ${res.status}`);
  const xml = await res.text();
  return xml.split('<entry>').slice(1).map((e) => ({
    topic,
    source: 'arXiv',
    title: tag(e, 'title'),
    authors: [...e.matchAll(/<name>([^<]+)<\/name>/g)].map((m) => m[1]).slice(0, 4).join(', ') + ((e.match(/<name>/g) || []).length > 4 ? ' et al.' : ''),
    date: tag(e, 'published').slice(0, 10),
    url: tag(e, 'id').replace('http://', 'https://'),
    summary: tag(e, 'summary').slice(0, 280),
  }));
}

async function rss({ topic, url }) {
  const res = await fetch(url, { headers: { 'User-Agent': 'personal-site-digest/1.0' } });
  if (!res.ok) throw new Error(`RSS ${res.status}`);
  const xml = await res.text();
  return xml.split(/<item[ >]/).slice(1, 7).map((e) => ({
    topic,
    source: 'Nature',
    title: tag(e, 'title'),
    authors: tag(e, 'dc:creator'),
    date: (tag(e, 'dc:date') || tag(e, 'pubDate')).slice(0, 10),
    url: tag(e, 'link'),
    summary: tag(e, 'description').replace(/<[^>]+>/g, '').slice(0, 280),
  }));
}

const items = [];
let failures = 0;
for (const q of QUERIES) {
  try { items.push(...(await arxiv(q))); } catch (e) { failures++; console.warn(`! ${q.topic}: ${e.message}`); }
  await new Promise((r) => setTimeout(r, 3100)); // arXiv asks for >=3s between calls
}
for (const f of NATURE_FEEDS) {
  try { items.push(...(await rss(f))); } catch (e) { failures++; console.warn(`! ${f.topic}: ${e.message}`); }
}

const seen = new Set();
const unique = items.filter((i) => i.title && !seen.has(i.url) && seen.add(i.url));
if (!unique.length) { console.warn('No items fetched; keeping previous digest.'); process.exit(0); }
fs.mkdirSync('src/data/generated', { recursive: true });
fs.writeFileSync(OUT, JSON.stringify({ updated: new Date().toISOString(), items: unique }, null, 2));
console.log(`Digest: ${unique.length} items (${failures} source failures) -> ${OUT}`);
