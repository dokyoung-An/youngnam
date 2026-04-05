# 영남엔지니어링 사업분야 페이지 기획서

## 📋 도화엔지니어링 벤치마킹 분석

### 페이지 구조
```
/business (메인 페이지)
  ├─ 공통 Hero (동일한 구성)
  ├─ 카테고리 탭 (물, 도시, 교통, 에너지)
  └─ 각 카테고리별
      ├─ 서브 카테고리 탭 (상수도, 하수도 등)
      ├─ 이미지 + 서비스 소개
      └─ 대표 프로젝트
```

### 핵심 요소
1. **공통 Hero 섹션** - 모든 사업분야 페이지 공유
2. **카테고리 탭 네비게이션** - 물/도시/교통/에너지
3. **서브 카테고리 탭** - 각 카테고리 안에서 세부 분야
4. **2열 레이아웃** - 이미지 | 서비스 소개
5. **대표 프로젝트 섹션** - 하단에 관련 프로젝트 표시

---

## 🎯 영남엔지니어링 사업분야 구조

### URL 구조

```
/business                    # 메인 (공통 Hero + 첫 번째 분야)
/business/civil             # 토목설계
/business/structure         # 구조설계
/business/water             # 상하수도
/business/traffic           # 교통 & 도로
/business/environment       # 환경영향평가
/business/supervision       # 감리 & 안전진단
```

### 6개 사업분야

```typescript
const businessCategories = [
  {
    id: 'civil',
    label: { ko: '토목설계', en: 'Civil Design' },
    href: '/business/civil',
    icon: Layers,
    color: 'blue'
  },
  {
    id: 'structure',
    label: { ko: '구조설계', en: 'Structural' },
    href: '/business/structure',
    icon: Building2,
    color: 'indigo'
  },
  {
    id: 'water',
    label: { ko: '상하수도', en: 'Water' },
    href: '/business/water',
    icon: Droplets,
    color: 'cyan'
  },
  {
    id: 'traffic',
    label: { ko: '교통 & 도로', en: 'Traffic' },
    href: '/business/traffic',
    icon: Route,
    color: 'emerald'
  },
  {
    id: 'environment',
    label: { ko: '환경영향평가', en: 'Environment' },
    href: '/business/environment',
    icon: Trees,
    color: 'green'
  },
  {
    id: 'supervision',
    label: { ko: '감리 & 안전진단', en: 'Supervision' },
    href: '/business/supervision',
    icon: ShieldCheck,
    color: 'amber'
  }
]
```

---

## 📄 페이지 레이아웃

### 공통 구조 (모든 사업분야 페이지)

```
┌─────────────────────────────────────────────┐
│ HERO SECTION (공통)                          │
│ "사업소개" 타이틀                            │
│ + 배경 이미지/동영상                         │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│ CATEGORY TABS (고정 네비게이션)              │
│                                              │
│ [토목설계] [구조설계] [상하수도]            │
│ [교통&도로] [환경평가] [감리진단]            │
│                                              │
│ ← 클릭 시 해당 /business/{category}로 이동  │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│ SERVICE INTRO                                │
│                                              │
│ [좌: 대표 이미지]  [우: 서비스 소개]        │
│                                              │
│ - 타이틀                                     │
│ - 서브타이틀 (영문)                          │
│ - 상세 설명 (2-3 문단)                       │
│ - "더보기" 버튼                              │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│ REPRESENTATIVE PROJECTS                      │
│                                              │
│ 대표 프로젝트 (4-6개 그리드)                 │
│                                              │
│ [프로젝트 1] [프로젝트 2] [프로젝트 3]      │
│                                              │
│ "전체 프로젝트 보기" 버튼                    │
└─────────────────────────────────────────────┘
```

---

## 🎨 상세 디자인 가이드

### 1. Hero Section (공통)

```tsx
<section className="relative h-[60vh] overflow-hidden">
  {/* 배경 이미지 */}
  <div className="absolute inset-0">
    <Image
      src="/images/business/hero-bg.jpg"
      alt="사업소개"
      fill
      className="object-cover"
    />
    <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
  </div>
  
  {/* 콘텐츠 */}
  <div className="relative h-full flex items-center">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-white max-w-2xl"
      >
        <p className="text-sm tracking-widest mb-4 opacity-90">
          BUSINESS
        </p>
        <h1 className="text-5xl font-bold mb-6">
          사업소개
        </h1>
        <p className="text-xl opacity-90">
          토목 엔지니어링 전 분야를 아우르는 전문성으로<br/>
          대한민국 인프라 발전을 선도합니다
        </p>
      </motion.div>
    </div>
  </div>
  
  {/* 스크롤 인디케이터 */}
  <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
    <motion.div
      animate={{ y: [0, 10, 0] }}
      transition={{ repeat: Infinity, duration: 1.5 }}
    >
      <ChevronDown className="w-8 h-8 text-white" />
    </motion.div>
  </div>
</section>
```

