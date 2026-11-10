import Link from 'next/link';
import { IconBrandInstagram, IconBrandLinkedinFilled, IconBrandTwitterFilled } from '@tabler/icons-react';
import { footerSocials, site } from '@/data/site';
import { FacebookCircle } from './FacebookCircle';
import classes from './Footer.module.css';

// Same glyphs as the original's mdi:twitter / facebook / linkedin / instagram
const icons = { X: IconBrandTwitterFilled, Facebook: FacebookCircle, LinkedIn: IconBrandLinkedinFilled, Instagram: IconBrandInstagram };

export function Footer() {
  return (
    <footer className="site-chrome">
      <div style={{ background: '#fff' }}>
        <section className={classes.top}>
          <img src="/logo.svg" alt="Logo" width={200} height={110} />
          <div className={classes.socials}>
            {footerSocials.map((s) => {
              const Icon = icons[s.name as keyof typeof icons];
              return (
                <a key={s.name} href={s.href} target="_blank" rel="noopener" aria-label={s.name} className={classes.social}>
                  <Icon size={22} />
                </a>
              );
            })}
          </div>
        </section>
      </div>
      <div style={{ background: 'var(--color-primary)' }}>
        <div className={classes.bar}>
          <p className={classes.small}>© Copyright 2025 {site.name}</p>
          <div style={{ display: 'flex', gap: 8 }}>
            <p className={classes.small}> Developed By </p>
            <a className={classes.small} href={site.developer.url} target="_blank" rel="noopener">
              {site.developer.label}
            </a>
          </div>
          <div style={{ display: 'flex', gap: 16 }}>
            <Link className={classes.small} href="/terms-and-conditions" target="_blank">
              Terms &amp; Conditions
            </Link>
            <Link className={classes.small} href="/privacy-policy" target="_blank">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
