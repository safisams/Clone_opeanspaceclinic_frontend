import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type PageIntroProps = {
  title: ReactNode;
  /** Paragraphs shown on the right (stacked below on mobile). */
  children: ReactNode;
  /** Extra content under the title, e.g. a button. */
  aside?: ReactNode;
  /** 'half': the heading itself only takes half of the left column on desktop. */
  titleWidth?: 'full' | 'half';
  /** Vertical padding differs per page, so pass it here (e.g. 'py-8 md:py-16'). */
  className?: string;
  leftClassName?: string;
};

/** Two-column intro under the hero: heading on the left, copy on the right. Centred on mobile. */
export function PageIntro({ title, children, aside, titleWidth = 'full', className, leftClassName }: PageIntroProps) {
  return (
    <div
      className={cn(
        'mx-auto flex max-w-site flex-col items-center justify-between gap-8 px-4 md:px-16 lg:flex-row lg:items-start',
        className,
      )}
    >
      <div className={cn('w-full text-center lg:w-1/2 lg:text-start', leftClassName)}>
        <h2 className={cn('type-h2 text-center lg:text-start', titleWidth === 'half' && 'lg:w-1/2')}>{title}</h2>
        {aside}
      </div>
      <div className="flex w-full flex-col gap-4 lg:w-1/2 [&>p]:text-center lg:[&>p]:text-start">{children}</div>
    </div>
  );
}
