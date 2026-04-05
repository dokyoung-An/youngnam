/** API·화면 공통 — 기획서 NewsPost와 정렬 */
export type NewsTab = 'news' | 'notice';

export type NewsSort = 'latest' | 'oldest' | 'views';

export interface NewsPostDTO {
  id: string;
  category: NewsTab;
  title: string;
  content: string;
  thumbnail?: string | null;
  source?: string | null;
  sourceUrl?: string | null;
  views: number;
  isNotice: boolean;
  isPinned: boolean;
  isNew: boolean;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface NewsListItemDTO extends Pick<
  NewsPostDTO,
  'id' | 'category' | 'title' | 'views' | 'isNotice' | 'publishedAt'
> {
  /** 목록 번호 (내림차순 표기) */
  number: number;
  isNew: boolean;
  isPinned: boolean;
  thumbnail?: string | null;
  source?: string | null;
}

export interface NewsListResponse {
  items: NewsListItemDTO[];
  page: number;
  perPage: number;
  total: number;
  totalPages: number;
  tabCounts: { news: number; notice: number };
}

export interface NewsDetailResponse {
  post: NewsPostDTO;
  prev: { id: string; title: string } | null;
  next: { id: string; title: string } | null;
}
