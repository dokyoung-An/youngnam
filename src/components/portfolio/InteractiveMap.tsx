'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Project } from '@/types';
import { projectHref } from '@/lib/utils';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';

declare global {
  interface Window {
    kakao?: unknown;
  }
}

function resolveThumb(project: Project) {
  if (project.thumbnail.startsWith('http')) return project.thumbnail;
  return 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400&q=80';
}

function loadKakaoScript(appKey: string): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  return new Promise((resolve, reject) => {
    if (window.kakao) {
      resolve();
      return;
    }
    const existing = document.querySelector(
      'script[data-kakao-maps="true"]',
    ) as HTMLScriptElement | null;
    if (existing) {
      existing.addEventListener('load', () => resolve());
      existing.addEventListener('error', () => reject());
      return;
    }
    const s = document.createElement('script');
    s.src = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${appKey}&autoload=false&libraries=clusterer`;
    s.async = true;
    s.dataset.kakaoMaps = 'true';
    s.onload = () => resolve();
    s.onerror = () => reject(new Error('Kakao Maps script failed'));
    document.head.appendChild(s);
  });
}

export interface InteractiveMapProps {
  projects: Project[];
  visibleIds?: string[];
  className?: string;
}

export function InteractiveMap({
  projects,
  visibleIds,
  className = '',
}: InteractiveMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<Project | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  const filtered = useMemo(() => {
    const set = visibleIds && visibleIds.length > 0 ? new Set(visibleIds) : null;
    return set ? projects.filter((p) => set.has(p.id)) : projects;
  }, [projects, visibleIds]);

  useEffect(() => {
    const key = process.env.NEXT_PUBLIC_KAKAO_MAP_KEY;
    if (!key) {
      setError('NEXT_PUBLIC_KAKAO_MAP_KEY가 설정되지 않았습니다.');
      return;
    }
    const el = mapRef.current;
    if (!el) return;

    let cancelled = false;

    void (async () => {
      try {
        await loadKakaoScript(key);
      } catch {
        if (!cancelled) setError('지도 스크립트를 불러오지 못했습니다.');
        return;
      }

      type KakaoMaps = {
        load: (cb: () => void) => void;
        Map: new (
          node: HTMLElement,
          opts: { center: unknown; level: number },
        ) => { setCenter: (c: unknown) => void; relayout: () => void };
        LatLng: new (lat: number, lng: number) => unknown;
        Marker: new (opts: { position: unknown }) => unknown;
        event: {
          addListener: (t: unknown, e: string, h: () => void) => void;
        };
        MarkerClusterer: new (opts: {
          map: unknown;
          markers: unknown[];
          gridSize?: number;
        }) => unknown;
      };

      const maps = (window as Window & { kakao: { maps: KakaoMaps } }).kakao.maps;

      maps.load(() => {
        if (cancelled || !mapRef.current) return;
        const node = mapRef.current;
        const center = new maps.LatLng(36.5, 127.9);
        const map = new maps.Map(node, { center, level: 12 });

        const markers = filtered.map((p) => {
          const position = new maps.LatLng(
            p.location.coordinates.lat,
            p.location.coordinates.lng,
          );
          const marker = new maps.Marker({ position });
          maps.event.addListener(marker, 'click', () => {
            setSelected(p);
            setSheetOpen(true);
            map.setCenter(position);
          });
          return marker;
        });

        try {
          const Clusterer = maps.MarkerClusterer;
          if (typeof Clusterer === 'function') {
            new Clusterer({ map, markers, gridSize: 72 });
          } else {
            markers.forEach((m) => {
              (m as { setMap: (x: unknown) => void }).setMap(map);
            });
          }
        } catch {
          markers.forEach((m) => {
            (m as { setMap: (x: unknown) => void }).setMap(map);
          });
        }

        if (!cancelled) setReady(true);
      });
    })();

    return () => {
      cancelled = true;
      setReady(false);
      if (el) el.innerHTML = '';
    };
  }, [filtered]);

  const onSelectProject = useCallback((p: Project) => {
    setSelected(p);
    setSheetOpen(true);
  }, []);

  if (error) {
    return (
      <div
        className={`flex min-h-[420px] flex-col items-center justify-center gap-2 rounded-xl border border-dashed bg-gray-50 p-8 text-center text-sm text-gray-600 ${className}`}
      >
        <p>{error}</p>
        <p className="text-xs text-gray-400">
          .env.local에 NEXT_PUBLIC_KAKAO_MAP_KEY를 설정해 주세요.
        </p>
      </div>
    );
  }

  return (
    <div className={`flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white lg:flex-row ${className}`}>
      <aside className="order-2 flex max-h-[40vh] w-full flex-col border-gray-200 lg:order-1 lg:max-h-none lg:w-[300px] lg:border-r">
        <div className="border-b border-gray-200 px-4 py-3 text-sm font-semibold text-gray-800">
          프로젝트 ({filtered.length})
        </div>
        <ul className="flex-1 overflow-y-auto">
          {filtered.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => onSelectProject(p)}
                className="flex w-full flex-col items-start gap-1 border-b border-gray-100 px-4 py-3 text-left hover:bg-primary-50/50"
              >
                <span className="text-sm font-medium text-gray-900">{p.title}</span>
                <span className="text-xs text-gray-500">{p.location.address}</span>
              </button>
            </li>
          ))}
        </ul>
      </aside>

      <div className="relative order-1 min-h-[280px] flex-1 lg:order-2 lg:min-h-[520px]">
        {!ready && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/80">
            <LoadingSpinner size="lg" />
          </div>
        )}
        <div ref={mapRef} className="h-full min-h-[280px] w-full lg:min-h-[520px]" />
      </div>

      {selected && (
        <>
          <div
            className={`fixed inset-x-0 bottom-0 z-50 rounded-t-2xl border border-gray-200 bg-white p-4 shadow-2xl lg:hidden ${
              sheetOpen ? 'block' : 'hidden'
            }`}
          >
            <div className="relative mb-3 aspect-video w-full overflow-hidden rounded-xl bg-gray-100">
              <Image
                src={resolveThumb(selected)}
                alt=""
                fill
                className="object-cover"
                sizes="100vw"
              />
            </div>
            <h3 className="text-base font-bold text-gray-900">{selected.title}</h3>
            <p className="mt-1 text-sm text-gray-500">{selected.location.address}</p>
            <Link
              href={projectHref(selected)}
              className="mt-4 inline-flex w-full justify-center rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white"
            >
              상세보기
            </Link>
            <button
              type="button"
              className="mt-2 w-full rounded-lg py-2 text-sm text-gray-600"
              onClick={() => setSheetOpen(false)}
            >
              닫기
            </button>
          </div>

          <div className="absolute bottom-4 right-4 z-20 hidden w-[260px] rounded-xl border border-gray-200 bg-white/95 p-4 shadow-xl backdrop-blur lg:block">
            <div className="relative mb-3 aspect-video w-full overflow-hidden rounded-lg bg-gray-100">
              <Image
                src={resolveThumb(selected)}
                alt=""
                fill
                className="object-cover"
                sizes="260px"
              />
            </div>
            <h3 className="text-sm font-bold text-gray-900">{selected.title}</h3>
            <p className="mt-1 text-xs text-gray-500">{selected.location.address}</p>
            <Link
              href={projectHref(selected)}
              className="mt-3 inline-flex w-full justify-center rounded-lg bg-primary-600 px-3 py-2 text-xs font-medium text-white"
            >
              상세보기
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
