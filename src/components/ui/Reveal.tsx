'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

/** Where the element starts before sliding into place. */
const hidden = {
  left: '-translate-x-[150px]',
  right: 'translate-x-[150px]',
  up: 'translate-y-[60px]',
  'up-sm': 'translate-y-5',
  'up-xs': 'translate-y-2.5',
  card: 'translate-y-[60px] scale-80 rotate-x-60',
  zoom: 'scale-90',
  flip: 'translate-y-10 scale-90 -rotate-y-35',
};

type RevealProps = {
  children: ReactNode;
  from?: keyof typeof hidden;
  /** ms */
  delay?: number;
  className?: string;
  style?: CSSProperties;
};

/** Fades and slides its children in the first time they scroll into view. */
export function Reveal({ children, from = 'up', delay = 0, className, style }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        'transition-[opacity,translate,scale,rotate,transform] duration-800 ease-[ease] motion-reduce:transition-none',
        !visible && [
          'opacity-0 motion-reduce:translate-none motion-reduce:scale-none motion-reduce:transform-none motion-reduce:opacity-100',
          hidden[from],
        ],
        className,
      )}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </div>
  );
}
