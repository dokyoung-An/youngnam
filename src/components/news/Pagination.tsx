import Link from 'next/link';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export type PaginationProps = {
  currentPage: number;
  totalPages: number;
  buildHref: (page: number) => string;
};

function getPageNumbers(currentPage: number, totalPages: number): number[] {
  const pages: number[] = [];
  const maxVisible = 5;
  let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
  let endPage = Math.min(totalPages, startPage + maxVisible - 1);
  if (endPage - startPage + 1 < maxVisible) {
    startPage = Math.max(1, endPage - maxVisible + 1);
  }
  for (let i = startPage; i <= endPage; i += 1) pages.push(i);
  return pages;
}

const disabledBtn =
  'inline-flex cursor-not-allowed items-center justify-center rounded-lg border border-gray-200 bg-gray-50 p-2 text-gray-300';

export function Pagination({ currentPage, totalPages, buildHref }: PaginationProps) {
  if (totalPages < 1) return null;

  const safeTotal = Math.max(1, totalPages);
  const safeCurrent = Math.min(Math.max(1, currentPage), safeTotal);
  const pages = getPageNumbers(safeCurrent, safeTotal);

  return (
    <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
      {safeCurrent === 1 ? (
        <span className={disabledBtn} aria-hidden>
          <ChevronsLeft className="h-5 w-5" />
        </span>
      ) : (
        <Link
          href={buildHref(1)}
          className="rounded-lg border border-gray-300 p-2 transition-colors hover:bg-gray-50"
          aria-label="첫 페이지"
          scroll={false}
        >
          <ChevronsLeft className="h-5 w-5" />
        </Link>
      )}

      {safeCurrent <= 1 ? (
        <span className={disabledBtn} aria-hidden>
          <ChevronLeft className="h-5 w-5" />
        </span>
      ) : (
        <Link
          href={buildHref(safeCurrent - 1)}
          className="rounded-lg border border-gray-300 p-2 transition-colors hover:bg-gray-50"
          aria-label="이전 페이지"
          scroll={false}
        >
          <ChevronLeft className="h-5 w-5" />
        </Link>
      )}

      {pages.map((page) => (
        <Link
          key={page}
          href={buildHref(page)}
          scroll={false}
          className={cn(
            'flex min-h-10 min-w-[40px] items-center justify-center rounded-lg px-3 font-medium transition-colors',
            safeCurrent === page
              ? 'bg-primary-500 text-white'
              : 'border border-gray-300 hover:bg-gray-50',
          )}
        >
          {page}
        </Link>
      ))}

      {safeCurrent >= safeTotal ? (
        <span className={disabledBtn} aria-hidden>
          <ChevronRight className="h-5 w-5" />
        </span>
      ) : (
        <Link
          href={buildHref(safeCurrent + 1)}
          className="rounded-lg border border-gray-300 p-2 transition-colors hover:bg-gray-50"
          aria-label="다음 페이지"
          scroll={false}
        >
          <ChevronRight className="h-5 w-5" />
        </Link>
      )}

      {safeCurrent >= safeTotal ? (
        <span className={disabledBtn} aria-hidden>
          <ChevronsRight className="h-5 w-5" />
        </span>
      ) : (
        <Link
          href={buildHref(safeTotal)}
          className="rounded-lg border border-gray-300 p-2 transition-colors hover:bg-gray-50"
          aria-label="마지막 페이지"
          scroll={false}
        >
          <ChevronsRight className="h-5 w-5" />
        </Link>
      )}

      <span className="ml-4 text-sm text-gray-600">
        {safeCurrent} / {safeTotal}
      </span>
    </div>
  );
}
