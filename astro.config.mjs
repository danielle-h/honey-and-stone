// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://honey-and-stone.com',
  integrations: [
    // Lists every page for search engines (dist/sitemap-index.xml). The thank-you page is left out.
    sitemap({ filter: (page) => !page.includes('/thanks') }),
  ],
  markdown: {
    // Keep quotes as typed, so Markdown pages match the rest of the site.
    smartypants: false,
  },
});
