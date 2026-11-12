import Link from 'next/link';
import { footerSocials, site } from '@/data/site';
import { SocialIcon } from '@/components/ui';

const smallText = 'text-xs text-white lg:text-sm';

/** Logo + social icons, then the dark copyright bar. */
export function Footer() {
  return (
    <footer className="bare-page:hidden">
      <div className="bg-white">
        <section className="mx-auto flex max-w-site flex-col items-center justify-between gap-8 p-4 md:p-8">
          <img src="/logo.svg" alt="Logo" width={200} height={110} />
          <div className="flex flex-wrap items-center gap-3">
            {footerSocials.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noopener" aria-label={s.name} className="block text-primary [--fb-cut:#fff]">
                <SocialIcon name={s.name} size={22} />
              </a>
            ))}
          </div>
        </section>
      </div>

      <div className="bg-primary">
        <div className="mx-auto flex max-w-site flex-col items-center justify-between gap-2 p-4 md:flex-row md:px-8">
          <p className={smallText}>© Copyright 2025 {site.name}</p>
          <div className="flex gap-2">
            <p className={smallText}> Developed By </p>
            <a className={`${smallText} hover:underline`} href={site.developer.url} target="_blank" rel="noopener">
              {site.developer.label}
            </a>
          </div>
          <div className="flex gap-4">
            <Link className={`${smallText} hover:underline`} href="/terms-and-conditions" target="_blank">
              Terms &amp; Conditions
            </Link>
            <Link className={`${smallText} hover:underline`} href="/privacy-policy" target="_blank">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
