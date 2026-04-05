'use client';

import { useEffect, useRef } from 'react';

/** 상세 진입 시 조회수 1회 증가 */
export function NewsViewTracker({ id }: { id: string }) {
  const seen = useRef(false);

  useEffect(() => {
    if (seen.current) return;
    seen.current = true;
    void fetch(`/api/news/${id}/view`, { method: 'POST' });
  }, [id]);

  return null;
}
