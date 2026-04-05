'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, type PanInfo } from 'framer-motion';
import { Award, ChevronLeft, ChevronRight, FileBadge, ScrollText } from 'lucide-react';
import { mockTechnologies } from '@/lib/mock-data';
import type { Technology } from '@/types';
import { cn } from '@/lib/utils';

function iconFor(t: Technology['type']) {
  if (t === 'patent') return ScrollText;
  if (t === 'certification') return FileBadge;
  return Award;
}

export function TechnologySection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const syncEdges = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 8);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    syncEdges();
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener('scroll', syncEdges);
    window.addEventListener('resize', syncEdges);
    return () => {
      el.removeEventListener('scroll', syncEdges);
      window.removeEventListener('resize', syncEdges);
    };
  }, [syncEdges]);

  const scrollByAmount = (dir: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(400, el.clientWidth * 0.85), behavior: 'smooth' });
  };

  const onWheel = (e: React.WheelEvent) => {
    const el = scrollRef.current;
    if (!el) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      el.scrollLeft += e.deltaY;
      syncEdges();
    }
  };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollLeft -= info.offset.x;
    syncEdges();
  };

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
              기술력 & 인증
            </h2>
            <p className="mt-2 text-gray-600">
              특허·인증·수상 히스토리를 한눈에
            </p>
          </div>
          <div className="hidden gap-2 md:flex">
            <button
              type="button"
              aria-label="이전"
              disabled={atStart}
              onClick={() => scrollByAmount(-1)}
              className={cn(
                'rounded-full border p-2',
                atStart
                  ? 'cursor-not-allowed opacity-40'
                  : 'border-gray-300 hover:bg-gray-50',
              )}
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              aria-label="다음"
              disabled={atEnd}
              onClick={() => scrollByAmount(1)}
              className={cn(
                'rounded-full border p-2',
                atEnd ? 'cursor-not-allowed opacity-40' : 'border-gray-300 hover:bg-gray-50',
              )}
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>

        {/* Desktop: horizontal strip */}
        <div className="mt-10 hidden md:block">
          <div
            ref={scrollRef}
            onWheel={onWheel}
            className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
          >
            {mockTechnologies.map((t) => {
              const Icon = iconFor(t.type);
              return (
                <motion.article
                  key={t.id}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.05}
                  onDragEnd={onDragEnd}
                  className="min-w-[280px] max-w-[280px] snap-start rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
                >
                  <Icon className="size-8 text-primary-500" />
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-secondary-500">
                    {t.type}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-gray-900">{t.title}</h3>
                  <p className="mt-2 text-sm text-gray-600">{t.description}</p>
                  <p className="mt-4 text-xs text-gray-500">{t.issuer} · {t.issuedAt}</p>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Mobile: vertical list with swipe hint via Framer */}
        <div className="mt-10 space-y-4 md:hidden">
          {mockTechnologies.map((t) => {
            const Icon = iconFor(t.type);
            return (
              <motion.article
                key={t.id}
                layout
                className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
              >
                <div className="flex gap-4">
                  <Icon className="size-10 shrink-0 text-primary-500" />
                  <div>
                    <p className="text-xs font-semibold text-secondary-500">{t.type}</p>
                    <h3 className="mt-1 font-semibold text-gray-900">{t.title}</h3>
                    <p className="mt-2 text-sm text-gray-600">{t.description}</p>
                    <p className="mt-3 text-xs text-gray-500">
                      {t.issuer} · {t.issuedAt}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <style jsx global>{`
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
