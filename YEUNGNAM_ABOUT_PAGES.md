# 영남엔지니어링 회사소개 페이지 기획서

## 📋 도화엔지니어링 벤치마킹 분석

### 핵심 요소
1. **동영상 히어로**: 전체 화면 배경 동영상
2. **CEO 인사말**: 사진 + 친필 서명
3. **기업 현황**: 8개 핵심 지표 (설립일, 인력, 진출국가, 매출 등)
4. **수상 현황**: 탭 형태 (대통령/국무총리·장관) + 슬라이더
5. **업면허 등록**: 그리드 형태 라이트박스

### 디자인 특징
- 다크 네이비 + 골드 포인트
- 대형 타이포그래피
- 전문적이고 권위 있는 느낌
- 풍부한 비주얼 (동영상, 이미지, 인증서 스캔)

---

## 🎨 영남엔지니어링 회사소개 페이지 설계

### 페이지 구조

```
/about
  ├─ overview           # 회사개요
  ├─ vision             # 비전 & 핵심가치
  ├─ history            # 연혁
  └─ certifications     # 인증 및 수상
```

---

## 1️⃣ 회사개요 (/about/overview)

### 섹션 구성

```
┌─────────────────────────────────────────────┐
│ HERO VIDEO SECTION                          │
│ [전체 화면 배경 동영상]                      │
│                                              │
│         ABOUT YEUNGNAM ENGINEERING           │
│                                              │
│      대한민국 인프라를 설계합니다            │
│                                              │
│              ↓ Scroll Down                   │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│ COMPANY INTRODUCTION                         │
│                                              │
│ [좌: 대표 이미지]  [우: 소개 텍스트]        │
│                                              │
│ "영남엔지니어링은                            │
│  토목 엔지니어링 전 분야에서                 │
│  최고의 기술력을 자랑하는                    │
│  대한민국 대표 엔지니어링 기업입니다"        │
│                                              │
│ [상세 설명 3-4 문단]                         │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│ CEO MESSAGE                                  │
│                                              │
│ [좌: CEO 사진]     [우: 인사말]              │
│                     + 친필 서명               │
│                                              │
│ "안녕하십니까,                               │
│  (주)영남엔지니어링 대표이사 OOO입니다..."   │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│ COMPANY DATA (숫자로 보는 회사)              │
│                                              │
│ [8개 지표 그리드 - 카운트업 애니메이션]     │
│                                              │
│  1995        85명        150+       8,500억  │
│  설립연도    임직원      프로젝트   누적수주액│
│                                              │
│  76개국      A2+         98%        30+      │
│  진출국가    신용등급    고객만족    파트너사 │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│ BUSINESS AREAS (사업영역)                    │
│                                              │
│ [6개 원형 아이콘 그리드]                     │
│ 토목설계 | 구조설계 | 상하수도               │
│ 교통도로 | 환경평가 | 감리진단               │
└─────────────────────────────────────────────┘
```

---

### 상세 디자인 가이드

#### A. Hero Video Section

**비주얼:**
```tsx
<section className="relative h-screen overflow-hidden">
  {/* 배경 동영상 */}
  <video
    autoPlay
    loop
    muted
    playsInline
    className="absolute inset-0 w-full h-full object-cover"
  >
    <source src="/videos/hero-about.mp4" type="video/mp4" />
  </video>
  
  {/* 어두운 오버레이 */}
  <div className="absolute inset-0 bg-black/50" />
  
  {/* 콘텐츠 */}
  <div className="relative h-full flex items-center justify-center text-center text-white">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      <p className="text-sm tracking-widest mb-4 opacity-80">
        ABOUT YEUNGNAM ENGINEERING
      </p>
      <h1 className="text-6xl font-bold mb-6">
        대한민국 인프라를<br/>
        설계합니다
      </h1>
      <div className="w-24 h-1 bg-primary-500 mx-auto" />
    </motion.div>
  </div>
  
  {/* 스크롤 인디케이터 */}
  <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
    <motion.div
      animate={{ y: [0, 10, 0] }}
      transition={{ repeat: Infinity, duration: 1.5 }}
      className="text-white"
    >
      <ChevronDown className="w-8 h-8" />
    </motion.div>
  </div>
</section>
```

