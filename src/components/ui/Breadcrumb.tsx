import Link from 'next/link';
import { Home } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.label,
      ...(item.href ? { item: item.href } : {}),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="Breadcrumb" className={cn('w-full min-w-0', className)}>
        <ol className="flex max-w-full items-center gap-1 overflow-x-auto whitespace-nowrap text-sm text-gray-600 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <li className="inline-flex shrink-0 items-center gap-1">
            <Link
              href="/"
              className="inline-flex items-center gap-1 rounded-md p-1 text-gray-500 hover:text-primary-600"
            >
              <Home className="size-4" aria-hidden />
              <span className="sr-only">Home</span>
            </Link>
          </li>
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li key={`${item.label}-${index}`} className="inline-flex shrink-0 items-center gap-1">
                <span className="px-1 text-gray-400" aria-hidden>
                  /
                </span>
                {isLast || !item.href ? (
                  <span
                    className={cn(
                      'max-w-[40vw] truncate font-semibold text-gray-900 md:max-w-none',
                      !isLast && 'font-normal text-gray-600',
                    )}
                    aria-current={isLast ? 'page' : undefined}
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className="max-w-[40vw] truncate rounded-md hover:text-primary-600 md:max-w-none"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
