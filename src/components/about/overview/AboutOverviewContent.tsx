'use client';

import { OverviewHero } from '@/components/about/overview/OverviewHero';
import { OverviewIntro } from '@/components/about/overview/OverviewIntro';
import { OverviewCEO } from '@/components/about/overview/OverviewCEO';
import { OverviewStats } from '@/components/about/overview/OverviewStats';
import { OverviewBusinessAreas } from '@/components/about/overview/OverviewBusinessAreas';

export function AboutOverviewContent() {
  return (
    <>
      <OverviewHero />
      <OverviewIntro />
      <OverviewCEO />
      <OverviewStats />
      <OverviewBusinessAreas />
    </>
  );
}
