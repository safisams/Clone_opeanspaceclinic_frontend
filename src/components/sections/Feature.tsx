import type { ReactNode } from 'react';
import type { Cta } from '@/data/types';
import { cn } from '@/lib/cn';
import { Button, Reveal } from '@/components/ui';

type FeatureProps = {
  image: string;
  title: ReactNode;
  children: ReactNode;
  cta?: Cta;
  /** Image on the right instead of the left. */
  reverse?: boolean;
  /** Cropped photo over a white circle (last service). */
  circle?: boolean;
};

/** Image with text overlapping it on desktop; stacked on mobile. Both halves slide in from the sides. */
export function Feature({ image, title, children, cta, reverse, circle }: FeatureProps) {
  return (
    <div
      className={cn(
        'relative mx-auto flex max-w-site flex-col items-center justify-start gap-8 overflow-x-hidden px-4 pb-16 md:px-28 lg:flex-row',
        reverse && 'lg:flex-row-reverse',
      )}
    >
      <Reveal from={reverse ? 'right' : 'left'} className="relative w-full lg:w-1/2">
        {circle ? (
          <>
            <img src={image} alt="section image" width={500} height={400} className="relative z-5 aspect-[341/364] w-[67.5%] object-cover" />
            <div className="relative z-1 -mt-[65%] ml-[17%] aspect-square w-[82%] rounded-full bg-white" />
          </>
        ) : (
          <img src={image} alt="section image" width={500} height={400} className="w-full" />
        )}
      </Reveal>

      {/* On desktop the text is absolutely placed over the image's inner edge */}
      <Reveal
        from={reverse ? 'left' : 'right'}
        className={cn(
          'z-5 flex h-full w-full flex-col items-center justify-center gap-6 lg:absolute lg:w-1/2 lg:max-w-md lg:items-start xl:max-w-xl',
          reverse ? 'lg:right-[44%]' : 'lg:left-[45%]',
        )}
      >
        <h2 className="type-h2 text-center lg:text-start">{title}</h2>
        <div className="type-body-sm text-center lg:text-start">{children}</div>
        {cta && (
          <div className="mt-3">
            <Button href={cta.href} contact={cta.contact}>
              {cta.label}
            </Button>
          </div>
        )}
      </Reveal>
    </div>
  );
}

/** Vertical gap between Features. */
export function FeatureSpacer({ size = 'lg' }: { size?: 'lg' | 'sm' }) {
  return <div className={size === 'lg' ? 'h-24 md:h-8' : 'h-12 md:h-8'} />;
}
