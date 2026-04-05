# 영남엔지니어링 문의하기 페이지 기획서

## 📋 페이지 개요

### URL
```
/contact
```

### 목적
- 프로젝트 문의 접수
- 회사 위치 안내
- 빠른 상담 연결

---

## 🎨 페이지 구조

```
┌─────────────────────────────────────────────┐
│ PAGE HEADER                                  │
│ "문의하기" 타이틀                            │
│ "프로젝트 문의는 언제든지 환영합니다"        │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│ LOCATION MAP (오시는 길)                     │
│ Google Maps 임베드                           │
│ + 주소, 전화번호, 이메일 정보                │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│ CONTACT FORM SECTION                         │
│                                              │
│ [좌: CTA 메시지]  [우: 입력 폼]             │
│                                              │
│ 영남엔지니어링에   - 성함*                   │
│ 맡겨주세요         - 연락처*                 │
│                    - 회사명                  │
│ [서비스 아이콘들]  - 서비스 선택*            │
│                    - 문의 내용*              │
│                    - 첨부파일 (10MB 이하)    │
│                    [제출하기]                │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│ QUICK CONTACT                                │
│ 빠른 상담 (전화, 이메일, 카카오톡)           │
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
        CONTACT US
      </p>
      <h1 className="text-5xl font-bold mb-6">
        문의하기
      </h1>
      <p className="text-xl opacity-90">
        프로젝트 문의는 언제든지 환영합니다<br/>
        최고의 기술력으로 함께하겠습니다
      </p>
    </motion.div>
  </div>
</section>
```

---

### 2. Location Map (오시는 길)

```tsx
<section className="py-24 bg-white">
  <div className="container mx-auto px-4">
    {/* 섹션 타이틀 */}
    <div className="text-center mb-16">
      <h2 className="text-3xl font-bold mb-4">오시는 길</h2>
      <p className="text-gray-600">
        영남엔지니어링 본사 위치 및 교통편 안내
      </p>
    </div>
    
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      {/* Google Maps */}
      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3165.5!2d127.1!3d37.4!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM!5e0!3m2!1sko!2skr!4v1234567890"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0"
        />
      </div>
      
      {/* 회사 정보 */}
      <div className="flex flex-col justify-center space-y-8">
        {/* 주소 */}
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-primary-100 
                        flex items-center justify-center flex-shrink-0">
            <MapPin className="w-6 h-6 text-primary-600" />
          </div>
          <div>
            <h3 className="font-bold mb-2">주소</h3>
            <p className="text-gray-700">
              서울특별시 강남구 테헤란로 123<br/>
              영남빌딩 10층 (우: 06234)
            </p>
          </div>
        </div>
        
        {/* 전화 */}
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-primary-100 
                        flex items-center justify-center flex-shrink-0">
            <Phone className="w-6 h-6 text-primary-600" />
          </div>
          <div>
            <h3 className="font-bold mb-2">전화번호</h3>
            <a 
              href="tel:02-1234-5678"
              className="text-gray-700 hover:text-primary-600 transition-colors"
            >
              02-1234-5678
            </a>
          </div>
        </div>
        
        {/* 이메일 */}
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-primary-100 
                        flex items-center justify-center flex-shrink-0">
            <Mail className="w-6 h-6 text-primary-600" />
          </div>
          <div>
            <h3 className="font-bold mb-2">이메일</h3>
            <a 
              href="mailto:contact@yeungnam-eng.co.kr"
              className="text-gray-700 hover:text-primary-600 transition-colors"
            >
              contact@yeungnam-eng.co.kr
            </a>
          </div>
        </div>
        
        {/* 운영 시간 */}
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-primary-100 
                        flex items-center justify-center flex-shrink-0">
            <Clock className="w-6 h-6 text-primary-600" />
          </div>
          <div>
            <h3 className="font-bold mb-2">운영 시간</h3>
            <p className="text-gray-700">
              평일: 09:00 - 18:00<br/>
              토·일·공휴일 휴무
            </p>
          </div>
        </div>
        
        {/* 대중교통 */}
        <div className="bg-gray-50 rounded-xl p-6">
          <h3 className="font-bold mb-3 flex items-center gap-2">
            <Navigation className="w-5 h-5 text-primary-600" />
            대중교통 이용
          </h3>
          <div className="space-y-2 text-sm text-gray-700">
            <p>🚇 지하철 2호선 삼성역 5번 출구 도보 5분</p>
            <p>🚌 버스 146, 301, 401번 삼성역 정류장 하차</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
```

