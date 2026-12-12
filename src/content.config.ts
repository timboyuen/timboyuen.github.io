import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Notes = news, events, opinions, releases. One Markdown file each in src/content/notes/.
// Each becomes /notes/<file-name>/ on the site and can be exported as a LinkedIn post (npm run linkedin).
const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    area: z.enum(['business', 'research', 'code', 'personal', 'philanthropy']),
    kind: z.enum(['event', 'opinion', 'update', 'release']),
    summary: z.string(), // one or two lines, shown in lists
    link: z.string().url().optional(), // external link (event page, paper, track...)
    hashtags: z.array(z.string()).default([]),
    draft: z.boolean().default(false), // drafts are not published on the site
  }),
});

export const collections = { notes };
