'use client';

import {
  Building2,
  Droplets,
  Grid3x3,
  Layers,
  Route,
  ShieldCheck,
  Trees,
} from 'lucide-react';
import type { BusinessAccent, BusinessCategoryId } from '@/lib/business-content';
import { portfolioFilterTabs, type PortfolioFilterId } from '@/lib/project-listing';
import { cn } from '@/lib/utils';

const iconMap: Record<BusinessCategoryId, typeof Layers> = {
  civil: Layers,
  structure: Building2,
  water: Droplets,
  traffic: Route,
  environment: Trees,
  supervision: ShieldCheck,
};

const accentStyles: Record<
  BusinessAccent,
  { ring: string; iconBg: string; iconFg: string; bar: string }
> = {
  blue: {
    ring: 'ring-primary-500/25',
    iconBg: 'bg-primary-500/15',
    iconFg: 'text-primary-600',
    bar: 'bg-primary-600',
  },
  indigo: {
    ring: 'ring-indigo-500/30',
    iconBg: 'bg-indigo-500/15',
    iconFg: 'text-indigo-600',
    bar: 'bg-indigo-600',
  },
  cyan: {
    ring: 'ring-cyan-500/35',
    iconBg: 'bg-cyan-500/15',
    iconFg: 'text-cyan-600',
    bar: 'bg-cyan-500',
  },
  emerald: {
    ring: 'ring-emerald-500/30',
    iconBg: 'bg-emerald-500/15',
    iconFg: 'text-emerald-600',
    bar: 'bg-emerald-600',
  },
  green: {
    ring: 'ring-green-600/25',
    iconBg: 'bg-green-600/12',
    iconFg: 'text-green-700',
    bar: 'bg-green-600',
  },
  amber: {
    ring: 'ring-amber-500/35',
    iconBg: 'bg-amber-500/15',
    iconFg: 'text-amber-700',
    bar: 'bg-amber-500',
  },
};

const allAccent = {
  ring: 'ring-primary-500/25',
  iconBg: 'bg-primary-500/15',
  iconFg: 'text-primary-600',
  bar: 'bg-primary-600',
};

type Props = {
  activeId: PortfolioFilterId;
  onSelect: (id: PortfolioFilterId) => void;
};

export function PortfolioFilterBar({ activeId, onSelect }: Props) {
  return (
    <nav
      aria-label="사업분야 필터"
      className="sticky top-16 z-[90] border-b border-gray-200/90 bg-white/80 shadow-sm shadow-gray-900/[0.04] backdrop-blur-xl"
    >
      <div className="mx-auto w-full max-w-7xl px-3 sm:px-6 lg:px-8">
        <ul
          className={cn(
            'grid w-full grid-cols-2 gap-2 py-2 sm:grid-cols-3 sm:gap-2 sm:py-3',
            'lg:grid-cols-7 lg:justify-items-stretch',
          )}
        >
          {portfolioFilterTabs.map((tab) => {
            const active = tab.id === activeId;
            const a = tab.accent === 'all' ? allAccent : accentStyles[tab.accent];
            const Icon = tab.id === 'all' ? Grid3x3 : iconMap[tab.id as BusinessCategoryId];

            return (
              <li key={tab.id} className="min-w-0">
                <button
                  type="button"
                  onClick={() => onSelect(tab.id)}
                  className={cn(
                    'group relative flex h-full min-h-[4.5rem] w-full flex-col items-center justify-center gap-1 rounded-xl px-2 py-2.5 text-center transition-all sm:min-h-[5rem] sm:px-3 sm:py-3',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
                    active
                      ? cn('bg-gray-50/90 shadow-sm ring-1', a.ring)
                      : 'hover:bg-gray-50/80',
                  )}
                >
                  <span
                    className={cn(
                      'flex size-9 shrink-0 items-center justify-center rounded-lg transition-colors sm:size-10',
                      active ? a.iconBg : 'bg-gray-100 group-hover:bg-white',
                    )}
                  >
                    <Icon className={cn('size-[18px] sm:size-5', active ? a.iconFg : 'text-gray-500')} />
                  </span>
                  <span className="flex min-w-0 flex-col gap-0.5 px-0.5">
                    <span
                      className={cn(
                        'text-xs font-semibold leading-tight sm:text-[13px] lg:text-sm',
                        active ? 'text-gray-900' : 'text-gray-600 group-hover:text-gray-900',
                      )}
                    >
                      {tab.labelKo}
                    </span>
                    <span
                      className={cn(
                        'line-clamp-1 text-[9px] font-medium uppercase tracking-[0.12em] sm:text-[10px]',
                        active ? 'text-gray-500' : 'text-gray-400 group-hover:text-gray-500',
                      )}
                    >
                      {tab.labelEn}
                    </span>
                  </span>
                  {active && (
                    <span
                      className={cn(
                        'absolute bottom-0 left-2 right-2 h-1 rounded-t-sm sm:left-3 sm:right-3',
                        a.bar,
                      )}
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
