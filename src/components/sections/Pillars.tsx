import type { Pillar } from '@/data/types';
import { cn } from '@/lib/cn';
import { Reveal } from '@/components/ui';

/** A row of icon cards that flip in one after another. Stacks on mobile. */
export function Pillars({ items, className }: { items: Pillar[]; className?: string }) {
  return (
    <div className={cn('mx-auto max-w-site px-4 py-8 text-center', className)}>
      <div className="flex flex-col items-center justify-center gap-10 lg:flex-row lg:items-stretch">
        {items.map((p, i) => {
          const size = p.iconSize ?? 50;
          return (
            <Reveal
              key={p.title}
              from="card"
              delay={i * 150}
              className="relative flex w-full max-w-sm flex-col items-center overflow-hidden px-16 py-[100px] shadow-xl transition-[opacity,translate,scale,rotate,transform,box-shadow] md:py-16 lg:shadow-none lg:hover:shadow-xl"
            >
              <div className="mb-6">
                <img src={p.icon} alt={p.title} width={size} height={size} style={{ width: size }} />
              </div>
              <Reveal from="up-xs" delay={i * 150 + 200}>
                <h3 className="type-h3">{p.title}</h3>
                <p className="type-body mx-auto max-w-3xs md:max-w-sm lg:max-w-3xs">{p.text}</p>
              </Reveal>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
