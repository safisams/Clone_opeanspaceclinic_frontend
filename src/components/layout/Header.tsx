'use client';

import Link from 'next/link';
import { Burger } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconSearch } from '@tabler/icons-react';
import { primaryNav, secondaryNav, topSocials, type NavLink } from '@/data/site';
import { cn } from '@/lib/cn';
import { useContactDrawer } from '@/features/contact/ContactDrawer';
import { SearchModal } from '@/features/search/SearchModal';
import { SocialIcon, softButtonClass } from '@/components/ui';
import { MobileNav } from './MobileNav';
import { useIsActive } from './useIsActive';

const linkClass =
  'relative cursor-pointer whitespace-nowrap font-heading text-[10px] font-medium text-primary transition-colors duration-300 hover:text-muted data-active:text-muted xl:text-sm';

/**
 * Social bar + sticky header. Desktop (xl+): links either side of a centred logo.
 * Below xl: logo and a burger that opens MobileNav.
 */
export function Header() {
  const isActive = useIsActive();
  const openContact = useContactDrawer();
  const [menuOpened, menu] = useDisclosure(false);
  const [searchOpened, search] = useDisclosure(false);

  const navLink = (l: NavLink) => (
    <Link key={l.href} href={l.href} className={linkClass} data-active={isActive(l.href) || undefined}>
      {l.label}
    </Link>
  );

  return (
    <>
      {/* Social bar */}
      <div className="bg-primary bare-page:hidden">
        <div className="mx-auto flex min-h-[44px] max-w-site flex-wrap items-center justify-end gap-4 px-4 py-1 md:min-h-[52px] md:px-8 md:py-2">
          {topSocials.map((s) => (
            <a key={s.name} href={s.href} target="_blank" rel="noopener" aria-label={s.name} className="block text-white hover:opacity-80">
              <SocialIcon name={s.name} size={18} />
            </a>
          ))}
        </div>
      </div>

      <header className="sticky top-0 z-50 w-full bg-white bare-page:hidden">
        <div className="relative mx-auto flex max-w-site items-center justify-between px-4 py-2 md:px-8 xl:py-4">
          <nav aria-label="Primary" className="hidden items-center gap-4 text-sm text-primary xl:flex 2xl:gap-6">
            {primaryNav.map(navLink)}
          </nav>

          <Link href="/" aria-label="Openspaceclinic home" className="inline-flex xl:absolute xl:top-1/2 xl:left-1/2 xl:-translate-1/2">
            <img src="/logo.svg" alt="Logo" width={119} height={65} className="h-auto w-20 xl:w-28" />
          </Link>

          <div className="flex items-center gap-2.5">
            <nav aria-label="Secondary" className="hidden items-center gap-4 text-sm text-primary xl:flex 2xl:gap-6">
              <div role="button" tabIndex={0} className={linkClass} onClick={openContact}>
                Contact Us
              </div>
              {secondaryNav.map(navLink)}
            </nav>
            {/* Visual only: there is no member portal to link to */}
            <div className="hidden pl-2 xl:block">
              <button type="button" className={cn(softButtonClass, 'my-2 cursor-pointer')}>
                Member login
              </button>
            </div>
            <button
              type="button"
              aria-label="Search"
              onClick={search.open}
              className="hidden size-4 cursor-pointer text-primary transition-colors duration-300 hover:text-muted xl:block xl:size-5 [&_svg]:size-full"
            >
              <IconSearch stroke={2} />
            </button>
          </div>

          <Burger
            opened={menuOpened}
            onClick={menu.toggle}
            aria-label="Open navigation menu"
            size="md"
            lineSize={2}
            color="var(--color-primary)"
            className="flex size-[34px] items-center justify-center p-0 xl:hidden"
          />
        </div>
      </header>

      <MobileNav opened={menuOpened} onClose={menu.close} />
      <SearchModal opened={searchOpened} onClose={search.close} />
    </>
  );
}
