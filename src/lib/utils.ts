import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';
import type { Project } from '@/types';

/**
 * `clsx`로 조건부 클래스를 만들고 `tailwind-merge`로 Tailwind 충돌을 해소합니다.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * 날짜를 `YYYY.MM.DD` 형식으로 포맷합니다.
 * @param locale BCP 47 언어 태그 (기본: ko-KR)
 */
export function formatDate(date: string | Date, locale = 'ko-KR'): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  if (locale === 'ko-KR') {
    return format(d, 'yyyy.MM.dd', { locale: ko });
  }
  return format(d, 'yyyy.MM.dd');
}

/**
 * 정수에 천 단위 콤마를 넣습니다.
 */
export function formatNumber(num: number): string {
  return new Intl.NumberFormat('ko-KR').format(num);
}

/**
 * 금액을 읽기 쉬운 문자열로 만듭니다. `unit`이 원이면 억 단위 축약을 시도합니다.
 */
export function formatCurrency(amount: number, unit = '원'): string {
  if (unit === '원' && amount >= 100000000) {
    const eok = amount / 100000000;
    const rounded = Math.round(eok * 10) / 10;
    return `${rounded}억원`;
  }
  if (unit === '$' && amount >= 1_000_000) {
    return `$${(amount / 1_000_000).toFixed(1)}M`;
  }
  return `${formatNumber(amount)}${unit}`;
}

/**
 * 문자열을 `length`로 자르고 말줄임(`...`)을 붙입니다.
 */
export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return `${text.slice(0, length).trim()}...`;
}

/**
 * URL에 쓸 수 있는 slug를 생성합니다. 한글 등 비 ASCII는 제거되며 공백은 하이픈으로 바뀝니다.
 */
export function slugify(text: string): string {
  return text
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .toLowerCase();
}

/**
 * 프로젝트 상태에 따른 UI 라벨·색상(Tailwind 클래스)을 반환합니다.
 */
export function getProjectStatus(status: Project['status']): {
  label: string;
  color: string;
} {
  switch (status) {
    case 'completed':
      return { label: '완료', color: 'bg-emerald-500/90 text-white' };
    case 'ongoing':
      return { label: '진행중', color: 'bg-blue-500/90 text-white' };
    case 'planned':
      return { label: '예정', color: 'bg-gray-500/90 text-white' };
    default:
      return { label: '', color: 'bg-gray-500/90 text-white' };
  }
}

/**
 * 연속 호출을 `wait` ms 동안 묶어 마지막 호출만 실행합니다.
 */
export function debounce<T extends (...args: never[]) => unknown>(
  func: T,
  wait: number,
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  return (...args: Parameters<T>) => {
    if (timeoutId) clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), wait);
  };
}

/** 카드·링크 등에서 사용할 프로젝트 상세 경로 */
export function projectHref(project: Pick<Project, 'id' | 'title'>): string {
  const slug = slugify(project.title);
  const safe = slug || project.id.toLowerCase();
  return `/projects/${safe}`;
}
