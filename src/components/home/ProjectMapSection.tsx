'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { mapSpots } from '@/lib/mock-data';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

export function ProjectMapSection() {
  const [activeId, setActiveId] = useState(mapSpots[0]?.id ?? '');

  const active = mapSpots.find((s) => s.id === activeId) ?? mapSpots[0];
  const proj = active?.project;

  return (
    <section className="bg-primary-900 py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold md:text-4xl">
          주요 프로젝트 실적
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-primary-100">
          전국 핵심 거점에서 진행·완료된 대표 프로젝트
        </p>

        <div className="mt-12 flex flex-col gap-8 lg:flex-row lg:items-stretch">
          <div className="relative flex-1 overflow-hidden rounded-2xl border border-primary-700/60 bg-primary-800/40 min-h-[320px] lg:min-h-[420px]">
            <div
              className="absolute inset-0 opacity-40"
              style={{
                background:
                  'radial-gradient(circle at 45% 55%, #00a8e1 0%, transparent 45%), radial-gradient(circle at 30% 70%, #005196 0%, #00101e 100%)',
              }}
              aria-hidden
            />
            <svg
              viewBox="0 0 400 500"
              className="absolute inset-0 h-full w-full text-primary-600/30"
              preserveAspectRatio="xMidYMid slice"
            >
              <path
                fill="currentColor"
                d="M120 80 C200 40 280 60 320 120 C360 200 340 320 280 400 C220 460 140 450 100 380 C60 300 80 140 120 80 Z"
              />
            </svg>

            {mapSpots.map((s) => (
              <button
                key={s.id}
                type="button"
                className={cn(
                  'absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 rounded-full transition-transform hover:scale-110',
                )}
                style={{ top: s.position.top, left: s.position.left }}
                onClick={() => setActiveId(s.id)}
                aria-label={`${s.city} 프로젝트 선택`}
              >
                <span
                  className={cn(
                    'rounded-full p-1 shadow-lg',
                    activeId === s.id ? 'bg-secondary-500' : 'bg-white/90',
                  )}
                >
                  <MapPin
                    className={cn(
                      'size-5',
                      activeId === s.id ? 'text-white' : 'text-primary-700',
                    )}
                  />
                </span>
                <span className="rounded bg-black/60 px-2 py-0.5 text-[10px] font-medium">
                  {s.city}
                </span>
              </button>
            ))}
          </div>

          {proj && (
            <motion.div
              key={activeId}
              className="flex w-full flex-col rounded-2xl border border-primary-700/50 bg-primary-950/60 p-6 lg:max-w-md lg:flex-shrink-0"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-primary-900">
                <Image
                  src={proj.thumbnail}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width:1024px) 100vw, 400px"
                />
              </div>
              <span className="mt-4 inline-flex w-fit rounded-full bg-secondary-500/20 px-3 py-1 text-xs font-semibold text-secondary-300">
                {proj.category}
              </span>
              <h3 className="mt-3 text-xl font-bold">{proj.title}</h3>
              <p className="mt-1 text-sm text-primary-200">{proj.location.address}</p>
              <p className="mt-3 text-sm leading-relaxed text-primary-100">
                {proj.description}
              </p>
              <Link href="/projects" className="mt-6">
                <Button variant="secondary" className="w-full">
                  전체 프로젝트 보기
                </Button>
              </Link>
            </motion.div>
          )}
        </div>

        <div className="mt-6 lg:hidden">
          <div className="flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {mapSpots.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveId(s.id)}
                className={cn(
                  'shrink-0 rounded-full border px-3 py-1 text-xs font-medium',
                  activeId === s.id
                    ? 'border-secondary-400 bg-secondary-500/20'
                    : 'border-primary-600 bg-primary-900/40',
                )}
              >
                {s.city}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
