'use client';

import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Calendar } from 'lucide-react';
import type { Project } from '@/types';
import { cn, projectHref, getProjectStatus } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

export interface ProjectCardProps {
  project: Project;
  variant?: 'default' | 'compact';
}

function thumbnailSrc(project: Project) {
  if (project.thumbnail.startsWith('http')) return project.thumbnail;
  return 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80';
}

export function ProjectCard({ project, variant = 'default' }: ProjectCardProps) {
  const href = projectHref(project);
  const status = getProjectStatus(project.status);
  const isCompact = variant === 'compact';

  return (
    <Link href={href} className="group block h-full">
      <article
        className={cn(
          'flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow',
          'hover:shadow-xl',
          isCompact && 'max-w-sm',
        )}
      >
        <div className="relative aspect-video w-full overflow-hidden bg-gray-100">
          <Image
            src={thumbnailSrc(project)}
            alt=""
            fill
            className="object-cover transition duration-500 group-hover:scale-105 group-hover:brightness-75"
            sizes="(max-width:768px) 100vw, 33vw"
          />
          <span className="absolute left-3 top-3 rounded-full bg-primary-600/90 px-3 py-1 text-xs font-semibold text-white">
            {project.category}
          </span>
          <span
            className={cn(
              'absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold',
              status.color,
            )}
          >
            {status.label}
          </span>
        </div>
        <div className={cn('flex flex-1 flex-col p-5', isCompact && 'p-4')}>
          <h3
            className={cn(
              'font-bold text-gray-900 group-hover:text-primary-600',
              isCompact ? 'text-base' : 'text-lg',
            )}
          >
            {project.title}
          </h3>
          <p className="mt-2 flex items-center gap-1 text-sm text-gray-500">
            <MapPin className="size-4 shrink-0" />
            {project.location.address}
          </p>
          <p className="mt-1 flex items-center gap-1 text-sm text-gray-500">
            <Calendar className="size-4 shrink-0" />
            {project.period.start} – {project.period.end}
          </p>
          <p className="mt-3 line-clamp-3 text-sm text-gray-600">
            {project.description}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-4 opacity-0 transition-opacity group-hover:opacity-100">
            <Button size="sm" variant="outline" className="w-full pointer-events-none">
              자세히 보기
            </Button>
          </div>
        </div>
      </article>
    </Link>
  );
}