**Google Maps URL 설정:**
```
실제 주소로 Google Maps URL 생성:
1. Google Maps에서 회사 주소 검색
2. 공유 > 지도 퍼가기
3. iframe 코드 복사
4. src 속성의 URL 사용
```

---

### 3. Contact Form Section

```tsx
<section className="py-24 bg-gray-50">
  <div className="container mx-auto px-4">
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* 좌측: CTA 메시지 */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="flex flex-col justify-center"
        >
          {/* 메인 메시지 */}
          <h2 className="text-4xl font-bold mb-6">
            영남엔지니어링에<br/>
            <span className="text-primary-600">맡겨주세요</span>
          </h2>
          
          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            30년의 노하우와 기술력으로<br/>
            최고의 엔지니어링 솔루션을 제공합니다
          </p>
          
          {/* 서비스 아이콘 */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            {services.map((service) => (
              <div 
                key={service.id}
                className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm"
              >
                <div className="w-10 h-10 rounded-lg bg-primary-100 
                              flex items-center justify-center">
                  <service.icon className="w-5 h-5 text-primary-600" />
                </div>
                <span className="font-medium text-sm">
                  {service.label}
                </span>
              </div>
            ))}
          </div>
          
          {/* 추가 정보 */}
          <div className="bg-primary-50 rounded-xl p-6">
            <h3 className="font-bold mb-3">📞 빠른 상담이 필요하신가요?</h3>
            <div className="space-y-2">
              <a 
                href="tel:02-1234-5678"
                className="flex items-center gap-2 text-gray-700 hover:text-primary-600"
              >
                <Phone className="w-4 h-4" />
                <span>02-1234-5678</span>
              </a>
              <a 
                href="mailto:contact@yeungnam-eng.co.kr"
                className="flex items-center gap-2 text-gray-700 hover:text-primary-600"
              >
                <Mail className="w-4 h-4" />
                <span>contact@yeungnam-eng.co.kr</span>
              </a>
            </div>
          </div>
        </motion.div>
        
        {/* 우측: 입력 폼 */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="bg-white rounded-2xl shadow-xl p-8"
        >
          <form onSubmit={handleSubmit}>
            {/* 성함 */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                성함 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg
                         focus:ring-2 focus:ring-primary-500 focus:border-transparent
                         transition-all"
                placeholder="홍길동"
              />
            </div>
            
            {/* 연락처 */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                연락처 <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                required
                pattern="[0-9]{2,3}-[0-9]{3,4}-[0-9]{4}"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg
                         focus:ring-2 focus:ring-primary-500 focus:border-transparent
                         transition-all"
                placeholder="010-1234-5678"
              />
            </div>
            
            {/* 회사명 */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                회사명
              </label>
              <input
                type="text"
                name="company"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg
                         focus:ring-2 focus:ring-primary-500 focus:border-transparent
                         transition-all"
                placeholder="(주)영남엔지니어링"
              />
            </div>
            
            {/* 서비스 선택 */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                서비스 <span className="text-red-500">*</span>
              </label>
              <select
                name="service"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg
                         focus:ring-2 focus:ring-primary-500 focus:border-transparent
                         transition-all appearance-none bg-white"
              >
                <option value="">선택해주세요</option>
                <option value="civil">토목설계</option>
                <option value="structure">구조설계</option>
                <option value="water">상하수도</option>
                <option value="traffic">교통 & 도로</option>
                <option value="environment">환경영향평가</option>
                <option value="supervision">감리 & 안전진단</option>
                <option value="etc">기타</option>
              </select>
            </div>
            
            {/* 문의 내용 */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                문의 내용 <span className="text-red-500">*</span>
              </label>
              <textarea
                name="message"
                required
                rows={5}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg
                         focus:ring-2 focus:ring-primary-500 focus:border-transparent
                         transition-all resize-none"
                placeholder="프로젝트에 대해 상세히 설명해주세요"
              />
            </div>
            
            {/* 첨부파일 */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                첨부파일 <span className="text-gray-400">(10MB 이하)</span>
              </label>
              <div className="relative">
                <input
                  type="file"
                  name="attachment"
                  accept=".pdf,.doc,.docx,.hwp,.zip,.jpg,.jpeg,.png"
                  className="hidden"
                  id="file-upload"
                  onChange={handleFileChange}
                />
                <label
                  htmlFor="file-upload"
                  className="flex items-center justify-center gap-2 w-full px-4 py-3
                           border-2 border-dashed border-gray-300 rounded-lg
                           cursor-pointer hover:border-primary-500 transition-colors"
                >
                  <Upload className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-600">
                    {selectedFile ? selectedFile.name : '파일 선택'}
                  </span>
                </label>
              </div>
              <p className="mt-2 text-xs text-gray-500">
                허용 파일: PDF, DOC, DOCX, HWP, ZIP, JPG, PNG (최대 10MB)
              </p>
            </div>
            
            {/* 개인정보 동의 */}
            <div className="mb-6">
              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  name="privacy"
                  required
                  className="mt-1 w-4 h-4 text-primary-600 border-gray-300 
                           rounded focus:ring-primary-500"
                />
                <span className="text-sm text-gray-600">
                  <span className="text-red-500">*</span>{' '}
                  개인정보 수집 및 이용에 동의합니다{' '}
                  <a 
                    href="/privacy" 
                    className="text-primary-600 underline"
                    target="_blank"
                  >
                    (자세히 보기)
                  </a>
                </span>
              </label>
            </div>
            
            {/* 제출 버튼 */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full px-6 py-4 bg-primary-600 hover:bg-primary-700
                       text-white font-bold rounded-lg
                       disabled:opacity-50 disabled:cursor-not-allowed
                       transition-colors shadow-lg hover:shadow-xl
                       flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent 
                                rounded-full animate-spin" />
                  <span>전송 중...</span>
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>문의하기</span>
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  </div>
</section>
```

