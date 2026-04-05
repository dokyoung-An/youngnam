'use client';

import { useMemo, useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import type { Project } from '@/types';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';

const BUSINESS = [
  '토목설계',
  '구조설계',
  '상하수도',
  '교통',
  '환경영향평가',
  '감리',
  '안전진단',
] as const;

const CATEGORIES = [
  '교량',
  '도로',
  '터널',
  '댐',
  '항만',
  '철도',
  '산업단지',
  '상하수도',
  '환경',
  '기타',
] as const;

const REGIONS = ['서울', '경기', '인천', '부산', '대전', '대구', '광주', '울산', '세종', '강원', '충북', '충남', '전북', '전남', '경북', '경남', '제주'];

const YEARS = ['2024', '2023', '2022', '2021', '2020'];

export type ProjectSort = 'new' | 'old' | 'name';

export interface ProjectFilterState {
  business: string;
  category: string;
  region: string;
  status: 'all' | Project['status'];
  year: string;
  sort: ProjectSort;
}

const defaultState: ProjectFilterState = {
  business: '',
  category: '',
  region: '',
  status: 'all',
  year: '',
  sort: 'new',
};

export function filterAndSortProjects(
  projects: Project[],
  value: ProjectFilterState,
): Project[] {
  const filtered = projects.filter((p) => {
    if (value.business && p.businessType !== value.business) return false;
    if (value.category && p.category !== value.category) return false;
    if (value.region && !p.location.address.includes(value.region)) return false;
    if (value.status !== 'all' && p.status !== value.status) return false;
    if (value.year) {
      const y = value.year;
      if (!p.period.start.startsWith(y) && !p.period.end.startsWith(y)) return false;
    }
    return true;
  });
  const list = [...filtered];
  if (value.sort === 'name') {
    list.sort((a, b) => a.title.localeCompare(b.title, 'ko'));
  } else if (value.sort === 'new') {
    list.sort((a, b) => b.period.start.localeCompare(a.period.start));
  } else {
    list.sort((a, b) => a.period.start.localeCompare(b.period.start));
  }
  return list;
}

export interface ProjectFilterProps {
  projects: Project[];
  value: ProjectFilterState;
  onChange: (next: ProjectFilterState) => void;
}

export function ProjectFilter({ projects, value, onChange }: ProjectFilterProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const sorted = useMemo(
    () => filterAndSortProjects(projects, value),
    [projects, value],
  );

  const tags = useMemo(() => {
    const t: { key: keyof ProjectFilterState; label: string }[] = [];
    if (value.business) t.push({ key: 'business', label: value.business });
    if (value.category) t.push({ key: 'category', label: value.category });
    if (value.region) t.push({ key: 'region', label: value.region });
    if (value.status !== 'all') {
      const statusLabels: Record<Project['status'], string> = {
        completed: '완료',
        ongoing: '진행중',
        planned: '예정',
      };
      t.push({ key: 'status', label: statusLabels[value.status as Project['status']] });
    }
    if (value.year) t.push({ key: 'year', label: `${value.year}년` });
    return t;
  }, [value]);

  const resetAll = () => onChange({ ...defaultState });

  const removeTag = (key: keyof ProjectFilterState) => {
    if (key === 'status') onChange({ ...value, status: 'all' });
    else if (key === 'business') onChange({ ...value, business: '' });
    else if (key === 'category') onChange({ ...value, category: '' });
    else if (key === 'region') onChange({ ...value, region: '' });
    else if (key === 'year') onChange({ ...value, year: '' });
  };

  const desktopSelect = (
    label: string,
    field: keyof ProjectFilterState,
    options: { value: string; label: string }[],
    emptyLabel = true,
  ) => (
    <label className="flex min-w-[140px] flex-col gap-1 text-xs text-gray-500">
      {label}
      <select
        className="rounded-lg border border-gray-300 bg-white px-2 py-2 text-sm text-gray-900"
        value={String(value[field] ?? '')}
        onChange={(e) =>
          onChange({
            ...value,
            [field]: e.target.value,
          } as ProjectFilterState)
        }
      >
        {emptyLabel && <option value="">전체</option>}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="hidden flex-wrap gap-3 lg:flex">
          {desktopSelect(
            '사업분야',
            'business',
            BUSINESS.map((b) => ({ value: b, label: b })),
          )}
          {desktopSelect(
            '카테고리',
            'category',
            CATEGORIES.map((c) => ({ value: c, label: c })),
          )}
          {desktopSelect(
            '지역',
            'region',
            REGIONS.map((r) => ({ value: r, label: r })),
          )}
          {desktopSelect(
            '상태',
            'status',
            [
              { value: 'all', label: '전체' },
              { value: 'completed', label: '완료' },
              { value: 'ongoing', label: '진행중' },
              { value: 'planned', label: '예정' },
            ],
            false,
          )}
          {desktopSelect(
            '연도',
            'year',
            YEARS.map((y) => ({ value: y, label: `${y}년` })),
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm lg:hidden"
            onClick={() => setMobileOpen(true)}
          >
            <SlidersHorizontal className="size-4" />
            필터
          </button>
          <label className="flex flex-col gap-1 text-xs text-gray-500">
            정렬
            <select
              className="rounded-lg border border-gray-300 bg-white px-2 py-2 text-sm"
              value={value.sort}
              onChange={(e) =>
                onChange({ ...value, sort: e.target.value as ProjectSort })
              }
            >
              <option value="new">최신순</option>
              <option value="old">오래된순</option>
              <option value="name">이름순</option>
            </select>
          </label>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-medium text-gray-800">
          총 {sorted.length}개 프로젝트
        </span>
        {tags.length > 0 && (
          <>
            <span className="text-gray-300">|</span>
            <div className="flex flex-wrap gap-2">
              {tags.map((t) => (
                <button
                  key={`${t.key}-${t.label}`}
                  type="button"
                  onClick={() => removeTag(t.key)}
                  className="inline-flex items-center gap-1 rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-800"
                >
                  {t.label}
                  <X className="size-3" />
                </button>
              ))}
            </div>
            <Button type="button" variant="ghost" size="sm" onClick={resetAll}>
              전체 초기화
            </Button>
          </>
        )}
      </div>

      <Modal
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        title="필터"
        size="lg"
      >
        <div className="grid grid-cols-1 gap-4">
          {desktopSelect(
            '사업분야',
            'business',
            BUSINESS.map((b) => ({ value: b, label: b })),
          )}
          {desktopSelect(
            '카테고리',
            'category',
            CATEGORIES.map((c) => ({ value: c, label: c })),
          )}
          {desktopSelect(
            '지역',
            'region',
            REGIONS.map((r) => ({ value: r, label: r })),
          )}
          {desktopSelect(
            '상태',
            'status',
            [
              { value: 'all', label: '전체' },
              { value: 'completed', label: '완료' },
              { value: 'ongoing', label: '진행중' },
              { value: 'planned', label: '예정' },
            ],
            false,
          )}
          {desktopSelect(
            '연도',
            'year',
            YEARS.map((y) => ({ value: y, label: `${y}년` })),
          )}
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <Button variant="outline" onClick={resetAll}>
            초기화
          </Button>
          <Button onClick={() => setMobileOpen(false)}>적용</Button>
        </div>
      </Modal>
    </div>
  );
}

export function useProjectFilter(projects: Project[]) {
  const [state, setState] = useState<ProjectFilterState>(defaultState);

  const result = useMemo(() => {
    const list = filterAndSortProjects(projects, state);
    return { filtered: list, count: list.length };
  }, [projects, state]);

  return { state, setState, ...result };
}
