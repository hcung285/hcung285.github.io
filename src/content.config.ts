import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string().regex(/^[a-z0-9-]+$/, 'Use lowercase letters, numbers and hyphens')).default([]),
    lang: z.enum(['en', 'vi']).default('en'),
    draft: z.boolean().default(false),
  }),
});

// One folder per series, one numbered file per note: notes/physics-2/01-topic.md
const notes = defineCollection({
  loader: glob({ base: './src/content/notes', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    series: z.string(),
    order: z.number(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    lang: z.enum(['en', 'vi']).default('vi'),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts, notes };