**필요 에셋:**
- `/images/business/hero-bg.jpg` - 프로젝트 현장 이미지

---

### 2. Category Tabs

```tsx
<section className="sticky top-0 z-40 bg-white border-b border-gray-200">
  <div className="container mx-auto px-4">
    <nav className="flex overflow-x-auto">
      {businessCategories.map((category) => (
        <Link
          key={category.id}
          href={category.href}
          className={`
            flex-shrink-0 px-6 py-4 font-medium transition-colors
            border-b-2 whitespace-nowrap
            ${activeCategory === category.id
              ? `border-primary-500 text-primary-600`
              : `border-transparent text-gray-600 hover:text-gray-900`
            }
          `}
        >
          <div className="flex items-center gap-2">
            <category.icon className="w-5 h-5" />
            <span>{category.label.ko}</span>
            <span className="text-sm text-gray-400">
              {category.label.en}
            </span>
          </div>
        </Link>
      ))}
    </nav>
  </div>
</section>
```

**스타일:**
- Sticky 네비게이션 (스크롤 시 상단 고정)
- 현재 활성 탭 하이라이트
- 모바일: 가로 스크롤 가능

---

### 3. Service Introduction Section

```tsx
<section className="py-24 bg-white">
  <div className="container mx-auto px-4">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      {/* 이미지 */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        className="relative"
      >
        <div className="aspect-[4/3] relative rounded-2xl overflow-hidden">
          <Image
            src={serviceData.image}
            alt={serviceData.title}
            fill
            className="object-cover"
          />
        </div>
        
        {/* 장식 요소 */}
        <div className={`
          absolute -bottom-6 -right-6 w-32 h-32 
          bg-${serviceData.color}-500 rounded-2xl -z-10 opacity-20
        `} />
      </motion.div>
      
      {/* 텍스트 */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
      >
        {/* 타이틀 */}
        <div className="mb-6">
          <h2 className="text-4xl font-bold mb-2">
            {serviceData.title}
          </h2>
          <p className="text-xl text-gray-500">
            {serviceData.subtitle}
          </p>
        </div>
        
        {/* 설명 */}
        <div className="space-y-4 text-gray-700 leading-relaxed">
          {serviceData.description.map((para, index) => (
            <p key={index}>{para}</p>
          ))}
        </div>
        
        {/* 더보기 버튼 */}
        <button className="mt-8 btn-primary group">
          더 알아보기
          <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
        </button>
      </motion.div>
    </div>
  </div>
</section>
```

---

### 4. Representative Projects Section

```tsx
<section className="py-24 bg-gray-50">
  <div className="container mx-auto px-4">
    {/* 섹션 헤더 */}
    <div className="text-center mb-16">
      <h2 className="text-3xl font-bold mb-4">
        대표 프로젝트
      </h2>
      <p className="text-gray-600">
        {serviceData.title} 분야의 우수한 프로젝트 사례
      </p>
    </div>
    
    {/* 프로젝트 그리드 */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
      {relatedProjects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
    
    {/* 전체 보기 버튼 */}
    <div className="text-center">
      <Link 
        href={`/portfolio?category=${category}`}
        className="btn-outline"
      >
        전체 프로젝트 보기
      </Link>
    </div>
  </div>
</section>
```

---

## 📝 각 사업분야별 상세 내용

### 1️⃣ 토목설계 (/business/civil)

**서비스 소개:**
```typescript
{
  id: 'civil',
  title: '토목설계',
  subtitle: 'Civil Design',
  color: 'blue',
  image: '/images/business/civil-main.jpg',
  description: [
    '영남엔지니어링은 도로, 교량, 터널, 댐 등 사회기반시설의 토목설계 전문기업입니다.',
    '30년간 축적된 노하우와 최신 기술을 바탕으로 안전하고 효율적인 설계를 제공하며, BIM 기반 3D 설계 시스템을 통해 최적의 솔루션을 도출합니다.',
    '국내는 물론 해외 76개국에서 성공적으로 프로젝트를 수행하며, 대한민국 인프라 발전에 기여하고 있습니다.'
  ],
  features: [
    '도로 및 고속도로 설계',
    '교량 설계 및 해석',
    '터널 설계',
    '댐 및 저수지',
    'BIM 기반 설계',
    '3D 시뮬레이션'
  ]
}
```

**대표 프로젝트:**
- 성남 대왕판교로 확장공사
- 경기 남부 순환도로
- 평택 산업단지 조성

---

### 2️⃣ 구조설계 (/business/structure)

