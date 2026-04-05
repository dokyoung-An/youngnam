import type { Project } from '@/types';
import {
  businessCategoryTabs,
  type BusinessAccent,
  type BusinessCategoryId,
} from '@/lib/business-content';

export type PortfolioFilterId = 'all' | BusinessCategoryId;

const businessTypesByCategory: Record<BusinessCategoryId, Project['businessType'][]> = {
  civil: ['토목설계'],
  structure: ['구조설계'],
  water: ['상하수도'],
  traffic: ['교통'],
  environment: ['환경영향평가'],
  supervision: ['감리', '안전진단'],
};

export type PortfolioFilterTab = {
  id: PortfolioFilterId;
  labelKo: string;
  labelEn: string;
  businessTypes: Project['businessType'][] | null;
  accent: BusinessAccent | 'all';
};

export const PORTFOLIO_GRID_COLS = 4;

export const PORTFOLIO_INITIAL_ROWS = 2;

/** 더보기 클릭 시 추가되는 행 수 (한 줄 = COLS 개 카드) */
export const PORTFOLIO_LOAD_ROWS = 1;

/** 사업분야 페이지와 동일 라벨·액센트 + 전체 탭 */
export const portfolioFilterTabs: PortfolioFilterTab[] = [
  {
    id: 'all',
    labelKo: '전체',
    labelEn: 'All',
    businessTypes: null,
    accent: 'all',
  },
  ...businessCategoryTabs.map((c) => ({
    id: c.id,
    labelKo: c.labelKo,
    labelEn: c.labelEn,
    businessTypes: businessTypesByCategory[c.id],
    accent: c.accent,
  })),
];

export function filterProjectsByTab(
  projects: Project[],
  tab: PortfolioFilterTab,
): Project[] {
  if (!tab.businessTypes) return [...projects];
  const set = new Set(tab.businessTypes);
  return projects.filter((p) => set.has(p.businessType));
}
