import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string().max(70),
    description: z.string().max(160),
    category: z.string(),
    filterGroup: z.enum(['sistemas-redes', 'desarrollo-web', 'automatizacion']),
    status: z.string(),
    featured: z.boolean().default(true),
    order: z.number().int().nonnegative(),
    problem: z.string(),
    solution: z.string(),
    stack: z.array(z.string()).min(1),
    demonstrates: z.array(z.string()).min(1),
    githubUrl: z.string().url().optional(),
    liveUrl: z.string().url().optional(),
  }),
});

export const collections = {
  projects,
};
