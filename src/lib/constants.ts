import type { CompanyInfo } from '@/types';

export const companyInfo: CompanyInfo = {
  name: '주식회사 영남엔지니어링',
  nameEn: 'YeungNam Engineering Co., Ltd',
  address: '울산광역시 울주군 청량읍 군청로 10, 401호',
  tel: '052-713-8899',
  email: 'yneng2022@naver.com',
  establishedYear: 1995,
  employees: 85,
  ceo: '김승한',
  ceoEn: 'Seunghan Kim',
  coordinates: { lat: 35.5381, lng: 129.3258 },
};

export type Locale = 'ko' | 'en';

export type NavChild = { label: Record<Locale, string>; href: string };

export type NavItem = {
  label: Record<Locale, string>;
  href: string;
  children?: NavChild[];
};

export const mainNav: NavItem[] = [
  {
    label: { ko: '회사소개', en: 'About' },
    href: '/about/overview',
    children: [
      { label: { ko: '회사개요', en: 'Overview' }, href: '/about/overview' },
      { label: { ko: '비전 & 핵심가치', en: 'Vision' }, href: '/about/vision' },
      { label: { ko: '연혁', en: 'History' }, href: '/about/history' },   
      { label: { ko: '인증 & 수상', en: 'Certifications' }, href: '/about/certifications' },
    ],
  },
  {
    label: { ko: '사업분야', en: 'Business' },
    href: '/business',
    children: [
      { label: { ko: '토목설계', en: 'Civil Design' }, href: '/business/civil' },
      { label: { ko: '구조설계', en: 'Structural' }, href: '/business/structure' },
      { label: { ko: '상하수도', en: 'Water' }, href: '/business/water' },
      { label: { ko: '교통 & 도로', en: 'Traffic' }, href: '/business/traffic' },
      { label: { ko: '환경영향평가', en: 'Environment' }, href: '/business/environment' },
      { label: { ko: '감리 & 안전진단', en: 'Supervision' }, href: '/business/supervision' },
    ],
  },
  { label: { ko: '프로젝트', en: 'Projects' }, href: '/projects' },
  { label: { ko: '문의하기', en: 'Inquiry' }, href: '/contact' },
  {
    label: { ko: '공지사항', en: 'Notice' },
    href: '/notice',
    children: [
      { label: { ko: '뉴스 & 보도자료', en: 'News' }, href: '/news' },
      { label: { ko: '자료실', en: 'Downloads' }, href: '/contact/downloads' },
    ],
  },
];
