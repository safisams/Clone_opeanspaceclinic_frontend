'use client';

import { usePathname } from 'next/navigation';

/** Returns a check for whether a nav `href` is the current page (or a parent of it). */
export function useIsActive() {
  const pathname = usePathname();
  return (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));
}