**필요 에셋:**
- `/videos/hero-about.mp4` - 프로젝트 현장 영상 (30초-1분)
- 대안: 정적 이미지 슬라이드쇼

---

#### B. Company Introduction

**레이아웃:**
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
            src="/images/about/company-intro.jpg"
            alt="영남엔지니어링 본사"
            fill
            className="object-cover"
          />
        </div>
        
        {/* 장식 요소 */}
        <div className="absolute -bottom-6 -right-6 w-32 h-32 
                        bg-primary-500 rounded-2xl -z-10" />
      </motion.div>
      
      {/* 텍스트 */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
      >
        <h2 className="text-4xl font-bold mb-6">
          미래를 향해 비상하는<br/>
          <span className="text-primary-600">글로벌 엔지니어링 기업</span>
        </h2>
        
        <p className="text-lg text-gray-700 mb-6 leading-relaxed">
          영남엔지니어링은 토목설계, 구조설계, 상하수도, 
          교통·도로, 환경영향평가, 감리 및 안전진단 등 
          토목 엔지니어링 전 분야에서 기획·타당성조사·설계·
          분석·건설사업관리 업무를 수행하는 종합 엔지니어링 
          컨설팅 회사입니다.
        </p>
        
        <p className="text-gray-600 mb-6">
          1995년 설립 이래 30년간 축적된 전문성과 경험으로 
          국내외 76개국에서 150개 이상의 프로젝트를 성공적으로 
          수행하였으며, 대한민국 인프라 발전에 기여하고 있습니다.
        </p>
        
        <div className="flex gap-4">
          <Link href="/about/history" className="btn-primary">
            회사 연혁 보기
          </Link>
          <Link href="/portfolio" className="btn-outline">
            프로젝트 보기
          </Link>
        </div>
      </motion.div>
    </div>
  </div>
</section>
```

**필요 에셋:**
- `/images/about/company-intro.jpg` - 본사 건물 또는 팀 사진

---

#### C. CEO Message

**디자인:**
```tsx
<section className="py-24 bg-gray-50">
  <div className="container mx-auto px-4">
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <p className="text-sm text-primary-600 tracking-widest mb-2">
          CEO MESSAGE
        </p>
        <h2 className="text-3xl font-bold">대표이사 인사말</h2>
      </div>
      
      <div className="bg-white rounded-2xl shadow-xl p-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* CEO 사진 */}
          <div className="lg:col-span-1">
            <div className="relative aspect-[3/4] rounded-xl overflow-hidden">
              <Image
                src="/images/about/ceo.jpg"
                alt="대표이사"
                fill
                className="object-cover"
              />
            </div>
          </div>
          
          {/* 인사말 */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold mb-6">
              최고를 넘어 글로벌 엔지니어링의<br/>
              미래를 선도합니다
            </h3>
            
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                영남엔지니어링을 찾아주신 여러분을 진심으로 환영합니다.
              </p>
              <p>
                저희 영남엔지니어링은 1995년 설립 이래 토목 엔지니어링 
                전 분야에서 최고의 기술력과 노하우를 축적해 왔습니다. 
                축적된 전문성과 경험으로 국내는 물론 해외 76개국에서 
                150개 이상의 프로젝트를 성공적으로 수행하였습니다.
              </p>
              <p>
                앞으로도 영남엔지니어링은 끊임없는 기술 개발과 혁신을 
                통해 대한민국 인프라 발전에 기여하고, 고객의 신뢰에 
                보답하는 기업이 되겠습니다.
              </p>
              <p>
                감사합니다.
              </p>
            </div>
            
            {/* 서명 */}
            <div className="mt-8 flex items-end gap-4">
              <div>
                <p className="text-sm text-gray-500">대표이사</p>
                <p className="text-2xl font-bold">홍 길 동</p>
              </div>
              <Image
                src="/images/about/signature.png"
                alt="서명"
                width={150}
                height={60}
                className="opacity-80"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
```

**필요 에셋:**
- `/images/about/ceo.jpg` - CEO 프로필 사진
- `/images/about/signature.png` - 친필 서명 (투명 배경 PNG)

---

#### D. Company Data (숫자로 보는 회사)

**디자인:**
```tsx
<section className="py-24 bg-primary-900 text-white relative overflow-hidden">
  {/* 배경 패턴 */}
  <div 
    className="absolute inset-0 opacity-10"
    style={{
      backgroundImage: 'url(/images/patterns/grid.svg)',
      backgroundSize: '50px 50px'
    }}
  />
  
  <div className="container mx-auto px-4 relative">
    <div className="text-center mb-16">
      <h2 className="text-3xl font-bold mb-4">
        숫자로 보는 영남엔지니어링
      </h2>
      <p className="text-primary-200">
        신뢰할 수 있는 수치로 증명하는 우리의 역량
      </p>
    </div>
    
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="text-center"
        >
          {/* 숫자 (카운트업) */}
          <div className="text-5xl font-bold mb-2 text-primary-400">
            <CountUp
              end={stat.value}
              duration={2}
              suffix={stat.suffix}
            />
          </div>
          
          {/* 라벨 */}
          <p className="text-sm text-gray-300">
            {stat.label}
          </p>
        </motion.div>
      ))}
    </div>
  </div>