**서비스 아이콘 데이터:**
```typescript
const services = [
  { id: 'civil', label: '토목설계', icon: Layers },
  { id: 'structure', label: '구조설계', icon: Building2 },
  { id: 'water', label: '상하수도', icon: Droplets },
  { id: 'traffic', label: '교통·도로', icon: Route },
  { id: 'environment', label: '환경평가', icon: Trees },
  { id: 'supervision', label: '감리진단', icon: ShieldCheck },
]
```

---

### 4. Quick Contact Section

```tsx
<section className="py-16 bg-white">
  <div className="container mx-auto px-4">
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold mb-2">빠른 상담</h3>
        <p className="text-gray-600">
          원하시는 방법으로 편하게 문의하세요
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* 전화 상담 */}
        <a
          href="tel:02-1234-5678"
          className="group p-6 bg-gray-50 hover:bg-primary-50 rounded-xl
                   border-2 border-transparent hover:border-primary-500
                   transition-all text-center"
        >
          <div className="w-16 h-16 mx-auto mb-4 rounded-full 
                        bg-white group-hover:bg-primary-500 
                        flex items-center justify-center
                        transition-colors shadow-md">
            <Phone className="w-8 h-8 text-primary-600 group-hover:text-white" />
          </div>
          <h4 className="font-bold mb-2">전화 상담</h4>
          <p className="text-sm text-gray-600 mb-2">
            평일 09:00 - 18:00
          </p>
          <p className="text-primary-600 font-medium">
            02-1234-5678
          </p>
        </a>
        
        {/* 이메일 문의 */}
        <a
          href="mailto:contact@yeungnam-eng.co.kr"
          className="group p-6 bg-gray-50 hover:bg-primary-50 rounded-xl
                   border-2 border-transparent hover:border-primary-500
                   transition-all text-center"
        >
          <div className="w-16 h-16 mx-auto mb-4 rounded-full 
                        bg-white group-hover:bg-primary-500 
                        flex items-center justify-center
                        transition-colors shadow-md">
            <Mail className="w-8 h-8 text-primary-600 group-hover:text-white" />
          </div>
          <h4 className="font-bold mb-2">이메일 문의</h4>
          <p className="text-sm text-gray-600 mb-2">
            24시간 접수 가능
          </p>
          <p className="text-primary-600 font-medium text-sm">
            contact@yeungnam-eng.co.kr
          </p>
        </a>
        
        {/* 카카오톡 */}
        <a
          href="http://pf.kakao.com/_example"
          target="_blank"
          rel="noopener noreferrer"
          className="group p-6 bg-gray-50 hover:bg-primary-50 rounded-xl
                   border-2 border-transparent hover:border-primary-500
                   transition-all text-center"
        >
          <div className="w-16 h-16 mx-auto mb-4 rounded-full 
                        bg-white group-hover:bg-primary-500 
                        flex items-center justify-center
                        transition-colors shadow-md">
            <MessageCircle className="w-8 h-8 text-primary-600 group-hover:text-white" />
          </div>
          <h4 className="font-bold mb-2">카카오톡</h4>
          <p className="text-sm text-gray-600 mb-2">
            실시간 상담
          </p>
          <p className="text-primary-600 font-medium">
            @영남엔지니어링
          </p>
        </a>
      </div>
    </div>
  </div>
</section>
```

