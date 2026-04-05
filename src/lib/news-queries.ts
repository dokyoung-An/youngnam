import type { Prisma, PrismaClient } from '@prisma/client';
import type { NewsListItemDTO, NewsListResponse, NewsPostDTO, NewsTab } from '@/types/news';

const PER_PAGE = 10;
const NEW_DAYS = 3;

export function isNewPost(publishedAt: Date): boolean {
  return Date.now() - publishedAt.getTime() < NEW_DAYS * 24 * 60 * 60 * 1000;
}

function serializePost(row: {
  id: string;
  category: string;
  title: string;
  content: string;
  thumbnail: string | null;
  source: string | null;
  sourceUrl: string | null;
  views: number;
  isNotice: boolean;
  isPinned: boolean;
  publishedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}): NewsPostDTO {
  return {
    id: row.id,
    category: row.category as NewsTab,
    title: row.title,
    content: row.content,
    thumbnail: row.thumbnail,
    source: row.source,
    sourceUrl: row.sourceUrl,
    views: row.views,
    isNotice: row.isNotice,
    isPinned: row.isPinned,
    isNew: isNewPost(row.publishedAt),
    publishedAt: row.publishedAt.toISOString(),
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

function listOrderBy(sort: 'latest' | 'oldest' | 'views'): Prisma.NewsPostOrderByWithRelationInput[] {
  const pinFirst: Prisma.NewsPostOrderByWithRelationInput[] = [
    { isPinned: 'desc' },
    { isNotice: 'desc' },
  ];
  if (sort === 'oldest') return [...pinFirst, { publishedAt: 'asc' }];
  if (sort === 'views') return [...pinFirst, { views: 'desc' }, { publishedAt: 'desc' }];
  return [...pinFirst, { publishedAt: 'desc' }];
}

export type NewsListParams = {
  tab: NewsTab;
  page: number;
  perPage?: number;
  q: string;
  sort: 'latest' | 'oldest' | 'views';
};

export async function fetchNewsList(db: PrismaClient, params: NewsListParams): Promise<NewsListResponse> {
  const perPage = params.perPage ?? PER_PAGE;
  const page = Math.max(1, params.page);
  const category = params.tab;
  const q = params.q.trim();

  const where: Prisma.NewsPostWhereInput = { category };
  if (q) {
    where.OR = [
      { title: { contains: q } },
      { summary: { contains: q } },
    ];
  }

  const [total, rows, newsCount, noticeCount] = await Promise.all([
    db.newsPost.count({ where }),
    db.newsPost.findMany({
      where,
      orderBy: listOrderBy(params.sort),
      skip: (page - 1) * perPage,
      take: perPage,
    }),
    db.newsPost.count({ where: { category: 'news' } }),
    db.newsPost.count({ where: { category: 'notice' } }),
  ]);

  const totalPages = total === 0 ? 0 : Math.ceil(total / perPage);

  const items: NewsListItemDTO[] = rows.map((row, idx) => ({
    id: row.id,
    category: row.category as NewsTab,
    title: row.title,
    views: row.views,
    isNotice: row.isNotice,
    publishedAt: row.publishedAt.toISOString(),
    isPinned: row.isPinned,
    isNew: isNewPost(row.publishedAt),
    number: total - (page - 1) * perPage - idx,
    thumbnail: row.thumbnail,
    source: row.source,
  }));

  return {
    items,
    page,
    perPage,
    total,
    totalPages,
    tabCounts: { news: newsCount, notice: noticeCount },
  };
}

export async function fetchNewsDetail(
  db: PrismaClient,
  id: string,
): Promise<{ post: NewsPostDTO; prev: { id: string; title: string } | null; next: { id: string; title: string } | null } | null> {
  const postRow = await db.newsPost.findUnique({ where: { id } });
  if (!postRow) return null;

  const category = postRow.category;

  const [prev, next] = await Promise.all([
    db.newsPost.findFirst({
      where: { category, publishedAt: { lt: postRow.publishedAt } },
      orderBy: { publishedAt: 'desc' },
      select: { id: true, title: true },
    }),
    db.newsPost.findFirst({
      where: { category, publishedAt: { gt: postRow.publishedAt } },
      orderBy: { publishedAt: 'asc' },
      select: { id: true, title: true },
    }),
  ]);

  return {
    post: serializePost(postRow),
    prev,
    next,
  };
}

export { PER_PAGE as NEWS_PER_PAGE };
