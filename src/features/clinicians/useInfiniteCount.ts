'use client';

import { useEffect, useRef, useState } from 'react';

/** Cards added each time the end of the grid scrolls into view (same as the original). */
export const PAGE_SIZE = 10;

/**
 * Infinite scroll: how many of `total` items to show. Attach `sentinelRef` to an
 * element after the last item; when it nears the viewport another PAGE_SIZE are shown.
 * Changing `resetKey` (the current search / filter / sort) starts again from PAGE_SIZE.
 */
export function useInfiniteCount(total: number, resetKey: string) {
  const [paging, setPaging] = useState({ key: resetKey, count: PAGE_SIZE });
  const visible = paging.key === resetKey ? paging.count : PAGE_SIZE;
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || visible >= total) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && setPaging((p) => ({ key: resetKey, count: (p.key === resetKey ? p.count : PAGE_SIZE) + PAGE_SIZE })),
      { rootMargin: '200px' },
    );
    io.observe(el);
    return () => io.disconnect();
    // re-observe after every batch so it keeps loading while the sentinel stays in view
  }, [visible, total, resetKey]);

  return { visible, sentinelRef };
}
