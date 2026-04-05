'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Award, Handshake, Leaf, Lightbulb, ArrowRight } from 'lucide-react';
import { coreValuesData, goals2030 } from '@/lib/about-content';
import { cn } from '@/lib/utils';

const VISION_HERO_LOCAL = '/images/about/vision-hero.jpg';
const VISION_HERO_FALLBACK =
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=85';

const iconMap = {
  expertise: Award,
  innovation: Lightbulb,
  trust: Handshake,
  sustainability: Leaf,
} as const;

const VISION_STEPS = [
  { k: '현재', e: 'Now', d: '검증된 설계 역량' },
  { k: '성장', e: 'Growth', d: '혁신·디지털 전환' },
  { k: '미래', e: 'Future', d: '글로벌 ESG 리더' },
] as const;

const STEP_HIGHLIGHT_MS = 2600;

export function AboutVisionContent() {
  const [heroSrc, setHeroSrc] = useState(VISION_HERO_LOCAL);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveStep((i) => (i + 1) % VISION_STEPS.length);
    }, STEP_HIGHLIGHT_MS);
    return () => window.clearInterval(id);
  }, []);

  return (
    <>
      {/* 비전 선언문 */}
      <section className="relative min-h-[85vh] overflow-hidden py-24 text-white sm:min-h-[90vh] sm:py-32">
        <div className="absolute inset-0">
          <Image
            src={heroSrc}
            alt=""
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
            onError={() => setHeroSrc(VISION_HERO_FALLBACK)}
          />
          <div className="absolute inset-0 bg-black/50" aria-hidden />
          <div
            className="absolute inset-0 bg-gradient-to-br from-primary-950/92 via-primary-900/80 to-primary-950/90"
            aria-hidden
          />
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute right-[10%] top-24 h-72 w-72 rounded-full bg-[#C9A962]/12 blur-3xl" />
            <div className="absolute bottom-16 left-[5%] h-96 w-96 rounded-full bg-secondary-500/12 blur-3xl" />
            <div
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage: `linear-gradient(90deg, #fff 1px, transparent 1px), linear-gradient(#fff 1px, transparent 1px)`,
                backgroundSize: '56px 56px',
              }}
            />
          </div>
        </div>

        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <motion.p
            className="text-xs font-semibold uppercase tracking-[0.35em] text-[#C9A962]/95"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Vision & Promise
          </motion.p>
          <motion.h1
            className="mt-6 text-3xl font-bold leading-[1.2] tracking-tight sm:text-5xl md:text-6xl"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            대한민국을 넘어
            <br />
            <span className="bg-gradient-to-r from-[#f0e6c8] to-[#C9A962] bg-clip-text text-transparent">
              글로벌 인프라
            </span>
            를 선도하는
            <br />
            최고의 엔지니어링 기업
          </motion.h1>
          <motion.p
            className="break-keep mx-auto mt-10 max-w-2xl text-base leading-relaxed text-primary-100/95 sm:text-lg " 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            영남엔지니어링은 끊임없는 기술 혁신과 전문성 강화를 통해 대한민국 인프라 발전을
            선도하고, 글로벌 시장에서 인정받는 엔지니어링 기업으로 도약합니다.
          </motion.p>

          {/* 현재 → 성장 → 미래 */}
          <motion.div
            className="mx-auto mt-16 flex max-w-3xl flex-col items-center gap-6 sm:flex-row sm:justify-center sm:gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 }}
          >
            {VISION_STEPS.map((step, i) => (
              <div key={step.k} className="flex items-center gap-4 sm:flex-col sm:gap-3">
                <div
                  className={cn(
                    'rounded-2xl border px-6 py-4 text-center shadow-lg backdrop-blur-md transition-[border-color,background-color,box-shadow] duration-500 ease-out sm:min-w-[140px]',
                    'border-white/15 bg-primary-950/55 text-white',
                    activeStep === i &&
                      'border-[#C9A962]/80 bg-[#C9A962]/18 shadow-[0_0_28px_-6px_rgba(201,169,98,0.45)]',
                  )}
                >
                  <p className="text-lg font-bold text-white">{step.k}</p>
                  <p className="text-[10px] uppercase tracking-widest text-primary-200">{step.e}</p>
                  <p className="mt-2 text-xs text-primary-100/90">{step.d}</p>
                </div>
                <ArrowRight className="size-5 shrink-0 rotate-90 text-[#C9A962]/80 sm:rotate-0" />
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 핵심가치 4카드 */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary-600">
              Core Values
            </p>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">핵심 가치</h2>
            <p className="mt-3 text-gray-600">
              영남엔지니어링의 모든 활동을 이끄는 네 가지 원칙
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {coreValuesData.map((value, index) => {
              const Icon =
                iconMap[value.key as keyof typeof iconMap] ?? Award;
              return (
                <motion.article
                  key={value.key}
                  className="group relative rounded-2xl border border-gray-100 bg-gray-50/50 p-8 transition-shadow hover:border-primary-100 hover:shadow-xl hover:shadow-primary-900/5"
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ delay: index * 0.08, duration: 0.5 }}
                >
                  <span
                    className="absolute right-4 top-4 text-7xl font-bold tabular-nums text-gray-200/90 transition-colors group-hover:text-primary-100"
                    aria-hidden
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="relative">
                    <div className="mb-6 inline-flex size-16 items-center justify-center rounded-2xl bg-primary-100 transition-colors duration-300 group-hover:bg-primary-600">
                      <Icon className="size-8 text-primary-600 transition-colors group-hover:text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{value.title}</h3>
                    <p className="mt-1 text-sm font-semibold text-[#B8942F]">{value.subtitle}</p>
                    <p className="mt-4 text-sm leading-relaxed text-gray-600">{value.description}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2030 인포그래픽 */}
      <section className="border-t border-gray-100 bg-gradient-to-b from-gray-50 to-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary-600">
              2030 Strategic Goals
            </p>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
              2030 중장기 목표
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-gray-600">
              향후 10년, 영남엔지니어링이 나아갈 방향을 한눈에
            </p>
          </div>

          <div className="relative mx-auto max-w-6xl">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {goals2030.map((g, i) => (
                <motion.div
                  key={g.id}
                  className="relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-6 shadow-md shadow-primary-900/[0.05] ring-1 ring-black/[0.02]"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: i * 0.07 }}
                >
                  <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[#C9A962]/10" aria-hidden />
                  <p className="relative text-2xl font-bold tabular-nums text-primary-700 sm:text-3xl">
                    {g.metric}
                  </p>
                  <p className="relative mt-2 font-semibold text-gray-900">{g.label}</p>
                  <p className="relative mt-2 text-sm leading-relaxed text-gray-600">{g.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
