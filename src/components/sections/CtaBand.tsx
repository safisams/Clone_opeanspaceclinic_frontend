import type { ReactNode } from 'react';
import { site } from '@/data/site';
import { Button } from '@/components/ui';

type CtaBandProps = {
  title?: string;
  text: ReactNode;
  /** Without an href the button opens the contact drawer. */
  button?: { label: string; href?: string };
};

/** Grey call-to-action strip that closes most pages. */
export function CtaBand({ title, text, button = { label: 'Get In Touch' } }: CtaBandProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 bg-mystic px-4 py-16 text-center">
      {title && <h2 className="type-h2 leading-[1.2]">{title}</h2>}
      <p className="type-body">{text}</p>
      <Button variant="outline" href={button.href} contact={!button.href} className="mt-2">
        {button.label}
      </Button>
    </div>
  );
}

/** The "Need help getting started?" band (find, location, practice pages). */
export function HelpBand({ buttonLabel, breakOnMobile = false }: { buttonLabel?: string; breakOnMobile?: boolean }) {
  return (
    <CtaBand
      title="Need help getting started?"
      text={
        <>
          We’ll be happy to guide you. Take the first step by contacting us at
          <br className={breakOnMobile ? undefined : 'hidden md:block'} />
          {site.email}.
        </>
      }
      button={buttonLabel ? { label: buttonLabel } : undefined}
    />
  );
}
