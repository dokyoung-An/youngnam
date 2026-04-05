'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const HERO_FALLBACK =
  'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=80';

export function OverviewHero() {
  const [videoVisible, setVideoVisible] = useState(true);

  return (
    <section className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={HERO_FALLBACK}
          alt=""
          fill
          priority
          className="object-cover scale-105"
          sizes="100vw"
        />
        {videoVisible && (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            poster={HERO_FALLBACK}
            onError={() => setVideoVisible(false)}
          >
            <source src="/videos/hero-about.mp4" type="video/mp4" />
          </video>
        )}
        <div className="absolute inset-0 bg-black/45" aria-hidden />
        <div
          className="absolute inset-0 bg-gradient-to-b from-primary-950/92 via-primary-900/78 to-primary-950/[0.96]"
          aria-hidden
        />
        <div
          className="absolute inset-0 opacity-[0.12] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
          aria-hidden
        />
      </div>

      <div className="relative flex min-h-screen flex-col items-center justify-center px-4 pb-24 pt-20 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.38em] text-[#C9A962]/95 sm:text-xs">
            About YeungNam Engineering
          </p>
          <h1 className="mx-auto max-w-4xl text-3xl font-bold leading-[1.15] tracking-tight sm:text-5xl md:text-6xl lg:text-[3.5rem]">
            대한민국 인프라를
            <br />
            <span className="bg-gradient-to-r from-white via-white to-white/85 bg-clip-text text-transparent">
              설계합니다
            </span>
          </h1>
          <motion.div
            className="mx-auto mt-8 h-px w-28 origin-center bg-gradient-to-r from-transparent via-[#C9A962] to-transparent sm:w-36"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          />
        </motion.div>

        <motion.button
          type="button"
          className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs font-medium uppercase tracking-widest text-white/70"
          onClick={() =>
            document.getElementById('overview-intro')?.scrollIntoView({
              behavior: 'smooth',
            })
          }
          aria-label="아래로 스크롤"
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <span className="text-[10px] opacity-80">Scroll</span>
          <ChevronDown className="size-6 opacity-90" />
        </motion.button>
      </div>
    </section>
  );
}
