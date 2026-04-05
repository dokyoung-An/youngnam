# 🎨 커서 AI 컴포넌트 개발 프롬프트 모음

## 이 파일을 커서에서 사용하는 방법
1. 각 프롬프트를 복사해서 커서 채팅에 붙여넣기
2. 필요에 따라 세부 내용 수정
3. 생성된 코드 확인 후 추가 요청

---

## 🎯 레이아웃 컴포넌트

### 1. Header 컴포넌트

```
src/components/layout/Header.tsx 파일을 만들어줘.

요구사항:
- 고정 헤더 (sticky top-0)
- 로고 영역 (왼쪽)
  - Next.js Image 컴포넌트 사용
  - 클릭 시 메인 페이지로 이동
- 네비게이션 메뉴 (중앙)
  - About, Business, Portfolio, Technology, Careers, Contact
  - 호버 시 밑줄 애니메이션
  - 드롭다운 서브메뉴 (각 메뉴별)
- 언어 전환 버튼 (오른쪽)
  - 한글/English 토글
- 모바일 메뉴 버튼 (햄버거 아이콘)
  - lg 이하에서만 표시
- 스크롤 시 배경 blur 효과 및 그림자 추가
- TypeScript 타입 안전성
- Framer Motion 애니메이션
- 완전 반응형
```

### 2. Footer 컴포넌트

```
src/components/layout/Footer.tsx 파일을 만들어줘.

요구사항:
- 4개 칼럼 레이아웃 (데스크탑), 모바일에서는 1열
  1. 회사 정보
     - 로고
     - 회사명
     - 주소
     - 전화번호
     - 이메일
  2. 빠른 링크
     - 주요 페이지 링크
  3. 사업분야
     - 서비스 목록
  4. SNS & 뉴스레터
     - SNS 아이콘 (Facebook, LinkedIn, YouTube)
     - 뉴스레터 구독 폼
- 하단 카피라이트 영역
  - © 2024 YeungNam Engineering. All rights reserved.
  - 개인정보처리방침 | 이용약관
- 다크 테마 (bg-gray-900)
- 링크 호버 효과
```

### 3. MobileMenu 컴포넌트

```
src/components/layout/MobileMenu.tsx 파일을 만들어줘.

요구사항:
- 전체 화면 오버레이 메뉴
- Framer Motion으로 슬라이드인 애니메이션
  - 오른쪽에서 왼쪽으로 슬라이드
  - 배경 오버레이 fade-in
- 아코디언 형태의 메뉴
  - 각 메뉴 클릭 시 서브메뉴 펼침/접힘
- 언어 전환 버튼
- 닫기 버튼 (X 아이콘)
- 스크롤 잠금 (메뉴 열릴 때)
- 외부 클릭 시 닫힘
- Lucide React 아이콘 사용
```

---

## 🏠 메인 페이지 섹션

### 4. HeroSection 컴포넌트

```
src/components/home/HeroSection.tsx 파일을 만들어줘.

요구사항:
- 전체 화면 높이 (min-h-screen)
- 배경:
  - 옵션 1: 배경 동영상 (자동재생, 무음, 루프)
  - 옵션 2: 큰 배경 이미지 (Next.js Image)
  - 어두운 오버레이 (opacity-50)
- 중앙 콘텐츠:
  - 메인 슬로건: "Building Tomorrow's Infrastructure"
    - 타이핑 애니메이션 효과
  - 서브 텍스트: "30년 노하우의 토목 엔지니어링 전문기업"
  - CTA 버튼 2개:
    - "프로젝트 보기" (primary 버튼)
    - "회사 소개" (outline 버튼)
- 하단 스크롤 유도 아이콘
  - 아래 화살표 + "Scroll Down" 텍스트
  - 바운스 애니메이션
- Framer Motion:
  - 텍스트 fade-in (순차적)
  - 버튼 scale-in
- 완전 반응형
  - 모바일: 세로 레이아웃, 텍스트 크기 조정
  - 데스크탑: 중앙 정렬
```

### 5. AboutSection 컴포넌트

