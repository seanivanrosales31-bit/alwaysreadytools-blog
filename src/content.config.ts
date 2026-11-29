import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Hard limits (title <= 60, description <= 155, FAQ, screenshots, word count...) are checked by
// `python ops/blog.py check` so the error messages are plain. The schema only keeps the shape right.
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updated: z.coerce.date().optional(),
      product: z.string(), // product key, e.g. "pro" (BidReady Estimator Pro)
      productName: z.string(),
      listing: z.string().url(), // the matching Etsy listing
      source: z.object({ workbook: z.string(), sheet: z.string() }), // where the worked example comes from
      image: image(), // social / hero image: an original screenshot
      imageAlt: z.string(),
      // quick answer box at the top of the post (and the key number on the home page card)
      answer: z
        .object({
          for: z.string(), // the case the figures are for, e.g. "20 x 20 ft slab, 4 in thick"
          figures: z.array(z.object({ label: z.string(), value: z.string() })).min(1).max(4),
        })
        .optional(),
      faq: z.array(z.object({ q: z.string(), a: z.string() })),
      draft: z.boolean().default(false),
    }),
});

export const collections = { posts };
