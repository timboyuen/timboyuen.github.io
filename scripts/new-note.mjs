#!/usr/bin/env node
// Create a new note (news / event / opinion / release) ready to edit.
//   npm run note -- "My title"            (defaults: area business, kind opinion)
//   npm run note -- "My title" research event
// Then edit the file, and run `npm run linkedin -- <slug>` for the LinkedIn version.

import fs from 'node:fs';
import path from 'node:path';

const [title, area = 'business', kind = 'opinion'] = process.argv.slice(2);
if (!title) { console.error('Usage: npm run note -- "Title" [area] [kind]'); process.exit(1); }
const date = new Date().toISOString().slice(0, 10);
const slug = `${date}-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60)}`;
const file = path.resolve('src/content/notes', `${slug}.md`);
if (fs.existsSync(file)) { console.error(`Already exists: ${file}`); process.exit(1); }
fs.writeFileSync(file, `---
title: ${title}
date: ${date}
area: ${area}          # business | research | code | personal | philanthropy
kind: ${kind}          # event | opinion | update | release
summary: One or two lines shown in lists.
hashtags: []
draft: true           # set to false (or delete this line) to publish on the site
---
Write the post here. Short paragraphs work best on LinkedIn.

- Bullet points become • on LinkedIn
- [Links](https://example.com) become "Links: https://example.com"
`);
console.log(`Created ${path.relative(process.cwd(), file)}\nNext: edit it, then  npm run linkedin -- ${slug}`);
