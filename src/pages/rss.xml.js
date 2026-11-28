import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE_NAME, SITE_DESCRIPTION } from '../consts';

export async function GET(context) {
  const posts = (await getCollection('posts', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return rss({
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    site: context.site + base.replace(/^\//, ''),
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.pubDate,
      link: `${base}/posts/${p.id}/`,
    })),
    customData: '<language>en-us</language>',
  });
}