---

## 💻 폼 처리 로직

### 클라이언트 사이드 (React Hook Form + Zod)

```typescript
// src/lib/validation.ts

import { z } from 'zod'

const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB
const ACCEPTED_FILE_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/x-hwp',
  'application/zip',
  'image/jpeg',
  'image/jpg',
  'image/png'
]

export const contactFormSchema = z.object({
  name: z.string()
    .min(2, '이름은 2자 이상 입력해주세요')
    .max(50, '이름은 50자 이하로 입력해주세요'),
  
  phone: z.string()
    .regex(/^01[0-9]-?[0-9]{3,4}-?[0-9]{4}$/, '올바른 전화번호 형식이 아닙니다'),
  
  company: z.string().optional(),
  
  service: z.enum([
    'civil',
    'structure',
    'water',
    'traffic',
    'environment',
    'supervision',
    'etc'
  ], {
    required_error: '서비스를 선택해주세요'
  }),
  
  message: z.string()
    .min(10, '문의 내용은 10자 이상 입력해주세요')
    .max(2000, '문의 내용은 2000자 이하로 입력해주세요'),
  
  attachment: z.any()
    .optional()
    .refine((file) => {
      if (!file) return true
      return file.size <= MAX_FILE_SIZE
    }, '파일 크기는 10MB 이하여야 합니다')
    .refine((file) => {
      if (!file) return true
      return ACCEPTED_FILE_TYPES.includes(file.type)
    }, '지원하지 않는 파일 형식입니다'),
  
  privacy: z.boolean()
    .refine((val) => val === true, '개인정보 수집 및 이용에 동의해주세요')
})

export type ContactFormData = z.infer<typeof contactFormSchema>
```

### 컴포넌트 구현

```tsx
// src/components/contact/ContactForm.tsx

'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { contactFormSchema, type ContactFormData } from '@/lib/validation'

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema)
  })
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedFile(file)
    }
  }
  
  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    
    try {
      const formData = new FormData()
      
      // 기본 데이터 추가
      Object.entries(data).forEach(([key, value]) => {
        if (key !== 'attachment' && value !== undefined) {
          formData.append(key, value.toString())
        }
      })
      
      // 파일 추가
      if (selectedFile) {
        formData.append('attachment', selectedFile)
      }
      
      // API 호출
      const response = await fetch('/api/contact', {
        method: 'POST',
        body: formData
      })
      
      if (!response.ok) {
        throw new Error('전송 실패')
      }
      
      // 성공 처리
      alert('문의가 성공적으로 접수되었습니다.\n빠른 시일 내에 연락드리겠습니다.')
      reset()
      setSelectedFile(null)
      
    } catch (error) {
      console.error('Error:', error)
      alert('문의 전송 중 오류가 발생했습니다.\n다시 시도해주세요.')
    } finally {
      setIsSubmitting(false)
    }
  }
  
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* 폼 필드들... */}
    </form>
  )
}
```