```
src/components/home/AboutSection.tsx 파일을 만들어줘.

요구사항:
- 2열 레이아웃 (모바일: 1열)
  - 왼쪽: 회사 소개 텍스트
    - 제목: "대한민국 인프라를 설계합니다"
    - 본문: 3-4 문단
    - "더 알아보기" 링크 버튼
  - 오른쪽: 숫자로 보는 회사
    - 4개 통계 카드
    - 카운트업 애니메이션
    - 아이콘 포함
- 통계 항목:
  1. 설립연도 (1995년)
  2. 임직원 수 (85명)
  3. 완료 프로젝트 (150+)
  4. 총 수주액 (8,500억원)
- 스크롤 진입 시 애니메이션
  - Intersection Observer 사용
  - 카운트업 효과 (react-countup 또는 직접 구현)
- 그리드 레이아웃
- 반응형
```

### 6. BusinessSection 컴포넌트

```
src/components/home/BusinessSection.tsx 파일을 만들어줘.

요구사항:
- 섹션 제목: "사업분야"
- 6개 사업분야 카드 그리드
  1. 토목설계
  2. 구조설계
  3. 상하수도
  4. 교통 & 도로
  5. 환경영향평가
  6. 감리 & 안전진단
- 각 카드:
  - 아이콘 (Lucide React)
  - 제목
  - 간단한 설명 (2-3줄)
  - "자세히 보기" 링크
- 호버 효과:
  - 카드 lift-up (shadow 증가)
  - 아이콘 색상 변경 (primary)
  - Scale 애니메이션
- 그리드:
  - Desktop: 3열
  - Tablet: 2열
  - Mobile: 1열
- Framer Motion으로 스태거 애니메이션
  - 카드가 순차적으로 나타남
```

### 7. ProjectMapSection 컴포넌트

```
src/components/home/ProjectMapSection.tsx 파일을 만들어줘.

요구사항:
- 섹션 제목: "주요 프로젝트 실적"
- 대한민국 지도 배경
- 주요 프로젝트 위치에 핀 마커
  - 서울, 경기, 인천, 부산, 대전 등
- 지도 위에 프로젝트 카드 오버레이
  - 왼쪽: 지도
  - 오른쪽: 선택된 프로젝트 상세
- 프로젝트 카드:
  - 썸네일 이미지
  - 제목
  - 카테고리 뱃지
  - 위치
  - 간단한 설명
- "전체 프로젝트 보기" 버튼
  - /portfolio 페이지로 이동
- 반응형:
  - 모바일: 지도 위에 카드 리스트
  - 데스크탑: 좌우 분할
```

### 8. TechnologySection 컴포넌트

```
src/components/home/TechnologySection.tsx 파일을 만들어줘.

요구사항:
- 섹션 제목: "기술력 & 인증"
- 수평 스크롤 타임라인
  - 마우스 휠로 좌우 스크롤
  - 드래그 가능
- 타임라인 항목:
  - 연도별 특허/인증/수상 내역
  - 아이콘
  - 제목
  - 발급기관
- 좌우 스크롤 버튼
  - 화살표 아이콘
  - 끝에 도달 시 disabled
- Framer Motion:
  - 드래그 애니메이션
  - 스냅 효과
- 반응형:
  - 모바일: 세로 스크롤 + 스와이프
  - 데스크탑: 가로 스크롤
```

### 9. NewsSection 컴포넌트

```
src/components/home/NewsSection.tsx 파일을 만들어줘.

요구사항:
- 섹션 제목: "최신 소식"
- 3개 뉴스 카드 (데스크탑), 1개 (모바일 슬라이더)
- 각 카드:
  - 썸네일 이미지
  - 출처 뱃지 (국토교통부 / 영남엔지니어링)
  - 카테고리
  - 제목 (2줄 말줄임)
  - 날짜
  - 조회수
  - 외부 링크 아이콘 (외부 뉴스의 경우)
- 호버 효과:
  - 이미지 확대
  - 제목 색상 변경
- "더 많은 뉴스 보기" 버튼
  - /contact/news 페이지로 이동
- Swiper.js 또는 Framer Motion으로 슬라이더 구현
```

---

## 📁 포트폴리오 컴포넌트

### 10. ProjectCard 컴포넌트

