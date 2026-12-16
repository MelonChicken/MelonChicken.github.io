// src/content/config.ts
// Astro 5 content layer. Each entry's `id` == filename (== the `slug` field),
// so cross-references (relatedNotes / relatedProject / relatedProjects) are
// resolved by matching slugs to entry ids.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const status = z.enum(['idea', 'work-in-progress', 'completed', 'archived']);
const url = z.string().url().or(z.literal('')).optional();

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    generated: z.boolean().optional(),
    status,                                   // idea | work-in-progress | completed | archived
    date: z.coerce.date().optional(),
    group: z.enum(['research', 'ml', 'product', 'archived']),
    domain: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    program: z.string().optional(),           // research-program id (abx, pose, label, video, sys)
    tracks: z.array(z.string()).default([]),   // research track slugs used by /projects/track/[slug]
    stack: z.array(z.string()).default([]),
    roles: z.array(z.string()).default([]),
    dataset: z.string().optional(),
    output: z.string().optional(),
    repo: url,
    repoPrivate: z.boolean().optional(),
    deploy: url,
    demo: url,
    notion: url,
    relatedNotes: z.array(z.string()).default([]),
    featured: z.boolean().default(false),     // Home shows featured projects
    summary: z.string().optional(),
    problem: z.string().optional(),
  }).transform((project) => {
    // Keep the site's archive placement independent of Notion's internal status.
    if (project.slug !== 'architag-ai') return project;
    return { ...project, status: 'archived' as const, group: 'archived' as const, featured: false, tracks: [] };
  }),
});

const notes = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    generated: z.boolean().optional(),
    featured: z.boolean().default(false),
    type: z.enum([
      'paper-review', 'experiment-log',
      'implementation-note', 'learning-note', 'retrospective',
    ]),
    status,
    domain: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    researchFields: z.array(z.enum(['Computer Vision', 'Video Understanding', 'Self-supervised Learning', 'ML'])).default(['ML']),
    methods: z.array(z.string()).default([]),
    date: z.coerce.date(),
    readTime: z.number().optional(),
    relatedProject: z.string().optional().or(z.literal('')),
    relatedNotes: z.array(z.string()).default([]),
    sourceNotes: z.array(z.string()).default([]),
    notion: url,
    paperUrl: url,
    datasetUrl: url,
    otherSources: z.array(z.string().url()).default([]),
    summary: z.string().optional(),
  }),
});

export const collections = { projects, notes };
