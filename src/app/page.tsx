import { HeroSection } from '@/components/home/HeroSection';
import { AboutSection } from '@/components/home/AboutSection';
import { BusinessSection } from '@/components/home/BusinessSection';
import { ProjectMapSection } from '@/components/home/ProjectMapSection';
import { TechnologySection } from '@/components/home/TechnologySection';
import { NewsSection } from '@/components/home/NewsSection';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <BusinessSection />
      <ProjectMapSection />
      <TechnologySection />
      <NewsSection />
      <section className="border-t border-gray-200 bg-white py-16">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 text-center sm:px-6">
          <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">
            프로젝트 상담이 필요하신가요?
          </h2>
          <p className="text-gray-600">
            담당자가 신속히 연락드리겠습니다. 채용 정보도 같은 페이지에서 확인하실 수
            있습니다.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/contact">
              <Button size="lg">문의하기</Button>
            </Link>
            <Link href="/careers/positions">
              <Button size="lg" variant="outline">
                채용 공고
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
