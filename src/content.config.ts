import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    yearStart: z.number(),
    yearEnd: z.number().optional(),
    role: z.string(),
    tags: z.array(z.string()),
    verbs: z
      .array(z.enum(['commission', 'convene', 'translate', 'steward']))
      .default([]),
    featured: z.boolean().default(false),
    published: z.boolean().default(false),
    origin: z
      .enum(['studio', 'prior-experience', 'unverified'])
      .default('unverified'),
    collaborators: z.array(z.string()).default([]),
    partners: z.array(z.string()).default([]),
  }),
});
const plates = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/plates' }),
  schema: z
    .object({
      type: z.enum([
        'site-photo',
        'handwritten-note',
        'testimony',
        'annotated-installation',
        'bilingual-excerpt',
        'work-in-progress',
      ]),
      image: z.string().optional(),
      text: z.string().optional(),
      caption: z.string(),
      credit: z.string(),
      relatedProject: z.string().optional(),
      approved: z.boolean().default(false),
      alt: z.string().optional(),
      placeholder: z.boolean().default(false),
    })
    .refine(
      (p) => !!(p.image || p.text) && (!p.image || !!p.alt),
      'Evidence and image alt text required',
    ),
});
const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.string(),
    summary: z.string(),
    published: z.boolean().default(false),
  }),
});
export const collections = { projects, plates, notes };
