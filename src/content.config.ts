import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Case studies. One Markdown file per project in src/content/work/.
const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    client: z.string(),
    role: z.string(),
    years: z.string(),
    summary: z.string(),
    stack: z.array(z.string()),
    order: z.number(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    featured: z.boolean().default(true),
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
    // Blog posts about the project, listed at the end of its page.
    posts: z.array(z.object({ title: z.string(), url: z.string() })).default([]),
  }),
});

export const collections = { work };
