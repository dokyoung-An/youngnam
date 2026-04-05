'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Bell,
  Calendar,
  Eye,
  FileText,
  Newspaper,
  Search,
} from 'lucide-react';
import { formatDate, formatNumber } from '@/lib/utils';
import { Pagination } from '@/components/news/Pagination';
import type { NewsListResponse, NewsTab } from '@/types/news';

function useNewsListState() {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();

  const tab: NewsTab = sp.get('tab') === 'notice' ? 'notice' : 'news';
  const page = Math.max(1, parseInt(sp.get('page') ?? '1', 10) || 1);
  const sort = sp.get('sort') === 'oldest' || sp.get('sort') === 'views' ? sp.get('sort')! : 'latest';
  const q = sp.get('q') ?? '';

  const queryString = useMemo(() => sp.toString(), [sp]);

  const pushParams = useCallback(
    (next: { tab?: NewsTab; page?: number; sort?: string; q?: string }) => {
      const p = new URLSearchParams(queryString);
      if (next.tab !== undefined) p.set('tab', next.tab);
      if (next.page !== undefined) p.set('page', String(next.page));
      if (next.sort !== undefined) p.set('sort', next.sort);
      if (next.q !== undefined) {
        if (next.q.trim()) p.set('q', next.q.trim());
        else p.delete('q');
      }
      router.push(`${pathname}?${p.toString()}`, { scroll: false });
    },
    [pathname, queryString, router],
  );

  const buildHref = useCallback(
    (targetPage: number) => {
      const p = new URLSearchParams(queryString);
      p.set('page', String(targetPage));
      return `${pathname}?${p.toString()}`;
    },
    [pathname, queryString],
  );

  return { tab, page, sort, q, queryString, pushParams, buildHref };
}

