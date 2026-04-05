# 영남엔지니어링 홈페이지 개발 프로젝트

## 📋 프로젝트 개요

### 회사 정보
- **회사명**: (주)영남엔지니어링 (YeungNam Engineering Co., Ltd)
- **업종**: 토목 엔지니어링 전문회사
- **로고**: 육각형 큐브 디자인 + 다크 네이비 컬러
- **슬로건**: "Building Tomorrow's Infrastructure"

### 프로젝트 목표
- 토목 엔지니어링 전문성을 보여주는 현대적인 웹사이트 구축
- 프로젝트 포트폴리오 시각화 (지도 기반 인터랙티브 UI)
- 반응형 디자인으로 모든 디바이스 지원
- SEO/GEO 최적화를 통한 검색 노출 극대화
- 향후 뉴스 자동화 시스템 확장 가능한 구조

### 벤치마킹 사이트
- 도화엔지니어링: https://www.dohwa.co.kr/aboutus/overview
- 차별화 포인트: 3D 인터랙티브 프로젝트 맵, 모던한 UI/UX

---

## 🛠 기술 스택

### 필수 기술
```json
{
  "framework": "Next.js 14 (App Router)",
  "language": "TypeScript",
  "styling": "Tailwind CSS",
  "animation": "Framer Motion",
  "maps": "Kakao Maps API",
  "icons": "Lucide React",
  "forms": "React Hook Form + Zod",
  "image": "Next.js Image Optimization"
}
```

### 추가 라이브러리
```bash
# 핵심
next@14
react@18
typescript
tailwindcss

# UI/UX
framer-motion
lucide-react
@tailwindcss/typography
@tailwindcss/forms
@tailwindcss/aspect-ratio

# 폼/유효성검사
react-hook-form
zod

# 유틸리티
clsx
tailwind-merge
date-fns

# 향후 (백엔드 연동시)
@prisma/client
cheerio (뉴스 스크래핑)
```

---

## 📁 프로젝트 구조

