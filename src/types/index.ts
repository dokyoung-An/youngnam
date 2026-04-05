export interface Project {
  id: string;
  title: string;
  category:
    | '교량'
    | '도로'
    | '터널'
    | '댐'
    | '항만'
    | '철도'
    | '산업단지'
    | '상하수도'
    | '환경'
    | '기타';
  businessType:
    | '토목설계'
    | '구조설계'
    | '상하수도'
    | '교통'
    | '환경영향평가'
    | '감리'
    | '안전진단';
  client: string;
  period: { start: string; end: string };
  location: { address: string; coordinates: { lat: number; lng: number } };
  budget: string;
  description: string;
  features: string[];
  images: string[];
  thumbnail: string;
  status: 'completed' | 'ongoing' | 'planned';
  tags: string[];
}

export interface Service {
  id: string;
  title: string;
  slug: string;
  icon: string;
  description: string;
  features: string[];
  process: { step: number; title: string; description: string }[];
  relatedProjects: string[];
  image: string;
}

export interface Technology {
  id: string;
  type: 'patent' | 'certification' | 'award';
  title: string;
  description: string;
  issuer: string;
  issuedAt: string;
  number?: string;
  image?: string;
  relatedServices: string[];
}

export interface News {
  id: string;
  externalId?: string;
  title: string;
  content?: string;
  summary?: string;
  url?: string;
  source: '국토교통부' | '영남엔지니어링';
  category: '보도자료' | '공지사항' | '기술동향';
  publishedAt: string;
  views: number;
  isExternal: boolean;
  isPinned: boolean;
  thumbnail?: string;
  images: string[];
  attachments: { filename: string; url: string; filesize: number }[];
}

export interface CompanyInfo {
  name: string;
  nameEn: string;
  address: string;
  tel: string;
  email: string;
  establishedYear: number;
  employees: number;
  ceo: string;
  /** 대표 영문명 (서명·필기체 표기용) */
  ceoEn: string;
  coordinates: { lat: number; lng: number };
}
