'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Great_Vibes } from 'next/font/google';
import { companyInfo } from '@/lib/constants';

const CEO_FALLBACK =
  'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=85';

const signatureScript = Great_Vibes({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
});

export function OverviewCEO() {
  const [ceoSrc, setCeoSrc] = useState('/images/about/ceo.jpg');
  const [signatureVisible, setSignatureVisible] = useState(true);

  return (
    <section className="relative bg-gradient-to-b from-gray-50 to-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 lg:px-8">
        <motion.div
          className="mb-14 text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-600">
            CEO Message
          </p>
          <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">대표이사 인사말</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-gray-500">
            고객과 함께 성장하며, 더 나은 내일의 인프라를 만들어 가겠습니다.
          </p>
        </motion.div>

        <motion.div
          className="overflow-hidden rounded-3xl border border-gray-100/80 bg-white shadow-[0_25px_60px_-15px_rgba(0,30,60,0.12)] ring-1 ring-black/[0.03]"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-x-12 lg:gap-y-10 lg:p-10">
            <div className="flex justify-center lg:col-span-4 lg:justify-end lg:pr-2">
              <div className="relative aspect-[4/5] w-full max-w-[240px] overflow-hidden rounded-2xl shadow-lg shadow-primary-900/10 sm:max-w-[270px] lg:max-w-[260px] xl:max-w-[280px]">
                <Image
                  src={ceoSrc}
                  alt={`${companyInfo.ceo} 대표이사`}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width:1024px) 280px, 280px"
                  onError={() => setCeoSrc(CEO_FALLBACK)}
                  priority={false}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary-950/40 via-transparent to-transparent lg:bg-gradient-to-r" />
              </div>
            </div>

            <div className="flex flex-col justify-center px-6 py-8 sm:px-10 lg:col-span-8 lg:px-0 lg:py-4 lg:pl-4">
              <h3 className="text-2xl font-bold leading-snug text-gray-900 sm:text-3xl">
                최고를 넘어 글로벌 엔지니어링의
                <br />
                <span className="text-primary-600">미래를 선도합니다</span>
              </h3>

              <div className="mt-8 space-y-4 text-[15px] leading-relaxed text-gray-600 sm:text-base">
                <p>
                  영남엔지니어링을 찾아주신 여러분을 진심으로 환영합니다.
                </p>
                <p>
                  저희 영남엔지니어링은 1995년 설립 이래 토목 엔지니어링 전 분야에서 최고의
                  기술력과 노하우를 축적해 왔습니다. 축적된 전문성과 경험으로 국내는 물론
                  해외를 포함한 다양한 현장에서 다수의 프로젝트를 성공적으로 수행하였습니다.
                </p>
                <p>
                  앞으로도 영남엔지니어링은 끊임없는 기술 개발과 혁신을 통해 대한민국 인프라
                  발전에 기여하고, 고객의 신뢰에 보답하는 기업이 되겠습니다.
                </p>
                <p className="font-medium text-gray-800">감사합니다.</p>
              </div>

              <div className="mt-10 flex flex-wrap items-end gap-8 border-t border-gray-100 pt-10">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                    Chief Executive Officer
                  </p>
                  <p className="mt-1 text-sm text-gray-500">대표이사</p>
                  <p className="mt-0.5 text-2xl font-bold tracking-tight text-gray-900">
                    {companyInfo.ceo}
                  </p>
                </div>

                <div className="flex flex-1 flex-col items-start gap-4 sm:flex-row sm:items-end sm:gap-8">
                  <SignatureEnglish name={companyInfo.ceoEn} className={signatureScript.className} />
                  <div className="hidden h-14 w-px bg-gradient-to-b from-transparent via-gray-200 to-transparent sm:block" />
                  {signatureVisible && (
                    <div className="relative h-12 w-40 shrink-0 sm:h-14 sm:w-44">
                      <Image
                        src="/images/about/signature.png"
                        alt="대표이사 서명"
                        width={176}
                        height={56}
                        className="h-12 w-auto max-w-[10rem] object-contain object-left opacity-90 sm:h-14 sm:max-w-[11rem]"
                        onError={() => setSignatureVisible(false)}
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SignatureEnglish({ name, className }: { name: string; className: string }) {
  return (
    <div className="relative min-h-[3.5rem]">
      <p
        className={`${className} text-[2rem] leading-none text-primary-800 sm:text-[2.35rem]`}
        style={{ letterSpacing: '0.02em' }}
      >
        {name}
      </p>
      <svg
        className="mt-1 h-2.5 w-[min(100%,220px)] text-[#C9A962]/75"
        viewBox="0 0 200 10"
        preserveAspectRatio="none"
      >
        <path
          d="M0,7 C40,2 80,9 120,5 S180,2 200,6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