```
yeungnam-engineering/
├─ public/
│  ├─ data/                    # 정적 JSON 데이터
│  │  ├─ projects.json
│  │  ├─ services.json
│  │  ├─ technologies.json
│  │  ├─ certifications.json
│  │  ├─ history.json
│  │  └─ team.json
│  ├─ images/
│  │  ├─ logo/
│  │  ├─ projects/
│  │  ├─ team/
│  │  └─ hero/
│  ├─ videos/
│  ├─ documents/
│  └─ fonts/
│
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx           # 루트 레이아웃
│  │  ├─ page.tsx             # 메인 페이지
│  │  ├─ globals.css
│  │  ├─ sitemap.ts
│  │  ├─ robots.ts
│  │  │
│  │  ├─ about/               # 회사소개
│  │  │  ├─ page.tsx
│  │  │  ├─ ceo-message/page.tsx
│  │  │  ├─ overview/page.tsx
│  │  │  ├─ vision/page.tsx
│  │  │  ├─ history/page.tsx
│  │  │  ├─ organization/page.tsx
│  │  │  └─ certifications/page.tsx
│  │  │
│  │  ├─ business/            # 사업분야
│  │  │  ├─ page.tsx
│  │  │  ├─ civil/page.tsx
│  │  │  ├─ structure/page.tsx
│  │  │  ├─ water/page.tsx
│  │  │  ├─ traffic/page.tsx
│  │  │  ├─ environment/page.tsx
│  │  │  └─ supervision/page.tsx
│  │  │
│  │  ├─ portfolio/           # 주요실적
│  │  │  ├─ page.tsx
│  │  │  ├─ [slug]/page.tsx
│  │  │  └─ map/page.tsx
│  │  │
│  │  ├─ technology/          # 기술연구
│  │  │  ├─ page.tsx
│  │  │  ├─ core-tech/page.tsx
│  │  │  ├─ patents/page.tsx
│  │  │  ├─ certifications/page.tsx
│  │  │  └─ research/page.tsx
│  │  │
│  │  ├─ careers/             # 인재채용
│  │  │  ├─ page.tsx
│  │  │  ├─ talent/page.tsx
│  │  │  ├─ benefits/page.tsx
│  │  │  └─ positions/page.tsx
│  │  │
│  │  ├─ contact/             # 고객센터
│  │  │  ├─ page.tsx
│  │  │  ├─ notice/
│  │  │  │  ├─ page.tsx
│  │  │  │  └─ [id]/page.tsx
│  │  │  ├─ news/
│  │  │  │  ├─ page.tsx       # 향후 API 연동
│  │  │  │  └─ [id]/page.tsx
│  │  │  ├─ downloads/page.tsx
│  │  │  ├─ inquiry/page.tsx
│  │  │  └─ location/page.tsx
│  │  │
│  │  └─ api/                 # API Routes (향후)
│  │     ├─ contact/route.ts
│  │     └─ news/
│  │        ├─ route.ts
│  │        └─ scrape/route.ts
│  │
│  ├─ components/
│  │  ├─ layout/
│  │  │  ├─ Header.tsx
│  │  │  ├─ Footer.tsx
│  │  │  ├─ Navigation.tsx
│  │  │  └─ MobileMenu.tsx
│  │  │
│  │  ├─ home/
│  │  │  ├─ HeroSection.tsx
│  │  │  ├─ AboutSection.tsx
│  │  │  ├─ BusinessSection.tsx
│  │  │  ├─ ProjectMapSection.tsx
│  │  │  ├─ TechnologySection.tsx
│  │  │  ├─ NumbersSection.tsx
│  │  │  └─ NewsSection.tsx
│  │  │
│  │  ├─ business/
│  │  │  ├─ ServiceCard.tsx
│  │  │  ├─ ServiceDetail.tsx
│  │  │  └─ ProcessFlow.tsx
│  │  │
│  │  ├─ portfolio/
│  │  │  ├─ ProjectCard.tsx
│  │  │  ├─ ProjectFilter.tsx
│  │  │  ├─ InteractiveMap.tsx
│  │  │  └─ ProjectGallery.tsx
│  │  │
│  │  ├─ technology/
│  │  │  ├─ TechStack.tsx
│  │  │  ├─ PatentList.tsx
│  │  │  └─ CertificationBadge.tsx
│  │  │
│  │  ├─ news/
│  │  │  ├─ NewsList.tsx
│  │  │  ├─ NewsCard.tsx
│  │  │  └─ NewsFilter.tsx
│  │  │
│  │  └─ ui/                  # 재사용 컴포넌트
│  │     ├─ Button.tsx
│  │     ├─ Card.tsx
│  │     ├─ Modal.tsx
│  │     ├─ Breadcrumb.tsx
│  │     ├─ Pagination.tsx
│  │     ├─ LoadingSpinner.tsx
│  │     └─ ScrollToTop.tsx
│  │
│  ├─ lib/
│  │  ├─ utils.ts
│  │  ├─ constants.ts
│  │  ├─ data.ts              # 정적 데이터 로더
│  │  ├─ fonts.ts
│  │  └─ scraper/             # 향후 뉴스 자동화
│  │     ├─ molit-scraper.ts
│  │     └─ news-parser.ts
│  │
│  ├─ types/
│  │  ├─ index.ts
│  │  ├─ project.ts
│  │  ├─ service.ts
│  │  ├─ news.ts
│  │  └─ common.ts
│  │
│  └─ styles/
│     └─ globals.css
│
├─ .env.local
├─ .gitignore
├─ next.config.js
├─ tailwind.config.ts
├─ tsconfig.json
├─ package.json
└─ README.md
```

---

## 🎨 디자인 시스템

### 컬러 팔레트

```typescript
// tailwind.config.ts

colors: {
  primary: {
    50: '#e6eef5',
    100: '#ccdcea',
    200: '#99b9d5',
    300: '#6697c0',
    400: '#3374ab',
    500: '#005196',  // 메인 네이비 (로고 색상)
    600: '#004178',
    700: '#00315a',
    800: '#00203c',
    900: '#00101e',
  },
  secondary: {
    500: '#00A8E1',  // 강조 색상 (큐브 하이라이트)
  },
  gray: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
  },
}
```

### 타이포그래피

