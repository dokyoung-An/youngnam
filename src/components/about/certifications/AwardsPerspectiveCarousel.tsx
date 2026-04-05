'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import type { Swiper as SwiperType } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCoverflow } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { AwardItem } from '@/lib/about-content';
import { cn } from '@/lib/utils';

import 'swiper/css';
import 'swiper/css/effect-coverflow';

/** 원본 배열을 최소 이 만큼「전체 반복」해 트랙을 길게 이어 붙임 */
const MIN_FULL_CYCLES = 6;
/** 슬라이드가 너무 적을 때(탭당 1~2건) 루프 끊김 방지용 하한 */
const MIN_TOTAL_SLIDES = 28;

/** 자동 재생 간격 (ms) */
const AUTOPLAY_MS = 2000;

function expandForLoop(items: AwardItem[]): AwardItem[] {
  if (items.length === 0) return [];
  const cyclesNeeded = Math.ceil(MIN_TOTAL_SLIDES / items.length);
  const cycles = Math.max(MIN_FULL_CYCLES, cyclesNeeded);
  const out: AwardItem[] = [];
  for (let c = 0; c < cycles; c++) {
    for (let j = 0; j < items.length; j++) {
      const base = items[j];
      out.push({ ...base, id: `${base.id}__c${c}i${j}_${out.length}` });
    }
  }
  return out;
}

type Props = {
  awards: AwardItem[];
  tabLabel: string;
  className?: string;
};

export function AwardsPerspectiveCarousel({ awards, tabLabel, className }: Props) {
  const slides = useMemo(() => expandForLoop(awards), [awards]);
  const [swiper, setSwiper] = useState<SwiperType | null>(null);

  if (slides.length === 0) return null;

  return (
    <div
      className={cn('relative w-full', className)}
      dir="ltr"
      style={{ perspective: '1400px' }}
    >
      <div className="relative z-20 mb-8 flex justify-center gap-2">
        <button
          type="button"
          aria-label="이전 수상"
          onClick={() => swiper?.slidePrev()}
          className="flex h-11 w-11 items-center justify-center rounded-lg border border-gray-200 bg-white text-primary-700 shadow-sm transition hover:border-primary-200 hover:bg-primary-50 hover:shadow-md"
        >
          <ChevronLeft className="size-5" strokeWidth={2} />
        </button>
        <button
          type="button"
          aria-label="다음 수상"
          onClick={() => swiper?.slideNext()}
          className="flex h-11 w-11 items-center justify-center rounded-lg border border-gray-200 bg-white text-primary-700 shadow-sm transition hover:border-primary-200 hover:bg-primary-50 hover:shadow-md"
        >
          <ChevronRight className="size-5" strokeWidth={2} />
        </button>
      </div>

      {/* 3D 회전이 잘리지 않도록 가로는 부모(overflow-x-hidden)에 맡기고, 여기서는 넘침 허용 */}
      <div className="w-full overflow-visible py-8 md:py-14 [&_.swiper]:w-full [&_.swiper]:overflow-visible">
        <Swiper
          modules={[EffectCoverflow, Autoplay]}
          effect="coverflow"
          dir="ltr"
          grabCursor
          centeredSlides
          loop
          loopAdditionalSlides={8}
          speed={750}
          slidesPerView="auto"
          spaceBetween={0}
          autoplay={{
            delay: AUTOPLAY_MS,
            reverseDirection: false,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
            waitForTransition: true,
          }}
          coverflowEffect={{
            rotate: 42,
            stretch: 0,
            depth: 220,
            modifier: 1,
            slideShadows: false,
          }}
          breakpoints={{
            0: {
              coverflowEffect: {
                rotate: 22,
                stretch: 0,
                depth: 140,
                modifier: 1,
                slideShadows: false,
              },
            },
            640: {
              coverflowEffect: {
                rotate: 34,
                stretch: 0,
                depth: 185,
                modifier: 1,
                slideShadows: false,
              },
            },
            1024: {
              coverflowEffect: {
                rotate: 42,
                stretch: 0,
                depth: 220,
                modifier: 1,
                slideShadows: false,
              },
            },
          }}
          className="awards-coverflow-swiper !overflow-visible pb-2"
          onSwiper={(instance) => {
            setSwiper(instance);
            requestAnimationFrame(() => instance.update());
            queueMicrotask(() => {
              instance.autoplay?.start();
            });
          }}
        >
          {slides.map((award) => (
            <SwiperSlide
              key={award.id}
              className="!flex !w-[min(88vw,300px)] justify-center sm:!w-[320px] md:!w-[380px] lg:!w-[400px]"
            >
              <article className="flex h-full w-full max-w-full flex-col overflow-hidden rounded-2xl border border-gray-200/90 bg-white shadow-[0_20px_50px_-14px_rgba(0,16,30,0.22)] ring-1 ring-black/[0.05]">
                <div className="relative aspect-[3/2] w-full shrink-0 bg-gray-100">
                  <Image
                    src={award.image}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 88vw, 400px"
                  />
                </div>
                <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#B8942F]">
                    {award.date}
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold leading-snug text-gray-900 md:text-xl">
                    {award.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-gray-600">
                    {award.description}
                  </p>
                  <p className="mt-4 text-xs font-medium text-primary-600">{tabLabel} 수여</p>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