```
src/components/portfolio/ProjectCard.tsx 파일을 만들어줘.

요구사항:
- Props:
  - project: Project 타입
  - variant?: 'default' | 'compact'
- 카드 레이아웃:
  - 썸네일 이미지 (16:9 비율)
  - 카테고리 뱃지 (상단 왼쪽)
  - 상태 뱃지 (완료/진행중) (상단 오른쪽)
  - 제목
  - 위치 (아이콘 + 텍스트)
  - 기간
  - 간단한 설명 (3줄 말줄임)
  - 태그 (최대 3개)
  - "자세히 보기" 버튼
- 호버 효과:
  - 이미지 확대 + 어둡게
  - 카드 그림자 증가
  - 버튼 표시
- Link 컴포넌트로 래핑
  - /portfolio/[slug]로 이동
- TypeScript interface 정의
```

### 11. ProjectFilter 컴포넌트

```
src/components/portfolio/ProjectFilter.tsx 파일을 만들어줘.

요구사항:
- 필터 옵션:
  1. 사업분야 (토목설계, 구조설계, 상하수도...)
  2. 카테고리 (교량, 도로, 터널, 댐...)
  3. 지역 (서울, 경기, 인천, 부산...)
  4. 상태 (전체, 완료, 진행중)
  5. 연도 (2020~2024)
- UI:
  - 드롭다운 셀렉트 (Desktop)
  - 모달 필터 (Mobile)
- 선택된 필터 태그 표시
  - X 버튼으로 개별 제거
  - "전체 초기화" 버튼
- 필터 결과 개수 표시
  - "총 45개 프로젝트"
- 정렬 옵션:
  - 최신순, 오래된순, 이름순
- 상태 관리: useState 또는 URL 쿼리파라미터
```

### 12. InteractiveMap 컴포넌트

```
src/components/portfolio/InteractiveMap.tsx 파일을 만들어줘.

요구사항:
- Kakao Maps API 연동
  - 환경변수: NEXT_PUBLIC_KAKAO_MAP_KEY
- 지도 위에 프로젝트 마커 표시
  - 마커 클러스터링 (같은 지역 여러 프로젝트)
  - 커스텀 마커 아이콘 (카테고리별 색상)
- 마커 클릭 시:
  - InfoWindow 표시
  - 프로젝트 썸네일, 제목, 위치
  - "상세보기" 버튼
- 사이드바 (왼쪽 또는 오른쪽):
  - 프로젝트 목록 (스크롤 가능)
  - 클릭 시 해당 위치로 지도 이동
- 필터와 연동:
  - 선택된 필터에 따라 마커 표시/숨김
- 반응형:
  - Desktop: 지도 + 사이드바
  - Mobile: 지도 전체 화면 + 하단 시트
- dynamic import로 SSR 방지
```

---

## 📰 뉴스 컴포넌트

### 13. NewsCard 컴포넌트

```
src/components/news/NewsCard.tsx 파일을 만들어줘.

요구사항:
- Props:
  - news: News 타입
  - variant?: 'default' | 'horizontal'
- 기본 레이아웃 (vertical):
  - 썸네일 이미지
  - 출처 뱃지
  - 카테고리
  - 제목 (2줄 말줄임)
  - 요약 (3줄 말줄임)
  - 메타 정보 (날짜, 조회수)
  - 외부 링크 아이콘 (isExternal인 경우)
- 가로 레이아웃 (horizontal):
  - 이미지 (왼쪽 또는 오른쪽)
  - 텍스트 (반대편)
- 출처별 색상:
  - 국토교통부: 파란색
  - 영남엔지니어링: primary 색상
- 클릭 동작:
  - 외부 뉴스: 새 창에서 원문 열기
  - 내부 뉴스: /contact/news/[id]로 이동
- TypeScript
```

### 14. NewsList 컴포넌트

```
src/components/news/NewsList.tsx 파일을 만들어줘.

요구사항:
- Props:
  - news: News[] 배열
  - isLoading?: boolean
- 레이아웃:
  - 그리드 (Desktop: 3열, Tablet: 2열, Mobile: 1열)
  - 상단 고정 뉴스 (isPinned) 강조 표시
- 로딩 상태:
  - Skeleton UI (placeholder)
- 무한 스크롤 또는 페이지네이션
  - Intersection Observer로 자동 로드
  - 또는 페이지 번호 버튼
- 빈 상태:
  - "등록된 뉴스가 없습니다" 메시지
  - 아이콘
- 각 뉴스: NewsCard 컴포넌트 사용
```

