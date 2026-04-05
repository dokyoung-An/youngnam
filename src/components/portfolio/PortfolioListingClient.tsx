'use client';

import { useCallback, useMemo, useState } from 'react';
import { sampleProjects } from '@/lib/sample-projects';
import {
  PORTFOLIO_GRID_COLS,
  PORTFOLIO_INITIAL_ROWS,
  PORTFOLIO_LOAD_ROWS,
  filterProjectsByTab,
  portfolioFilterTabs,
  type PortfolioFilterId,
} from '@/lib/project-listing';
import { PortfolioFilterBar } from '@/components/portfolio/PortfolioFilterBar';
import { PortfolioSquareCard } from '@/components/portfolio/PortfolioSquareCard';
import { cn } from '@/lib/utils';

export function PortfolioListingClient() {
  const [activeId, setActiveId] = useState<PortfolioFilterId>('all');
  const [rowCount, setRowCount] = useState(PORTFOLIO_INITIAL_ROWS);

  const activeTab = useMemo(
    () => portfolioFilterTabs.find((t) => t.id === activeId) ?? portfolioFilterTabs[0],
    [activeId],
  );

  const filtered = useMemo(
    () => filterProjectsByTab(sampleProjects, activeTab),
    [activeTab],
  );

  const visibleCap = rowCount * PORTFOLIO_GRID_COLS;
  const visible = filtered.slice(0, visibleCap);
  const canLoadMore = visibleCap < filtered.length;

  const selectTab = useCallback((id: PortfolioFilterId) => {
    setActiveId(id);
    setRowCount(PORTFOLIO_INITIAL_ROWS);
  }, []);

  const loadMore = useCallback(() => {
    setRowCount((r) => r + PORTFOLIO_LOAD_ROWS);
  }, []);

  return (
    <>
      <PortfolioFilterBar activeId={activeId} onSelect={selectTab} />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        

          {visible.length === 0 ? (
            <p className="py-16 text-center text-gray-500">해당 분야의 프로젝트가 없습니다.</p>
          ) : (
            <ul className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
              {visible.map((project) => (
                <li key={project.id}>
                  <PortfolioSquareCard project={project} />
                </li>
              ))}
            </ul>
          )}

          {canLoadMore && (
            <div className="mt-12 flex justify-center">
              <button
                type="button"
                onClick={loadMore}
                className={cn(
                  'rounded-xl border-2 border-primary-600 bg-white px-10 py-3 text-sm font-semibold text-primary-600 transition-colors',
                  'hover:bg-primary-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
                )}
              >
                더보기
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
