// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://honey-and-stone.com',
  markdown: {
    // Keep quotes as typed, so Markdown pages match the rest of the site.
    smartypants: false,
  },
});