---

### API Route (서버 사이드)

```typescript
// src/app/api/contact/route.ts

import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { contactFormSchema } from '@/lib/validation'

// 이메일 전송 설정
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
})

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    
    // 데이터 추출
    const data = {
      name: formData.get('name')?.toString() || '',
      phone: formData.get('phone')?.toString() || '',
      company: formData.get('company')?.toString(),
      service: formData.get('service')?.toString() || '',
      message: formData.get('message')?.toString() || '',
      privacy: formData.get('privacy') === 'true',
    }
    
    const file = formData.get('attachment') as File | null
    
    // 유효성 검사
    const validated = contactFormSchema.parse({
      ...data,
      attachment: file
    })
    
    // 서비스명 매핑
    const serviceLabels = {
      civil: '토목설계',
      structure: '구조설계',
      water: '상하수도',
      traffic: '교통 & 도로',
      environment: '환경영향평가',
      supervision: '감리 & 안전진단',
      etc: '기타'
    }
    
    // 이메일 전송
    const mailOptions = {
      from: process.env.SMTP_USER,
      to: 'contact@yeungnam-eng.co.kr',
      subject: `[문의] ${serviceLabels[validated.service]} - ${validated.name}`,
      html: `
        <h2>새로운 프로젝트 문의</h2>
        <table style="border-collapse: collapse; width: 100%;">
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">성함</td>
            <td style="padding: 10px; border: 1px solid #ddd;">${validated.name}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">연락처</td>
            <td style="padding: 10px; border: 1px solid #ddd;">${validated.phone}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">회사명</td>
            <td style="padding: 10px; border: 1px solid #ddd;">${validated.company || '-'}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">서비스</td>
            <td style="padding: 10px; border: 1px solid #ddd;">${serviceLabels[validated.service]}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">문의 내용</td>
            <td style="padding: 10px; border: 1px solid #ddd; white-space: pre-wrap;">${validated.message}</td>
          </tr>
        </table>
        <p style="margin-top: 20px; color: #666;">
          접수 시간: ${new Date().toLocaleString('ko-KR')}
        </p>
      `,
      attachments: file ? [{
        filename: file.name,
        content: Buffer.from(await file.arrayBuffer())
      }] : []
    }
    
    await transporter.sendMail(mailOptions)
    
    return NextResponse.json({
      success: true,
      message: '문의가 접수되었습니다'
    })
    
  } catch (error) {
    console.error('Contact form error:', error)
    
    return NextResponse.json(
      { 
        success: false, 
        message: '문의 전송에 실패했습니다' 
      },
      { status: 500 }
    )
  }
}
```

---

## 🔒 개인정보 처리방침 페이지

```typescript
// src/app/privacy/page.tsx

export default function PrivacyPage() {
  return (
    <div className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto prose prose-lg">
          <h1>개인정보 처리방침</h1>
          
          <h2>1. 수집하는 개인정보 항목</h2>
          <p>
            영남엔지니어링은 문의 접수 및 상담을 위해 
            다음의 개인정보를 수집합니다:
          </p>
          <ul>
            <li>필수: 성명, 연락처, 이메일</li>
            <li>선택: 회사명, 첨부파일</li>
          </ul>
          
          <h2>2. 개인정보의 수집 및 이용 목적</h2>
          <ul>
            <li>프로젝트 문의 접수 및 상담</li>
            <li>서비스 안내 및 계약 체결</li>
            <li>고객 문의 대응</li>
          </ul>
          
          <h2>3. 개인정보의 보유 및 이용 기간</h2>
          <p>
            수집된 개인정보는 문의 목적 달성 후 
            3년간 보관되며, 이후 즉시 파기됩니다.
          </p>
          
          <h2>4. 개인정보의 제3자 제공</h2>
          <p>
            회사는 원칙적으로 고객의 개인정보를 
            외부에 제공하지 않습니다.
          </p>
          
          <h2>5. 개인정보 보호책임자</h2>
          <ul>
            <li>담당자: 홍길동</li>
            <li>이메일: privacy@yeungnam-eng.co.kr</li>
            <li>전화: 02-1234-5678</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
```

