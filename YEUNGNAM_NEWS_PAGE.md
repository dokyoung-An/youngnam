# 영남엔지니어링 공지사항 페이지 기획서

## 📋 페이지 개요

### URL 구조
```
/news                    # 메인 (뉴스 탭)
/news?tab=notice         # 공지사항 탭
/news/[id]               # 상세 페이지
```

### 목적
- 회사 뉴스 및 공지사항 게시
- 뉴스: 크롤링으로 자동 수집 (국토부, 건설업계 소식)
- 공지사항: 회사 공지 수동 등록

---

## 🎨 페이지 구조

```
┌─────────────────────────────────────────────┐
│ PAGE HEADER                                  │
│ "소식" 타이틀                                │
│ "영남엔지니어링의 최신 소식을 확인하세요"    │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│ TABS                                         │
│ [뉴스] [공지사항]                            │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│ BOARD LIST                                   │
│                                              │
│ ┌────┬─────────────────┬─────────────┐      │
│ │번호│ 제목            │ 작성일      │      │
│ ├────┼─────────────────┼─────────────┤      │
│ │ 50 │ 국토부, 2024... │ 2024.03.15  │      │
│ │ 49 │ 건설업계 최신.. │ 2024.03.14  │      │
│ │... │ ...             │ ...         │      │
│ │ 41 │ ...             │ 2024.03.01  │      │
│ └────┴─────────────────┴─────────────┘      │
│                                              │
│ [1] [2] [3] [4] [5] ... [10]                │
└─────────────────────────────────────────────┘
```

---

## 📄 상세 디자인

### 1. Page Header

```tsx
<section className="py-16 bg-gradient-to-br from-primary-900 to-primary-700 text-white">
  <div className="container mx-auto px-4 text-center">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <p className="text-sm tracking-widest mb-4 opacity-90">
        NEWS & NOTICE
      </p>
      <h1 className="text-5xl font-bold mb-6">
        소식
      </h1>
      <p className="text-xl opacity-90">
        영남엔지니어링의 최신 소식을 확인하세요
      </p>
    </motion.div>
  </div>
</section>
```

---

### 2. Tabs Navigation

```tsx
<section className="sticky top-0 z-40 bg-white border-b border-gray-200">
  <div className="container mx-auto px-4">
    <nav className="flex gap-8">
      <button
        onClick={() => setActiveTab('news')}
        className={`
          py-4 px-2 font-medium transition-colors
          border-b-2 whitespace-nowrap
          ${activeTab === 'news'
            ? 'border-primary-500 text-primary-600'
            : 'border-transparent text-gray-600 hover:text-gray-900'
          }
        `}
      >
        <div className="flex items-center gap-2">
          <Newspaper className="w-5 h-5" />
          <span>뉴스</span>
          <span className="px-2 py-0.5 text-xs bg-primary-100 text-primary-600 rounded-full">
            {newsCount}
          </span>
        </div>
      </button>
      
      <button
        onClick={() => setActiveTab('notice')}
        className={`
          py-4 px-2 font-medium transition-colors
          border-b-2 whitespace-nowrap
          ${activeTab === 'notice'
            ? 'border-primary-500 text-primary-600'
            : 'border-transparent text-gray-600 hover:text-gray-900'
          }
        `}
      >
        <div className="flex items-center gap-2">
          <Bell className="w-5 h-5" />
          <span>공지사항</span>
          <span className="px-2 py-0.5 text-xs bg-primary-100 text-primary-600 rounded-full">
            {noticeCount}
          </span>
        </div>
      </button>
    </nav>
  </div>
</section>
```

---

### 3. Board List (게시판)

