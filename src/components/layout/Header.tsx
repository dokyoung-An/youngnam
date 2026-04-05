'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu } from 'lucide-react';
import { mainNav, type Locale } from '@/lib/constants';
import { useLocale } from '@/contexts/LocaleContext';
import { cn } from '@/lib/utils';
import { MobileMenu } from '@/components/layout/MobileMenu';

export function Header() {
  const { locale, toggleLocale } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 12));

  useEffect(() => {
    if (!mobileOpen) return;
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [mobileOpen]);

  const L = (m: Record<Locale, string>) => m[locale];

  return (
    <>
      <motion.header
        className={cn(
          'sticky top-0 z-[100] w-full border-b transition-all duration-300',
          scrolled
            ? 'border-gray-200/80 bg-white/80 shadow-md shadow-gray-900/5 backdrop-blur-md'
            : 'border-transparent bg-white/90 backdrop-blur-sm',
        )}
        initial={false}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex shrink-0 items-center gap-2">
            <div className="relative size-10 shrink-0">
              <Image
                src="/images/8.png"
                alt={locale === 'ko' ? '영남엔지니어링' : 'YeungNam Engineering'}
                width={40}
                height={40}
                className="size-10 object-contain"
                priority
              />
            </div>
            <span className="hidden text-sm font-bold text-primary-800 sm:inline md:text-base">
              {locale === 'ko' ? '영남엔지니어링' : 'YeungNam Eng.'}
            </span>
          </Link>

          <nav
            className="hidden flex-1 justify-center gap-1 lg:flex xl:gap-2"
            aria-label="주요 메뉴"
          >
            {mainNav.map((item) => (
              <div key={item.href} className="group relative px-2 py-2">
                <Link
                  href={item.href}
                  className="underline-animate text-sm font-medium text-gray-800 group-hover:text-primary-600 xl:text-[15px]"
                >
                  {L(item.label)}
                </Link>
                {item.children && item.children.length > 0 && (
                  <div
                    className={cn(
                      'invisible absolute left-1/2 top-full z-20 mt-0 w-56 -translate-x-1/2 rounded-xl border border-gray-100 bg-white py-2 shadow-xl',
                      'opacity-0 transition-all duration-200',
                      'group-hover:visible group-hover:opacity-100',
                    )}
                  >
                    <ul>
                      {item.children.map((ch) => (
                        <li key={ch.href}>
                          <Link
                            href={ch.href}
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-700"
                          >
                            {L(ch.label)}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLocale}
              className="hidden rounded-lg border border-primary-200 px-3 py-1.5 text-xs font-semibold text-primary-700 hover:bg-primary-50 sm:inline-flex"
            >
              {locale === 'ko' ? 'English' : '한글'}
            </button>
            <button
              type="button"
              className="inline-flex rounded-lg p-2 text-gray-700 hover:bg-gray-100 lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label="메뉴 열기"
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="size-6" />
            </button>
          </div>
        </div>
      </motion.header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
