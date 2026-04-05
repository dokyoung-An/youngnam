'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { mockNews } from '@/lib/mock-data';
import { NewsCard } from '@/components/news/NewsCard';
import { Button } from '@/components/ui/Button';

export function NewsSection() {
  const list = mockNews.slice(0, 3);

  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold text-gray-900 md:text-4xl">
          최신 소식
        </h2>

        <div className="mt-12 hidden gap-8 md:grid md:grid-cols-3">
          {list.map((news, i) => (
            <motion.div
              key={news.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <NewsCard news={news} />
            </motion.div>
          ))}
        </div>

        <div className="mt-10 md:hidden">
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={16}
            slidesPerView={1}
            pagination={{ clickable: true }}
            className="pb-10"
          >
            {list.map((news) => (
              <SwiperSlide key={news.id}>
                <NewsCard news={news} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="mt-12 flex justify-center">
          <Link href="/news">
            <Button variant="outline" size="lg">
              더 많은 뉴스 보기
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
