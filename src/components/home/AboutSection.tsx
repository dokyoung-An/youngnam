'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import CountUp from 'react-countup';
import { Building2, Users, FolderKanban, Wallet } from 'lucide-react';
import { companyInfo } from '@/lib/constants';
import { cn } from '@/lib/utils';

const stats = [
  {
    key: 'year',
    icon: Building2,
    value: companyInfo.establishedYear,
    suffix: '년',
    label: '설립',
    decimals: 0,
  },
  {
    key: 'people',
    icon: Users,
    value: companyInfo.employees,
    suffix: '명',
    label: '임직원',
    decimals: 0,
  },
  {
    key: 'projects',
    icon: FolderKanban,
    value: 150,
    suffix: '+',
    label: '완료 프로젝트',
    decimals: 0,
  },
  {
    key: 'revenue',
    icon: Wallet,
    value: 8500,
    suffix: '억원',
    label: '누적 수주',
    decimals: 0,
  },
];

export function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-20%' });

  return (
    <section
      id="about-section"
      className="bg-gray-50 py-20"
      ref={ref}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            대한민국 인프라를 설계합니다
          </h2>
          <div className="mt-6 space-y-4 text-gray-600">
            <p>
              영남엔지니어링은 도로·교량·상하수도·환경 등 토목 분야 전 과정에서
              검증된 설계 역량을 제공합니다. 복잡한 현장 조건을 데이터와 경험으로
              해석해, 안전하고 지속 가능한 인프라 솔루션을 완성합니다.
            </p>
            <p>
              BIM·해석·시뮬레이션 등 디지털 도구를 실무에 접목하고, 발주처·시공사와의
              긴밀한 협업으로 이슈를 조기에 해소합니다.
            </p>
            <p>
              30년 이상 축적한 프로젝트 노하우로 공공과 민간의 중대사업을
              책임지며, 지역사회와 함께 성장하는 기업이 되겠습니다.
            </p>
          </div>
          <Link
            href="/about"
            className="mt-8 inline-flex text-sm font-semibold text-primary-600 underline-offset-4 hover:underline"
          >
            더 알아보기
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {stats.map((s, i) => (
            <motion.div
              key={s.key}
              className={cn(
                'rounded-2xl border border-gray-200 bg-white p-6 shadow-sm',
              )}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 * i, duration: 0.5 }}
            >
              <s.icon className="size-8 text-primary-500" aria-hidden />
              <p className="mt-4 text-3xl font-bold text-gray-900">
                {inView ? (
                  <CountUp
                    end={s.value}
                    duration={2.2}
                    decimals={s.decimals}
                    suffix={s.suffix}
                  />
                ) : (
                  <span>0</span>
                )}
              </p>
              <p className="mt-1 text-sm text-gray-500">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
