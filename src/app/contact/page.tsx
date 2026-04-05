import type { Metadata } from 'next';
import { ContactPageClient } from '@/components/contact/ContactPageClient';

/**
 * 문의하기 페이지 (YEUNGNAM_CONTACT_PAGE.md)
 * - Page Header, Google Maps, Contact Form(2열), Quick Contact 는 ContactPageClient 에서 구성합니다.
 */
export const metadata: Metadata = {
  title: '문의하기',
  description:
    '영남엔지니어링에 프로젝트 문의·상담을 남겨 주세요. 본사 위치 안내 및 빠른 연락처를 제공합니다.',
};

export default function ContactPage() {
  return <ContactPageClient />;
}
