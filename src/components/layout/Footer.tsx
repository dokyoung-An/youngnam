'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Linkedin, Youtube } from 'lucide-react';
import { companyInfo, mainNav } from '@/lib/constants';

const quickLinks = [
  { label: '회사소개', href: '/about' },
  { label: '사업분야', href: '/business' },
  { label: '프로젝트', href: '/projects' },
  { label: '기술연구', href: '/technology' },
  { label: '인재채용', href: '/careers' },
];

const services = mainNav.find((n) => n.href === '/business')?.children ?? [];

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="relative size-11 overflow-hidden rounded-lg bg-primary-500">
                <Image
                  src="/images/8.png"
                  alt=""
                  width={44}
                  height={44}
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-semibold text-white">{companyInfo.name}</p>
                <p className="text-xs text-gray-400">{companyInfo.nameEn}</p>
              </div>
            </div>
            <ul className="space-y-2 text-sm">
              <li>{companyInfo.address}</li>
              <li>
                <a href={`tel:${companyInfo.tel}`} className="hover:text-white">
                  {companyInfo.tel}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="hover:text-white"
                >
                  {companyInfo.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">빠른 링크</h3>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-secondary-500">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">사업분야</h3>
            <ul className="space-y-2 text-sm">
              {services.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="hover:text-secondary-500">
                    {s.label.ko}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">SNS & 뉴스레터</h3>
            <div className="mb-4 flex gap-3">
              <a
                href="https://facebook.com"
                aria-label="Facebook"
                className="rounded-lg bg-gray-800 p-2 text-white hover:bg-primary-600"
              >
                <Facebook className="size-5" />
              </a>
              <a
                href="https://linkedin.com"
                aria-label="LinkedIn"
                className="rounded-lg bg-gray-800 p-2 text-white hover:bg-primary-600"
              >
                <Linkedin className="size-5" />
              </a>
              <a
                href="https://youtube.com"
                aria-label="YouTube"
                className="rounded-lg bg-gray-800 p-2 text-white hover:bg-primary-600"
              >
                <Youtube className="size-5" />
              </a>
            </div>
            <form
              className="flex flex-col gap-2 sm:flex-row"
              onSubmit={(e) => e.preventDefault()}
            >
              <label htmlFor="newsletter-email" className="sr-only">
                이메일
              </label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="이메일 주소"
                className="min-w-0 flex-1 rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white placeholder:text-gray-500 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              />
              <button
                type="submit"
                className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-500"
              >
                구독
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-800 pt-8 text-center text-sm text-gray-500 sm:flex sm:items-center sm:justify-between sm:text-left">
          <p>© 2026 YeungNam Engineering. All rights reserved.</p>
          <div className="mt-4 flex justify-center gap-4 sm:mt-0">
            <Link href="/privacy" className="hover:text-white">
              개인정보처리방침
            </Link>
            <span aria-hidden>|</span>
            <Link href="/terms" className="hover:text-white">
              이용약관
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
