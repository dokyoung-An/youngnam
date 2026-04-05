'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Newspaper } from 'lucide-react';
import type { News } from '@/types';
import { NewsCard } from '@/components/news/NewsCard';
import { cn } from '@/lib/utils';

export interface NewsListProps {
  news: News[];
  isLoading?: boolean;
  pageSize?: number;
}

function SkeletonCard() {
  return (
    <div className="animate-pulse overflow-hidden rounded-2xl border border-gray-100 bg-white">
      <div className="aspect-[16/10] bg-gray-200" />
      <div className="space-y-3 p-5">
        <div className="h-4 w-24 rounded bg-gray-200" />
        <div className="h-6 w-4/5 rounded bg-gray-200" />
        <div className="h-4 w-full rounded bg-gray-200" />
        <div className="h-4 w-2/3 rounded bg-gray-200" />
      </div>
    </div>
  );
}

export function NewsList({ news, isLoading, pageSize = 6 }: NewsListProps) {
  const [visible, setVisible] = useState(pageSize);
  const sentinelRef = useRef<HTMLDivElement>(null);

  const sorted = useMemo(() => {
    return [...news].sort((a, b) => {
      if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
      return b.publishedAt.localeCompare(a.publishedAt);
    });
  }, [news]);

  const slice = sorted.slice(0, visible);
  const hasMore = visible < sorted.length;

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || !hasMore || isLoading) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible((v) => v + pageSize);
        }
      },
      { rootMargin: '120px' },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [hasMore, pageSize, isLoading, slice.length]);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (sorted.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-gray-50 py-20 text-center">
        <Newspaper className="size-12 text-gray-300" aria-hidden />
        <p className="mt-4 text-gray-600">등록된 뉴스가 없습니다</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
      {slice.map((item) => (
        <div
          key={item.id}
          className={cn(item.isPinned && 'md:col-span-2 lg:col-span-3')}
        >
          {item.isPinned ? (
            <NewsCard news={item} variant="horizontal" />
          ) : (
            <NewsCard news={item} />
          )}
        </div>
      ))}
      {hasMore && <div ref={sentinelRef} className="h-8" aria-hidden />}
    </div>
  );
}
