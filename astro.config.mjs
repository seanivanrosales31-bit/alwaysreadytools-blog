// AlwaysReadyTools blog. Static site for GitHub Pages.
// SITE_URL / BASE_PATH can be overridden (e.g. a custom domain later: SITE_URL=https://example.com BASE_PATH=/).
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkCalc from './src/plugins/remark-calc.mjs';
import rehypeBase from './src/plugins/rehype-base.mjs';
import remarkBlocks from './src/plugins/remark-blocks.mjs';

const SITE = process.env.SITE_URL || 'https://seanivanrosales31-bit.github.io';
const BASE = process.env.BASE_PATH || '/alwaysreadytools-blog';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' }, // no render-blocking CSS request
  integrations: [sitemap()],
  markdown: {
    remarkPlugins: [remarkCalc, remarkBlocks],
    rehypePlugins: [[rehypeBase, { base: BASE }]],
    shikiConfig: { theme: 'github-light' },
  },
});