```tsx
<section className="py-24 bg-gray-50">
  <div className="container mx-auto px-4">
    <div className="max-w-6xl mx-auto">
      {/* 검색 및 필터 */}
      <div className="mb-8 flex flex-col sm:flex-row gap-4 justify-between">
        {/* 검색 */}
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            placeholder="제목 검색..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="
              w-full px-4 py-3 pl-12 
              border border-gray-300 rounded-lg
              focus:ring-2 focus:ring-primary-500 focus:border-transparent
            "
          />
          <Search className="
            absolute left-4 top-1/2 -translate-y-1/2 
            w-5 h-5 text-gray-400
          " />
        </div>
        
        {/* 정렬 */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="
            px-4 py-3 border border-gray-300 rounded-lg
            focus:ring-2 focus:ring-primary-500
          "
        >
          <option value="latest">최신순</option>
          <option value="oldest">오래된순</option>
          <option value="views">조회수순</option>
        </select>
      </div>
      
      {/* 게시판 테이블 */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        {/* 테이블 헤더 (Desktop) */}
        <div className="hidden md:grid md:grid-cols-12 gap-4 p-4 bg-gray-50 border-b border-gray-200 font-medium text-gray-700">
          <div className="col-span-1 text-center">번호</div>
          <div className="col-span-7">제목</div>
          <div className="col-span-2 text-center">작성일</div>
          <div className="col-span-2 text-center">조회</div>
        </div>
        
        {/* 게시글 목록 */}
        <div className="divide-y divide-gray-200">
          {currentPosts.map((post) => (
            <Link
              key={post.id}
              href={`/news/${post.id}`}
              className="
                grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 
                p-4 hover:bg-gray-50 transition-colors
                cursor-pointer group
              "
            >
              {/* 번호 (Desktop) */}
              <div className="hidden md:flex md:col-span-1 items-center justify-center text-gray-500">
                {post.isNotice ? (
                  <span className="px-2 py-1 bg-primary-500 text-white text-xs font-bold rounded">
                    공지
                  </span>
                ) : (
                  <span>{post.number}</span>
                )}
              </div>
              
              {/* 제목 */}
              <div className="md:col-span-7">
                {/* 모바일: 번호 + 제목 */}
                <div className="flex items-start gap-3 md:block">
                  <div className="md:hidden flex-shrink-0">
                    {post.isNotice ? (
                      <span className="px-2 py-1 bg-primary-500 text-white text-xs font-bold rounded">
                        공지
                      </span>
                    ) : (
                      <span className="text-sm text-gray-500">{post.number}</span>
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-1">
                      {post.title}
                      {post.isNew && (
                        <span className="ml-2 px-1.5 py-0.5 bg-red-500 text-white text-xs rounded">
                          NEW
                        </span>
                      )}
                    </h3>
                    
                    {/* 모바일: 날짜 & 조회수 */}
                    <div className="md:hidden flex items-center gap-4 mt-2 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {formatDate(post.createdAt)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        {post.views.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* 작성일 (Desktop) */}
              <div className="hidden md:flex md:col-span-2 items-center justify-center text-gray-600">
                {formatDate(post.createdAt)}
              </div>
              
              {/* 조회수 (Desktop) */}
              <div className="hidden md:flex md:col-span-2 items-center justify-center text-gray-600">
                <Eye className="w-4 h-4 mr-1" />
                {post.views.toLocaleString()}
              </div>
            </Link>
          ))}
        </div>
        
        {/* 빈 목록 */}
        {currentPosts.length === 0 && (
          <div className="p-16 text-center text-gray-500">
            <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>등록된 게시글이 없습니다</p>
          </div>
        )}
      </div>
      
      {/* 페이지네이션 */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  </div>
</section>
```

**날짜 포맷 함수:**
```typescript
function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).replace(/\. /g, '.').replace(/\.$/, '')
}
```

---

### 4. Pagination Component

