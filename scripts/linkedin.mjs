#!/usr/bin/env node
// Turn a note (src/content/notes/<slug>.md) into a LinkedIn-ready post.
//
//   npm run linkedin                 -> exports the newest note
//   npm run linkedin -- <slug>       -> exports that note (file name without .md)
//   npm run linkedin -- --all        -> exports every note
//
// Output: posts/linkedin/<slug>.txt  (copy-paste into LinkedIn). Also printed to the terminal.
// LinkedIn renders plain text only: Markdown is converted, links become "text: url",
// and the post ends with a link back to the full note on timboyuen.com plus hashtags.

import fs from 'node:fs';
import path from 'node:path';

const SITE = 'https://timboyuen.com';
const LIMIT = 3000; // LinkedIn post character limit
const NOTES = path.resolve('src/content/notes');
const OUT = path.resolve('posts/linkedin');

function parse(file) {
  const raw = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error(`No frontmatter in ${file}`);
  const fm = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (!kv) continue;
    let v = kv[2].trim();
    if (v.startsWith('[') && v.endsWith(']')) v = v.slice(1, -1).split(',').map((s) => s.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean);
    else v = v.replace(/^['"]|['"]$/g, '');
    fm[kv[1]] = v;
  }
  return { fm, body: m[2] };
}

function toPlain(md) {
  return md
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/^#{1,6}\s+(.*)$/gm, (_, t) => t.toUpperCase())
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1: $2')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/(^|[^*])\*([^*]+)\*/g, '$1$2')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/^\s*[-*]\s+/gm, '• ')
    .replace(/[ \t]+$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function build(slug) {
  const file = path.join(NOTES, `${slug}.md`);
  const { fm, body } = parse(file);
  const tags = (fm.hashtags || []).map((t) => '#' + t.replace(/^#/, '').replace(/\s+/g, ''));
  const parts = [fm.title, '', toPlain(body)];
  if (fm.link) parts.push('', `Link: ${fm.link}`);
  parts.push('', `Full note: ${SITE}/notes/${slug}/`);
  parts.push('', 'Personal opinions only, not those of any organization mentioned.');
  if (tags.length) parts.push('', tags.join(' '));
  const text = parts.join('\n');
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, `${slug}.txt`), text + '\n');
  const warn = text.length > LIMIT ? `  !! ${text.length - LIMIT} chars over LinkedIn's ${LIMIT} limit` : '';
  console.log(`\n=== ${slug}  (${text.length}/${LIMIT} chars)${warn}\n--- saved to posts/linkedin/${slug}.txt\n\n${text}\n`);
}

const arg = process.argv[2];
const all = fs.readdirSync(NOTES).filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3)).sort();
if (!all.length) { console.error('No notes in src/content/notes'); process.exit(1); }
if (arg === '--all') all.forEach(build);
else if (arg) {
  if (!all.includes(arg)) { console.error(`No note "${arg}". Available:\n  ${all.join('\n  ')}`); process.exit(1); }
  build(arg);
} else build(all[all.length - 1]);
