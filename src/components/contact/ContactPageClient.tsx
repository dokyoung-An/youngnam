'use client';

import { motion } from 'framer-motion';
import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { companyInfo } from '@/lib/constants';
import {
  contactCtaServices,
  contactKakao,
  contactMapEmbedSrc,
} from '@/lib/contact-content';
import { ContactForm } from '@/components/contact/ContactForm';

export function ContactPageClient() {
  const mapSrc = contactMapEmbedSrc();

  return (
    <>
      <section className="bg-gradient-to-br from-primary-900 to-primary-700 py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="mb-4 text-sm tracking-widest opacity-90">CONTACT US</p>
            <h1 className="mb-6 text-4xl font-bold sm:text-5xl">문의하기</h1>
            <p className="text-lg opacity-90 sm:text-xl">
              프로젝트 문의는 언제든지 환영합니다
              <br />
              최고의 기술력으로 함께하겠습니다
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold">오시는 길</h2>
            <p className="text-gray-600">영남엔지니어링 본사 위치 및 교통편 안내</p>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg">
              <iframe
                title="영남엔지니어링 위치"
                src={mapSrc}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="pointer-events-auto absolute inset-0 h-full w-full"
              />
            </div>

            <div className="flex flex-col justify-center space-y-8">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-100">
                  <MapPin className="h-6 w-6 text-primary-600" aria-hidden />
                </div>
                <div>
                  <h3 className="mb-2 font-bold">주소</h3>
                  <p className="text-gray-700">{companyInfo.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-100">
                  <Phone className="h-6 w-6 text-primary-600" aria-hidden />
                </div>
                <div>
                  <h3 className="mb-2 font-bold">전화번호</h3>
                  <a
                    href={`tel:${companyInfo.tel.replace(/\s/g, '')}`}
                    className="text-gray-700 transition-colors hover:text-primary-600"
                  >
                    {companyInfo.tel}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-100">
                  <Mail className="h-6 w-6 text-primary-600" aria-hidden />
                </div>
                <div>
                  <h3 className="mb-2 font-bold">이메일</h3>
                  <a
                    href={`mailto:${companyInfo.email}`}
                    className="break-all text-gray-700 transition-colors hover:text-primary-600"
                  >
                    {companyInfo.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-100">
                  <Clock className="h-6 w-6 text-primary-600" aria-hidden />
                </div>
                <div>
                  <h3 className="mb-2 font-bold">운영 시간</h3>
                  <p className="text-gray-700">
                    평일: 09:00 - 18:00
                    <br />
                    토·일·공휴일 휴무
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-gray-50 p-6">
                <h3 className="mb-3 flex items-center gap-2 font-bold">
                  <Navigation className="h-5 w-5 text-primary-600" aria-hidden />
                  대중교통 이용
                </h3>
                <div className="space-y-2 text-sm text-gray-700">
                  <p>본사 인근 시내버스·택시 이용 — 울산(울주) 노선은 지역 교통현황을 참고해 주세요.</p>
                  <p>자가용: 네비게이션에 &ldquo;영남엔지니어링&rdquo; 또는 상기 주소로 검색해 주세요.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                className="flex flex-col justify-center"
              >
                <h2 className="mb-6 text-4xl font-bold">
                  영남엔지니어링에
                  <br />
                  <span className="text-primary-600">맡겨주세요</span>
                </h2>

                <p className="mb-8 text-lg leading-relaxed text-gray-700">
                  30년의 노하우와 기술력으로
                  <br />
                  최고의 엔지니어링 솔루션을 제공합니다
                </p>

                <div className="mb-8 grid grid-cols-2 gap-4">
                  {contactCtaServices.map((service) => (
                    <div
                      key={service.id}
                      className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-100">
                        <service.icon className="h-5 w-5 text-primary-600" aria-hidden />
                      </div>
                      <span className="text-sm font-medium">{service.label}</span>
                    </div>
                  ))}
                </div>

                <div className="hidden rounded-xl bg-primary-50 p-6 lg:block">
                  <h3 className="mb-3 font-bold">📞 빠른 상담이 필요하신가요?</h3>
                  <div className="space-y-2">
                    <a
                      href={`tel:${companyInfo.tel.replace(/\s/g, '')}`}
                      className="flex items-center gap-2 text-gray-700 hover:text-primary-600"
                    >
                      <Phone className="h-4 w-4" aria-hidden />
                      <span>{companyInfo.tel}</span>
                    </a>
                    <a
                      href={`mailto:${companyInfo.email}`}
                      className="flex items-center gap-2 text-gray-700 hover:text-primary-600"
                    >
                      <Mail className="h-4 w-4" aria-hidden />
                      <span>{companyInfo.email}</span>
                    </a>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
              >
                <ContactForm />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <div className="mb-8 text-center">
              <h3 className="mb-2 text-2xl font-bold">빠른 상담</h3>
              <p className="text-gray-600">원하시는 방법으로 편하게 문의하세요</p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <a
                href={`tel:${companyInfo.tel.replace(/\s/g, '')}`}
                className="group rounded-xl border-2 border-transparent bg-gray-50 p-6 text-center transition-all hover:border-primary-500 hover:bg-primary-50"
              >
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-md transition-colors group-hover:bg-primary-500">
                  <Phone className="h-8 w-8 text-primary-600 transition-colors group-hover:text-white" aria-hidden />
                </div>
                <h4 className="mb-2 font-bold">전화 상담</h4>
                <p className="mb-2 text-sm text-gray-600">평일 09:00 - 18:00</p>
                <p className="font-medium text-primary-600">{companyInfo.tel}</p>
              </a>

              <a
                href={`mailto:${companyInfo.email}`}
                className="group rounded-xl border-2 border-transparent bg-gray-50 p-6 text-center transition-all hover:border-primary-500 hover:bg-primary-50"
              >
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-md transition-colors group-hover:bg-primary-500">
                  <Mail className="h-8 w-8 text-primary-600 transition-colors group-hover:text-white" aria-hidden />
                </div>
                <h4 className="mb-2 font-bold">이메일 문의</h4>
                <p className="mb-2 text-sm text-gray-600">24시간 접수 가능</p>
                <p className="text-sm font-medium text-primary-600 break-all">{companyInfo.email}</p>
              </a>

              <a
                href={contactKakao.channelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border-2 border-transparent bg-gray-50 p-6 text-center transition-all hover:border-primary-500 hover:bg-primary-50"
              >
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-md transition-colors group-hover:bg-primary-500">
                  <MessageCircle
                    className="h-8 w-8 text-primary-600 transition-colors group-hover:text-white"
                    aria-hidden
                  />
                </div>
                <h4 className="mb-2 font-bold">카카오톡</h4>
                <p className="mb-2 text-sm text-gray-600">실시간 상담</p>
                <p className="font-medium text-primary-600">{contactKakao.displayName}</p>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