```tsx
// src/components/news/Pagination.tsx

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange
}: PaginationProps) {
  // 페이지 번호 배열 생성
  const getPageNumbers = () => {
    const pages = []
    const maxVisible = 5
    
    let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2))
    let endPage = Math.min(totalPages, startPage + maxVisible - 1)
    
    if (endPage - startPage + 1 < maxVisible) {
      startPage = Math.max(1, endPage - maxVisible + 1)
    }
    
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i)
    }
    
    return pages
  }
  
  return (
    <div className="mt-12 flex items-center justify-center gap-2">
      {/* 처음으로 */}
      <button
        onClick={() => onPageChange(1)}
        disabled={currentPage === 1}
        className="
          p-2 rounded-lg border border-gray-300
          hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed
          transition-colors
        "
        aria-label="첫 페이지"
      >
        <ChevronsLeft className="w-5 h-5" />
      </button>
      
      {/* 이전 */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="
          p-2 rounded-lg border border-gray-300
          hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed
          transition-colors
        "
        aria-label="이전 페이지"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      
      {/* 페이지 번호 */}
      {getPageNumbers().map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`
            min-w-[40px] h-10 px-3 rounded-lg font-medium
            transition-colors
            ${currentPage === page
              ? 'bg-primary-500 text-white'
              : 'border border-gray-300 hover:bg-gray-50'
            }
          `}
        >
          {page}
        </button>
      ))}
      
      {/* 다음 */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="
          p-2 rounded-lg border border-gray-300
          hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed
          transition-colors
        "
        aria-label="다음 페이지"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
      
      {/* 마지막으로 */}
      <button
        onClick={() => onPageChange(totalPages)}
        disabled={currentPage === totalPages}
        className="
          p-2 rounded-lg border border-gray-300
          hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed
          transition-colors
        "
        aria-label="마지막 페이지"
      >
        <ChevronsRight className="w-5 h-5" />
      </button>
      
      {/* 페이지 정보 */}
      <span className="ml-4 text-sm text-gray-600">
        {currentPage} / {totalPages}
      </span>
    </div>
  )
}
```

---

### 5. 상세 페이지 (/news/[id])

```tsx
<section className="py-24 bg-white">
  <div className="container mx-auto px-4">
    <div className="max-w-4xl mx-auto">
      {/* 브레드크럼 */}
      <nav className="mb-8 flex items-center gap-2 text-sm text-gray-600">
        <Link href="/" className="hover:text-primary-600">홈</Link>
        <ChevronRight className="w-4 h-4" />
        <Link href="/news" className="hover:text-primary-600">소식</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-900">{post.category}</span>
      </nav>
      
      {/* 헤더 */}
      <div className="mb-8 pb-8 border-b border-gray-200">
        {/* 카테고리 뱃지 */}
        <div className="mb-4">
          <span className={`
            inline-block px-3 py-1 text-sm font-medium rounded-full
            ${post.category === 'news' 
              ? 'bg-blue-100 text-blue-700' 
              : 'bg-green-100 text-green-700'}
          `}>
            {post.category === 'news' ? '뉴스' : '공지사항'}
          </span>
        </div>
        
        {/* 제목 */}
        <h1 className="text-4xl font-bold mb-6 text-gray-900">
          {post.title}
        </h1>
        
        {/* 메타 정보 */}
        <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(post.createdAt)}</span>
          </div>
          <div className="flex items-center gap-2">
            <Eye className="w-4 h-4" />
            <span>조회 {post.views.toLocaleString()}</span>
          </div>
          {post.source && (
            <div className="flex items-center gap-2">
              <Link2 className="w-4 h-4" />
              <span>출처: {post.source}</span>
            </div>
          )}
        </div>
      </div>
      
      {/* 본문 */}
      <div className="prose prose-lg max-w-none mb-12">
        {/* 썸네일 이미지 */}
        {post.thumbnail && (
          <div className="mb-8 rounded-xl overflow-hidden">
            <Image
              src={post.thumbnail}
              alt={post.title}
              width={800}
              height={400}
              className="w-full"
            />
          </div>
        )}
        
        {/* 내용 */}
        <div 
          className="text-gray-700 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
        
        {/* 원문 링크 (뉴스인 경우) */}
        {post.sourceUrl && (
          <div className="mt-8 p-4 bg-gray-50 rounded-lg">
            <a
              href={post.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium"
            >
              <ExternalLink className="w-5 h-5" />
              <span>원문 보기</span>
            </a>
          </div>
        )}
      </div>
      
      {/* 하단 네비게이션 */}
      <div className="border-t border-gray-200 pt-8 space-y-4">
        {/* 이전 글 */}
        {prevPost && (
          <Link
            href={`/news/${prevPost.id}`}
            className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <ChevronUp className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm text-gray-500 mb-1">이전 글</p>
                <p className="font-medium group-hover:text-primary-600 transition-colors">
                  {prevPost.title}
                </p>
              </div>
            </div>
          </Link>
        )}
        
        {/* 다음 글 */}
        {nextPost && (
          <Link
            href={`/news/${nextPost.id}`}
            className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <ChevronDown className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm text-gray-500 mb-1">다음 글</p>
                <p className="font-medium group-hover:text-primary-600 transition-colors">
                  {nextPost.title}
                </p>
              </div>
            </div>
          </Link>
        )}
      </div>
      
      {/* 목록으로 */}
      <div className="mt-8 text-center">
        <Link
          href="/news"
          className="inline-flex items-center gap-2 px-6 py-3 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium transition-colors"
        >
          <List className="w-5 h-5" />
          <span>목록으로</span>
        </Link>
      </div>
    </div>
  </div>
</section>
```

