import type { ImageMetadata } from 'astro';

const projectImageModules = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/images/projects/*.webp',
  { eager: true },
);

/**
 * Resolves a project screenshot or gallery asset from src/assets/images/projects/*.webp.
 * Accepts bare names ("contextxray") or filenames with extension ("contextxray.webp").
 */
export function resolveProjectImage(
  imageKey?: string,
  fallbackSlug?: string,
): ImageMetadata | null {
  const raw = (imageKey ?? fallbackSlug ?? '').trim();
  if (!raw) return null;
  const normalizedName = raw.replace(/^.*\/+/, '').replace(/\.webp$/i, '');
  return projectImageModules[`/src/assets/images/projects/${normalizedName}.webp`]?.default ?? null;
}
