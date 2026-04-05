/** 비전 페이지 — 핵심가치 (아이콘은 컴포넌트에서 매핑) */
export const coreValuesData: {
  key: string;
  title: string;
  subtitle: string;
  description: string;
}[] = [
  {
    key: 'expertise',
    title: '전문성',
    subtitle: 'Expertise',
    description:
      '30년간 축적된 기술력과 노하우로 최고 수준의 엔지니어링 솔루션을 제공합니다.',
  },
  {
    key: 'innovation',
    title: '혁신',
    subtitle: 'Innovation',
    description:
      '끊임없는 기술 개발과 창의적 사고로 업계를 선도하는 혁신을 이끌어갑니다.',
  },
  {
    key: 'trust',
    title: '신뢰',
    subtitle: 'Trust',
    description:
      '고객과의 약속을 최우선으로 하며, 투명하고 윤리적인 경영을 실천합니다.',
  },
  {
    key: 'sustainability',
    title: '지속가능성',
    subtitle: 'Sustainability',
    description:
      '환경을 생각하는 친환경 설계와 지속가능한 발전을 추구합니다.',
  },
];

/** 2030 목표 인포그래픽 */
export const goals2030 = [
  {
    id: 'g1',
    metric: 'TOP 5%',
    label: '토목 설계 경쟁력',
    detail: '국내 선도·해외 실적 확대',
  },
  {
    id: 'g2',
    metric: '3x',
    label: 'R&D 투자',
    detail: 'BIM·디지털 트윈 역량 강화',
  },
  {
    id: 'g3',
    metric: 'ESG A등급',
    label: '지속가능 경영',
    detail: '친환경·탄소저감 설계 표준화',
  },
  {
    id: 'g4',
    metric: '10+',
    label: '글로벌 파트너',
    detail: '해외 공동 프로젝트·기술 제휴',
  },
];

export const historyTimeline: { year: number; events: string[] }[] = [
  {
    year: 2024,
    events: [
      '누적 수주 실적 확대 및 주요 SOC 프로젝트 수주',
      '품질·안전 경영체계 고도화',
      '디지털 설계 프로세스 전면 도입 추진',
    ],
  },
  {
    year: 2020,
    events: [
      '정부·공공기관 표창 및 기술상 수상',
      '신용등급 및 재무 건전성 강화',
      '조직·인력 역량 확충',
    ],
  },
  {
    year: 2015,
    events: ['설립 20주년', '누적 프로젝트 100건 돌파', '해외 실적 다각화'],
  },
  {
    year: 2010,
    events: [
      '기술연구 기능 강화',
      '엔지니어링·용역 면허·등록 범위 확대',
      '환경·교통 분야 역량 집중',
    ],
  },
  {
    year: 2000,
    events: ['해외 프로젝트 진출', 'ISO 등 품질경영 인증', '건설엔지니어링 실적 확대'],
  },
  {
    year: 1995,
    events: ['(주)영남엔지니어링 설립', '토목 엔지니어링 사업 개시', '엔지니어링사업자 등록'],
  },
];

export type AwardTab = '대통령' | '국무총리' | '장관';

export type AwardItem = {
  id: string;
  title: string;
  date: string;
  description: string;
  image: string;
};

/** 수상 썸네일: Unsplash 일부 photo id 가 제거되면 404 → 최적화 단계에서 실패. 시드 기반 고정 URL로 안정화 (실서비스는 `/public` 자산으로 교체 권장) */
const awardImage = (seed: string) => `https://picsum.photos/seed/${seed}/960/640`;

export const awardsByTab: Record<AwardTab, AwardItem[]> = {
  대통령: [
    {
      id: 'p1',
      title: '대통령 표창',
      date: '2022. 11',
      description:
        '국가 인프라 발전 및 토목 엔지니어링 분야 공로를 인정받아 수훈했습니다.',
      image: awardImage('yeungnam-award-prez1'),
    },
    {
      id: 'p2',
      title: '산업포장',
      date: '2019. 03',
      description: '기술 혁신과 지역 경제 기여에 따른 정부 포상입니다.',
      image: awardImage('yeungnam-award-prez2'),
    },
  ],
  국무총리: [
    {
      id: 'pm1',
      title: '국무총리 표창',
      date: '2021. 06',
      description: '공공 SOC 설계 품질 향상 및 안전관리 우수 사례를 인정받았습니다.',
      image: awardImage('yeungnam-award-pm'),
    },
  ],
  장관: [
    {
      id: 'm1',
      title: '국토교통부 장관상',
      date: '2023. 09',
      description: '스마트 인프라·교통 설계 분야 우수 성과로 표창을 수상했습니다.',
      image: awardImage('yeungnam-award-min1'),
    },
    {
      id: 'm2',
      title: '환경부 장관 표창',
      date: '2018. 12',
      description: '환경영향평가 및 친환경 설계 공로에 대한 포상입니다.',
      image: awardImage('yeungnam-award-min2'),
    },
  ],
};

export type CertificationItem = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  image: string;
};

export const certificationsGrid: CertificationItem[] = [
  {
    id: 'iso9001',
    title: 'ISO 9001',
    issuer: '국제표준화기구',
    date: '갱신 유지',
    description: '품질경영시스템 국제 인증. 설계·용역 전 과정의 품질 보증 체계를 운영합니다.',
    image:
      'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=900&q=80',
  },
  {
    id: 'iso14001',
    title: 'ISO 14001',
    issuer: '국제표준화기구',
    date: '갱신 유지',
    description: '환경경영시스템 인증. 친환경 설계 및 사업 환경 영향 최소화에 힘씁니다.',
    image:
      'https://images.unsplash.com/photo-1473341304170-971dccb5a1e7?w=900&q=80',
  },
  {
    id: 'iso45001',
    title: 'ISO 45001',
    issuer: '국제표준화기구',
    date: '갱신 유지',
    description: '안전보건경영시스템으로 현장 안전 문화와 리스크 관리를 강화합니다.',
    image:
      'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=900&q=80',
  },
  {
    id: 'en',
    title: '엔지니어링사업자',
    issuer: '국토교통부',
    date: '등록',
    description: '건설엔지니어링·용역업 등 법정 등록을 완료하여 적법한 사업을 수행합니다.',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&q=80',
  },
  {
    id: 'eia',
    title: '환경영향평가업',
    issuer: '환경부',
    date: '등록',
    description: '환경영향평가법에 따른 평가 업무 자격을 보유하고 있습니다.',
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900&q=80',
  },
  {
    id: 'tech',
    title: '건설기술용역업',
    issuer: '국토교통부',
    date: '등록',
    description: '건설기술 진흥법에 따른 용역업 등록으로 다양한 기술용역을 제공합니다.',
    image:
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=900&q=80',
  },
  {
    id: 'gmp',
    title: '건설사업관리(CM)',
    issuer: '국토교통부',
    date: '등록',
    description: '발주처를 대신한 품질·공정·안전 관리 역량을 갖추고 있습니다.',
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&q=80',
  },
  {
    id: 'safe',
    title: '안전진단 기관',
    issuer: '관련 법령',
    date: '유지',
    description: '구조물·시설물 안전진단 분야 전문 인력과 실적을 보유합니다.',
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=900&q=80',
  },
];
