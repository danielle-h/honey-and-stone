// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';

export default defineConfig({
  site: 'https://honey-and-stone.com',
  integrations: [
    // Lists every page for search engines (dist/sitemap-index.xml). The thank-you page is left out.
    sitemap({ filter: (page) => !page.includes('/thanks') }),
  ],
  // Keep the spaces between inline elements, as in Astro 6 (Astro 7's default 'jsx' removes them).
  compressHTML: true,
  markdown: {
    // Keep quotes as typed, so Markdown pages match the rest of the site.
    processor: satteri({ features: { smartPunctuation: false } }),
  },
});
