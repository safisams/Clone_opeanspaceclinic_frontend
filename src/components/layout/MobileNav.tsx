'use client';

import Link from 'next/link';
import { Drawer, Stack } from '@mantine/core';
import { primaryNav, secondaryNav } from '@/data/site';
import { cn } from '@/lib/cn';
import { useContactDrawer } from '@/features/contact/ContactDrawer';
import { softButtonClass } from '@/components/ui';
import { useIsActive } from './useIsActive';

const linkClass =
  'block w-full cursor-pointer border-b border-mystic px-1 py-3 text-left font-heading text-sm font-medium text-primary data-active:text-muted';

/** Full-screen menu that drops down from the top below the xl breakpoint. */
export function MobileNav({ opened, onClose }: { opened: boolean; onClose: () => void }) {
  const isActive = useIsActive();
  const openContact = useContactDrawer();

  return (
    <Drawer
      opened={opened}
      onClose={onClose}
      position="top"
      size="100%"
      zIndex={300}
      title={<img src="/logo.svg" alt="Logo" width={119} height={65} className="h-auto w-20" />}
    >
      <Stack gap={0}>
        {[...primaryNav, ...secondaryNav].map((l) => (
          <Link key={l.href} href={l.href} className={linkClass} data-active={isActive(l.href) || undefined} onClick={onClose}>
            {l.label}
          </Link>
        ))}
        <button
          type="button"
          className={linkClass}
          onClick={() => {
            onClose();
            openContact();
          }}
        >
          Contact Us
        </button>
        {/* Visual only: there is no member portal to link to */}
        <div className="mt-4">
          <button type="button" className={cn(softButtonClass, 'my-2 w-full cursor-pointer justify-center')}>
            Member login
          </button>
        </div>
      </Stack>
    </Drawer>
  );
}
