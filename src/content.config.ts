import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    pubDate: z.coerce.date(),
    category: z.string().optional(),
    author: z.string().optional(),
    description: z.string().optional(),
    sticky: z.number().default(0),
    draft: z.boolean().default(false),
  }),
});
export const collections = { posts };
