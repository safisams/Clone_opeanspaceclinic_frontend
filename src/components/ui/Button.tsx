import Link from 'next/link';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { ContactTrigger } from '@/features/contact/ContactDrawer';

/** Square CTA. Shrinks to 80% on mobile like the original. */
const base =
  'inline-flex h-[46px] cursor-pointer items-center justify-center whitespace-nowrap rounded-none border border-primary px-8 font-heading text-xs font-semibold leading-none ' +
  'scale-80 transition-colors duration-300 active:scale-[0.78] md:scale-100 md:active:scale-100 md:active:translate-y-px';

const variants = {
  filled: 'bg-primary text-white hover:bg-transparent hover:text-primary',
  outline: 'bg-transparent text-primary hover:bg-primary hover:text-white',
};

/** Light-blue button (Member login, form submit). */
export const softButtonClass =
  'inline-flex h-[42px] items-center rounded-none border-0 bg-secondary px-[22px] font-heading text-xs font-semibold text-primary transition-colors duration-300 hover:text-muted xl:text-sm';

type ButtonProps = {
  children: ReactNode;
  /** Internal path, external URL or mailto: link. */
  href?: string;
  /** Open the "Get in touch" drawer instead of navigating. */
  contact?: boolean;
  variant?: keyof typeof variants;
  className?: string;
};

/** The site's call-to-action button. Renders a Link, <a>, or contact-drawer trigger depending on props. */
export function Button({ children, href, contact, variant = 'filled', className }: ButtonProps) {
  const cls = cn(base, variants[variant], className);
  if (contact) return <ContactTrigger className={cls}>{children}</ContactTrigger>;
  if (!href) return <button type="button" className={cls}>{children}</button>;
  if (/^(https?:|mailto:)/.test(href)) return <a href={href} className={cls}>{children}</a>;
  return <Link href={href} className={cls}>{children}</Link>;
}
