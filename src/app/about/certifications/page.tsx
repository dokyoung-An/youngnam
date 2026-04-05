import type { Metadata } from 'next';
import { AboutSubLayout } from '@/components/about/AboutSubLayout';
import { AboutCertificationsContent } from '@/components/about/certifications/AboutCertificationsContent';

export const metadata: Metadata = {
  title: '인증 & 수상',
  description:
    '영남엔지니어링의 정부 표창·수상 실적과 ISO 등 보유 인증을 소개합니다.',
};

export default function AboutCertificationsPage() {
  return (
    <AboutSubLayout currentLabel="인증 & 수상">
      <AboutCertificationsContent />
    </AboutSubLayout>
  );
}
