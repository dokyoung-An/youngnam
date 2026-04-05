import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  Calendar,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  ExternalLink,
  Eye,
  Link2,
  List,
} from 'lucide-react';
import { prisma } from '@/lib/prisma';
import { fetchNewsDetail } from '@/lib/news-queries';
import { formatDate, formatNumber } from '@/lib/utils';
import { NewsViewTracker } from '@/components/news/NewsViewTracker';

type Props = { params: { id: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const row = await prisma.newsPost.findUnique({
    where: { id: params.id },
    select: { title: true },
  });
  if (!row) return { title: '소식' };
  return { title: row.title, description: `${row.title} | 영남엔지니어링 소식` };
}

export default async function NewsDetailPage({ params }: Props) {
  const result = await fetchNewsDetail(prisma, params.id);
  if (!result) notFound();

  const { post, prev, next } = result;
  const categoryLabel = post.category === 'news' ? '뉴스' : '공지사항';

  return (
    <>
      <NewsViewTracker id={post.id} />
      <section className="bg-white py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <nav className="mb-8 flex flex-wrap items-center gap-2 text-sm text-gray-600">
              <Link href="/" className="hover:text-primary-600">
                홈
              </Link>
              <ChevronRight className="h-4 w-4 shrink-0" aria-hidden />
              <Link href="/news" className="hover:text-primary-600">
                소식
              </Link>
              <ChevronRight className="h-4 w-4 shrink-0" aria-hidden />
              <span className="text-gray-900">{categoryLabel}</span>
            </nav>

            <div className="mb-8 border-b border-gray-200 pb-8">
              <div className="mb-4">
                <span
                  className={`inline-block rounded-full px-3 py-1 text-sm font-medium ${
                    post.category === 'news'
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-green-100 text-green-700'
                  }`}
                >
                  {categoryLabel}
                </span>
              </div>

              <h1 className="mb-6 text-3xl font-bold text-gray-900 sm:text-4xl">
                {post.title}
              </h1>

              <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" aria-hidden />
                  <span>{formatDate(post.publishedAt)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Eye className="h-4 w-4" aria-hidden />
                  <span>조회 {formatNumber(post.views)}</span>
                </div>
                {post.source && (
                  <div className="flex items-center gap-2">
                    <Link2 className="h-4 w-4" aria-hidden />
                    <span>출처: {post.source}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="prose prose-lg mb-12 max-w-none">
              {post.thumbnail?.startsWith('http') && (
                <div className="relative mb-8 aspect-video w-full overflow-hidden rounded-xl">
                  <Image
                    src={post.thumbnail}
                    alt={post.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 896px) 100vw, 896px"
                  />
                </div>
              )}

              <div
                className="leading-relaxed text-gray-700"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {post.sourceUrl && (
                <div className="mt-8 rounded-lg bg-gray-50 p-4 not-prose">
                  <a
                    href={post.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 font-medium text-primary-600 hover:text-primary-700"
                  >
                    <ExternalLink className="h-5 w-5" aria-hidden />
                    <span>원문 보기</span>
                  </a>
                </div>
              )}
            </div>

            <div className="space-y-4 border-t border-gray-200 pt-8">
              {prev && (
                <Link
                  href={`/news/${prev.id}`}
                  className="flex items-center gap-3 rounded-lg bg-gray-50 p-4 transition-colors hover:bg-gray-100"
                >
                  <ChevronUp className="h-5 w-5 shrink-0 text-gray-400" aria-hidden />
                  <div>
                    <p className="mb-1 text-sm text-gray-500">이전 글</p>
                    <p className="font-medium text-gray-900">{prev.title}</p>
                  </div>
                </Link>
              )}
              {next && (
                <Link
                  href={`/news/${next.id}`}
                  className="flex items-center gap-3 rounded-lg bg-gray-50 p-4 transition-colors hover:bg-gray-100"
                >
                  <ChevronDown className="h-5 w-5 shrink-0 text-gray-400" aria-hidden />
                  <div>
                    <p className="mb-1 text-sm text-gray-500">다음 글</p>
                    <p className="font-medium text-gray-900">{next.title}</p>
                  </div>
                </Link>
              )}
            </div>

            <div className="mt-8 text-center">
              <Link
                href={`/news?tab=${post.category}`}
                className="inline-flex items-center gap-2 rounded-lg bg-gray-100 px-6 py-3 font-medium transition-colors hover:bg-gray-200"
              >
                <List className="h-5 w-5" aria-hidden />
                <span>목록으로</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
