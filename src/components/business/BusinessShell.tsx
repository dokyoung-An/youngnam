'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { BusinessHero } from '@/components/business/BusinessHero';
import type { BusinessCategoryId } from '@/lib/business-content';
import { businessPageData } from '@/lib/business-content';

const businessPaths: Record<string, BusinessCategoryId> = {
  '/business/civil': 'civil',
  '/business/structure': 'structure',
  '/business/water': 'water',
  '/business/traffic': 'traffic',
  '/business/environment': 'environment',
  '/business/supervision': 'supervision',
 };

export function BusinessShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const segment = businessPaths[pathname ?? ''];
  const currentLabel = segment ? businessPageData[segment].title : '사업분야';

  return (
    <>
      <BusinessHero />
      <div className="border-b border-gray-100 bg-white/90 py-3 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: '사업분야', href: '/business/civil' },
              ...(segment ? [{ label: currentLabel }] : []),
            ]}
          />
        </div>
      </div>
      {children}
    </>
  );
}
