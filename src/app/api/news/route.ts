import { NextResponse, type NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { fetchNewsList, NEWS_PER_PAGE } from '@/lib/news-queries';
import type { NewsTab } from '@/types/news';

export const runtime = 'nodejs';

function parseTab(v: string | null): NewsTab {
  return v === 'notice' ? 'notice' : 'news';
}

function parseSort(v: string | null): 'latest' | 'oldest' | 'views' {
  if (v === 'oldest' || v === 'views') return v;
  return 'latest';
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const tab = parseTab(searchParams.get('tab'));
    const sort = parseSort(searchParams.get('sort'));
    const q = searchParams.get('q') ?? '';
    const page = Math.max(1, parseInt(searchParams.get('page') ?? '1', 10) || 1);
    const perPage = Math.min(
      50,
      Math.max(1, parseInt(searchParams.get('perPage') ?? String(NEWS_PER_PAGE), 10) || NEWS_PER_PAGE),
    );

    const data = await fetchNewsList(prisma, { tab, page, perPage, q, sort });
    return NextResponse.json(data);
  } catch (e) {
    console.error('GET /api/news', e);
    return NextResponse.json({ message: '목록을 불러오지 못했습니다.' }, { status: 500 });
  }
}
