'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const PREFERRED =
  'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=85';
const FALLBACK =
  'https://images.unsplash.com/photo-1457364559154-aa2644600ebb?w=1920&q=85';

export function PortfolioListingHero() {
  const [src, setSrc] = useState(PREFERRED);

  return (
    <section className="relative min-h-[72dvh] w-full overflow-hidden sm:min-h-[78dvh]">
      <div className="absolute inset-0">
        <Image
          src={src}
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
          onError={() => setSrc(FALLBACK)}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-950/88 via-primary-900/70 to-primary-950/85" aria-hidden />
        <div className="absolute inset-0 bg-black/30" aria-hidden />
      </div>

      <div className="relative z-10 flex min-h-[72dvh] flex-col justify-center px-4 pb-24 pt-24 sm:min-h-[78dvh] sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-7xl">
          <motion.div
            className="max-w-2xl text-white"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-[#C9A962]/95">
              Projects
            </p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">프로젝트</h1>
            <p className="mt-6 text-lg leading-relaxed text-primary-100/95 sm:text-xl">
              사업분야별 주요 실적과 현장 경험을 소개합니다.
            </p>
            <div className="mt-10 h-px w-20 bg-gradient-to-r from-[#C9A962] to-transparent" />
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-1 text-white/75"
        >
          <span className="text-[10px] font-medium uppercase tracking-widest">Scroll</span>
          <ChevronDown className="size-6" strokeWidth={1.5} />
        </motion.div>
      </div>
    </section>
  );
}
