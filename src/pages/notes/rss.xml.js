import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const notes = (await getCollection('notes', (n) => !n.data.draft)).sort((a, b) => b.data.date - a.data.date);
  return rss({
    title: 'Timbo Yuen: notes',
    description: 'News, events, opinions and releases. Personal opinions only.',
    site: context.site,
    items: notes.map((n) => ({ title: n.data.title, pubDate: n.data.date, description: n.data.summary, link: `/notes/${n.id}/` })),
  });
}
