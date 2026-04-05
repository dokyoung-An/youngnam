'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { BusinessAccent } from '@/lib/business-content';
import { cn } from '@/lib/utils';

const accentBlob: Record<BusinessAccent, string> = {
  blue: 'bg-primary-500/25',
  indigo: 'bg-indigo-500/25',
  cyan: 'bg-cyan-500/25',
  emerald: 'bg-emerald-500/25',
  green: 'bg-green-600/20',
  amber: 'bg-amber-400/30',
};

export interface ServiceIntroProps {
  title: string;
  subtitle: string;
  description: string[];
  features: string[];
  image: string;
  imageHint: string;
  accent: BusinessAccent;
  /** 이미지를 오른쪽에 두려면 true (데스크톱만) */
  imageRight?: boolean;
  moreHref?: string;
}

export function ServiceIntro({
  title,
  subtitle,
  description,
  features,
  image,
  imageHint,
  accent,
  imageRight = false,
  moreHref = '/projects',
}: ServiceIntroProps) {
  const blob = accentBlob[accent];

  return (
    <section className="relative bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            'grid items-center gap-12 lg:grid-cols-2 lg:gap-20',
            imageRight && 'lg:[&>*:first-child]:order-2 lg:[&>*:last-child]:order-1',
          )}
        >
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: imageRight ? 40 : -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className={cn(
                'absolute -bottom-10 -left-6 right-12 top-16 -z-10 rounded-3xl blur-2xl sm:-left-8',
                blob,
              )}
              aria-hidden
            />
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-gray-100/80 bg-gray-100 shadow-xl shadow-primary-900/10 ring-1 ring-black/[0.04]">
              <Image
                src={image}
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <p className="mt-4 text-center text-xs font-medium text-gray-400 lg:text-left">{imageHint}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary-600">Service</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">{title}</h2>
            <p className="mt-2 text-lg text-gray-500 sm:text-xl">{subtitle}</p>

            <div className="mt-8 space-y-4 text-[15px] leading-relaxed text-gray-600 sm:text-base">
              {description.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <ul className="mt-10 grid gap-2.5 sm:grid-cols-2">
              {features.map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-2 text-sm font-medium text-gray-800 before:mt-2 before:size-1.5 before:shrink-0 before:rounded-full before:bg-[#C9A962]"
                >
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <Link
                href={moreHref}
                className={cn(
                  'group inline-flex items-center gap-2 rounded-xl px-8 py-3.5 text-base font-semibold text-white transition-colors',
                  'bg-primary-500 hover:bg-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
                )}
              >
                더 알아보기
                <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
