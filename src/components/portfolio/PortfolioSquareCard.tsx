'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ImageIcon } from 'lucide-react';
import type { Project } from '@/types';
import { cn, projectHref } from '@/lib/utils';

/** 목록 전용 가상 이미지 — 프로젝트 ID 기준 고정 시드 */
function squareImage(project: Project): string {
  return `https://picsum.photos/seed/yn-portfolio-v3-${project.id}/800/800`;
}

export function PortfolioSquareCard({ project }: { project: Project }) {
  const [imgFailed, setImgFailed] = useState(false);
  const href = projectHref(project);
  const img = squareImage(project);

  return (
    <Link href={href} className="group block">
      <div
        className={cn(
          'relative w-full overflow-hidden  border border-gray-300/90 shadow-sm ring-1 ring-black/[0.05]',
          'bg-gray-300 transition-shadow duration-300 group-hover:shadow-lg group-hover:shadow-primary-900/12',
        )}
      >
        {/*
          1:1 박스 높이: 절대 배치 자식만 있으면 aspect-* 유틸이 환경에 따라 높이 0이 될 수 있음
          (@tailwindcss/aspect-ratio 플러그인·레이아웃 상호작용). width 대비 100% 패딩으로 in-flow 높이 확보.
        */}
        <div className="pointer-events-none w-full pt-[100%]" aria-hidden />

        {/* 이미지 영역: 회색 베이스 + 대각 패턴 (사진 위·실패 시에도 영역이 보이도록) */}
        <div
          className="absolute inset-0 z-0 bg-gradient-to-br from-gray-200 via-gray-300 to-gray-200"
          aria-hidden
        />
        <div
          className="absolute inset-0 z-0 opacity-60"
          style={{
            backgroundImage: `repeating-linear-gradient(
              -12deg,
              transparent,
              transparent 10px,
              rgba(255,255,255,0.35) 10px,
              rgba(255,255,255,0.35) 11px
            )`,
          }}
          aria-hidden
        />

        {!imgFailed ? (
          <Image
            src={img}
            alt=""
            fill
            unoptimized
            sizes="(max-width: 640px) 50vw, 25vw"
            className="z-[1] object-cover transition duration-500 group-hover:scale-105"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="absolute inset-0 z-[1] flex flex-col items-center justify-center gap-2 bg-gray-300 px-4 text-center">
            <ImageIcon className="size-10 text-gray-500/80" strokeWidth={1.25} aria-hidden />
            <span className="text-[11px] font-medium text-gray-500">이미지를 불러올 수 없습니다</span>
          </div>
        )}

        <div
          className="pointer-events-none absolute inset-0 z-[2] bg-primary-950/0 transition-colors duration-300 group-hover:bg-primary-950/10"
          aria-hidden
        />
        <span className="absolute left-3 top-3 z-10 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-semibold text-primary-700 shadow-sm ring-1 ring-black/5 sm:text-xs">
          {project.businessType}
        </span>
      </div>
      <h3 className="mt-3 border-t border-gray-200 pt-3 text-left text-sm font-bold leading-snug text-gray-900 sm:text-[15px]">
        <span
          className={cn(
            'bg-gradient-to-r from-[#C9A962] to-primary-500',
            'bg-[length:0%_0.42em] bg-left-bottom bg-no-repeat pb-0.5',
            'box-decoration-clone',
            'transition-[background-size] duration-500 ease-out',
            'group-hover:bg-[length:100%_0.42em]',
          )}
        >
          {project.title}
        </span>
      </h3>
      <p className="mt-1 line-clamp-1 text-left text-xs text-gray-500">{project.category}</p>
    </Link>
  );
}
