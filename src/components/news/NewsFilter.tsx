'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import type { News } from '@/types';
import { debounce } from '@/lib/utils';

export type NewsSort = 'date' | 'views';

export interface NewsFilterState {
  source: 'all' | News['source'];
  category: 'all' | News['category'];
  period: '1w' | '1m' | '3m' | '1y' | 'all';
  sort: NewsSort;
  query: string;
}

const defaultState: NewsFilterState = {
  source: 'all',
  category: 'all',
  period: 'all',
  sort: 'date',
  query: '',
};

export interface NewsFilterProps {
  value: NewsFilterState;
  onChange: (next: NewsFilterState) => void;
}

function withinPeriod(dateStr: string, period: NewsFilterState['period']): boolean {
  if (period === 'all') return true;
  const d = new Date(dateStr).getTime();
  const now = Date.now();
  const day = 24 * 60 * 60 * 1000;
  const ranges = { '1w': 7, '1m': 30, '3m': 90, '1y': 365 } as const;
  const days = ranges[period as keyof typeof ranges];
  return now - d <= days * day;
}

export function filterNewsItems(items: News[], f: NewsFilterState): News[] {
  const q = f.query.trim().toLowerCase();
  let list = items.filter((n) => {
    if (f.source !== 'all' && n.source !== f.source) return false;
    if (f.category !== 'all' && n.category !== f.category) return false;
    if (!withinPeriod(n.publishedAt, f.period)) return false;
    if (q) {
      const hay = `${n.title} ${n.summary ?? ''} ${n.content ?? ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  if (f.sort === 'views') {
    list = [...list].sort((a, b) => b.views - a.views);
  } else {
    list = [...list].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  }
  return list;
}

export function NewsFilter({ value, onChange }: NewsFilterProps) {
  const [draftQuery, setDraftQuery] = useState(value.query);

  useEffect(() => {
    setDraftQuery(value.query);
  }, [value.query]);

  const valueRef = useRef(value);
  valueRef.current = value;

  const pushQuery = useMemo(
    () =>
      debounce((q: string) => {
        onChange({ ...valueRef.current, query: q });
      }, 280),
    [onChange],
  );

  const onDraftChange = useCallback(
    (q: string) => {
      setDraftQuery(q);
      pushQuery(q);
    },
    [pushQuery],
  );

  const tabs: { key: NewsFilterState['source']; label: string }[] = [
    { key: 'all', label: '전체' },
    { key: '국토교통부', label: '국토교통부' },
    { key: '영남엔지니어링', label: '영남엔지니어링' },
  ];

  const catTabs: { key: NewsFilterState['category']; label: string }[] = [
    { key: 'all', label: '전체' },
    { key: '보도자료', label: '보도자료' },
    { key: '공지사항', label: '공지사항' },
    { key: '기술동향', label: '기술동향' },
  ];

  return (
    <div className="space-y-6">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-gray-400" />
        <input
          type="search"
          placeholder="제목·내용 검색"
          value={draftQuery}
          onChange={(e) => onDraftChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              onChange({ ...value, query: draftQuery.trim() });
            }
          }}
          className="w-full rounded-xl border border-gray-300 py-3 pl-11 pr-4 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
        />
        <button
          type="button"
          onClick={() => onChange({ ...value, query: draftQuery.trim() })}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg bg-primary-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-primary-500"
        >
          검색
        </button>
      </div>

      <div className="hidden flex-wrap gap-3 md:flex md:items-center">
        <span className="text-xs font-semibold text-gray-500">출처</span>
        <div className="flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => onChange({ ...value, source: t.key })}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                value.source === t.key
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="hidden flex-wrap gap-3 md:flex md:items-center">
        <span className="text-xs font-semibold text-gray-500">카테고리</span>
        <div className="flex flex-wrap gap-2">
          {catTabs.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => onChange({ ...value, category: t.key })}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                value.category === t.key
                  ? 'bg-secondary-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 md:hidden">
        <label className="text-xs text-gray-500">
          출처
          <select
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            value={value.source}
            onChange={(e) =>
              onChange({
                ...value,
                source: e.target.value as NewsFilterState['source'],
              })
            }
          >
            <option value="all">전체</option>
            <option value="국토교통부">국토교통부</option>
            <option value="영남엔지니어링">영남엔지니어링</option>
          </select>
        </label>
        <label className="text-xs text-gray-500">
          카테고리
          <select
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            value={value.category}
            onChange={(e) =>
              onChange({
                ...value,
                category: e.target.value as NewsFilterState['category'],
              })
            }
          >
            <option value="all">전체</option>
            <option value="보도자료">보도자료</option>
            <option value="공지사항">공지사항</option>
            <option value="기술동향">기술동향</option>
          </select>
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-2 text-sm text-gray-600">
          기간
          <select
            className="rounded-lg border border-gray-300 px-2 py-1.5 text-sm"
            value={value.period}
            onChange={(e) =>
              onChange({
                ...value,
                period: e.target.value as NewsFilterState['period'],
              })
            }
          >
            <option value="1w">1주일</option>
            <option value="1m">1개월</option>
            <option value="3m">3개월</option>
            <option value="1y">1년</option>
            <option value="all">전체</option>
          </select>
        </label>
        <label className="flex items-center gap-2 text-sm text-gray-600">
          정렬
          <select
            className="rounded-lg border border-gray-300 px-2 py-1.5 text-sm"
            value={value.sort}
            onChange={(e) =>
              onChange({
                ...value,
                sort: e.target.value as NewsSort,
              })
            }
          >
            <option value="date">최신순</option>
            <option value="views">조회수순</option>
          </select>
        </label>
      </div>
    </div>
  );
}

export function useNewsFilterState(initial: NewsFilterState = defaultState) {
  return useState<NewsFilterState>(initial);
}