```typescript
fontFamily: {
  sans: ['Pretendard', 'sans-serif'],
  mono: ['Roboto Mono', 'monospace'],
}

fontSize: {
  'xs': ['0.75rem', { lineHeight: '1rem' }],
  'sm': ['0.875rem', { lineHeight: '1.25rem' }],
  'base': ['1rem', { lineHeight: '1.5rem' }],
  'lg': ['1.125rem', { lineHeight: '1.75rem' }],
  'xl': ['1.25rem', { lineHeight: '1.75rem' }],
  '2xl': ['1.5rem', { lineHeight: '2rem' }],
  '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
  '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
  '5xl': ['3rem', { lineHeight: '1' }],
  '6xl': ['3.75rem', { lineHeight: '1' }],
}
```

### 반응형 브레이크포인트

```typescript
screens: {
  'sm': '640px',   // 모바일 가로
  'md': '768px',   // 태블릿
  'lg': '1024px',  // 노트북
  'xl': '1280px',  // 데스크탑
  '2xl': '1536px', // 대형 모니터
}
```

---

## 🗺 사이트맵 (IA)

```
HOME (/)
│
├─ ABOUT US (/about)
│  ├─ CEO 인사말 (/about/ceo-message)
│  ├─ 회사개요 (/about/overview)
│  ├─ 비전 & 핵심가치 (/about/vision)
│  ├─ 연혁 (/about/history)
│  ├─ 조직도 (/about/organization)
│  └─ 인증 & 수상 (/about/certifications)
│
├─ BUSINESS (/business)
│  ├─ 토목설계 (/business/civil)
│  ├─ 구조설계 (/business/structure)
│  ├─ 상하수도 (/business/water)
│  ├─ 교통 & 도로 (/business/traffic)
│  ├─ 환경영향평가 (/business/environment)
│  └─ 감리 & 안전진단 (/business/supervision)
│
├─ PORTFOLIO (/portfolio)
│  ├─ 프로젝트 목록 (/portfolio)
│  ├─ 프로젝트 맵 (/portfolio/map)
│  └─ 프로젝트 상세 (/portfolio/[slug])
│
├─ TECHNOLOGY (/technology)
│  ├─ 핵심기술 (/technology/core-tech)
│  ├─ 보유 특허 (/technology/patents)
│  ├─ 기술 인증 (/technology/certifications)
│  └─ 연구개발 (/technology/research)
│
├─ CAREERS (/careers)
│  ├─ 인재상 (/careers/talent)
│  ├─ 복리후생 (/careers/benefits)
│  └─ 채용공고 (/careers/positions)
│
└─ CONTACT (/contact)
   ├─ 공지사항 (/contact/notice)
   ├─ 뉴스 & 보도자료 (/contact/news)
   ├─ 자료실 (/contact/downloads)
   ├─ 문의하기 (/contact/inquiry)
   └─ 오시는 길 (/contact/location)
```

---

## 📄 페이지별 상세 설계

### 1. 메인 페이지 (/)

#### 섹션 구성
```
┌─────────────────────────────────────┐
│ HERO SECTION (전체 화면)              │
│ - 배경: 대표 프로젝트 동영상/이미지      │
│ - 중앙: 슬로건 + CTA 버튼              │
│ - 스크롤 유도 아이콘                   │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│ ABOUT SECTION                        │
│ [좌: 회사 소개 텍스트]                 │
│ [우: 숫자로 보는 회사]                 │
│ - 설립연도, 직원수, 프로젝트 수, 매출액 │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│ BUSINESS SECTION                     │
│ [6개 사업분야 카드 그리드]             │
│ - 토목, 구조, 상하수도, 교통, 환경, 감리│
│ - 호버시 확장 애니메이션                │
└─────────────────────────────────────┐

┌─────────────────────────────────────┐
│ FEATURED PROJECTS                    │
│ [대한민국 지도 + 인터랙티브 핀]         │
│ - 주요 프로젝트 위치 표시               │
│ - 클릭시 프로젝트 상세 팝업             │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│ TECHNOLOGY SECTION                   │
│ [좌우 스크롤 타임라인]                 │
│ - 특허, 기술인증, 수상내역             │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│ NEWS SECTION                         │
│ [3개 칼럼 최신 뉴스 카드]              │
│ - 자동 수집된 국토부 뉴스               │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│ CONTACT CTA                          │
│ - 문의하기 버튼                        │
│ - 채용 공고 링크                       │
└─────────────────────────────────────┘
```

