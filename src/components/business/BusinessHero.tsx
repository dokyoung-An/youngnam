'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import {
  businessHeroBackgroundFallback,
  businessHeroBackgroundPreferred,
} from '@/lib/business-content';

export function BusinessHero() {
  const [bgSrc, setBgSrc] = useState(businessHeroBackgroundPreferred);

  return (
    <section className="relative min-h-[100dvh] w-full overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={bgSrc}
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
          onError={() => setBgSrc(businessHeroBackgroundFallback)}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-950/88 via-primary-900/72 to-primary-950/85" aria-hidden />
        <div className="absolute inset-0 bg-black/35" aria-hidden />
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px),
              linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)`,
            backgroundSize: '56px 56px',
          }}
          aria-hidden
        />
      </div>

      <div className="relative z-10 flex min-h-[100dvh] flex-col justify-center px-4 pb-28 pt-24 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-7xl">
          <motion.div
            className="max-w-2xl text-white"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-[#C9A962]/95">
              Business
            </p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">사업소개</h1>
            <p className="mt-6 text-lg leading-relaxed text-primary-100/95 sm:text-xl">
              토목 엔지니어링 전 분야를 아우르는 전문성으로
              <br className="hidden sm:block" />
              대한민국 인프라의 내일을 설계합니다.
            </p>
            <div className="mt-10 h-px w-20 bg-gradient-to-r from-[#C9A962] to-transparent" />
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-1 text-white/80"
        >
          <span className="text-[10px] font-medium uppercase tracking-widest">Scroll</span>
          <ChevronDown className="size-7" strokeWidth={1.5} />
        </motion.div>
      </div>
    </section>
  );
}
