'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, X } from 'lucide-react';
import { mainNav, type Locale } from '@/lib/constants';
import { useLocale } from '@/contexts/LocaleContext';
import { cn } from '@/lib/utils';

export interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

function useBodyScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [locked]);
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const { locale, toggleLocale } = useLocale();
  const panelRef = useRef<HTMLDivElement>(null);
  const [openKey, setOpenKey] = useState<string | null>(null);

  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) setOpenKey(null);
  }, [open]);

  const onOverlayPointer = (e: MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  const label = (m: Record<Locale, string>) => m[locale];

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[150] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="모바일 메뉴"
        >
          <motion.div
            className="absolute inset-0 bg-black/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onOverlayPointer}
          />
          <motion.div
            ref={panelRef}
            className="absolute inset-y-0 right-0 flex w-[min(100%,380px)] flex-col bg-white shadow-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
          >
            <div className="flex items-center justify-between border-b border-gray-100 px-4 py-4">
              <span className="text-lg font-semibold text-primary-600">
                {locale === 'ko' ? '메뉴' : 'Menu'}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-2 text-gray-600 hover:bg-gray-100"
                aria-label="메뉴 닫기"
              >
                <X className="size-6" />
              </button>
            </div>

            <div className="flex flex-1 flex-col overflow-y-auto px-2 py-4">
              <div className="mb-4 px-2">
                <button
                  type="button"
                  onClick={toggleLocale}
                  className="w-full rounded-lg border border-primary-200 py-2 text-sm font-medium text-primary-700"
                >
                  {locale === 'ko' ? 'English' : '한글'}
                </button>
              </div>

              <nav className="flex flex-col gap-1">
                {mainNav.map((item) => {
                  const key = item.href;
                  const expanded = openKey === key;
                  return (
                    <div key={key} className="rounded-lg border border-gray-100">
                      <div className="flex items-center">
                        <Link
                          href={item.href}
                          onClick={onClose}
                          className="min-w-0 flex-1 px-3 py-3 text-base font-medium text-gray-900"
                        >
                          {label(item.label)}
                        </Link>
                        {item.children && item.children.length > 0 && (
                          <button
                            type="button"
                            className="p-3 text-gray-500"
                            aria-expanded={expanded}
                            onClick={() =>
                              setOpenKey((k) => (k === key ? null : key))
                            }
                          >
                            <ChevronDown
                              className={cn(
                                'size-5 transition-transform',
                                expanded && 'rotate-180',
                              )}
                            />
                          </button>
                        )}
                      </div>
                      <AnimatePresence initial={false}>
                        {item.children && expanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden border-t border-gray-50 bg-gray-50/80"
                          >
                            <ul className="py-2">
                              {item.children.map((ch) => (
                                <li key={ch.href}>
                                  <Link
                                    href={ch.href}
                                    onClick={onClose}
                                    className="block px-4 py-2 text-sm text-gray-700 hover:text-primary-600"
                                  >
                                    {label(ch.label)}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </nav>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
