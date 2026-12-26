import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.enum(['AI', 'Agent', 'Systems', 'Tooling']),
    year: z.string(),
    status: z.string().default('Active'),
    active: z.boolean().default(true),
    featured: z.boolean().default(false),
    compact: z.boolean().default(false),
    order: z.number().default(99),
    tech: z.array(z.string()),
    highlights: z.array(z.string()).default([]),
    repoUrl: z.string().url().optional(),
    demoUrl: z
      .string()
      .refine(
        (val) => val.startsWith('/') || /^https?:\/\//i.test(val),
        'demoUrl must be a relative path starting with / or an http(s) URL'
      )
      .optional(),
    demoLabel: z.string().optional(),
    courseOrContext: z.string().optional(),
    thumbnail: z.string().optional(),
    thumbnailAlt: z.string().optional(),
  }),
});

const writing = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, writing };