---

## 📸 필요한 에셋

```
없음 (Google Maps API만 필요)
```

---

## 🌍 환경 변수

```bash
# .env.local

# Google Maps API
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key

# SMTP 설정 (이메일 발송)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=contact@yeungnam-eng.co.kr
SMTP_PASS=your_app_password

# 수신 이메일
CONTACT_EMAIL=contact@yeungnam-eng.co.kr
```

---

## ✅ 체크리스트

### 페이지 구성
- [ ] Page Header
- [ ] Location Map (Google Maps)
- [ ] Contact Form (2열 레이아웃)
- [ ] Quick Contact

### 폼 기능
- [ ] 필수 항목 검증 (성함, 연락처, 서비스, 내용)
- [ ] 전화번호 형식 검증
- [ ] 파일 업로드 (10MB 이하)
- [ ] 파일 형식 검증
- [ ] 개인정보 동의 체크
- [ ] 제출 버튼 (로딩 상태)

### API
- [ ] POST /api/contact
- [ ] 이메일 발송 (nodemailer)
- [ ] 첨부파일 처리
- [ ] 에러 핸들링

### SEO
- [ ] 메타데이터
- [ ] JSON-LD (LocalBusiness)
- [ ] 구조화 데이터

---

## 📱 반응형

### Desktop
- 2열 레이아웃 (CTA | 폼)
- Google Maps + 정보 2열

### Mobile
- 1열 스택
- 폼 우선 표시
- 터치 친화적 입력

---

## 🎨 CSS 스타일 가이드

### Tailwind CSS 설정

```typescript
// tailwind.config.ts

import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e6f0ff',
          100: '#cce1ff',
          200: '#99c3ff',
          300: '#66a5ff',
          400: '#3387ff',
          500: '#005196',  // 메인 네이비
          600: '#004177',
          700: '#003158',
          800: '#002039',
          900: '#00101a',
        },
        secondary: {
          500: '#00A8E1',  // 하늘색
        },
      },
      fontFamily: {
        sans: ['Pretendard', 'sans-serif'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}

export default config
```

---

### 폼 스타일 클래스

```css
/* src/styles/form.css */

/* 기본 인풋 스타일 */
.form-input {
  @apply w-full px-4 py-3 border border-gray-300 rounded-lg
         focus:ring-2 focus:ring-primary-500 focus:border-transparent
         transition-all duration-200
         placeholder:text-gray-400;
}

/* 에러 상태 */
.form-input-error {
  @apply border-red-500 focus:ring-red-500;
}

/* 라벨 */
.form-label {
  @apply block text-sm font-medium text-gray-700 mb-2;
}

/* 필수 표시 */
.form-required {
  @apply text-red-500;
}

/* Select */
.form-select {
  @apply w-full px-4 py-3 border border-gray-300 rounded-lg
         focus:ring-2 focus:ring-primary-500 focus:border-transparent
         transition-all appearance-none bg-white
         bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%236B7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E")]
         bg-[length:1.5em_1.5em]
         bg-[right_0.5rem_center]
         bg-no-repeat
         pr-10;
}

/* Textarea */
.form-textarea {
  @apply w-full px-4 py-3 border border-gray-300 rounded-lg
         focus:ring-2 focus:ring-primary-500 focus:border-transparent
         transition-all resize-none
         placeholder:text-gray-400;
}

/* 체크박스 */
.form-checkbox {
  @apply w-4 h-4 text-primary-600 border-gray-300 rounded
         focus:ring-primary-500 focus:ring-2
         cursor-pointer;
}

/* 파일 업로드 */
.form-file-upload {
  @apply flex items-center justify-center gap-2 w-full px-4 py-3
         border-2 border-dashed border-gray-300 rounded-lg
         cursor-pointer hover:border-primary-500 
         transition-colors duration-200
         bg-gray-50 hover:bg-gray-100;
}

/* 에러 메시지 */
.form-error-message {
  @apply mt-1 text-sm text-red-500;
}

/* 버튼 */
.btn-submit {
  @apply w-full px-6 py-4 bg-primary-600 hover:bg-primary-700
         text-white font-bold rounded-lg
         disabled:opacity-50 disabled:cursor-not-allowed
         transition-colors shadow-lg hover:shadow-xl
         flex items-center justify-center gap-2;
}
```

