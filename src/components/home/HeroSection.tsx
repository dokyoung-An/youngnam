'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const SLOGAN = "Building Tomorrow's Infrastructure";

export function HeroSection() {
  const [typed, setTyped] = useState('');

  useEffect(() => {
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setTyped(SLOGAN.slice(0, i));
      if (i >= SLOGAN.length) window.clearInterval(id);
    }, 45);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=80"
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/60" aria-hidden />
        <div
          className="absolute inset-0 bg-gradient-to-b from-primary-950/40 via-transparent to-primary-950/55"
          aria-hidden
        />
      </div>

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4 py-24 text-center sm:px-6">
        <motion.h1
          className="text-3xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          {typed}
          <span className="inline-block w-2 animate-pulse">|</span>
        </motion.h1>
        <motion.p
          className="mt-6 max-w-2xl text-base text-gray-100 sm:text-lg md:text-xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
        >
          30년 노하우의 토목 엔지니어링 전문기업
        </motion.p>
        <motion.div
          className="mt-10 flex flex-col items-stretch gap-4 sm:flex-row sm:justify-center"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.55, type: 'spring', stiffness: 260, damping: 20 }}
        >
          <Link href="/projects">
            <Button size="lg" variant="primary" className="w-full sm:w-auto">
              프로젝트 보기
            </Button>
          </Link>
          <Link href="/about">
            <Button
              size="lg"
              variant="outline"
              className="w-full border-white text-white hover:bg-white/10 sm:w-auto"
            >
              회사 소개
            </Button>
          </Link>
        </motion.div>
      </div>

      <motion.button
        type="button"
        className="relative z-10 mx-auto mb-10 flex flex-col items-center gap-1 text-sm text-white/90"
        onClick={() => {
          document.getElementById('about-section')?.scrollIntoView({
            behavior: 'smooth',
          });
        }}
        aria-label="아래로 스크롤"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
      >
        <ChevronDown className="size-6" />
        <span>Scroll Down</span>
      </motion.button>
    </section>
  );
}
