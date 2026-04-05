import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, MapPin } from 'lucide-react';
import { sampleProjects } from '@/lib/sample-projects';
import { findProjectBySlug } from '@/lib/project-utils';
import { getProjectStatus } from '@/lib/utils';

type Props = { params: { slug: string } };

function heroImage(project: (typeof sampleProjects)[0]): string {
  if (project.thumbnail.startsWith('http')) return project.thumbnail;
  const remote = project.images.find((u) => u.startsWith('http'));
  if (remote) return remote;
  return `https://picsum.photos/seed/yn-detail-${project.id}/1200/675`;
}

export function generateMetadata({ params }: Props): Metadata {
  const { slug } = params;
  const project = findProjectBySlug(slug, sampleProjects);
  if (!project) return { title: '프로젝트' };
  return {
    title: project.title,
    description: project.description.slice(0, 120),
  };
}

export default function ProjectDetailPage({ params }: Props) {
  const { slug } = params;
  const project = findProjectBySlug(slug, sampleProjects);
  if (!project) notFound();

  const status = getProjectStatus(project.status);
  const img = heroImage(project);

  return (
    <article className="min-h-screen bg-white pb-20 pt-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700"
        >
          <ArrowLeft className="size-4" />
          프로젝트 목록
        </Link>

        <header className="mt-8">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-primary-100 px-3 py-1 text-xs font-semibold text-primary-800">
              {project.businessType}
            </span>
            <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
              {project.category}
            </span>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${status.color}`}>{status.label}</span>
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">{project.title}</h1>
          <div className="mt-4 flex flex-col gap-2 text-sm text-gray-600 sm:flex-row sm:gap-8">
            <p className="flex items-center gap-2">
              <MapPin className="size-4 shrink-0 text-primary-500" />
              {project.location.address}
            </p>
            <p className="flex items-center gap-2">
              <Calendar className="size-4 shrink-0 text-primary-500" />
              {project.period.start} — {project.period.end}
            </p>
          </div>
        </header>

        <div className="relative mt-10 aspect-video w-full overflow-hidden rounded-2xl border border-gray-100 bg-gray-100">
          <Image src={img} alt="" fill className="object-cover" sizes="100vw" priority />
        </div>

        <div className="prose prose-gray mt-10 max-w-none">
          <p className="text-lg leading-relaxed text-gray-700">{project.description}</p>
          <h2 className="mt-10 text-xl font-bold text-gray-900">주요 내용</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-gray-600">
            {project.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-gray-500">
            발주처: <strong className="text-gray-700">{project.client}</strong> · 예산:{' '}
            <strong className="text-gray-700">{project.budget}</strong>
          </p>
        </div>
      </div>
    </article>
  );
}
