import type { Metadata } from 'next';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { AboutOverviewContent } from '@/components/about/overview/AboutOverviewContent';

export const metadata: Metadata = {
  title: '회사개요',
  description:
    '영남엔지니어링 회사개요 — 토목·구조·상하수도 등 종합 엔지니어링 역량과 비전을 소개합니다.',
};

export default function AboutOverviewPage() {
  return (
    <>
      <div className="border-b border-gray-100 bg-gradient-to-r from-gray-50/90 to-white py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: '회사소개', href: '/about' },
              { label: '회사개요' },
            ]}
          />
        </div>
      </div>
      <AboutOverviewContent />
    </>
  );
}
