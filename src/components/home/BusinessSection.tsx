'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  LandPlot,
  Box,
  Droplets,
  TrafficCone,
  Leaf,
  HardHat,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';

const items = [
  {
    title: '토목설계',
    desc: '도로·터널·제방 등 토목 기본계획부터 실시설계까지 통합 수행합니다.',
    href: '/business/civil',
    icon: LandPlot,
  },
  {
    title: '구조설계',
    desc: '교량·램프·특수구조물에 대한 구조해석과 내진·내풍 설계를 제공합니다.',
    href: '/business/structure',
    icon: Box,
  },
  {
    title: '상하수도',
    desc: '상수도·하수도·처리시설의 효율적 배관 및 처리공정을 설계합니다.',
    href: '/business/water',
    icon: Droplets,
  },
  {
    title: '교통 & 도로',
    desc: '교통수요예측, 선형·단면도 최적화, 교차로 개선 등을 수행합니다.',
    href: '/business/traffic',
    icon: TrafficCone,
  },
  {
    title: '환경영향평가',
    desc: '사업 전 주변 환경 영향을 분석하고 완화대책을 도출합니다.',
    href: '/business/environment',
    icon: Leaf,
  },
  {
    title: '감리 & 안전진단',
    desc: '시공 적정성 점검과 구조물 안전진단으로 품질을 보증합니다.',
    href: '/business/supervision',
    icon: HardHat,
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const itemVar = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export function BusinessSection() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold text-gray-900 md:text-4xl">
          사업분야
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-gray-600">
          토목 엔지니어링 전 주기를 아우르는 6대 핵심 역량
        </p>

        <motion.div
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          {items.map((it) => (
            <motion.div key={it.title} variants={itemVar}>
              <Card
                hoverable
                className="group h-full border border-transparent transition-transform hover:-translate-y-1"
              >
                <it.icon className="size-10 text-primary-400 transition-colors group-hover:scale-105 group-hover:text-primary-600" />
                <h3 className="mt-4 text-lg font-semibold text-gray-900">
                  {it.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {it.desc}
                </p>
                <Link
                  href={it.href}
                  className="mt-4 inline-block text-sm font-semibold text-primary-600 hover:underline"
                >
                  자세히 보기
                </Link>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