**서비스 소개:**
```typescript
{
  id: 'structure',
  title: '구조설계',
  subtitle: 'Structural Design',
  color: 'indigo',
  image: '/images/business/structure-main.jpg',
  description: [
    '교량, 터널, 건축물 등 다양한 구조물의 안전성과 내구성을 확보하는 구조설계 전문기업입니다.',
    '최첨단 구조해석 프로그램과 풍부한 경험을 바탕으로 내진설계, 풍하중 해석, 시공성 검토 등을 수행합니다.',
    '특수교량, 초고층 건물, 해상구조물 등 난이도 높은 프로젝트에서 검증된 기술력을 보유하고 있습니다.'
  ],
  features: [
    '교량 구조설계',
    '건축 구조설계',
    '내진 설계',
    '풍하중 해석',
    '구조 안전 진단',
    'PSC 구조 설계'
  ]
}
```

**대표 프로젝트:**
- 한강 OO대교 현수교
- 대전 도시철도 정거장
- 부산 해상 케이블교

---

### 3️⃣ 상하수도 (/business/water)

**서비스 소개:**
```typescript
{
  id: 'water',
  title: '상하수도',
  subtitle: 'Water Supply & Sewerage',
  color: 'cyan',
  image: '/images/business/water-main.jpg',
  description: [
    '상수도, 하수도, 정수장, 하수처리장 등 물 인프라 전반에 걸친 종합 솔루션을 제공합니다.',
    '깨끗한 용수 공급과 효율적인 하수처리를 통해 국민의 생활환경 개선에 기여하며, 친환경 고도처리 공법을 적용합니다.',
    '국내 상하수도 분야의 선두주자로서 해외 프로젝트에도 적극 참여하고 있습니다.'
  ],
  features: [
    '상수도 계획 및 설계',
    '하수도 정비 계획',
    '정수장 설계',
    '하수처리장 설계',
    '관로 설계',
    '펌프장 설계'
  ]
}
```

**대표 프로젝트:**
- 인천 하수처리장 증설
- 수원 재개발지구 상하수도
- 광역상수도 시설

---

### 4️⃣ 교통 & 도로 (/business/traffic)

**서비스 소개:**
```typescript
{
  id: 'traffic',
  title: '교통 & 도로',
  subtitle: 'Transportation & Road',
  color: 'emerald',
  image: '/images/business/traffic-main.jpg',
  description: [
    '교통계획, 교통영향평가, 도로설계 등 교통 인프라 전반의 전문 서비스를 제공합니다.',
    '첨단 교통 시뮬레이션 기술을 활용하여 최적의 교통체계를 수립하고, 안전하고 효율적인 도로망을 설계합니다.',
    '지능형 교통시스템(ITS)과 스마트 모빌리티 솔루션으로 미래형 교통 인프라를 구현합니다.'
  ],
  features: [
    '종합교통계획',
    '교통영향평가',
    '도로 설계',
    '교차로 설계',
    'ITS 설계',
    '교통안전 진단'
  ]
}
```

**대표 프로젝트:**
- 성남 대왕판교로 확장
- 경기 남부 순환도로
- 제주 해안도로 정비

---

### 5️⃣ 환경영향평가 (/business/environment)

**서비스 소개:**
```typescript
{
  id: 'environment',
  title: '환경영향평가',
  subtitle: 'Environmental Impact Assessment',
  color: 'green',
  image: '/images/business/environment-main.jpg',
  description: [
    '개발사업이 환경에 미치는 영향을 사전에 예측·평가하여 환경친화적인 개발을 유도합니다.',
    '대기질, 수질, 소음진동, 생태계 등 다양한 분야의 전문가가 체계적인 평가를 수행하며, 최적의 저감방안을 제시합니다.',
    '환경부 인증 전문기관으로서 정확하고 신뢰할 수 있는 평가 서비스를 제공합니다.'
  ],
  features: [
    '환경영향평가',
    '사전환경성 검토',
    '소규모 환경영향평가',
    '생태계 영향 조사',
    '대기질 평가',
    '수질 영향 평가'
  ]
}
```

**대표 프로젝트:**
- 경기 남부 순환도로 환경평가
- 평택 산업단지 환경영향평가
- 강릉 댐 환경조사

---

### 6️⃣ 감리 & 안전진단 (/business/supervision)

**서비스 소개:**
```typescript
{
  id: 'supervision',
  title: '감리 & 안전진단',
  subtitle: 'Supervision & Safety Inspection',
  color: 'amber',
  image: '/images/business/supervision-main.jpg',
  description: [
    '건설공사 감리와 시설물 안전진단을 통해 국민의 안전을 지키는 전문기업입니다.',
    '풍부한 현장 경험과 전문 인력을 바탕으로 공사의 품질관리와 안전관리를 철저히 수행하며, 준공 후에도 지속적인 안전진단으로 시설물의 안전성을 확보합니다.',
    '교량, 터널, 댐 등 대형 시설물의 정밀안전진단 및 유지관리 전문기관입니다.'
  ],
  features: [
    '건설사업관리(CM)',
    '건설감리',
    '안전진단',
    '정밀안전진단',
    '유지관리',
    '성능평가'
  ]
}
```

