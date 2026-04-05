import type { Metadata } from 'next';
import { Suspense } from 'react';
import { NewsPageClient } from '@/components/news/NewsPageClient';

export const metadata: Metadata = {
  title: '소식',
  description: '영남엔지니어링 뉴스 및 공지사항을 확인하세요.',
};

function NewsFallback() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center bg-gray-50 text-gray-500">
      불러오는 중…
    </div>
  );
}

export default function NewsPage() {
  return (
    <Suspense fallback={<NewsFallback />}>
      <NewsPageClient />
    </Suspense>
  );
}
