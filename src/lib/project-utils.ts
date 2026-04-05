import type { Project } from '@/types';
import { slugify } from '@/lib/utils';

export function findProjectBySlug(slug: string, projects: Project[]): Project | undefined {
  const decoded = decodeURIComponent(slug);
  return projects.find(
    (p) =>
      slugify(p.title) === decoded ||
      slugify(p.title) === slug ||
      p.id.toLowerCase() === decoded.toLowerCase() ||
      p.id.toLowerCase() === slug.toLowerCase(),
  );
}