#### 주요 기능
- 동영상 배경 자동 재생 (무음, 루프)
- 스크롤 기반 애니메이션 (Framer Motion)
- 숫자 카운트업 효과
- 인터랙티브 지도 (Kakao Maps)
- 반응형 그리드 레이아웃

---

### 2. 프로젝트 맵 (/portfolio/map)

#### 차별화 핵심 기능
```typescript
// 지도 기반 프로젝트 시각화
- Kakao Maps API 사용
- 마커 클러스터링
- 필터: 지역별, 분야별, 연도별, 상태별
- 마커 클릭 → 프로젝트 상세 팝업
- 사이드바: 프로젝트 목록 (스크롤)
```

#### UI 레이아웃
```
┌─────────────────────────────────────┐
│ [필터 바]                             │
│ 지역 | 사업분야 | 연도 | 상태          │
└─────────────────────────────────────┘

┌────────────┬────────────────────────┐
│            │                        │
│  프로젝트   │                        │
│  목록      │      지도 영역          │
│  (리스트)   │   (Kakao Maps)         │
│            │                        │
│  [30개]    │   • 마커 핀            │
│            │   • 클러스터           │
└────────────┴────────────────────────┘
```

---

### 3. 뉴스 페이지 (/contact/news)

#### 현재: 정적 데이터
#### 향후: 국토부 자동 크롤링

```typescript
// 뉴스 소스
- 국토교통부 보도자료
- 자체 뉴스/공지사항

// 자동화 시스템
- 매일 오전 9시 크롤링
- 중복 체크 후 DB 저장
- 썸네일 이미지 자동 추출
- 카테고리 자동 분류
```

---

## 📊 데이터 구조

### Project (프로젝트)

```typescript
interface Project {
  id: string
  title: string
  category: '교량' | '도로' | '터널' | '댐' | '항만' | '철도' | '기타'
  businessType: '토목설계' | '구조설계' | '상하수도' | '교통' | '환경' | '감리'
  client: string
  period: {
    start: string  // YYYY-MM
    end: string    // YYYY-MM
  }
  location: {
    address: string
    coordinates: {
      lat: number
      lng: number
    }
  }
  budget: string
  description: string
  features: string[]
  images: string[]
  thumbnail: string
  status: 'completed' | 'ongoing' | 'planned'
  tags: string[]
}
```

### Service (사업분야)

```typescript
interface Service {
  id: string
  title: string
  slug: string
  icon: string
  description: string
  features: string[]
  process: {
    step: number
    title: string
    description: string
  }[]
  relatedProjects: string[]  // Project IDs
  image: string
}
```

### Technology (기술/특허)

```typescript
interface Technology {
  id: string
  type: 'patent' | 'certification' | 'award'
  title: string
  description: string
  issuer: string
  issuedAt: string
  number?: string  // 특허번호
  image?: string
  relatedServices: string[]  // Service IDs
}
```

### News (뉴스)

```typescript
interface News {
  id: string
  externalId?: string  // 국토부 뉴스 ID
  title: string
  content?: string
  summary?: string
  url?: string  // 외부 링크
  source: '국토교통부' | '영남엔지니어링'
  category: '보도자료' | '공지사항' | '기술동향'
  publishedAt: string
  views: number
  isExternal: boolean
  isPinned: boolean
  thumbnail?: string
  images: string[]
  attachments: {
    filename: string
    url: string
    filesize: number
  }[]
}
```

---

## 🎯 SEO 최적화 전략

### 1. 메타데이터 설정