---

### 컴포넌트별 스타일

#### 1. Contact Form 카드

```tsx
// 폼 컨테이너
<div className="
  bg-white 
  rounded-2xl 
  shadow-xl 
  p-8
  border border-gray-100
">
```

#### 2. 인풋 필드 예시

```tsx
// 성함 입력
<input
  type="text"
  className="
    w-full 
    px-4 py-3 
    border border-gray-300 
    rounded-lg
    focus:ring-2 
    focus:ring-primary-500 
    focus:border-transparent
    transition-all 
    duration-200
    placeholder:text-gray-400
    hover:border-gray-400
  "
  placeholder="홍길동"
/>

// 에러 상태
<input
  className="
    w-full 
    px-4 py-3 
    border-2 border-red-500 
    rounded-lg
    focus:ring-2 
    focus:ring-red-500
    bg-red-50
  "
/>
```

#### 3. Select 드롭다운

```tsx
<select
  className="
    w-full 
    px-4 py-3 
    border border-gray-300 
    rounded-lg
    focus:ring-2 
    focus:ring-primary-500 
    focus:border-transparent
    transition-all 
    appearance-none 
    bg-white
    bg-[url('data:image/svg+xml,...')]
    bg-[length:1.5em_1.5em]
    bg-[right_0.5rem_center]
    bg-no-repeat
    pr-10
  "
>
  <option>선택해주세요</option>
</select>
```

#### 4. 파일 업로드

```tsx
<label
  className="
    flex items-center justify-center gap-2 
    w-full 
    px-4 py-3
    border-2 border-dashed border-gray-300 
    rounded-lg
    cursor-pointer 
    hover:border-primary-500 
    hover:bg-gray-50
    transition-all 
    duration-200
    group
  "
>
  <Upload className="w-5 h-5 text-gray-400 group-hover:text-primary-500" />
  <span className="text-gray-600 group-hover:text-primary-600">
    파일 선택
  </span>
</label>
```

#### 5. 제출 버튼

```tsx
// 기본 상태
<button
  type="submit"
  className="
    w-full 
    px-6 py-4 
    bg-primary-600 
    hover:bg-primary-700
    text-white 
    font-bold 
    rounded-lg
    transition-all 
    duration-200
    shadow-lg 
    hover:shadow-xl
    hover:scale-[1.02]
    active:scale-[0.98]
  "
>
  문의하기
</button>

// 로딩 상태
<button
  disabled
  className="
    w-full 
    px-6 py-4 
    bg-primary-600 
    text-white 
    font-bold 
    rounded-lg
    opacity-50 
    cursor-not-allowed
    flex items-center justify-center gap-2
  "
>
  <div className="
    w-5 h-5 
    border-2 border-white border-t-transparent 
    rounded-full 
    animate-spin
  " />
  전송 중...
</button>
```

---

### Google Maps 스타일

```tsx
<div className="
  relative 
  aspect-[4/3] 
  rounded-2xl 
  overflow-hidden 
  shadow-lg
  border border-gray-200
">
  <iframe
    src="..."
    className="absolute inset-0 w-full h-full"
    style={{ border: 0 }}
  />
</div>
```

---

### 정보 카드 스타일

```tsx
// 주소, 전화, 이메일 카드
<div className="
  flex items-start gap-4 
  p-4 
  rounded-xl 
  hover:bg-gray-50
  transition-colors
">
  {/* 아이콘 */}
  <div className="
    w-12 h-12 
    rounded-full 
    bg-primary-100 
    flex items-center justify-center 
    flex-shrink-0
  ">
    <MapPin className="w-6 h-6 text-primary-600" />
  </div>
  
  {/* 내용 */}
  <div>
    <h3 className="font-bold mb-2">주소</h3>
    <p className="text-gray-700">...</p>
  </div>
</div>
```

---

### Quick Contact 카드 스타일