---

## 📊 데이터 구조

### Post 타입

```typescript
// src/types/news.ts

export interface NewsPost {
  id: string
  category: 'news' | 'notice'
  title: string
  content: string
  thumbnail?: string
  source?: string        // 출처 (예: 국토교통부)
  sourceUrl?: string     // 원문 링크
  views: number
  isNotice: boolean      // 공지사항 상단 고정
  isNew: boolean         // NEW 뱃지 (3일 이내)
  createdAt: string
  updatedAt: string
}

export interface PaginationData {
  posts: NewsPost[]
  currentPage: number
  totalPages: number
  totalPosts: number
  postsPerPage: number
}
```

---

## 🤖 뉴스 크롤링 시스템 (향후 구현)

### 크롤링 대상
- 국토교통부 보도자료
- 건설경제 뉴스
- 대한토목학회 소식
- 기타 엔지니어링 업계 뉴스

### 크롤링 스크립트

```typescript
// src/lib/crawlers/molit-news.ts
// 국토교통부 뉴스 크롤링 예시

import * as cheerio from 'cheerio'
import { prisma } from '@/lib/prisma'

interface CrawledNews {
  title: string
  content: string
  sourceUrl: string
  publishedAt: string
}

export async function crawlMolitNews() {
  try {
    const response = await fetch('https://www.molit.go.kr/USR/NEWS/m_71/lst.jsp')
    const html = await response.text()
    const $ = cheerio.load(html)
    
    const newsList: CrawledNews[] = []
    
    // 뉴스 항목 파싱
    $('.board_list tbody tr').each((index, element) => {
      if (index >= 10) return // 최근 10개만
      
      const title = $(element).find('.title a').text().trim()
      const link = $(element).find('.title a').attr('href')
      const date = $(element).find('.date').text().trim()
      
      if (title && link) {
        newsList.push({
          title,
          content: '', // 상세 페이지에서 가져오기
          sourceUrl: `https://www.molit.go.kr${link}`,
          publishedAt: date
        })
      }
    })
    
    // 각 뉴스 상세 내용 가져오기
    for (const news of newsList) {
      const detailResponse = await fetch(news.sourceUrl)
      const detailHtml = await detailResponse.text()
      const $detail = cheerio.load(detailHtml)
      
      news.content = $detail('.view_con').html() || ''
      
      // DB에 저장
      await prisma.newsPost.create({
        data: {
          category: 'news',
          title: news.title,
          content: news.content,
          source: '국토교통부',
          sourceUrl: news.sourceUrl,
          views: 0,
          isNotice: false,
          createdAt: new Date(news.publishedAt)
        }
      })
    }
    
    console.log(`✅ ${newsList.length}개의 뉴스 수집 완료`)
    
  } catch (error) {
    console.error('❌ 크롤링 실패:', error)
  }
}
```

### Cron Job 설정 (Vercel)

```typescript
// src/app/api/cron/crawl-news/route.ts

import { NextResponse } from 'next/server'
import { crawlMolitNews } from '@/lib/crawlers/molit-news'

export async function GET(request: Request) {
  // 보안: Vercel Cron Secret 확인
  const authHeader = request.headers.get('authorization')
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  
  try {
    await crawlMolitNews()
    
    return NextResponse.json({
      success: true,
      message: '뉴스 크롤링 완료'
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error.message
    }, { status: 500 })
  }
}
```

```json
// vercel.json
{
  "crons": [
    {
      "path": "/api/cron/crawl-news",
      "schedule": "0 9 * * *"
    }
  ]
}
```

---

## 🗄️ 데이터베이스 스키마 (Prisma)

```prisma
// prisma/schema.prisma