```typescript
// src/app/layout.tsx

export const metadata: Metadata = {
  metadataBase: new URL('https://www.yeungnam-eng.co.kr'),
  title: {
    default: '(주)영남엔지니어링 | 토목 엔지니어링 전문회사',
    template: '%s | 영남엔지니어링'
  },
  description: '토목설계, 구조설계, 상하수도, 환경영향평가 등 토목 엔지니어링 전문기업. 30년 이상의 노하우로 최고의 솔루션을 제공합니다.',
  keywords: [
    '토목설계', '구조설계', '엔지니어링', 
    '상하수도', '환경영향평가', '건설감리', 
    '안전진단', '영남엔지니어링'
  ],
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: 'https://www.yeungnam-eng.co.kr',
    siteName: '(주)영남엔지니어링',
    images: [{
      url: '/images/og-image.jpg',
      width: 1200,
      height: 630,
    }],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: 'your-verification-code',
    naver: 'your-verification-code',
  },
}
```

### 2. 구조화 데이터 (JSON-LD)

```typescript
// 회사 정보
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "(주)영남엔지니어링",
  "url": "https://www.yeungnam-eng.co.kr",
  "logo": "https://www.yeungnam-eng.co.kr/images/logo.png",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+82-2-1234-5678",
    "contactType": "customer service"
  },
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "KR",
    "addressRegion": "서울",
    "addressLocality": "강남구"
  },
  "sameAs": [
    "https://www.facebook.com/yeungnam",
    "https://www.linkedin.com/company/yeungnam"
  ]
}

// 프로젝트 (LocalBusiness)
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "OO대교 건설 프로젝트",
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 37.3595,
    "longitude": 127.1052
  }
}
```

### 3. GEO 태그

```html
<meta name="geo.region" content="KR" />
<meta name="geo.placename" content="대한민국" />
<meta name="geo.position" content="37.3595;127.1052" />
<meta name="ICBM" content="37.3595, 127.1052" />
```

### 4. 사이트맵 생성

```typescript
// src/app/sitemap.ts

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.yeungnam-eng.co.kr'
  
  // 정적 페이지
  const staticPages = [
    { url: baseUrl, priority: 1, changeFrequency: 'daily' },
    { url: `${baseUrl}/about`, priority: 0.8 },
    { url: `${baseUrl}/business`, priority: 0.8 },
    { url: `${baseUrl}/portfolio`, priority: 0.9 },
    // ...
  ]
  
  // 동적 프로젝트 페이지
  const projects = await getProjects()
  const projectPages = projects.map(p => ({
    url: `${baseUrl}/portfolio/${p.slug}`,
    lastModified: new Date(p.updatedAt),
    priority: 0.6,
  }))
  
  return [...staticPages, ...projectPages]
}
```

---

## 🚀 성능 최적화

### 1. 이미지 최적화

```typescript
// next.config.js

images: {
  formats: ['image/avif', 'image/webp'],
  deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
  imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  minimumCacheTTL: 60,
}
```

```tsx
// 컴포넌트에서 사용
<Image
  src="/images/project.jpg"
  alt="프로젝트 이미지"
  width={1200}
  height={800}
  priority={false}  // 첫 화면만 true
  loading="lazy"
  placeholder="blur"
  quality={85}
/>
```

### 2. 폰트 최적화

```typescript
// src/lib/fonts.ts

import localFont from 'next/font/local'

export const Pretendard = localFont({
  src: [
    { path: '../../public/fonts/Pretendard-Regular.woff2', weight: '400' },
    { path: '../../public/fonts/Pretendard-Bold.woff2', weight: '700' },
  ],
  variable: '--font-pretendard',
  display: 'swap',
  preload: true,
})
```

### 3. 코드 스플리팅

```typescript
// 동적 import로 번들 크기 감소
const InteractiveMap = dynamic(
  () => import('@/components/portfolio/InteractiveMap'),
  { 
    ssr: false,
    loading: () => <LoadingSpinner />
  }
)
```

### 4. 캐싱 전략

```typescript
// 데이터 재검증
fetch(url, {
  next: { 
    revalidate: 3600  // 1시간
  }
})

// ISR (Incremental Static Regeneration)
export const revalidate = 3600
```

---

## 🔐 보안 설정

### 1. 환경 변수

```bash
# .env.local

NEXT_PUBLIC_SITE_URL=https://www.yeungnam-eng.co.kr
NEXT_PUBLIC_KAKAO_MAP_KEY=your_kakao_api_key

# 향후 백엔드 연동시
DATABASE_URL=postgresql://...
CRON_SECRET=your_cron_secret
SMTP_HOST=smtp.gmail.com
SMTP_USER=info@yeungnam-eng.co.kr
SMTP_PASS=your_password
```

