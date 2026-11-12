'use client';

import { createContext, useContext, type ReactNode } from 'react';
import { Drawer } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { ContactForm } from './ContactForm';

const ContactContext = createContext<() => void>(() => {});

/** Returns a function that opens the "Get in touch" drawer. */
export const useContactDrawer = () => useContext(ContactContext);

/** Any element that opens the contact drawer (Contact Us, Get In Touch, Learn More…). */
export function ContactTrigger({ children, className, as = 'button' }: { children: ReactNode; className?: string; as?: 'button' | 'div' }) {
  const open = useContactDrawer();
  if (as === 'div') {
    return (
      <div role="button" tabIndex={0} className={className} onClick={open} onKeyDown={(e) => e.key === 'Enter' && open()}>
        {children}
      </div>
    );
  }
  return (
    <button type="button" className={className} onClick={open}>
      {children}
    </button>
  );
}

/** Wraps the app (see app/layout.tsx) and renders the slide-in contact drawer. */
export function ContactProvider({ children }: { children: ReactNode }) {
  const [opened, { open, close }] = useDisclosure(false);

  return (
    <ContactContext.Provider value={open}>
      {children}
      <Drawer
        opened={opened}
        onClose={close}
        position="right"
        size="xl"
        classNames={{
          content: 'bg-primary',
          header: 'bg-primary px-14 text-[30px] text-white',
          close: 'text-white hover:bg-white/20',
          body: 'min-h-screen bg-primary',
        }}
      >
        <ContactForm onNavigate={close} />
      </Drawer>
    </ContactContext.Provider>
  );
}