model NewsPost {
  id          String   @id @default(cuid())
  category    String   // 'news' | 'notice'
  title       String
  content     String   @db.Text
  thumbnail   String?
  source      String?
  sourceUrl   String?
  views       Int      @default(0)
  isNotice    Boolean  @default(false)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
  @@index([category])
  @@index([createdAt(sort: Desc)])
  @@index([isNotice, createdAt(sort: Desc)])
}
```

---

## 💻 페이지 구현

### 메인 페이지

```tsx
// src/app/news/page.tsx

'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import BoardList from '@/components/news/BoardList'
import Pagination from '@/components/news/Pagination'

const POSTS_PER_PAGE = 10

export default function NewsPage() {
  const searchParams = useSearchParams()
  const initialTab = searchParams.get('tab') || 'news'
  
  const [activeTab, setActiveTab] = useState<'news' | 'notice'>(initialTab)
  const [currentPage, setCurrentPage] = useState(1)
  const [posts, setPosts] = useState<NewsPost[]>([])
  const [loading, setLoading] = useState(true)
  
  // 데이터 가져오기
  useEffect(() => {
    async function fetchPosts() {
      setLoading(true)
      
      const response = await fetch(
        `/api/news?category=${activeTab}&page=${currentPage}&limit=${POSTS_PER_PAGE}`
      )
      const data = await response.json()
      
      setPosts(data.posts)
      setLoading(false)
    }
    
    fetchPosts()
  }, [activeTab, currentPage])
  
  // 탭 변경 시 1페이지로
  const handleTabChange = (tab: 'news' | 'notice') => {
    setActiveTab(tab)
    setCurrentPage(1)
  }
  
  return (
    <>
      {/* Header */}
      <PageHeader />
      
      {/* Tabs */}
      <Tabs activeTab={activeTab} onTabChange={handleTabChange} />
      
      {/* Board List */}
      <BoardList
        posts={posts}
        loading={loading}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />
    </>
  )
}
```

### API Route

```typescript
// src/app/api/news/route.ts

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const category = searchParams.get('category') || 'news'
  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '10')
  const search = searchParams.get('search')
  
  try {
    // 검색 조건
    const where = {
      category,
      ...(search && {
        title: {
          contains: search
        }
      })
    }
    
    // 전체 개수
    const totalPosts = await prisma.newsPost.count({ where })
    
    // 게시글 목록
    const posts = await prisma.newsPost.findMany({
      where,
      orderBy: [
        { isNotice: 'desc' },  // 공지사항 우선
        { createdAt: 'desc' }   // 최신순
      ],
      skip: (page - 1) * limit,
      take: limit
    })
    
    // NEW 뱃지 (3일 이내)
    const threeDaysAgo = new Date()
    threeDaysAgo.setDate(threeDaysAgo.getDate() - 3)
    
    const postsWithNew = posts.map((post, index) => ({
      ...post,
      number: totalPosts - ((page - 1) * limit) - index,
      isNew: new Date(post.createdAt) > threeDaysAgo
    }))
    
    return NextResponse.json({
      posts: postsWithNew,
      currentPage: page,
      totalPages: Math.ceil(totalPosts / limit),
      totalPosts
    })
    
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch posts' },
      { status: 500 }
    )
  }
}
```

---

## 🎨 CSS 스타일 가이드

### Tailwind CSS 설정

```typescript
// tailwind.config.ts 확장

module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e6f0ff',
          500: '#005196',  // 메인 네이비
          600: '#004177',
          700: '#003158',
        },
      },
      gridTemplateColumns: {
        'board': '1fr 7fr 2fr 2fr',  // 번호/제목/날짜/조회
      },
    },
  },
}
```

---

### 게시판 스타일

```css
/* src/styles/board.css */

/* 테이블 헤더 */
.board-header {
  @apply hidden md:grid md:grid-cols-12 gap-4 
         p-4 bg-gray-50 border-b border-gray-200 
         font-medium text-gray-700 text-sm;
}

/* 게시글 행 */
.board-row {
  @apply grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 
         p-4 hover:bg-gray-50 transition-all duration-200
         cursor-pointer group
         border-b border-gray-100 last:border-b-0;
}

.board-row:hover {
  @apply bg-gray-50 shadow-sm;
}

/* 번호 컬럼 */
.board-number {
  @apply hidden md:flex md:col-span-1 
         items-center justify-center 
         text-gray-500 font-medium;
}