```tsx
<a
  href="tel:02-1234-5678"
  className="
    group 
    p-6 
    bg-gray-50 
    hover:bg-primary-50 
    rounded-xl
    border-2 border-transparent 
    hover:border-primary-500
    transition-all 
    duration-300
    text-center
    transform
    hover:-translate-y-1
    hover:shadow-lg
  "
>
  {/* 아이콘 */}
  <div className="
    w-16 h-16 
    mx-auto 
    mb-4 
    rounded-full 
    bg-white 
    group-hover:bg-primary-500 
    flex items-center justify-center
    transition-colors 
    duration-300
    shadow-md
  ">
    <Phone className="
      w-8 h-8 
      text-primary-600 
      group-hover:text-white
      transition-colors
    " />
  </div>
  
  {/* 텍스트 */}
  <h4 className="font-bold mb-2">전화 상담</h4>
  <p className="text-sm text-gray-600 mb-2">평일 09:00 - 18:00</p>
  <p className="text-primary-600 font-medium">02-1234-5678</p>
</a>
```

---

### 반응형 CSS

```css
/* 모바일 */
@media (max-width: 767px) {
  .contact-form-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  
  .contact-cta {
    text-align: center;
    order: 2;
  }
  
  .contact-form {
    order: 1;
  }
  
  .service-icons-grid {
    grid-template-columns: 1fr;
  }
}

/* 태블릿 */
@media (min-width: 768px) and (max-width: 1023px) {
  .contact-form-grid {
    grid-template-columns: 1fr;
  }
  
  .service-icons-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* 데스크탑 */
@media (min-width: 1024px) {
  .contact-form-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 3rem;
  }
  
  .service-icons-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
```

---

### 애니메이션 스타일

```css
/* 페이드인 */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-in {
  animation: fadeIn 0.6s ease-out;
}

/* 스피너 */
@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.spinner {
  animation: spin 1s linear infinite;
}

/* 펄스 */
@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

.pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
```

---

### Framer Motion 변수

```typescript
// 폼 애니메이션
export const formVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.6 }
  }
}

// CTA 애니메이션
export const ctaVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.6 }
  }
}

// 서비스 아이콘 스태거
export const iconContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

export const iconVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.4 }
  }
}
```

---

### 다크모드 지원 (선택사항)

```tsx
// 다크모드 클래스 추가
<input
  className="
    bg-white dark:bg-gray-800
    text-gray-900 dark:text-white
    border-gray-300 dark:border-gray-600
    focus:ring-primary-500 dark:focus:ring-primary-400
  "
/>
```

---

### 접근성 (a11y) 스타일

```css
/* 포커스 표시 강화 */
.form-input:focus,
.form-select:focus,
.form-textarea:focus {
  outline: 2px solid transparent;
  outline-offset: 2px;
  box-shadow: 0 0 0 3px rgba(0, 81, 150, 0.5);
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

/* 키보드 포커스 */
button:focus-visible,
a:focus-visible {
  outline: 2px solid #005196;
  outline-offset: 2px;
}
```

---

### CSS 변수 활용

```css
/* globals.css */
:root {
  /* 컬러 */
  --color-primary: #005196;
  --color-primary-hover: #004177;
  --color-secondary: #00A8E1;
  
  /* 간격 */
  --spacing-input: 1rem;
  --spacing-section: 6rem;
  
  /* 반경 */
  --radius-sm: 0.5rem;
  --radius-md: 0.75rem;
  --radius-lg: 1rem;
  --radius-xl: 1.5rem;
  
  /* 그림자 */
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1);
  --shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1);
}

/* 사용 예시 */
.form-card {
  background: white;
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-xl);
  padding: var(--spacing-input);
}
```

---

### 프린트 스타일

```css
/* 인쇄 시 숨기기 */
@media print {
  .no-print {
    display: none !important;
  }
  
  /* 배경색 제거 */
  * {
    background: white !important;
    color: black !important;
  }
  
  /* 불필요한 여백 제거 */
  body {
    margin: 0;
    padding: 0;
  }
}
```

---

**이제 CSS/스타일링까지 완벽하게 포함되었습니다! 🎨**
