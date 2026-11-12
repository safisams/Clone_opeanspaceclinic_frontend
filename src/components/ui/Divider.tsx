import { cn } from '@/lib/cn';

const variants = {
  /** Thick grey rule under page intros (max-w-7xl). Pass a max-w-* class to change the width. */
  section: 'mx-auto mt-8 max-w-7xl border-t-2 border-[#bfbfbf] py-4',
  /** Thin rule at 90% width. */
  thin: 'mx-auto w-[90%] border-t border-[#d9d9d9]',
};

export function Divider({ variant = 'section', className }: { variant?: keyof typeof variants; className?: string }) {
  return <hr className={cn('border-0', variants[variant], className)} />;
}
