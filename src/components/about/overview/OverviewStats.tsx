'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import CountUp from 'react-countup';

type StatItem =
  | {
      id: string;
      kind: 'count';
      value: number;
      suffix: string;
      label: string;
      decimals?: number;
    }
  | { id: string; kind: 'text'; display: string; label: string };

const STATS: StatItem[] = [
  { id: 'y', kind: 'count', value: 1995, suffix: '', label: '설립연도' },
  { id: 'p', kind: 'count', value: 85, suffix: '명', label: '임직원 수' },
  { id: 'pr', kind: 'count', value: 150, suffix: '+', label: '완료 프로젝트' },
  { id: 'r', kind: 'count', value: 8500, suffix: '억원', label: '누적 수주액' },
  { id: 'c', kind: 'count', value: 76, suffix: '개국', label: '진출 국가' },
  { id: 'cr', kind: 'text', display: 'A2+', label: '신용등급' },
  { id: 's', kind: 'count', value: 98, suffix: '%', label: '고객 만족도' },
  { id: 'pt', kind: 'count', value: 30, suffix: '+', label: '파트너사' },
];

export function OverviewStats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-12%' });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-primary-900 py-20 text-white sm:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }}
      />
      <div className="pointer-events-none absolute -right-40 top-0 h-80 w-80 rounded-full bg-[#C9A962]/15 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-secondary-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          className="mx-auto mb-14 max-w-2xl text-center"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#C9A962]/95">
            Company Data
          </p>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            숫자로 보는 영남엔지니어링
          </h2>
          <p className="mt-3 text-sm text-primary-200/90 sm:text-base">
            신뢰할 수 있는 수치로 증명하는 우리의 역량
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4 md:gap-8">
          {STATS.map((stat, index) => (
            <motion.div
              key={stat.id}
              className="text-center"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: index * 0.06, duration: 0.45 }}
            >
              <div className="text-3xl font-bold tabular-nums tracking-tight text-white sm:text-4xl md:text-[2.75rem]">
                {stat.kind === 'text' ? (
                  <span className="bg-gradient-to-br from-[#C9A962] to-amber-200 bg-clip-text text-transparent">
                    {stat.display}
                  </span>
                ) : inView ? (
                  <CountUp
                    end={stat.value}
                    duration={2.2}
                    decimals={stat.decimals ?? 0}
                    suffix={stat.suffix}
                    preserveValue
                  />
                ) : (
                  <span>0{stat.suffix}</span>
                )}
              </div>
              <p className="mt-3 text-xs font-medium text-primary-200/85 sm:text-sm">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}