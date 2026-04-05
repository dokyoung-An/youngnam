'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FileCheck } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { AwardsPerspectiveCarousel } from '@/components/about/certifications/AwardsPerspectiveCarousel';
import {
  awardsByTab,
  certificationsGrid,
  type AwardTab,
  type CertificationItem,
} from '@/lib/about-content';
import { cn } from '@/lib/utils';

const awardTabs: AwardTab[] = ['대통령', '국무총리', '장관'];

export function AboutCertificationsContent() {
  const [activeTab, setActiveTab] = useState<AwardTab>('대통령');
  const [lightbox, setLightbox] = useState<CertificationItem | null>(null);

  return (
    <>
      <section className="overflow-x-hidden bg-gradient-to-b from-gray-50/95 via-white to-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="mx-auto mb-14 max-w-2xl text-center"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary-600">
              Awards
            </p>
            <h1 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">수상 현황</h1>
            <p className="mt-3 text-gray-600">
              정부·공공기관으로부터 인정받은 기술력과 공로
            </p>
          </motion.div>

          <div className="mb-6 flex flex-wrap justify-center gap-2 sm:mb-8">
            {awardTabs.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setActiveTab(t)}
                className={cn(
                  'rounded-full px-5 py-2.5 text-sm font-semibold transition-all',
                  activeTab === t
                    ? 'bg-primary-600 text-white shadow-md shadow-primary-900/20'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900',
                )}
              >
                {t} 표창
              </button>
            ))}
          </div>
        </div>

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="relative w-full max-w-[100vw] overflow-x-hidden"
        >
          <div className="px-4 sm:px-6 lg:px-8">
            <AwardsPerspectiveCarousel awards={awardsByTab[activeTab]} tabLabel={activeTab} />
          </div>
        </motion.div>
      </section>

      <section className="border-t border-gray-100 bg-gradient-to-b from-gray-50 to-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary-600">
              Certifications
            </p>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">보유 인증</h2>
            <p className="mt-3 text-gray-600">
              국제 표준 인증 및 업면허·등록 현황 (카드 클릭 시 상세 보기)
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
            {certificationsGrid.map((cert, index) => (
              <motion.button
                key={cert.id}
                type="button"
                className="group rounded-2xl border border-gray-100 bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-1 hover:border-primary-100 hover:shadow-xl hover:shadow-primary-900/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: index * 0.04, duration: 0.4 }}
                onClick={() => setLightbox(cert)}
              >
                <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-primary-50 transition-colors group-hover:bg-primary-600">
                  <FileCheck className="size-7 text-primary-600 transition-colors group-hover:text-white" />
                </div>
                <h3 className="font-bold text-gray-900">{cert.title}</h3>
                <p className="mt-1 text-sm text-gray-500">{cert.issuer}</p>
                <p className="mt-2 text-xs text-gray-400">{cert.date}</p>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <Modal
        isOpen={!!lightbox}
        onClose={() => setLightbox(null)}
        title={lightbox?.title}
        size="full"
      >
        {lightbox && (
          <div className="space-y-4">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-gray-100">
              <Image
                src={lightbox.image}
                alt=""
                fill
                className="object-contain"
                sizes="(max-width:768px) 100vw, 800px"
              />
            </div>
            <p className="leading-relaxed text-gray-600">{lightbox.description}</p>
            <div className="flex flex-wrap justify-between gap-2 border-t border-gray-100 pt-4 text-sm text-gray-500">
              <span>발급기관: {lightbox.issuer}</span>
              <span>상태: {lightbox.date}</span>
            </div>
          </div>
        )}
      </Modal>

    </>
  );
}
