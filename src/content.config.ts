import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per project in src/content/projects. See README for the fields.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    status: z.enum(['Open source', 'In daily use', 'Prototype', 'In progress']),
    order: z.number(),
    size: z.enum(['large', 'wide', 'small']).default('small'),
    problem: z.string(),
    solution: z.string(),
    features: z.array(z.string()),
    stack: z.array(z.string()),
    value: z.string(),
    image: z.string().optional(), // social-share image (JPG or PNG)
    // screens shown in browser / phone frames; the first desktop one is used on the card
    images: z
      .array(
        z.object({
          src: z.string(),
          alt: z.string(),
          device: z.enum(['desktop', 'mobile']).default('desktop'),
          url: z.string().optional(),
        }),
      )
      .default([]),
    repo: z.string().optional(),
    demo: z.string().optional(),
    tryIt: z.enum(['clinic', 'triage']).optional(),
    tests: z.number().optional(),
  }),
});

export const collections = { projects };