</section>
```

**데이터:**
```typescript
const stats = [
  { value: 1995, suffix: '', label: '설립연도' },
  { value: 85, suffix: '명', label: '임직원 수' },
  { value: 150, suffix: '+', label: '완료 프로젝트' },
  { value: 8500, suffix: '억원', label: '누적 수주액' },
  { value: 76, suffix: '개국', label: '진출 국가' },
  { value: 2, suffix: '+', label: '신용등급 (A2+)' },
  { value: 98, suffix: '%', label: '고객 만족도' },
  { value: 30, suffix: '+', label: '파트너사' },
]
```

---

#### E. Business Areas

**디자인:**
```tsx
<section className="py-24 bg-white">
  <div className="container mx-auto px-4">
    <div className="text-center mb-16">
      <h2 className="text-3xl font-bold mb-4">사업 영역</h2>
      <p className="text-gray-600">
        토목 엔지니어링 전 분야를 아우르는 전문성
      </p>
    </div>
    
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
      {businessAreas.map((area) => (
        <Link
          key={area.id}
          href={`/business/${area.slug}`}
          className="group"
        >
          <div className="text-center">
            {/* 원형 아이콘 */}
            <div className="w-24 h-24 mx-auto mb-4 rounded-full 
                          bg-primary-50 group-hover:bg-primary-500
                          flex items-center justify-center
                          transition-colors duration-300">
              <area.icon 
                className="w-12 h-12 text-primary-600 
                         group-hover:text-white transition-colors"
              />
            </div>
            
            {/* 제목 */}
            <h3 className="font-bold text-gray-900 mb-2">
              {area.title}
            </h3>
            
            {/* 설명 */}
            <p className="text-sm text-gray-500">
              {area.subtitle}
            </p>
          </div>
        </Link>
      ))}
    </div>
  </div>