export function NewsPageClient() {
  const { tab, page, sort, q, queryString, pushParams, buildHref } = useNewsListState();
  const [qInput, setQInput] = useState(q);
  const [data, setData] = useState<NewsListResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setQInput(q);
  }, [q]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    const qs = new URLSearchParams(queryString);
    if (!qs.has('tab')) qs.set('tab', tab);
    fetch(`/api/news?${qs.toString()}`)
      .then(async (r) => {
        if (!r.ok) throw new Error(await r.text());
        return r.json() as Promise<NewsListResponse>;
      })
      .then((json) => {
        if (!cancelled) {
          setData(json);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError('목록을 불러오지 못했습니다.');
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [queryString, tab]);

  const onSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    pushParams({ q: qInput, page: 1 });
  };

  return (
    <>
      <section className="bg-gradient-to-br from-primary-900 to-primary-700 py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="mb-4 text-sm tracking-widest opacity-90">NEWS & NOTICE</p>
            <h1 className="mb-6 text-4xl font-bold sm:text-5xl">소식</h1>
            <p className="text-lg opacity-90 sm:text-xl">
              영남엔지니어링의 최신 소식을 확인하세요
            </p>
          </motion.div>
        </div>
      </section>

      <section className="sticky top-0 z-40 border-b border-gray-200 bg-white">
        <div className="container mx-auto px-4">
          <nav className="flex gap-6 sm:gap-8">
            <Link
              href={`/news?tab=news&page=1&sort=${sort}${q ? `&q=${encodeURIComponent(q)}` : ''}`}
              scroll={false}
              className={`whitespace-nowrap border-b-2 px-2 py-4 text-sm font-medium transition-colors sm:text-base ${
                tab === 'news'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <span className="flex items-center gap-2">
                <Newspaper className="h-5 w-5" aria-hidden />
                <span>뉴스</span>
                <span className="rounded-full bg-primary-100 px-2 py-0.5 text-xs text-primary-600">
                  {data?.tabCounts.news ?? '—'}
                </span>
              </span>
            </Link>
            <Link
              href={`/news?tab=notice&page=1&sort=${sort}${q ? `&q=${encodeURIComponent(q)}` : ''}`}
              scroll={false}
              className={`whitespace-nowrap border-b-2 px-2 py-4 text-sm font-medium transition-colors sm:text-base ${
                tab === 'notice'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <span className="flex items-center gap-2">
                <Bell className="h-5 w-5" aria-hidden />
                <span>공지사항</span>
                <span className="rounded-full bg-primary-100 px-2 py-0.5 text-xs text-primary-600">
                  {data?.tabCounts.notice ?? '—'}
                </span>
              </span>
            </Link>
          </nav>
        </div>
      </section>

      <section className="bg-gray-50 py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <form onSubmit={onSearchSubmit} className="relative max-w-md flex-1">
                <input type="hidden" name="tab" value={tab} />
                <input
                  type="text"
                  name="q"
                  placeholder="제목 검색..."
                  value={qInput}
                  onChange={(e) => setQInput(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 py-3 pl-12 pr-4 focus:border-transparent focus:ring-2 focus:ring-primary-500"
                />
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400"
                  aria-hidden
                />
              </form>

              <label className="flex shrink-0 items-center gap-2 text-sm text-gray-600">
                <span className="hidden sm:inline">정렬</span>
                <select
                  value={sort}
                  onChange={(e) => pushParams({ sort: e.target.value, page: 1 })}
                  className="rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-primary-500"
                >
                  <option value="latest">최신순</option>
                  <option value="oldest">오래된순</option>
                  <option value="views">조회수순</option>
                </select>
              </label>
            </div>

            {error && (
              <p className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
                {error}
              </p>
            )}

            <div className="overflow-hidden rounded-xl bg-white shadow-sm">
              <div className="hidden gap-4 border-b border-gray-200 bg-gray-50 p-4 font-medium text-gray-700 md:grid md:grid-cols-12">
                <div className="col-span-1 text-center">번호</div>
                <div className="col-span-7">제목</div>
                <div className="col-span-2 text-center">작성일</div>
                <div className="col-span-2 text-center">조회</div>
              </div>

              {loading && (
                <div className="p-12 text-center text-gray-500">불러오는 중…</div>
              )}

              {!loading && data && (
                <div className="divide-y divide-gray-200">
                  {data.items.map((post) => (
                    <Link
                      key={post.id}
                      href={`/news/${post.id}`}
                      className="group grid cursor-pointer grid-cols-1 gap-2 p-4 transition-colors hover:bg-gray-50 md:grid-cols-12 md:gap-4"
                    >
                            <div className="hidden items-center justify-center text-gray-500 md:col-span-1 md:flex">
                        {post.isNotice ? (
                          <span className="rounded bg-primary-500 px-2 py-1 text-xs font-bold text-white">
                            공지
                          </span>
                        ) : (
                          <span>{post.number}</span>
                        )}
                      </div>

                      <div className="md:col-span-7">
                        <div className="flex items-start gap-3 md:block">
                          <div className="shrink-0 md:hidden">
                            {post.isNotice ? (
                              <span className="rounded bg-primary-500 px-2 py-1 text-xs font-bold text-white">
                                공지
                              </span>
                            ) : (
                              <span className="text-sm text-gray-500">{post.number}</span>
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <h3 className="line-clamp-1 font-medium text-gray-900 transition-colors group-hover:text-primary-600">
                              {post.title}
                              {post.isNew && (
                                <span className="ml-2 rounded bg-red-500 px-1.5 py-0.5 text-xs text-white">
                                  NEW
                                </span>
                              )}
                            </h3>
                            <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-gray-500 md:hidden">
                              <span className="flex items-center gap-1">
                                <Calendar className="h-4 w-4" aria-hidden />
                                {formatDate(post.publishedAt)}
                              </span>
                              <span className="flex items-center gap-1">
                                <Eye className="h-4 w-4" aria-hidden />
                                {formatNumber(post.views)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="hidden items-center justify-center text-gray-600 md:col-span-2 md:flex">
                        {formatDate(post.publishedAt)}
                      </div>

                      <div className="hidden items-center justify-center text-gray-600 md:col-span-2 md:flex">
                        <Eye className="mr-1 h-4 w-4" aria-hidden />
                        {formatNumber(post.views)}
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              {!loading && data && data.items.length === 0 && (
                <div className="p-16 text-center text-gray-500">
                  <FileText className="mx-auto mb-4 h-12 w-12 opacity-50" aria-hidden />
                  <p>등록된 게시글이 없습니다</p>
                </div>
              )}
            </div>

            {data && data.totalPages > 0 && (
              <Pagination
                currentPage={page}
                totalPages={data.totalPages}
                buildHref={buildHref}
              />
            )}
          </div>
        </div>
      </section>
    </>
  );
}
