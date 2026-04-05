import type { ReactNode } from 'react';
import { Breadcrumb } from '@/components/ui/Breadcrumb';

export function AboutSubLayout({
  currentLabel,
  children,
}: {
  currentLabel: string;
  children: ReactNode;
}) {
  return (
    <>
      <div className="border-b border-gray-100 bg-gradient-to-r from-gray-50/90 to-white py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: '회사소개', href: '/about' },
              { label: currentLabel },
            ]}
          />
        </div>
      </div>
      {children}
    </>
  );
}
