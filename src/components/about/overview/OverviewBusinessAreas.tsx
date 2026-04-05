'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Layers,
  Building2,
  Droplets,
  Route,
  Trees,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';

const businessAreas: {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  slug: string;
}[] = [
  { icon: Layers, title: '토목설계', subtitle: 'Civil Design', slug: 'civil' },
  { icon: Building2, title: '구조설계', subtitle: 'Structural Design', slug: 'structure' },
  { icon: Droplets, title: '상하수도', subtitle: 'Water Supply', slug: 'water' },
  { icon: Route, title: '교통·도로', subtitle: 'Transportation', slug: 'traffic' },
  { icon: Trees, title: '환경영향평가', subtitle: 'Environmental', slug: 'environment' },
  { icon: ShieldCheck, title: '감리·안전진단', subtitle: 'Supervision', slug: 'supervision' },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

export function OverviewBusinessAreas() {
  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-28">
      <div className="pointer-events-none absolute right-1/4 top-0 h-px w-32 bg-gradient-to-r from-transparent via-[#C9A962]/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          className="mx-auto mb-16 max-w-2xl text-center"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary-600">
            Business Areas
          </p>
          <h2 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">사업 영역</h2>
          <p className="mt-3 text-gray-600">
            토목 엔지니어링 전 분야를 아우르는 전문성
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 gap-10 sm:gap-12 md:grid-cols-3 lg:grid-cols-6"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
        >
          {businessAreas.map((area) => (
            <motion.div key={area.slug} variants={item} className="group text-center">
              <Link href={`/business/${area.slug}`} className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 rounded-2xl">
                <div className="mx-auto mb-4 flex size-[5.25rem] items-center justify-center rounded-full bg-gradient-to-br from-primary-50 to-primary-100/80 shadow-inner ring-1 ring-primary-900/5 transition-all duration-300 group-hover:scale-105 group-hover:from-primary-600 group-hover:to-primary-700 group-hover:shadow-lg group-hover:shadow-primary-900/20 group-hover:ring-0">
                  <area.icon className="size-9 text-primary-600 transition-colors duration-300 group-hover:text-white" />
                </div>
                <h3 className="text-base font-bold text-gray-900 transition-colors group-hover:text-primary-600">
                  {area.title}
                </h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-gray-400 transition-colors group-hover:text-primary-500/80">
                  {area.subtitle}
                </p>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