### 2. 보안 헤더

```javascript
// next.config.js

async headers() {
  return [
    {
      source: '/:path*',
      headers: [
        { key: 'X-DNS-Prefetch-Control', value: 'on' },
        { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
      ]
    }
  ]
}
```

---

## 📱 반응형 디자인 가이드

### 브레이크포인트별 레이아웃

```tsx
// Desktop First 접근
<div className="
  grid grid-cols-3        /* Desktop: 3열 */
  lg:grid-cols-2          /* Laptop: 2열 */
  md:grid-cols-1          /* Tablet: 1열 */
  gap-8 lg:gap-6 md:gap-4
">
  {items.map(item => <Card key={item.id} {...item} />)}
</div>
```

### 모바일 네비게이션

```tsx
// Desktop: 풀 메뉴
// Mobile: 햄버거 메뉴 + 전체 화면 오버레이

<nav className="hidden lg:flex gap-8">
  {menuItems.map(item => <Link href={item.href}>{item.label}</Link>)}
</nav>

<button className="lg:hidden" onClick={toggleMobileMenu}>
  <Menu />
</button>
```

---

## 🤖 향후 뉴스 자동화 시스템

### 1. 크롤링 로직

```typescript
// src/lib/scraper/molit-scraper.ts

export class MolitNewsScraper {
  private baseUrl = 'https://www.molit.go.kr'
  
  async fetchNewsList(page: number = 1): Promise<NewsItem[]> {
    const url = `${this.baseUrl}/USR/NEWS/m_71/lst.jsp?p_currPage=${page}`
    const response = await fetch(url)
    const html = await response.text()
    const $ = cheerio.load(html)
    
    const newsItems: NewsItem[] = []
    
    $('.bbs_list tbody tr').each((i, el) => {
      const $row = $(el)
      const title = $row.find('.alignL a').text().trim()
      const link = $row.find('.alignL a').attr('href')
      const date = $row.find('.alignC').eq(1).text().trim()
      
      if (title && link) {
        newsItems.push({
          id: extractIdFromUrl(link),
          title,
          url: this.baseUrl + link,
          publishedAt: parseDate(date),
          source: '국토교통부',
          category: '보도자료',
          isExternal: true,
        })
      }
    })
    
    return newsItems
  }
}
```

### 2. Cron Job 설정

```typescript
// src/app/api/cron/fetch-news/route.ts

export async function GET(request: Request) {
  // 인증 체크
  const authHeader = request.headers.get('authorization')
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  
  const scraper = new MolitNewsScraper()
  const news = await scraper.fetchNewsList()
  
  // DB 저장 (중복 체크)
  for (const item of news) {
    await prisma.news.upsert({
      where: { externalId: item.id },
      update: { title: item.title, views: item.views },
      create: { ...item },
    })
  }
  
  return NextResponse.json({ success: true, count: news.length })
}
```

### 3. Vercel Cron 설정

```json
// vercel.json

{
  "crons": [
    {
      "path": "/api/cron/fetch-news",
      "schedule": "0 9 * * *"
    }
  ]
}
```

---

## 📦 초기 설정 명령어

### 1. 프로젝트 생성

```bash
npx create-next-app@latest yeungnam-engineering \
  --typescript \
  --tailwind \
  --app \
  --src-dir \
  --import-alias "@/*"

cd yeungnam-engineering
```

### 2. 패키지 설치

```bash
# 핵심 라이브러리
npm install framer-motion lucide-react clsx tailwind-merge

# Tailwind 플러그인
npm install -D @tailwindcss/typography @tailwindcss/forms @tailwindcss/aspect-ratio

# 폼 관리
npm install react-hook-form zod @hookform/resolvers

# 유틸리티
npm install date-fns

# 향후 (백엔드 연동시)
npm install @prisma/client
npm install -D prisma
npm install cheerio axios
```

### 3. 폴더 구조 생성

```bash
mkdir -p src/{components/{layout,home,business,portfolio,technology,news,ui},lib,types,styles}
mkdir -p public/{data,images/{logo,projects,team,hero},videos,documents,fonts}
```

