import type { Metadata } from 'next';
import { AboutSubLayout } from '@/components/about/AboutSubLayout';
import { AboutVisionContent } from '@/components/about/vision/AboutVisionContent';

export const metadata: Metadata = {
  title: '비전 & 핵심가치',
  description:
    '영남엔지니어링의 비전 선언문, 핵심가치 네 가지, 2030 중장기 목표를 소개합니다.',
};

export default function AboutVisionPage() {
  return (
    <AboutSubLayout currentLabel="비전 & 핵심가치">
      <AboutVisionContent />
    </AboutSubLayout>
  );
}
