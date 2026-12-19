import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    metaTitle: z.string().optional(),
    description: z.string().min(50).max(170),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: z.string().default('Vincent Muhindo'),
    /** Old WordPress URL, e.g. /2023/04/07/birding-paradise/ — gets a 301 to /blog/<slug>/ */
    legacyUrl: z.string().optional(),
    draft: z.boolean().default(false),
    relatedTour: z.string().optional(),
  }),
});
export const collections = { blog };
