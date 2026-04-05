'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Calendar, MapPin } from 'lucide-react';
import type { Project } from '@/types';
import { cn, projectHref, getProjectStatus } from '@/lib/utils';

function cardImage(project: Project): string {
  if (project.thumbnail.startsWith('http')) return project.thumbnail;
  const remote = project.images.find((u) => u.startsWith('http'));
  if (remote) return remote;
  return `https://picsum.photos/seed/yn-proj-${project.id}/960/600`;
}

export function BusinessFeaturedProjectCard({ project }: { project: Project }) {
  const href = projectHref(project);
  const status = getProjectStatus(project.status);
  const src = cardImage(project);

  return (
    <Link href={href} className="group block h-full">
      <article
        className={cn(
          'flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200/90 bg-white shadow-md',
          'transition-shadow duration-300 hover:shadow-xl hover:shadow-primary-900/10',
        )}
      >
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-gray-100 sm:aspect-[5/3]">
          <Image
            src={src}
            alt=""
            fill
            className="object-cover transition duration-700 group-hover:scale-[1.04]"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary-950/75 via-primary-950/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-white/95 px-2.5 py-0.5 text-xs font-semibold text-primary-700 shadow-sm">
                {project.category}
              </span>
              <span className={cn('rounded-full px-2.5 py-0.5 text-xs font-semibold shadow-sm', status.color)}>
                {status.label}
              </span>
            </div>
            <h3 className="text-lg font-bold leading-snug text-white drop-shadow sm:text-xl">
              {project.title}
            </h3>
          </div>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <p className="flex items-start gap-2 text-sm text-gray-600">
            <MapPin className="mt-0.5 size-4 shrink-0 text-primary-500" />
            <span>{project.location.address}</span>
          </p>
          <p className="mt-2 flex items-center gap-2 text-sm text-gray-500">
            <Calendar className="size-4 shrink-0 text-primary-400" />
            <span>
              {project.period.start} — {project.period.end}
            </span>
          </p>
          <p className="mt-4 line-clamp-3 flex-1 text-sm leading-relaxed text-gray-600">
            {project.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-gray-100 px-2 py-1 text-xs font-medium text-gray-600"
              >
                {tag}
              </span>
            ))}
          </div>
          <p className="mt-4 text-xs font-semibold text-primary-600 group-hover:underline">
            프로젝트 상세 보기 →
          </p>
        </div>
      </article>
    </Link>
  );
}
