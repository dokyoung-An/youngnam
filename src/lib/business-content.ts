import type { Project } from '@/types';

export type BusinessCategoryId =
  | 'civil'
  | 'structure'
  | 'water'
  | 'traffic'
  | 'environment'
  | 'supervision';

export type BusinessAccent = 'blue' | 'indigo' | 'cyan' | 'emerald' | 'green' | 'amber';

export interface BusinessCategoryTab {
  id: BusinessCategoryId;
  labelKo: string;
  labelEn: string;
  href: string;
  accent: BusinessAccent;
}

/** 탭 순서 · 아이콘은 CategoryTabs에서 id 기준으로 매핑 */
export const businessCategoryTabs: BusinessCategoryTab[] = [
  {
    id: 'civil',
    labelKo: '토목설계',
    labelEn: 'Civil Design',
    href: '/business/civil',
    accent: 'blue',
  },
  {
    id: 'structure',
    labelKo: '구조설계',
    labelEn: 'Structural',
    href: '/business/structure',
    accent: 'indigo',
  },
  {
    id: 'water',
    labelKo: '상하수도',
    labelEn: 'Water',
    href: '/business/water',
    accent: 'cyan',
  },
  {
    id: 'traffic',
    labelKo: '교통 · 도로',
    labelEn: 'Traffic',
    href: '/business/traffic',
    accent: 'emerald',
  },
  {
    id: 'environment',
    labelKo: '환경영향평가',
    labelEn: 'Environment',
    href: '/business/environment',
    accent: 'green',
  },
  {
    id: 'supervision',
    labelKo: '감리 · 안전진단',
    labelEn: 'Supervision',
    href: '/business/supervision',
    accent: 'amber',
  },
];

const pic = (seed: string, w = 1200, h = 800) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

export interface BusinessPageData {
  id: BusinessCategoryId;
  title: string;
  subtitle: string;
  accent: BusinessAccent;
  image: string;
  imageHint: string;
  description: string[];
  features: string[];
  /** 대표 프로젝트 필터 (sampleProjects.businessType) */
  projectBusinessTypes: Project['businessType'][];
  /** businessType 일치 항목이 없을 때 사용 (샘플 데이터 보강 전까지) */
  fallbackCategories?: Project['category'][];
}

