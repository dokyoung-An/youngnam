'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink, Eye } from 'lucide-react';
import type { News } from '@/types';
import { cn, formatDate, formatNumber } from '@/lib/utils';

export interface NewsCardProps {
  news: News;
  variant?: 'default' | 'horizontal';
}

function thumbUrl(n: News) {
  if (n.thumbnail?.startsWith('http')) return n.thumbnail;
  if (n.thumbnail) return n.thumbnail;
  return 'https://images.unsplash.com/photo-1495020689067-958852a7765e?w=800&q=80';
}

function sourceBadgeClass(source: News['source']) {
  return source === '국토교통부'
    ? 'bg-blue-600 text-white'
    : 'bg-primary-600 text-white';
}

export function NewsCard({ news, variant = 'default' }: NewsCardProps) {
  const meta = (
    <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-gray-500">
      <time dateTime={news.publishedAt}>{formatDate(news.publishedAt)}</time>
      <span className="inline-flex items-center gap-1">
        <Eye className="size-3.5" aria-hidden />
        {formatNumber(news.views)}
      </span>
      {news.isExternal && (
        <ExternalLink className="size-3.5 text-gray-400" aria-label="외부 링크" />
      )}
    </div>
  );

  const body = (
    <>
      <span
        className={cn(
          'inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
          sourceBadgeClass(news.source),
        )}
      >
        {news.source}
      </span>
      <span className="ml-2 rounded-full bg-gray-100 px-2 py-0.5 text-[11px] text-gray-600">
        {news.category}
      </span>
      <h3 className="mt-3 line-clamp-2 text-lg font-semibold text-gray-900 transition-colors group-hover:text-primary-600">
        {news.title}
      </h3>
      {news.summary && (
        <p className="mt-2 line-clamp-3 text-sm text-gray-600">{news.summary}</p>
      )}
      {meta}
    </>
  );

  const imageSection = (
    <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-gray-100 sm:aspect-auto sm:min-h-[200px] sm:w-2/5">
      <Image
        src={thumbUrl(news)}
        alt=""
        fill
        className="object-cover transition duration-500 group-hover:scale-105"
        sizes="(max-width:768px) 100vw, 33vw"
      />
    </div>
  );

  const cardClass =
    'group block h-full overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-lg';

  const verticalLayout = (
    <>
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100">
        <Image
          src={thumbUrl(news)}
          alt=""
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width:768px) 100vw, 33vw"
        />
      </div>
      <div className="p-5">{body}</div>
    </>
  );

  const horizontalLayout = (
    <div className="flex flex-col sm:flex-row">
      {imageSection}
      <div className="flex flex-1 flex-col justify-center p-5">{body}</div>
    </div>
  );

  const content = variant === 'horizontal' ? horizontalLayout : verticalLayout;

  if (news.isExternal && news.url) {
    return (
      <a href={news.url} target="_blank" rel="noopener noreferrer" className={cardClass}>
        {content}
      </a>
    );
  }

  return (
    <Link href={`/news/${news.id}`} className={cardClass}>
      {content}
    </Link>
  );
}
