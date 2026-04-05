'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const INTRO_IMAGE =
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=85';

export function OverviewIntro() {
  return (
    <section
      id="overview-intro"
      className="relative overflow-hidden bg-white py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute -right-24 top-1/4 h-96 w-96 rounded-full bg-primary-500/5 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-[#C9A962]/8 blur-3xl" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <motion.div
          className="relative order-2 lg:order-1"
          initial={{ opacity: 0, x: -36 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl shadow-primary-900/10 ring-1 ring-black/5">
            <Image
              src={INTRO_IMAGE}
              alt="영남엔지니어링"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-primary-900/20 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-5 -right-5 -z-10 hidden h-40 w-40 rounded-2xl bg-gradient-to-br from-primary-600 to-primary-800 lg:block" />
          <div className="absolute -bottom-3 -right-3 hidden h-40 w-40 rounded-2xl border border-[#C9A962]/30 bg-white/50 backdrop-blur-sm lg:block" />
        </motion.div>

        <motion.div
          className="order-1 lg:order-2"
          initial={{ opacity: 0, x: 36 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C9A962]">
            Company Introduction
          </p>
          <h2 className="mt-4 text-3xl font-bold leading-snug tracking-tight text-gray-900 sm:text-4xl">
            미래를 향해 비상하는
            <br />
            <span className="text-primary-600">글로벌 엔지니어링 기업</span>
          </h2>
          <p className="mt-6 text-lg font-medium leading-relaxed text-gray-700">
            영남엔지니어링은 토목설계, 구조설계, 상하수도, 교통·도로, 환경영향평가,
            감리 및 안전진단 등 토목 엔지니어링 전 분야에서 기획·타당성조사·설계·분석·건설사업관리
            업무를 수행하는 종합 엔지니어링 컨설팅 회사입니다.
          </p>
          <p className="mt-4 leading-relaxed text-gray-600">
            1995년 설립 이래 30년간 축적된 전문성과 경험으로 국내외 다수 지역에서 프로젝트를
            성공적으로 수행해 왔으며, 지속적인 기술 혁신으로 대한민국 인프라 발전에 기여하고
            있습니다.
          </p>
          <p className="mt-4 leading-relaxed text-gray-600">
            고객과 시민의 안전·편의를 최우선으로, 친환경·스마트 인프라 시대에 맞는 설계 역량을
            강화하며 신뢰받는 파트너로 성장하겠습니다.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/about/history">
              <Button size="lg" className="gap-2 rounded-xl bg-primary-600 shadow-lg shadow-primary-900/15">
                회사 연혁
                <ArrowUpRight className="size-4" />
              </Button>
            </Link>
            <Link href="/projects">
              <Button size="lg" variant="outline" className="rounded-xl border-2 border-primary-200 text-primary-700 hover:bg-primary-50">
                프로젝트 보기
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