</section>
```

**아이콘 매핑:**
```typescript
const businessAreas = [
  { 
    icon: Layers, 
    title: '토목설계', 
    subtitle: 'Civil Design',
    slug: 'civil'
  },
  { 
    icon: Building2, 
    title: '구조설계', 
    subtitle: 'Structural Design',
    slug: 'structure'
  },
  { 
    icon: Droplets, 
    title: '상하수도', 
    subtitle: 'Water Supply',
    slug: 'water'
  },
  { 
    icon: Route, 
    title: '교통·도로', 
    subtitle: 'Transportation',
    slug: 'traffic'
  },
  { 
    icon: Trees, 
    title: '환경영향평가', 
    subtitle: 'Environmental',
    slug: 'environment'
  },
  { 
    icon: ShieldCheck, 
    title: '감리·안전진단', 
    subtitle: 'Supervision',
    slug: 'supervision'
  },
]
```

---

## 2️⃣ 비전 & 핵심가치 (/about/vision)

### 섹션 구성

```
┌─────────────────────────────────────────────┐
│ PAGE HEADER                                  │
│ VISION & CORE VALUES                         │
│ "미래를 향한 우리의 약속"                    │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│ VISION STATEMENT                             │
│                                              │
│ [중앙 대형 타이포그래피]                     │
│                                              │
│    "대한민국을 넘어                          │
│     글로벌 인프라를 선도하는                 │
│     최고의 엔지니어링 기업"                  │
│                                              │
│ [시각적 다이어그램]                          │
│    현재 → 성장 → 미래                        │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│ CORE VALUES (4가지)                          │
│                                              │
│ ┌──────┬──────┬──────┬──────┐              │
│ │ 전문성│ 혁신 │ 신뢰 │ 지속  │              │
│ │      │      │      │가능성 │              │
│ └──────┴──────┴──────┴──────┘              │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│ 2030 GOALS                                   │
│ 중장기 목표 (인포그래픽)                     │
└─────────────────────────────────────────────┘
```

---

### Vision Statement

**디자인:**
```tsx
<section className="py-32 bg-gradient-to-br from-primary-900 to-primary-700 text-white relative overflow-hidden">
  {/* 배경 장식 */}
  <div className="absolute inset-0">
    <div className="absolute top-20 right-20 w-64 h-64 
                    bg-white/5 rounded-full blur-3xl" />
    <div className="absolute bottom-20 left-20 w-96 h-96 
                    bg-primary-400/10 rounded-full blur-3xl" />
  </div>
  
  <div className="container mx-auto px-4 relative">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="text-center max-w-4xl mx-auto"
    >
      <p className="text-sm tracking-widest mb-6 text-primary-300">
        OUR VISION
      </p>
      
      <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-12">
        대한민국을 넘어<br/>
        <span className="text-primary-300">글로벌 인프라</span>를 선도하는<br/>
        최고의 엔지니어링 기업
      </h1>
      
      <p className="text-xl text-primary-100 leading-relaxed">
        영남엔지니어링은 끊임없는 기술 혁신과 전문성 강화를 통해<br/>
        대한민국 인프라 발전을 선도하고, 글로벌 시장에서<br/>
        인정받는 세계 최고의 엔지니어링 기업으로 도약합니다.
      </p>
    </motion.div>
  </div>