---

## ✅ 개발 체크리스트

### Phase 1: 기본 설정 (1일)
- [ ] Next.js 프로젝트 생성
- [ ] Tailwind CSS 설정
- [ ] 폴더 구조 생성
- [ ] 타입 정의 작성
- [ ] 디자인 시스템 구축 (colors, fonts)

### Phase 2: 레이아웃 컴포넌트 (2-3일)
- [ ] Header (네비게이션)
- [ ] Footer
- [ ] MobileMenu
- [ ] 공통 UI 컴포넌트 (Button, Card, Modal 등)

### Phase 3: 메인 페이지 (3-5일)
- [ ] HeroSection
- [ ] AboutSection (숫자 카운터)
- [ ] BusinessSection
- [ ] ProjectMapSection (Kakao Maps)
- [ ] TechnologySection
- [ ] NewsSection

### Phase 4: 서브 페이지 (5-7일)
- [ ] About 페이지들
- [ ] Business 페이지들
- [ ] Portfolio (목록, 상세)
- [ ] Technology 페이지들
- [ ] Careers 페이지들
- [ ] Contact 페이지들

### Phase 5: 정적 데이터 작성 (2-3일)
- [ ] projects.json
- [ ] services.json
- [ ] technologies.json
- [ ] certifications.json
- [ ] history.json

### Phase 6: SEO 최적화 (2일)
- [ ] 메타데이터 설정
- [ ] 사이트맵 생성
- [ ] robots.txt
- [ ] JSON-LD 구조화 데이터
- [ ] Open Graph 이미지

### Phase 7: 성능 최적화 (2일)
- [ ] 이미지 최적화
- [ ] 코드 스플리팅
- [ ] 캐싱 전략
- [ ] Lighthouse 점수 개선

### Phase 8: 테스트 & 배포 (2-3일)
- [ ] 크로스 브라우징 테스트
- [ ] 반응형 테스트
- [ ] 접근성 검수
- [ ] Vercel 배포
- [ ] 도메인 연결

---

## 🎯 주요 구현 우선순위

### 1순위 (필수)
- 메인 페이지 완성
- 반응형 네비게이션
- 프로젝트 목록/상세 페이지
- SEO 기본 설정

### 2순위 (중요)
- 프로젝트 인터랙티브 맵
- 사업분야 상세 페이지
- 회사소개 페이지
- 문의하기 폼

### 3순위 (향후)
- 뉴스 자동화 시스템
- 관리자 대시보드
- 다국어 지원 (영문)
- 채용 지원 시스템

---

## 💡 개발 팁

### 1. Tailwind 유틸리티 함수

```typescript
// src/lib/utils.ts

import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

### 2. 반응형 이미지 컴포넌트

```tsx
// src/components/ui/ResponsiveImage.tsx

import Image from 'next/image'

interface ResponsiveImageProps {
  src: string
  alt: string
  aspectRatio?: '16/9' | '4/3' | '1/1'
  priority?: boolean
}

export default function ResponsiveImage({
  src,
  alt,
  aspectRatio = '16/9',
  priority = false
}: ResponsiveImageProps) {
  return (
    <div className={`relative w-full aspect-${aspectRatio}`}>
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        priority={priority}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
    </div>
  )
}
```

### 3. 스크롤 애니메이션 훅

```typescript
// src/hooks/useScrollAnimation.ts

import { useEffect, useRef } from 'react'
import { useInView } from 'framer-motion'

export function useScrollAnimation() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  
  return { ref, isInView }
}
```

---

## 📞 연락처 & 지원

- **개발 문의**: dev@yeungnam-eng.co.kr
- **프로젝트 관리**: PM 홍길동
- **디자인 가이드**: Figma 링크
- **API 문서**: 향후 Swagger 제공

---

## 📚 참고 자료

- Next.js 14 공식 문서: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs
- Framer Motion: https://www.framer.com/motion/
- Kakao Maps API: https://apis.map.kakao.com/
- 국토교통부 보도자료: https://www.molit.go.kr/USR/NEWS/m_71/lst.jsp

---

**마지막 업데이트**: 2024-04-04
**버전**: 1.0.0
**작성자**: 웹 기획팀
