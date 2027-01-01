import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z
    .object({
      title: z.string().min(1, 'El título es obligatorio').max(70),
      slug: z.string().min(1).optional(),
      subtitle: z.string().min(1, 'El subtítulo técnico es obligatorio').max(110),
      description: z.string().min(1, 'El resumen técnico es obligatorio').max(160),
      category: z.string().min(1),
      filterGroup: z.enum(['sistemas-redes', 'desarrollo-web', 'utilidades-it']),
      status: z.string().min(1),
      featured: z.boolean().default(true),
      order: z.number().int().positive(),
      visibility: z.enum(['public', 'private']),
      deploymentStatus: z.enum(['live', 'local', 'wip']),
      liveUrl: z.string().url().optional(),
      repoUrl: z.string().url().optional(),
      embeddable: z.boolean().default(false),
      interactiveWidget: z.enum(['systemdcraft', 'loglens', 'netwatch', 'none']).default('none'),
      valueBadge: z.string().optional(),
      problem: z.string().min(1),
      solution: z.string().min(1),
      stack: z.array(z.string()).min(1, 'Debe especificarse al menos una tecnología'),
      badges: z.array(z.string()).default([]),
      demonstrates: z.array(z.string()).min(1),
      screenshot: z.string().optional(),
      gallery: z
        .array(
          z.object({
            src: z.string(),
            alt: z.string(),
            caption: z.string().optional(),
          }),
        )
        .default([]),
    })
    .refine(
      (data) => {
        if (data.visibility === 'private' && data.repoUrl) {
          return false;
        }
        return true;
      },
      {
        message:
          'Inconsistencia de seguridad: Un proyecto con visibility "private" no puede definir una "repoUrl".',
        path: ['repoUrl'],
      },
    )
    .refine(
      (data) => {
        if (data.deploymentStatus === 'live' && !data.liveUrl) {
          return false;
        }
        return true;
      },
      {
        message: 'Un proyecto con deploymentStatus "live" exige una "liveUrl" válida y accesible.',
        path: ['liveUrl'],
      },
    )
    .refine(
      (data) => {
        if (data.embeddable && !data.liveUrl) {
          return false;
        }
        return true;
      },
      {
        message: 'Un proyecto con embeddable "true" requiere una "liveUrl" verificada.',
        path: ['embeddable'],
      },
    ),
});

export const collections = {
  projects,
};