### 15. NewsFilter 컴포넌트

```
src/components/news/NewsFilter.tsx 파일을 만들어줘.

요구사항:
- 필터 옵션:
  1. 출처 (전체, 국토교통부, 영남엔지니어링)
  2. 카테고리 (보도자료, 공지사항, 기술동향)
  3. 기간 (1주일, 1개월, 3개월, 1년, 전체)
- 탭 형태 UI (Desktop)
- 드롭다운 (Mobile)
- 검색 기능:
  - 제목/내용 검색
  - 검색 아이콘 + 입력창
  - 엔터 또는 버튼 클릭으로 검색
- 정렬:
  - 최신순, 조회수순
- 활성 필터 표시
  - 선택된 탭 강조
```

---

## 🎨 공통 UI 컴포넌트

### 16. Button 컴포넌트

```
src/components/ui/Button.tsx 파일을 만들어줘.

요구사항:
- Props:
  - variant: 'primary' | 'secondary' | 'outline' | 'ghost'
  - size: 'sm' | 'md' | 'lg'
  - children
  - onClick?
  - disabled?
  - loading?
  - icon?: React.ReactNode
  - ...HTMLButtonAttributes
- variant별 스타일:
  - primary: bg-primary-500, text-white
  - secondary: bg-secondary-500, text-white
  - outline: border-2 border-primary-500, text-primary-500
  - ghost: transparent, hover:bg-gray-100
- size별 패딩:
  - sm: px-3 py-1.5 text-sm
  - md: px-4 py-2 text-base
  - lg: px-6 py-3 text-lg
- loading 상태:
  - 스피너 아이콘 표시
  - disabled 처리
- 아이콘 지원:
  - 텍스트 앞 또는 뒤에 아이콘
- 호버/포커스 효과
- TypeScript 타입 안전성
```

### 17. Card 컴포넌트

```
src/components/ui/Card.tsx 파일을 만들어줘.

요구사항:
- Props:
  - children
  - className?
  - variant?: 'default' | 'bordered' | 'elevated'
  - padding?: 'none' | 'sm' | 'md' | 'lg'
  - hoverable?: boolean
- variant별 스타일:
  - default: bg-white, shadow-sm
  - bordered: border, no shadow
  - elevated: shadow-lg
- hoverable prop:
  - true일 때 호버 시 shadow 증가
- 패딩 옵션
- 재사용 가능한 컨테이너
- cn 유틸리티 함수로 className 병합
```

### 18. Modal 컴포넌트

```
src/components/ui/Modal.tsx 파일을 만들어줘.

요구사항:
- Props:
  - isOpen: boolean
  - onClose: () => void
  - title?: string
  - children
  - size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
- 오버레이:
  - 어두운 배경 (bg-black/50)
  - 클릭 시 모달 닫힘
- 모달 콘텐츠:
  - 헤더 (제목 + 닫기 버튼)
  - 본문 (children)
  - 푸터 (선택사항)
- 애니메이션:
  - Framer Motion
  - fade-in 오버레이
  - scale-in 모달
- 포커스 트랩 (키보드 네비게이션)
- ESC 키로 닫기
- 스크롤 잠금 (열릴 때)
- Portal로 body에 렌더링
```

### 19. Breadcrumb 컴포넌트

```
src/components/ui/Breadcrumb.tsx 파일을 만들어줘.

요구사항:
- Props:
  - items: { label: string; href?: string }[]
- 레이아웃:
  - 홈 아이콘 (첫 번째)
  - 구분자 (/)
  - 현재 페이지는 bold, 링크 없음
- 예시:
  - Home / Portfolio / Projects
  - Home / About / CEO Message
- 모바일:
  - 말줄임 (긴 경로)
  - 스크롤 가능
- 시맨틱 HTML (nav, ol, li)
- 구조화 데이터 (JSON-LD BreadcrumbList)
```

