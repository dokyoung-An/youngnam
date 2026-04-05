import type { Metadata } from 'next';
import { Noto_Sans_KR } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { LocaleProvider } from '@/contexts/LocaleContext';

const noto = Noto_Sans_KR({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-pretendard',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.yeungnam-eng.co.kr'),
  title: {
    default: '(주)영남엔지니어링 | 토목 엔지니어링 전문회사',
    template: '%s | 영남엔지니어링',
  },
  description:
    '토목설계, 구조설계, 상하수도, 환경영향평가 등 토목 엔지니어링 전문기업. 30년 이상의 노하우로 최고의 솔루션을 제공합니다.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={noto.variable}>
      <body className="min-h-screen font-sans">
        <LocaleProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </LocaleProvider>
      </body>
    </html>
  );
}