**대표 프로젝트:**
- 부산 OO터널 안전진단
- 한강대교 정밀점검
- 댐 안전성 평가

---

## 📸 필요한 이미지 에셋

```
/images/business/
  ├─ hero-bg.jpg              # Hero 배경 이미지
  │
  ├─ civil-main.jpg           # 토목설계 대표 이미지
  ├─ structure-main.jpg       # 구조설계 대표 이미지
  ├─ water-main.jpg           # 상하수도 대표 이미지
  ├─ traffic-main.jpg         # 교통&도로 대표 이미지
  ├─ environment-main.jpg     # 환경평가 대표 이미지
  └─ supervision-main.jpg     # 감리진단 대표 이미지
```

---

## 💻 컴포넌트 구조

```
src/app/business/
  ├─ page.tsx                 # 메인 (/business)
  ├─ layout.tsx               # 공통 레이아웃
  │
  ├─ civil/page.tsx
  ├─ structure/page.tsx
  ├─ water/page.tsx
  ├─ traffic/page.tsx
  ├─ environment/page.tsx
  └─ supervision/page.tsx

src/components/business/
  ├─ BusinessHero.tsx         # 공통 Hero
  ├─ CategoryTabs.tsx         # 카테고리 탭
  ├─ ServiceIntro.tsx         # 서비스 소개
  └─ RelatedProjects.tsx      # 관련 프로젝트

src/data/
  └─ business.ts              # 사업분야 데이터
```

---

## 🎯 데이터 구조

```typescript
// src/data/business.ts

export interface BusinessCategory {
  id: string
  title: string
  subtitle: string
  color: string
  image: string
  description: string[]
  features: string[]
  relatedProjects: string[]  // Project IDs
}

export const businessData: Record<string, BusinessCategory> = {
  civil: {
    id: 'civil',
    title: '토목설계',
    subtitle: 'Civil Design',
    color: 'blue',
    image: '/images/business/civil-main.jpg',
    description: [
      '영남엔지니어링은 도로, 교량, 터널, 댐 등...',
      // ...
    ],
    features: [
      '도로 및 고속도로 설계',
      '교량 설계 및 해석',
      // ...
    ],
    relatedProjects: ['P001', 'P006', 'P009']
  },
  // ... 나머지 분야
}
```

---

## 🚀 구현 예시

### Business Layout

```tsx
// src/app/business/layout.tsx

export default function BusinessLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <BusinessHero />
      {children}
    </>
  )
}
```

### Category Page

```tsx
// src/app/business/civil/page.tsx

import { businessData } from '@/data/business'
import CategoryTabs from '@/components/business/CategoryTabs'
import ServiceIntro from '@/components/business/ServiceIntro'
import RelatedProjects from '@/components/business/RelatedProjects'

export default function CivilPage() {
  const category = 'civil'
  const data = businessData[category]
  
  return (
    <>
      {/* 카테고리 탭 */}
      <CategoryTabs activeCategory={category} />
      
      {/* 서비스 소개 */}
      <ServiceIntro data={data} />
      
      {/* 관련 프로젝트 */}
      <RelatedProjects 
        projectIds={data.relatedProjects}
        category={category}
      />
    </>
  )
}
```

---

## ✅ 개발 체크리스트

### 공통 컴포넌트
- [ ] BusinessHero (공통 Hero)
- [ ] CategoryTabs (sticky 네비게이션)
- [ ] ServiceIntro (2열 레이아웃)
- [ ] RelatedProjects (프로젝트 그리드)

### 각 사업분야 페이지
- [ ] /business/civil
- [ ] /business/structure
- [ ] /business/water
- [ ] /business/traffic
- [ ] /business/environment
- [ ] /business/supervision

### 데이터
- [ ] business.ts 데이터 파일
- [ ] 각 분야별 이미지 (6개)
- [ ] 프로젝트 연결

### SEO
- [ ] 각 페이지 메타데이터
- [ ] OG 이미지
- [ ] 구조화 데이터

---

## 📱 반응형 가이드

### Desktop (1024px+)
- 2열 레이아웃
- Sticky 카테고리 탭
- 프로젝트 3열 그리드

### Tablet (768px-1023px)
- 2열 레이아웃 유지
- 카테고리 탭 스크롤
- 프로젝트 2열 그리드

### Mobile (~767px)
- 1열 스택 레이아웃
- 카테고리 탭 가로 스크롤
- 프로젝트 1열 그리드
- 이미지가 텍스트 위로

---

**완성입니다! 도화엔지니어링 스타일을 벤치마킹하면서도 더 현대적이고 직관적인 구조로 설계했습니다! 🎉**
