import type { Metadata } from 'next';
import { PortfolioListingHero } from '@/components/portfolio/PortfolioListingHero';
import { PortfolioListingClient } from '@/components/portfolio/PortfolioListingClient';

export const metadata: Metadata = {
  title: '프로젝트',
  description: '영남엔지니어링 사업분야별 주요 프로젝트 실적을 소개합니다.',
};

export default function ProjectsPage() {
  return (
    <>
      <PortfolioListingHero />
      <PortfolioListingClient />
    </>
  );
}
