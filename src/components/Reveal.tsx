'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

type Props = {
  children: ReactNode;
  dir?: 'left' | 'right' | 'up' | 'up-sm' | 'up-xs' | 'card' | 'zoom' | 'flip';
  delay?: number;
  className?: string;
  style?: CSSProperties;
};

/** Fades/slides children in once they scroll into view. */
export function Reveal({ children, dir = 'up', delay = 0, className = '', style }: Props) {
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
      className={`reveal ${className}`}
      data-dir={dir}
      data-visible={visible}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </div>
  );
}