### 20. LoadingSpinner 컴포넌트

```
src/components/ui/LoadingSpinner.tsx 파일을 만들어줘.

요구사항:
- Props:
  - size?: 'sm' | 'md' | 'lg'
  - color?: string (Tailwind 클래스)
  - fullScreen?: boolean
- 스피너 디자인:
  - 회전하는 원 (border-t transparent)
  - CSS 애니메이션
- fullScreen prop:
  - true일 때 전체 화면 오버레이
  - 중앙 정렬
- 사이즈별 크기:
  - sm: 16px
  - md: 32px
  - lg: 48px
- 접근성: aria-label="Loading"
```

---

## 📝 타입 정의 프롬프트

### 21. TypeScript 타입 정의

```
src/types/index.ts 파일을 만들고 다음 타입들을 정의해줘:

1. Project 인터페이스:
   - id: string
   - title: string
   - category: '교량' | '도로' | '터널' | '댐' | '항만' | '철도' | '산업단지' | '상하수도' | '환경' | '기타'
   - businessType: '토목설계' | '구조설계' | '상하수도' | '교통' | '환경영향평가' | '감리' | '안전진단'
   - client: string
   - period: { start: string; end: string }
   - location: { address: string; coordinates: { lat: number; lng: number } }
   - budget: string
   - description: string
   - features: string[]
   - images: string[]
   - thumbnail: string
   - status: 'completed' | 'ongoing' | 'planned'
   - tags: string[]

2. Service 인터페이스:
   - id: string
   - title: string
   - slug: string
   - icon: string
   - description: string
   - features: string[]
   - process: { step: number; title: string; description: string }[]
   - relatedProjects: string[]
   - image: string

3. Technology 인터페이스:
   - id: string
   - type: 'patent' | 'certification' | 'award'
   - title: string
   - description: string
   - issuer: string
   - issuedAt: string
   - number?: string
   - image?: string
   - relatedServices: string[]

4. News 인터페이스:
   - id: string
   - externalId?: string
   - title: string
   - content?: string
   - summary?: string
   - url?: string
   - source: '국토교통부' | '영남엔지니어링'
   - category: '보도자료' | '공지사항' | '기술동향'
   - publishedAt: string
   - views: number
   - isExternal: boolean
   - isPinned: boolean
   - thumbnail?: string
   - images: string[]
   - attachments: { filename: string; url: string; filesize: number }[]

5. CompanyInfo 인터페이스:
   - name: string
   - nameEn: string
   - address: string
   - tel: string
   - email: string
   - establishedYear: number
   - employees: number
   - ceo: string
   - coordinates: { lat: number; lng: number }

export 모두 해줘.
```

---

## 🛠 유틸리티 함수 프롬프트

### 22. 유틸리티 함수

```
src/lib/utils.ts 파일을 만들고 다음 함수들을 구현해줘:

1. cn(...inputs: ClassValue[]): string
   - clsx와 tailwind-merge를 사용한 클래스 병합 함수

2. formatDate(date: string | Date, locale?: string): string
   - 날짜 포맷팅 (2024.01.15 형식)
   - locale 기본값: 'ko-KR'

3. formatNumber(num: number): string
   - 숫자에 천 단위 콤마 추가 (1,234,567)

4. formatCurrency(amount: number, unit?: string): string
   - 통화 포맷팅 (15억원, $1.5M)
   - unit 기본값: '원'

5. truncate(text: string, length: number): string
   - 텍스트 말줄임 (... 추가)

6. slugify(text: string): string
   - URL 친화적 slug 생성
   - 한글 → 영문 변환 또는 제거

7. getProjectStatus(status: Project['status']): { label: string; color: string }
   - 상태별 라벨 및 색상 반환
   - completed: 완료, 초록색
   - ongoing: 진행중, 파란색
   - planned: 예정, 회색

8. debounce<T extends (...args: any[]) => any>(func: T, wait: number): T
   - 디바운스 함수

모든 함수는 TypeScript로 작성하고 JSDoc 주석 추가.
```

---

**이 프롬프트들을 순서대로 커서에 입력하면서 프로젝트를 개발하세요!**