/* 제목 컬럼 */
.board-title-col {
  @apply md:col-span-7;
}

/* 날짜 컬럼 */
.board-date {
  @apply hidden md:flex md:col-span-2 
         items-center justify-center 
         text-gray-600 text-sm;
}

/* 조회수 컬럼 */
.board-views {
  @apply hidden md:flex md:col-span-2 
         items-center justify-center 
         text-gray-600 text-sm;
}

/* 공지사항 뱃지 */
.notice-badge {
  @apply inline-block px-2 py-1 
         bg-primary-500 text-white 
         text-xs font-bold rounded
         shadow-sm;
}

/* NEW 뱃지 */
.new-badge {
  @apply inline-block ml-2 px-1.5 py-0.5 
         bg-red-500 text-white 
         text-xs font-bold rounded
         animate-pulse;
}

/* 제목 */
.board-title {
  @apply font-medium text-gray-900 
         group-hover:text-primary-600 
         transition-colors duration-200
         line-clamp-1;
}

/* 모바일 메타 정보 */
.board-meta-mobile {
  @apply md:hidden flex items-center gap-4 
         mt-2 text-sm text-gray-500;
}
```

---

### 탭 스타일

```css
/* 탭 네비게이션 */
.tabs-nav {
  @apply flex gap-8 border-b border-gray-200;
}

/* 탭 버튼 */
.tab-button {
  @apply py-4 px-2 font-medium 
         transition-all duration-200
         border-b-2 whitespace-nowrap
         relative;
}

/* 활성 탭 */
.tab-button-active {
  @apply border-primary-500 text-primary-600;
}

/* 비활성 탭 */
.tab-button-inactive {
  @apply border-transparent text-gray-600 
         hover:text-gray-900 hover:border-gray-300;
}

/* 탭 카운트 뱃지 */
.tab-count {
  @apply px-2 py-0.5 text-xs 
         bg-primary-100 text-primary-600 
         rounded-full ml-2;
}
```

---

### 페이지네이션 스타일

```css
/* 페이지네이션 컨테이너 */
.pagination {
  @apply mt-12 flex items-center justify-center gap-2;
}

/* 페이지 버튼 (화살표) */
.pagination-arrow {
  @apply p-2 rounded-lg border border-gray-300
         hover:bg-gray-50 hover:border-gray-400
         disabled:opacity-50 disabled:cursor-not-allowed
         disabled:hover:bg-white disabled:hover:border-gray-300
         transition-all duration-200;
}

/* 활성 페이지 버튼 */
.pagination-active {
  @apply min-w-[40px] h-10 px-3 rounded-lg 
         font-medium bg-primary-500 text-white
         shadow-md
         hover:bg-primary-600
         transition-all duration-200;
}

/* 비활성 페이지 버튼 */
.pagination-inactive {
  @apply min-w-[40px] h-10 px-3 rounded-lg 
         font-medium border border-gray-300 
         text-gray-700
         hover:bg-gray-50 hover:border-gray-400
         transition-all duration-200;
}

/* 페이지 정보 텍스트 */
.pagination-info {
  @apply ml-4 text-sm text-gray-600 font-medium;
}
```

---

### 검색 & 필터 스타일

```css
/* 검색 컨테이너 */
.search-container {
  @apply relative flex-1 max-w-md;
}

/* 검색 인풋 */
.search-input {
  @apply w-full px-4 py-3 pl-12 
         border border-gray-300 rounded-lg
         focus:ring-2 focus:ring-primary-500 
         focus:border-transparent
         transition-all duration-200
         placeholder:text-gray-400;
}

/* 검색 아이콘 */
.search-icon {
  @apply absolute left-4 top-1/2 -translate-y-1/2 
         w-5 h-5 text-gray-400;
}

/* 정렬 셀렉트 */
.sort-select {
  @apply px-4 py-3 border border-gray-300 rounded-lg
         focus:ring-2 focus:ring-primary-500 
         focus:border-transparent
         transition-all
         bg-white appearance-none
         bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%236B7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E")]
         bg-[length:1.5em_1.5em]
         bg-[right_0.5rem_center]
         bg-no-repeat
         pr-10;
}
```

---

### 상세 페이지 스타일

```css
/* 브레드크럼 */
.breadcrumb {
  @apply mb-8 flex items-center gap-2 
         text-sm text-gray-600;
}