</section>
```

---

### Core Values

**디자인:**
```tsx
<section className="py-24 bg-white">
  <div className="container mx-auto px-4">
    <div className="text-center mb-16">
      <h2 className="text-3xl font-bold mb-4">핵심 가치</h2>
      <p className="text-gray-600">
        영남엔지니어링의 모든 활동을 이끄는 4가지 핵심 가치
      </p>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {coreValues.map((value, index) => (
        <motion.div
          key={value.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="group relative"
        >
          {/* 숫자 배경 */}
          <div className="absolute top-0 right-0 text-9xl font-bold 
                          text-gray-100 group-hover:text-primary-50 
                          transition-colors -z-10">
            {String(index + 1).padStart(2, '0')}
          </div>
          
          {/* 아이콘 */}
          <div className="mb-6">
            <div className="w-16 h-16 rounded-2xl bg-primary-100 
                          group-hover:bg-primary-500 
                          flex items-center justify-center
                          transition-colors duration-300">
              <value.icon className="w-8 h-8 text-primary-600 
                                   group-hover:text-white" />
            </div>
          </div>
          
          {/* 제목 */}
          <h3 className="text-2xl font-bold mb-4">
            {value.title}
          </h3>
          
          {/* 영문 */}
          <p className="text-sm text-primary-600 mb-4 font-medium">
            {value.subtitle}
          </p>
          
          {/* 설명 */}
          <p className="text-gray-600 leading-relaxed">
            {value.description}
          </p>
        </motion.div>
      ))}
    </div>
  </div>
</section>
```

**데이터:**
```typescript
const coreValues = [
  {
    icon: Award,
    title: '전문성',
    subtitle: 'Expertise',
    description: '30년간 축적된 기술력과 노하우로 최고 수준의 엔지니어링 솔루션을 제공합니다.'
  },
  {
    icon: Lightbulb,
    title: '혁신',
    subtitle: 'Innovation',
    description: '끊임없는 기술 개발과 창의적 사고로 업계를 선도하는 혁신을 이끌어갑니다.'
  },
  {
    icon: Handshake,
    title: '신뢰',
    subtitle: 'Trust',
    description: '고객과의 약속을 최우선으로 하며, 투명하고 윤리적인 경영을 실천합니다.'
  },
  {
    icon: Leaf,
    title: '지속가능성',
    subtitle: 'Sustainability',
    description: '환경을 생각하는 친환경 설계와 지속가능한 발전을 추구합니다.'
  },
]
```

---

## 3️⃣ 연혁 (/about/history)

### 타임라인 디자인

```tsx
<section className="py-24 bg-gray-50">
  <div className="container mx-auto px-4">
    <div className="text-center mb-16">
      <h2 className="text-3xl font-bold mb-4">회사 연혁</h2>
      <p className="text-gray-600">
        1995년부터 현재까지, 성장과 혁신의 발자취
      </p>
    </div>
    
    {/* 타임라인 */}
    <div className="max-w-4xl mx-auto relative">
      {/* 세로 라인 */}
      <div className="absolute left-1/2 top-0 bottom-0 w-0.5 
                      bg-primary-200 -translate-x-1/2" />
      
      {history.map((item, index) => (
        <motion.div
          key={item.year}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className={`
            relative mb-16 flex items-center
            ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}
          `}
        >
          {/* 콘텐츠 */}
          <div className="w-5/12">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-3xl font-bold text-primary-600 mb-2">
                {item.year}
              </div>
              <ul className="space-y-2">
                {item.events.map((event) => (
                  <li key={event} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary-500 
                                  mt-2 flex-shrink-0" />
                    <span className="text-gray-700">{event}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          {/* 중앙 점 */}
          <div className="w-2/12 flex justify-center">
            <div className="w-4 h-4 rounded-full bg-primary-500 border-4 
                          border-white shadow-lg" />
          </div>
          
          {/* 빈 공간 */}
          <div className="w-5/12" />
        </motion.div>
      ))}
    </div>
  </div>
</section>
```

**데이터:**
```typescript
const history = [
  {
    year: 2024,
    events: [
      '누적 수주액 8,500억원 달성',
      '해외 진출 76개국 달성',
      'ISO 37001 인증 획득'
    ]
  },
  {
    year: 2020,
    events: [
      '대통령 표창 수상',
      '신용등급 A2+ 달성',
      '임직원 85명 달성'
    ]
  },
  {
    year: 2015,
    events: [
      '설립 20주년',
      '해외 진출 50개국 달성',
      '누적 프로젝트 100건 달성'
    ]
  },
  {
    year: 2010,
    events: [
      '기술연구소 설립',
      '엔지니어링 활동주체 등록',
      '환경영향평가업 등록'
    ]
  },
  {
    year: 2000,
    events: [
      '해외 첫 프로젝트 수주',
      '건설기술용역업 등록',
      'ISO 9001 인증 획득'
    ]
  },
  {
    year: 1995,
    events: [
      '(주)영남엔지니어링 설립',
      '본사 설립 (서울 강남구)',
      '엔지니어링사업자 신고'
    ]
  },
]
```

---

## 4️⃣ 인증 및 수상 (/about/certifications)

### 섹션 구성

```
┌─────────────────────────────────────────────┐
│ 수상 현황 (탭 형태)                          │
│ [대통령] [국무총리] [장관]                   │
│                                              │
│ [슬라이더 형태로 인증서 이미지 표시]         │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│ 보유 인증 (그리드 형태)                      │
│                                              │
│ [ISO 9001] [ISO 14001] [ISO 45001] ...      │
│ [클릭 시 라이트박스로 상세 보기]             │
└─────────────────────────────────────────────┘
```

---

### 수상 현황

**디자인:**
```tsx
<section className="py-24 bg-white">
  <div className="container mx-auto px-4">
    <div className="text-center mb-16">
      <h2 className="text-3xl font-bold mb-4">수상 현황</h2>
      <p className="text-gray-600">
        대한민국 정부로부터 인정받은 영남엔지니어링의 기술력
      </p>
    </div>
    
    {/* 탭 */}
    <div className="flex justify-center mb-12">
      <div className="inline-flex bg-gray-100 rounded-lg p-1">
        {['대통령', '국무총리', '장관'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`
              px-6 py-2 rounded-md font-medium transition-colors
              ${activeTab === tab 
                ? 'bg-white text-primary-600 shadow-sm' 
                : 'text-gray-600 hover:text-gray-900'}
            `}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
    
    {/* 슬라이더 */}
    <div className="max-w-4xl mx-auto">
      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={30}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
      >
        {awards[activeTab].map((award) => (
          <SwiperSlide key={award.id}>
            <div className="bg-gray-50 rounded-2xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* 인증서 이미지 */}
                <div className="relative aspect-[3/4]">
                  <Image
                    src={award.image}
                    alt={award.title}
                    fill
                    className="object-contain"
                  />
                </div>
                
                {/* 정보 */}
                <div className="flex flex-col justify-center">
                  <p className="text-sm text-primary-600 mb-2">
                    {award.date}
                  </p>
                  <h3 className="text-2xl font-bold mb-4">
                    {award.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {award.description}
                  </p>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  </div>
</section>
```

---

### 보유 인증

**디자인:**
```tsx
<section className="py-24 bg-gray-50">
  <div className="container mx-auto px-4">
    <div className="text-center mb-16">
      <h2 className="text-3xl font-bold mb-4">보유 인증</h2>
      <p className="text-gray-600">
        국제 표준 인증 및 업면허 등록 현황
      </p>
    </div>
    
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
      {certifications.map((cert) => (
        <motion.div
          key={cert.id}
          whileHover={{ y: -5 }}
          onClick={() => openLightbox(cert)}
          className="bg-white rounded-xl p-6 shadow-sm hover:shadow-xl 
                   transition-all cursor-pointer group"
        >
          {/* 아이콘 */}
          <div className="mb-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-primary-50 
                          group-hover:bg-primary-500 transition-colors
                          flex items-center justify-center">
              <FileCheck className="w-8 h-8 text-primary-600 
                                  group-hover:text-white" />
            </div>
          </div>
          
          {/* 제목 */}
          <h3 className="text-center font-bold mb-2">
            {cert.title}
          </h3>
          
          {/* 발급기관 */}
          <p className="text-sm text-center text-gray-500">
            {cert.issuer}
          </p>
          
          {/* 날짜 */}
          <p className="text-xs text-center text-gray-400 mt-2">
            {cert.date}
          </p>
        </motion.div>
      ))}
    </div>
  </div>
</section>
```

**라이트박스 모달:**
```tsx
<Modal isOpen={isLightboxOpen} onClose={closeLightbox}>
  <div className="max-w-4xl">
    <Image
      src={selectedCert.image}
      alt={selectedCert.title}
      width={800}
      height={1100}
      className="w-full"
    />
    <div className="p-6">
      <h3 className="text-2xl font-bold mb-2">{selectedCert.title}</h3>
      <p className="text-gray-600 mb-4">{selectedCert.description}</p>
      <div className="flex justify-between text-sm text-gray-500">
        <span>발급기관: {selectedCert.issuer}</span>
        <span>발급일: {selectedCert.date}</span>
      </div>
    </div>
  </div>
</Modal>
```

---

## 📸 필요한 이미지 에셋

```
/images/about/
  ├─ hero-bg.jpg              # Hero 배경 이미지
  ├─ company-intro.jpg        # 회사 소개 이미지
  ├─ ceo.jpg                  # CEO 사진
  ├─ signature.png            # CEO 친필 서명
  └─ vision-diagram.svg       # 비전 다이어그램

/videos/
  └─ hero-about.mp4           # Hero 배경 동영상

/images/awards/
  ├─ president-01.jpg         # 대통령 표창
  ├─ prime-minister-01.jpg    # 국무총리 표창
  └─ minister-01.jpg          # 장관 표창

/images/certifications/
  ├─ iso-9001.jpg
  ├─ iso-14001.jpg
  ├─ iso-45001.jpg
  └─ ...
```

---

## ✅ 개발 체크리스트

### 회사개요
- [ ] Hero 동영상 섹션
- [ ] 회사 소개 2열 레이아웃
- [ ] CEO 인사말 (사진 + 서명)
- [ ] 숫자로 보는 회사 (카운트업)
- [ ] 사업영역 원형 아이콘

### 비전
- [ ] 비전 선언문 (대형 타이포)
- [ ] 핵심가치 4개 카드
- [ ] 2030 목표 인포그래픽

### 연혁
- [ ] 세로 타임라인
- [ ] 좌우 교차 레이아웃
- [ ] 스크롤 애니메이션

### 인증/수상
- [ ] 수상 현황 탭 + 슬라이더
- [ ] 인증 그리드
- [ ] 라이트박스 모달

**완성입니다! 도화엔지니어링의 전문성과 권위를 반영하면서도 영남엔지니어링만의 세련된 느낌을 담았습니다! 🎨**