export const businessPageData: Record<BusinessCategoryId, BusinessPageData> = {
  civil: {
    id: 'civil',
    title: '토목설계',
    subtitle: 'Civil Design',
    accent: 'blue',
    image: pic('yn-biz-civil'),
    imageHint: '도로 · 교량 · 터널 토목 설계',
    description: [
      '영남엔지니어링은 도로, 교량, 터널, 댐 등 사회기반시설의 토목설계 전문기업입니다.',
      '30년간 축적된 노하우와 최신 기술을 바탕으로 안전하고 효율적인 설계를 제공하며, BIM 기반 3D 설계 시스템을 통해 최적의 솔루션을 도출합니다.',
      '국내는 물론 다양한 지역에서 성공적으로 프로젝트를 수행하며, 대한민국 인프라 발전에 기여하고 있습니다.',
    ],
    features: [
      '도로 및 고속도로 설계',
      '교량 설계 및 해석',
      '터널 설계',
      '댐 및 저수지',
      'BIM 기반 설계',
      '3D 시뮬레이션',
    ],
    projectBusinessTypes: ['토목설계'],
  },
  structure: {
    id: 'structure',
    title: '구조설계',
    subtitle: 'Structural Design',
    accent: 'indigo',
    image: pic('yn-biz-structure'),
    imageHint: '교량 · 건축 구조 해석',
    description: [
      '교량, 터널, 건축물 등 다양한 구조물의 안전성과 내구성을 확보하는 구조설계 전문기업입니다.',
      '최첨단 구조해석 프로그램과 풍부한 경험을 바탕으로 내진설계, 풍하중 해석, 시공성 검토 등을 수행합니다.',
      '특수교량, 대형 구조물 등 난이도 높은 프로젝트에서 검증된 기술력을 보유하고 있습니다.',
    ],
    features: [
      '교량 구조설계',
      '건축 구조설계',
      '내진 설계',
      '풍하중 해석',
      '구조 안전 진단',
      'PSC 구조 설계',
    ],
    projectBusinessTypes: ['구조설계'],
  },
  water: {
    id: 'water',
    title: '상하수도',
    subtitle: 'Water Supply & Sewerage',
    accent: 'cyan',
    image: pic('yn-biz-water'),
    imageHint: '상수도 · 하수 처리 인프라',
    description: [
      '상수도, 하수도, 정수장, 하수처리장 등 물 인프라 전반에 걸친 종합 솔루션을 제공합니다.',
      '깨끗한 용수 공급과 효율적인 하수처리를 통해 생활환경 개선에 기여하며, 친환경 고도처리 공법을 적용합니다.',
      '국내 상하수도 분야의 전문 역량을 바탕으로 지속 가능한 물 순환 인프라를 설계합니다.',
    ],
    features: [
      '상수도 계획 및 설계',
      '하수도 정비 계획',
      '정수장 설계',
      '하수처리장 설계',
      '관로 설계',
      '펌프장 설계',
    ],
    projectBusinessTypes: ['상하수도'],
  },
  traffic: {
    id: 'traffic',
    title: '교통 · 도로',
    subtitle: 'Transportation & Road',
    accent: 'emerald',
    image: pic('yn-biz-traffic'),
    imageHint: '교통 계획 · 도로 설계',
    description: [
      '교통계획, 교통영향평가, 도로설계 등 교통 인프라 전반의 전문 서비스를 제공합니다.',
      '교통 시뮬레이션과 데이터 기반 분석을 활용하여 안전하고 효율적인 도로망을 설계합니다.',
      '지능형 교통시스템(ITS)과 스마트 모빌리티 관점의 설계로 미래형 교통 인프라를 구현합니다.',
    ],
    features: [
      '종합교통계획',
      '교통영향평가',
      '도로 설계',
      '교차로 설계',
      'ITS 설계',
      '교통안전 진단',
    ],
    projectBusinessTypes: ['교통'],
    fallbackCategories: ['도로'],
  },
  environment: {
    id: 'environment',
    title: '환경영향평가',
    subtitle: 'Environmental Impact Assessment',
    accent: 'green',
    image: pic('yn-biz-env'),
    imageHint: '환경 평가 · 사전검토',
    description: [
      '개발사업이 환경에 미치는 영향을 사전에 예측·평가하여 환경친화적인 개발을 유도합니다.',
      '대기질, 수질, 소음진동, 생태계 등 다양한 분야의 전문가가 체계적인 평가를 수행하며, 최적의 저감방안을 제시합니다.',
      '정확하고 신뢰할 수 있는 평가 서비스로 발주처와 이해관계자 모두가 납득할 수 있는 결과를 제공합니다.',
    ],
    features: [
      '환경영향평가',
      '사전환경성 검토',
      '소규모 환경영향평가',
      '생태계 영향 조사',
      '대기질 평가',
      '수질 영향 평가',
    ],
    projectBusinessTypes: ['환경영향평가'],
  },
  supervision: {
    id: 'supervision',
    title: '감리 · 안전진단',
    subtitle: 'Supervision & Safety Inspection',
    accent: 'amber',
    image: pic('yn-biz-super'),
    imageHint: '감리 · 시설물 안전',
    description: [
      '건설공사 감리와 시설물 안전진단을 통해 시설의 품질과 안전을 확보하는 전문 서비스를 제공합니다.',
      '풍부한 현장 경험과 전문 인력을 바탕으로 공사의 품질관리와 안전관리를 체계적으로 수행합니다.',
      '교량, 터널, 댐 등 주요 시설물의 정밀안전진단 및 성능평가 업무를 수행합니다.',
    ],
    features: [
      '건설사업관리(CM)',
      '건설감리',
      '안전진단',
      '정밀안전진단',
      '유지관리',
      '성능평가',
    ],
    projectBusinessTypes: ['감리', '안전진단'],
  },
};

/** 사업소개 Hero 배경 (메인 히어로와 동일 photo-1541888946425 사용 안 함) */
export const businessHeroBackgroundPreferred =
  'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1920&q=85';
export const businessHeroBackgroundFallback =
  'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1920&q=85';
