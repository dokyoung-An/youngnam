import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '개인정보 처리방침',
  description: '영남엔지니어링 개인정보 처리방침입니다.',
};

export default function PrivacyPage() {
  return (
    <div className="bg-white py-24">
      <div className="container mx-auto px-4">
        <div className="prose prose-lg mx-auto max-w-4xl">
          <h1>개인정보 처리방침</h1>

          <h2>1. 수집하는 개인정보 항목</h2>
          <p>
            영남엔지니어링은 문의 접수 및 상담을 위해 다음의 개인정보를 수집합니다.
          </p>
          <ul>
            <li>필수: 성명, 연락처</li>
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
            수집된 개인정보는 문의 목적 달성 후 3년간 보관되며, 이후 지체 없이 파기합니다.
          </p>

          <h2>4. 개인정보의 제3자 제공</h2>
          <p>회사는 원칙적으로 고객의 개인정보를 외부에 제공하지 않습니다.</p>

          <p className="not-prose pt-8">
            <Link href="/contact" className="text-primary-600 underline">
              문의하기로 돌아가기
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