.breadcrumb-link {
  @apply hover:text-primary-600 transition-colors;
}

.breadcrumb-current {
  @apply text-gray-900 font-medium;
}

/* 카테고리 뱃지 */
.category-badge-news {
  @apply inline-block px-3 py-1 
         text-sm font-medium rounded-full
         bg-blue-100 text-blue-700;
}

.category-badge-notice {
  @apply inline-block px-3 py-1 
         text-sm font-medium rounded-full
         bg-green-100 text-green-700;
}

/* 메타 정보 */
.post-meta {
  @apply flex flex-wrap items-center gap-6 
         text-sm text-gray-600;
}

.post-meta-item {
  @apply flex items-center gap-2;
}

/* 본문 */
.post-content {
  @apply prose prose-lg max-w-none;
}

.post-content h2 {
  @apply text-2xl font-bold mt-8 mb-4 text-gray-900;
}

.post-content h3 {
  @apply text-xl font-bold mt-6 mb-3 text-gray-900;
}

.post-content p {
  @apply text-gray-700 leading-relaxed mb-4;
}

.post-content img {
  @apply rounded-xl my-6;
}

.post-content a {
  @apply text-primary-600 hover:text-primary-700 underline;
}

/* 원문 링크 박스 */
.source-link-box {
  @apply mt-8 p-4 bg-gray-50 rounded-lg
         border border-gray-200;
}

.source-link {
  @apply flex items-center gap-2 
         text-primary-600 hover:text-primary-700 
         font-medium transition-colors;
}

/* 이전/다음 글 네비게이션 */
.post-nav {
  @apply border-t border-gray-200 pt-8 space-y-4;
}

.post-nav-link {
  @apply flex items-center justify-between 
         p-4 bg-gray-50 rounded-lg 
         hover:bg-gray-100 transition-colors 
         group;
}

.post-nav-title {
  @apply font-medium 
         group-hover:text-primary-600 
         transition-colors;
}
```

---

### 빈 상태 (Empty State)

```css
/* 빈 목록 */
.empty-state {
  @apply p-16 text-center text-gray-500;
}

.empty-state-icon {
  @apply w-12 h-12 mx-auto mb-4 opacity-50;
}

.empty-state-text {
  @apply text-lg font-medium;
}
```

---

### 로딩 스타일

```css
/* 스켈레톤 로더 */
.skeleton {
  @apply animate-pulse bg-gray-200 rounded;
}

.skeleton-text {
  @apply h-4 bg-gray-200 rounded;
}

.skeleton-title {
  @apply h-6 bg-gray-200 rounded w-3/4;
}

/* 로딩 스피너 */
.spinner {
  @apply w-8 h-8 border-4 border-gray-200 
         border-t-primary-500 rounded-full 
         animate-spin;
}

/* 로딩 오버레이 */
.loading-overlay {
  @apply absolute inset-0 bg-white/80 
         flex items-center justify-center
         backdrop-blur-sm;
}
```

---

### 애니메이션

```css
/* 페이드인 */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-in {
  animation: fadeIn 0.3s ease-out;
}

/* 스태거 애니메이션 */
.stagger-item {
  opacity: 0;
  animation: fadeIn 0.4s ease-out forwards;
}

.stagger-item:nth-child(1) { animation-delay: 0.05s; }
.stagger-item:nth-child(2) { animation-delay: 0.1s; }
.stagger-item:nth-child(3) { animation-delay: 0.15s; }
.stagger-item:nth-child(4) { animation-delay: 0.2s; }
.stagger-item:nth-child(5) { animation-delay: 0.25s; }

/* 슬라이드 인 */
@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.slide-in {
  animation: slideIn 0.4s ease-out;
}
```

---

### 반응형 스타일

```css
/* 모바일 (<768px) */
@media (max-width: 767px) {
  .board-header {
    display: none;
  }
  
  .board-row {
    grid-template-columns: 1fr;
    padding: 1rem;
  }
  
  .board-number,
  .board-date,
  .board-views {
    display: none;
  }
  
  .board-meta-mobile {
    display: flex;
  }
  
  .tabs-nav {
    gap: 1rem;
  }
  
  .pagination {
    gap: 0.5rem;
  }
  
  .pagination-info {
    margin-left: 1rem;
    font-size: 0.75rem;
  }
}

