'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { sampleProjects } from '@/lib/sample-projects';
import type { BusinessCategoryId } from '@/lib/business-content';
import { businessPageData } from '@/lib/business-content';
import { BusinessFeaturedProjectCard } from '@/components/business/BusinessFeaturedProjectCard';
import { cn } from '@/lib/utils';

export function RelatedProjects({
  categoryId,
  className,
}: {
  categoryId: BusinessCategoryId;
  className?: string;
}) {
  const data = businessPageData[categoryId];
  const types = new Set(data.projectBusinessTypes);
  let projects = sampleProjects.filter((p) => types.has(p.businessType));
  if (projects.length === 0 && data.fallbackCategories?.length) {
    const fc = new Set(data.fallbackCategories);
    projects = sampleProjects.filter((p) => fc.has(p.category));
  }
  projects = projects.slice(0, 6);

  return (
    <section className={cn('border-t border-gray-100 bg-gradient-to-b from-gray-50/90 to-white py-20 sm:py-28', className)}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mx-auto mb-14 max-w-2xl text-center"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary-600">Projects</p>
          <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">대표 프로젝트</h2>
          <p className="mt-3 text-gray-600">
            {data.title} 분야에서 수행한 주요 사업 사례입니다.
          </p>
        </motion.div>

        {projects.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: index * 0.06, duration: 0.45 }}
              >
                <BusinessFeaturedProjectCard project={project} />
              </motion.div>
            ))}
          </div>
        ) : (
          <p className="py-12 text-center text-gray-500">표시할 프로젝트가 없습니다.</p>
        )}

        <motion.div
          className="mt-14 flex justify-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Link
            href="/projects"
            className={cn(
              'group inline-flex items-center gap-2 rounded-xl border-2 border-primary-600 px-8 py-3.5 text-base font-semibold text-primary-600 transition-colors',
              'hover:bg-primary-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
            )}
          >
            전체 프로젝트 보기
            <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
