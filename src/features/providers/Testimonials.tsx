'use client';

import { useEffect, useState } from 'react';
import { testimonials } from '@/data/providers';

/** One-quote-at-a-time carousel with dots. Advances every 5s; clicking a dot restarts the timer. */
export function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 5000);
    return () => clearInterval(t);
  }, [index]);

  return (
    <div className="mt-4 flex w-full flex-col items-center justify-center">
      <div className="w-full max-w-[750px] overflow-hidden">
        <div className="flex transition-transform duration-500 ease-[ease]" style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}>
          {testimonials.map((t) => (
            <div key={t.by} className="flex-[0_0_100%] px-4">
              <div className="mx-auto flex flex-col items-center text-center">
                <h2 className="max-w-[600px] text-[15px] leading-[1.625] font-normal text-primary">{t.quote}</h2>
                <p className="mt-6 text-sm text-grey italic">{t.by}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 flex justify-center">
        {testimonials.map((t, i) => (
          <button
            key={t.by}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setIndex(i)}
            data-active={i === index || undefined}
            className="mx-1 size-3 cursor-pointer rounded-full bg-gray-400 transition-colors duration-150 data-active:bg-gray-800"
          />
        ))}
      </div>
    </div>
  );
}