/* 태블릿 (768px-1023px) */
@media (min-width: 768px) and (max-width: 1023px) {
  .board-title-col {
    grid-column: span 6;
  }
  
  .board-date,
  .board-views {
    grid-column: span 2;
  }
}

/* 데스크탑 (1024px+) */
@media (min-width: 1024px) {
  .board-row:hover {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  }
}
```

---

### 다크모드 지원 (선택사항)

```css
/* 다크모드 클래스 */
@media (prefers-color-scheme: dark) {
  .board-header {
    @apply bg-gray-800 text-gray-300 border-gray-700;
  }
  
  .board-row {
    @apply border-gray-800 hover:bg-gray-800;
  }
  
  .board-title {
    @apply text-gray-100 group-hover:text-primary-400;
  }
  
  .pagination-inactive {
    @apply bg-gray-800 border-gray-700 text-gray-300;
  }
}
```

---

### 프린트 스타일

```css
@media print {
  /* 프린트 시 숨기기 */
  .tabs-nav,
  .search-container,
  .sort-select,
  .pagination,
  .post-nav {
    display: none !important;
  }
  
  /* 배경색 제거 */
  .board-row,
  .board-header {
    background: white !important;
    border: 1px solid #ddd !important;
  }
  
  /* 링크 URL 표시 */
  .source-link::after {
    content: " (" attr(href) ")";
    font-size: 0.8em;
    color: #666;
  }
}
```

---

### 접근성 (a11y)

```css
/* 포커스 스타일 */
.board-row:focus-visible {
  @apply outline-2 outline-offset-2 outline-primary-500;
}

.pagination-button:focus-visible,
.tab-button:focus-visible {
  @apply outline-2 outline-offset-2 outline-primary-500;
}

/* 스크린 리더 전용 */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

/* 키보드 네비게이션 */
.board-row:focus {
  @apply bg-primary-50 outline-none ring-2 ring-primary-500;
}
```

---

### CSS 변수

```css
/* globals.css */
:root {
  /* 게시판 */
  --board-row-height: 60px;
  --board-hover-bg: #f9fafb;
  --board-border: #e5e7eb;
  
  /* 페이지네이션 */
  --pagination-active-bg: #005196;
  --pagination-hover-bg: #f9fafb;
  
  /* 애니메이션 */
  --transition-fast: 150ms;
  --transition-base: 200ms;
  --transition-slow: 300ms;
}

/* 사용 예시 */
.board-row {
  min-height: var(--board-row-height);
  border-bottom: 1px solid var(--board-border);
  transition: all var(--transition-base);
}

.board-row:hover {
  background-color: var(--board-hover-bg);
}
```

---

**이제 CSS 스타일 가이드가 완벽하게 포함되었습니다! 🎨**

---

## ✅ 개발 체크리스트

### 페이지
- [ ] /news (목록 - 뉴스 탭)
- [ ] /news?tab=notice (목록 - 공지사항 탭)
- [ ] /news/[id] (상세 페이지)

### 기능
- [ ] 탭 전환 (뉴스/공지사항)
- [ ] 검색 기능
- [ ] 정렬 (최신순/오래된순/조회수순)
- [ ] 페이지네이션 (10개씩)
- [ ] 조회수 카운트
- [ ] NEW 뱃지 (3일 이내)
- [ ] 공지사항 상단 고정

### 데이터베이스
- [ ] Prisma 스키마
- [ ] 마이그레이션
- [ ] 시드 데이터

### 크롤링 (향후)
- [ ] 국토교통부 크롤러
- [ ] Vercel Cron 설정
- [ ] 중복 체크
- [ ] 에러 핸들링

### SEO
- [ ] 메타데이터
- [ ] OG 이미지
- [ ] 구조화 데이터 (Article)

---

## 📱 반응형

### Desktop (1024px+)
- 테이블 형태 (번호/제목/날짜/조회)
- 12컬럼 그리드

### Mobile (~767px)
- 카드 형태
- 번호 + 제목 세로 스택
- 날짜/조회수 하단 표시

---

**완성입니다! 게시판 형태의 뉴스/공지사항 페이지와 향후 크롤링 시스템까지 모두 포함되어 있습니다! 📰**
