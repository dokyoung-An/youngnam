import type { News, Project, Technology } from '@/types';

export const mockTechnologies: Technology[] = [
  {
    id: 't1',
    type: 'patent',
    title: '친환경 교량 배수 시스템',
    description: '강우 시 배수 효율을 높이는 구조 특허',
    issuer: '특허청',
    issuedAt: '2023-06-01',
    number: '10-2023-0001234',
    relatedServices: [],
  },
  {
    id: 't2',
    type: 'certification',
    title: 'ISO 9001 품질경영시스템',
    description: '설계·감리 프로세스 국제 표준 인증',
    issuer: 'KQ',
    issuedAt: '2022-01-15',
    relatedServices: [],
  },
  {
    id: 't3',
    type: 'award',
    title: '대한토목학회 기술상',
    description: '도시 교통 인프라 통합 설계 분야',
    issuer: '대한토목학회',
    issuedAt: '2021-11-20',
    relatedServices: [],
  },
  {
    id: 't4',
    type: 'patent',
    title: '지진 대응 교각 보강 공법',
    description: '내진 성능 향상을 위한 보강부재',
    issuer: '특허청',
    issuedAt: '2024-02-10',
    number: '10-2024-0005678',
    relatedServices: [],
  },
];

export const mockNews: News[] = [
  {
    id: 'n1',
    title: '스마트 교통 인프라 확충 방안 발표',
    summary: '국토부, 디지털 교통체계 로드맵을 공개했습니다.',
    source: '국토교통부',
    category: '보도자료',
    publishedAt: '2026-03-15',
    views: 1280,
    isExternal: true,
    isPinned: true,
    url: 'https://www.molit.go.kr',
    thumbnail:
      'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80',
    images: [],
    attachments: [],
  },
  {
    id: 'n2',
    title: '2026년 상반기 안전관리 우수사업장 선정',
    summary: '본사 현장 중 우수 안전관리 사례가 선정되었습니다.',
    source: '영남엔지니어링',
    category: '공지사항',
    publishedAt: '2026-03-02',
    views: 542,
    isExternal: false,
    isPinned: false,
    thumbnail:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
    images: [],
    attachments: [],
  },
  {
    id: 'n3',
    title: '친환경 콘크리트 적용 기술 동향',
    summary: '저탄소 자재와 유지관리 최적화 사례를 정리했습니다.',
    source: '영남엔지니어링',
    category: '기술동향',
    publishedAt: '2026-02-20',
    views: 890,
    isExternal: false,
    isPinned: false,
    thumbnail:
      'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=800&q=80',
    images: [],
    attachments: [],
  },
];

export type MapSpot = {
  id: string;
  city: string;
  position: { top: string; left: string };
     project: Pick<Project, 'title' | 'category' | 'location' | 'description' | 'thumbnail'>;
};

export const mapSpots: MapSpot[] = [
  {
    id: 'seoul',
    city: '서울',
    position: { top: '28%', left: '42%' },
    project: {
      title: '한강 인근 교량 구조설계',
      category: '교량',
      location: {
        address: '서울특별시 영등포구',
        coordinates: { lat: 37.53, lng: 126.93 },
      },
      description: '내진 구조 최적화 및 시공성을 고려한 현수교 설계.',
      thumbnail:
        'https://images.unsplash.com/photo-1513828583688-c52646db42da?w=600&q=80',
    },
  },
  {
    id: 'gyeonggi',
    city: '경기',
    position: { top: '32%', left: '46%' },
    project: {
      title: '성남 대로 확장 공사',
      category: '도로',
      location: {
        address: '경기도 성남시',
        coordinates: { lat: 37.36, lng: 127.1 },
      },
      description: '4↔6차선 확장 및 지하차도 연계 설계.',
      thumbnail:
        'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&q=80',
    },
  },
  {
    id: 'incheon',
    city: '인천',
    position: { top: '30%', left: '38%' },
    project: {
      title: '인천 항만 부지 정비',
      category: '항만',
      location: {
        address: '인천광역시 중구',
        coordinates: { lat: 37.46, lng: 126.63 },
      },
      description: '항만 배후도로 및 배수 시설 통합 설계.',
      thumbnail:
        'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&q=80',
    },
  },
  {
    id: 'daejeon',
    city: '대전',
    position: { top: '42%', left: '44%' },
    project: {
      title: '대전 순환도로 민자 구간',
      category: '도로',
      location: {
        address: '대전광역시',
        coordinates: { lat: 36.35, lng: 127.38 },
      },
      description: '민간투자사업 관리 및 설계 검토 지원.',
      thumbnail:
        'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&q=80',
    },
  },
  {
    id: 'busan',
    city: '부산',
    position: { top: '62%', left: '58%' },
    project: {
      title: '부산 항만 접안 시설 보강',
      category: '항만',
      location: {
        address: '부산광역시 영도구',
        coordinates: { lat: 35.09, lng: 129.04 },
      },
      description: '침식 방지 및 접안장 내구성 향상 공법 적용.',
      thumbnail:
        'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&q=80',
    },
  },
];
