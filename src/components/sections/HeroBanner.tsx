import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Lines } from '@/components/ui';

type HeroBannerProps = {
  image: string;
  /** Title lines, each on its own row. */
  lines: ReactNode[];
  /** Optional paragraph under a short white rule. */
  text?: string;
  titleClassName?: string;
};

/** Full-height photo banner at the top of most pages. The bottom 30% sits on a peach band. */
export function HeroBanner({ image, lines, text, titleClassName }: HeroBannerProps) {
  return (
    <section className="relative h-[550px] bg-[linear-gradient(to_bottom,#fff_0%,#fff_70%,var(--color-peach)_70%,var(--color-peach)_100%)] md:h-[calc(60dvh-94.449px)] lg:h-[calc(100dvh-109.625px)] xl:h-[calc(100dvh-113.5px)]">
      <div className="mx-auto h-full max-w-site px-1.5 md:px-0 lg:px-8">
        <div
          className="relative flex h-full items-center justify-center overflow-hidden bg-cover bg-center px-9 before:absolute before:inset-0 before:bg-black/30 md:px-[6dvw]"
          style={{ backgroundImage: `url("${image}")` }}
        >
          <div className="relative z-10 w-full text-center lg:text-start">
            <h1 className={cn('type-hero', titleClassName)}>
              <Lines lines={lines} />
            </h1>
            {text && (
              <>
                <hr className="mx-auto mt-8 mb-4 w-24 border-0 border-t-[1.5px] border-white lg:mx-0" />
                <p className="type-body mx-auto max-w-2xs text-white lg:mx-0 lg:max-w-xs xl:max-w-md">{text}</p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
