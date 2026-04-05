'use client';

import { motion } from 'framer-motion';
import { historyTimeline } from '@/lib/about-content';
import { cn } from '@/lib/utils';

export function AboutHistoryContent() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50/98 via-white to-primary-50/[0.45] py-20 sm:py-28">
      {/* 대형 구조 격자 — 도면·리포트 톤, 낮은 대비 */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0, 16, 30, 0.042) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 16, 30, 0.042) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
          maskImage:
            'radial-gradient(ellipse 82% 72% at 50% 44%, black 0%, black 38%, transparent 78%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 82% 72% at 50% 44%, black 0%, black 38%, transparent 78%)',
        }}
        aria-hidden
      />
      {/* 중앙 포커스 — 연혁 타임라인이 시선을 받도록 */}
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_72%_58%_at_50%_42%,rgba(0,81,150,0.07),transparent_68%)]"
        aria-hidden
      />
      <div className="pointer-events-none absolute left-1/2 top-0 z-0 h-72 w-[125%] max-w-[1400px] -translate-x-1/2 bg-gradient-to-b from-primary-500/[0.045] to-transparent" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mx-auto mb-16 max-w-2xl text-center"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary-600">
            Our History
          </p>
          <h1 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">회사 연혁</h1>
          <p className="mt-3 text-gray-600">
            1995년 설립부터 오늘까지, 성장과 혁신의 발자취
          </p>
        </motion.div>

        {/* 모바일: 좌측 라인 + 우측 카드 */}
        <div className="relative md:hidden">
          <div className="absolute bottom-0 left-[11px] top-0 w-0.5 bg-gradient-to-b from-primary-200 via-primary-400 to-primary-200" />
          <div className="space-y-10 pl-10">
            {historyTimeline.map((item, index) => (
              <motion.article
                key={item.year}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="relative"
              >
                <div className="absolute -left-[29px] top-6 size-3.5 rounded-full border-[3px] border-white bg-primary-600 shadow-md" />
                <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-md">
                  <p className="text-2xl font-bold tabular-nums text-primary-600">{item.year}</p>
                  <ul className="mt-3 space-y-2.5">
                    {item.events.map((ev) => (
                      <li key={ev} className="flex gap-2 text-sm text-gray-700">
                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary-400" />
                        <span>{ev}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* 데스크탑: 중앙 라인 + 좌우 교차 */}
        <div className="relative mx-auto hidden max-w-5xl md:block">
          <div className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-gradient-to-b from-primary-100 via-primary-300 to-primary-100" />
          <div className="space-y-0">
            {historyTimeline.map((item, index) => {
              const isLeft = index % 2 === 0;
              return (
                <motion.div
                  key={item.year}
                  className={cn(
                    'relative flex items-stretch py-8',
                    isLeft ? 'flex-row' : 'flex-row-reverse',
                  )}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="w-[calc(50%-24px)] px-4">
                    <div
                      className={cn(
                        'rounded-2xl border border-gray-100 bg-white p-8 shadow-lg shadow-primary-900/[0.06]',
                        isLeft ? 'mr-auto max-w-md' : 'ml-auto max-w-md',
                      )}
                    >
                      <p className="text-3xl font-bold tabular-nums text-primary-600">{item.year}</p>
                      <ul className="mt-4 space-y-3">
                        {item.events.map((ev) => (
                          <li key={ev} className="flex gap-2 text-[15px] text-gray-700">
                            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary-500" />
                            <span>{ev}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="relative z-10 flex w-12 shrink-0 justify-center">
                    <div className="mt-4 size-4 rounded-full border-4 border-white bg-primary-600 shadow-lg ring-2 ring-primary-200" />
                  </div>
                  <div className="w-[calc(50%-24px)]" aria-hidden />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
