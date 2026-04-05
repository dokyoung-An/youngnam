import type { Prisma } from '@prisma/client';
import { prisma } from '@/lib/prisma';

/** 크롤러 등 배치 작업에서 사용 — 출처+외부 ID로 중복 삽입 방지 */
export type CrawlUpsertInput = {
  crawlSource: string;
  externalId: string;
  title: string;
  content?: string;
  summary?: string | null;
  thumbnail?: string | null;
  source?: string | null;
  sourceUrl?: string | null;
  publishedAt: Date;
  rawPayload?: string | null;
};

export async function upsertNewsFromCrawl(data: CrawlUpsertInput) {
  const payload: Prisma.NewsPostCreateInput = {
    category: 'news',
    title: data.title,
    content: data.content ?? '',
    summary: data.summary ?? undefined,
    thumbnail: data.thumbnail ?? undefined,
    source: data.source ?? data.crawlSource,
    sourceUrl: data.sourceUrl ?? undefined,
    crawlSource: data.crawlSource,
    externalId: data.externalId,
    rawPayload: data.rawPayload ?? undefined,
    publishedAt: data.publishedAt,
    isNotice: false,
    isPinned: false,
    views: 0,
  };

  return prisma.newsPost.upsert({
    where: {
      crawlSource_externalId: {
        crawlSource: data.crawlSource,
        externalId: data.externalId,
      },
    },
    create: payload,
    update: {
      title: data.title,
      content: data.content ?? undefined,
      summary: data.summary ?? undefined,
      thumbnail: data.thumbnail ?? undefined,
      source: data.source ?? undefined,
      sourceUrl: data.sourceUrl ?? undefined,
      rawPayload: data.rawPayload ?? undefined,
      publishedAt: data.publishedAt,
    },
  });
}
