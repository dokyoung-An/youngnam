# 🚀 영남엔지니어링 프로젝트 빠른 시작

## 📌 커서 AI에게 첫 번째로 요청할 것

```
YEUNGNAM_PROJECT_SPEC.md 파일을 읽고 다음을 순서대로 실행해줘:

1. Next.js 14 프로젝트 생성 (TypeScript, Tailwind, App Router)
2. 필요한 모든 패키지 설치
3. 기본 폴더 구조 생성
4. tailwind.config.ts 설정 (브랜드 컬러 포함)
5. next.config.js 설정 (이미지 최적화, SEO 헤더)
6. TypeScript 타입 정의 파일들 생성
7. 기본 레이아웃 컴포넌트 (Header, Footer) 생성
```

## 🎨 디자인 요구사항

### 브랜드 컬러
- **Primary**: #005196 (네이비 블루 - 로고 색상)
- **Secondary**: #00A8E1 (밝은 블루 - 강조색)
- **Gray**: Tailwind 기본 gray 팔레트 사용

### 폰트
- **본문**: Pretendard (한글), Inter (영문)
- **모노**: Roboto Mono

### 디자인 컨셉
- 모던하고 전문적인 엔지니어링 회사 이미지
- 육각형 큐브 모티프 활용 (로고 디자인)
- 신뢰감을 주는 네이비 톤 + 기술력을 보여주는 밝은 블루 포인트

---

## 📦 설치 명령어

```bash
# 1. 프로젝트 생성
npx create-next-app@latest yeungnam-engineering --typescript --tailwind --app --src-dir

# 2. 디렉토리 이동
cd yeungnam-engineering

# 3. 패키지 설치
npm install framer-motion lucide-react clsx tailwind-merge date-fns react-hook-form zod @hookform/resolvers

# 4. Tailwind 플러그인
npm install -D @tailwindcss/typography @tailwindcss/forms @tailwindcss/aspect-ratio

# 5. 개발 서버 실행
npm run dev
```

---

## 🗂️ 첫 번째 단계: 폴더 구조

```bash
# 필요한 폴더들 생성
mkdir -p src/components/{layout,home,business,portfolio,technology,news,ui}
mkdir -p src/lib src/types
mkdir -p public/data public/images/{logo,projects,team,hero} public/videos public/documents
```

---

## 🎯 개발 순서

### Step 1: 기본 설정
1. `tailwind.config.ts` - 브랜드 컬러, 폰트 설정
2. `next.config.js` - 이미지 최적화, 보안 헤더
3. `src/types/index.ts` - TypeScript 타입 정의
4. `src/lib/utils.ts` - 유틸리티 함수

### Step 2: 레이아웃
1. `src/app/layout.tsx` - 루트 레이아웃 + SEO 메타데이터
2. `src/components/layout/Header.tsx` - 네비게이션
3. `src/components/layout/Footer.tsx` - 푸터
4. `src/components/layout/MobileMenu.tsx` - 모바일 메뉴

### Step 3: 메인 페이지
1. `src/app/page.tsx` - 메인 페이지 컨테이너
2. `src/components/home/HeroSection.tsx` - 히어로 섹션
3. `src/components/home/AboutSection.tsx` - 회사 소개
4. `src/components/home/BusinessSection.tsx` - 사업분야
5. `src/components/home/ProjectMapSection.tsx` - 프로젝트 맵
6. `src/components/home/NewsSection.tsx` - 최신 뉴스

### Step 4: 데이터 준비
1. `public/data/projects.json` - 프로젝트 데이터
2. `public/data/services.json` - 사업분야 데이터
3. `public/data/technologies.json` - 기술/특허 데이터
4. `src/lib/data.ts` - 데이터 로더 함수

---

## 💡 커서 AI 활용 팁

### 컴포넌트 생성 요청 예시

```
src/components/home/HeroSection.tsx 파일을 만들어줘.

요구사항:
- 전체 화면 높이 (h-screen)
- 배경: 동영상 또는 이미지 (배경 어둡게 처리)
- 중앙 정렬된 텍스트:
  - 메인 슬로건: "Building Tomorrow's Infrastructure"
  - 서브 텍스트: "30년 노하우의 토목 엔지니어링 전문기업"
- CTA 버튼 2개:
  - "프로젝트 보기" (primary)
  - "회사 소개" (secondary)
- 하단에 스크롤 유도 아이콘 (애니메이션)
- Framer Motion으로 페이드인 애니메이션
- 완전 반응형 (모바일 최적화)
```

### 타입 정의 요청 예시

```
src/types/index.ts 파일에 다음 타입들을 정의해줘:

1. Project: 프로젝트 정보
   - id, title, category, businessType
   - client, period (start, end)
   - location (address, coordinates)
   - budget, description, features
   - images[], thumbnail, status, tags[]

2. Service: 사업분야
   - id, title, slug, icon
   - description, features[]
   - process[] (step, title, description)
   - relatedProjects[], image

3. News: 뉴스
   - id, externalId, title, content
   - source, category, publishedAt
   - views, isExternal, isPinned
   - thumbnail, images[], attachments[]

모든 타입은 TypeScript interface로 작성하고,
필요한 경우 Union Type과 Optional 속성 사용
```

---

## 🎨 Tailwind 클래스 예시

### 버튼 스타일

```tsx
// Primary Button
className="px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-lg font-medium transition-colors"

// Secondary Button
className="px-6 py-3 border-2 border-primary-500 text-primary-500 hover:bg-primary-50 rounded-lg font-medium transition-colors"
```

### 카드 스타일

```tsx
className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
```

### 섹션 컨테이너

```tsx
className="container mx-auto px-4 py-16 md:py-24"
```

---

## 🔍 SEO 체크리스트

매 페이지마다 확인:
- [ ] `<title>` 태그 (50-60자)
- [ ] `description` 메타태그 (150-160자)
- [ ] Open Graph 이미지 (1200x630px)
- [ ] Alt 태그 (모든 이미지)
- [ ] 시맨틱 HTML (h1, h2, h3 순서)
- [ ] 구조화 데이터 (JSON-LD)

---

## 📱 반응형 테스트

테스트 해상도:
- [ ] Mobile: 375px (iPhone SE)
- [ ] Mobile: 390px (iPhone 12/13/14)
- [ ] Tablet: 768px (iPad)
- [ ] Desktop: 1280px
- [ ] Large: 1920px

---

## ⚡ 성능 목표

Lighthouse 점수:
- Performance: 90+
- Accessibility: 95+
- Best Practices: 100
- SEO: 100

---

## 🐛 자주 발생하는 이슈

### 1. Hydration 에러
```tsx
// ❌ 잘못된 방법
<div>{typeof window !== 'undefined' && <Component />}</div>

// ✅ 올바른 방법
const Component = dynamic(() => import('./Component'), { ssr: false })
```

### 2. 이미지 최적화
```tsx
// ❌ 잘못된 방법
<img src="/images/photo.jpg" />

// ✅ 올바른 방법
<Image src="/images/photo.jpg" alt="설명" width={800} height={600} />
```

### 3. Tailwind 클래스 동적 생성
```tsx
// ❌ 작동 안 함
className={`text-${color}-500`}

// ✅ 올바른 방법
className={color === 'primary' ? 'text-primary-500' : 'text-gray-500'}
```

---

**이 파일을 커서에 업로드한 후, YEUNGNAM_PROJECT_SPEC.md와 함께 참고하세요!**
