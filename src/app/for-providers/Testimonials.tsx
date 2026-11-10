'use client';

import { useEffect, useState } from 'react';
import classes from './providers.module.css';

const items = [
  {
    quote:
      'Openspace provides a warm, welcoming, and supportive community alongside the autonomy and flexibility I need to grow and run my therapy practice. I’m able to benefit from team meetings, peer consultation, and mentorship, as well as facilities that allow me to provide clients with a comfortable, safe and confidential space for healing. The clinic itself is bright, clean, ideally located and accessible. It’s an all-around pleasure to work and connect with others in this space.',
    by: '– Dr. Miriam Kirmayer, Clinical Psychologist',
  },
  {
    quote:
      'Starting a private practice can be a scary venture. The team at OpenSpace Clinic has been very supportive and encouraging in fostering this new challenge. There is constant support, guidance, and help when needed. I am very happy to have chosen OpenSpace to start my private practice.',
    by: '– Dr. Christine Saykaly, Psycologist',
  },
  {
    quote:
      'Working at OpenSpace has provided me with a great community of healthcare professionals. Every day, everyone is here to make a positive impact on our clients, and it’s this drive and passion that makes me feel at home and supported in my work as a dietitian.',
    by: '– Isabelle Lam, Dt.P.Dietitan',
  },
];

/** Embla-style single-slide carousel with dots, auto-advancing like the original. */
export function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % items.length), 5000);
    return () => clearInterval(t);
  }, [index]);

  return (
    <div className={classes.embla}>
      <div className={classes.viewport}>
        <div className={classes.container} style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}>
          {items.map((t) => (
            <div key={t.by} className={classes.slide}>
              <div className={classes.slideInner}>
                <h2 className={classes.slideQuote}>{t.quote}</h2>
                <p className={classes.slideBy}>{t.by}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className={classes.dots}>
        {items.map((t, i) => (
          <button key={t.by} type="button" aria-label={`Go to slide ${i + 1}`} className={classes.dot} data-active={i === index || undefined} onClick={() => setIndex(i)} />
        ))}
      </div>
    </div>
  );
}
