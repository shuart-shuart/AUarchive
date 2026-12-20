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
      .array(z.enum(['convene', 'translate', 'steward']))
      .default([]),
    // The verbs as first assigned (when Commission was a fourth verb). Kept for reference; never shown.
    verbsBefore: z.array(z.string()).optional(),
    featured: z.boolean().default(false),
    published: z.boolean().default(false),
    origin: z
      .enum(['studio', 'prior-experience', 'unverified'])
      .default('unverified'),
    // Names stay hidden on the public site until someone has checked them
    // against source records and the people and organisations concerned.
    creditsVerified: z.boolean().default(false),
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

const documentation = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/documentation' }),
  schema: z.object({
    project: z.string().min(1),
    kind: z.enum(['artwork', 'evidence', 'drawn']),
    figure: z.string().optional(),
    caption: z.string().min(1),
    credit: z.string().min(1),
    alt: z.string().min(1),
    language: z.string().default('en'),
    artist: z.string().optional(),
    work: z.string().optional(),
    grouping: z.enum(['cover', 'artwork', 'details', 'comic', 'evidence']).optional(),
    order: z.number().int().nonnegative().default(0),
    // Gallery curation is independent of a project's own image sequence.
    galleryOrder: z.number().int().positive().optional(),
    galleryOnly: z.boolean().default(false),
    // Explicit opt-in keeps past gallery picks in the archive without displaying them.
    gallerySelected: z.boolean().default(false),
    width: z.number().int().positive(),
    height: z.number().int().positive(),
    image: z.string().min(1),
    derivatives: z.array(z.object({
      src: z.string().min(1),
      width: z.number().int().positive(),
      format: z.enum(['avif', 'webp', 'png', 'jpeg']),
    })).default([]),
    panels: z.array(z.object({
      x: z.number().min(0).max(1),
      y: z.number().min(0).max(1),
      width: z.number().positive().max(1),
      height: z.number().positive().max(1),
    }).refine(p => p.x + p.width <= 1 && p.y + p.height <= 1, 'Panel must fit within image')).default([]),
    rights: z.enum(['unverified', 'cleared', 'restricted']).default('unverified'),
    approved: z.boolean().default(false),
  }).refine(d => !d.approved || d.rights === 'cleared', 'Approved documentation requires cleared rights')
    .refine(d => !d.galleryOnly || d.galleryOrder !== undefined, 'Gallery-only documentation requires a gallery order')
    .refine(d => !d.gallerySelected || (d.approved && d.rights === 'cleared' && d.galleryOrder !== undefined), 'Selected gallery images must be approved, cleared and ordered'),
});

export const collections = { projects, plates, notes, documentation };
