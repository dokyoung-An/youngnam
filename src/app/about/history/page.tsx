import type { Metadata } from 'next';
import { AboutSubLayout } from '@/components/about/AboutSubLayout';
import { AboutHistoryContent } from '@/components/about/history/AboutHistoryContent';

export const metadata: Metadata = {
  title: '연혁',
  description: '영남엔지니어링의 설립부터 현재까지 주요 연혁을 타임라인으로 소개합니다.',
};

export default function AboutHistoryPage() {
  return (
    <AboutSubLayout currentLabel="연혁">
      <AboutHistoryContent />
    </AboutSubLayout>
  );
}
