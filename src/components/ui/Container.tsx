import type { ComponentProps } from 'react';
import { cn } from '@/lib/cn';

/** Centred page-width wrapper (1500px, 16px / 32px side padding). Override padding through className. */
export function Container({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('mx-auto w-full max-w-site px-4 md:px-8', className)} {...props} />;
}
