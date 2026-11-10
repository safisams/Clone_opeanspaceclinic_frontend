import '@mantine/core/styles.css';
import './globals.css';

import type { Metadata } from 'next';
import { Lato, Poppins } from 'next/font/google';
import { ColorSchemeScript, MantineProvider, mantineHtmlProps } from '@mantine/core';
import { theme } from '@/theme';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ContactProvider } from '@/components/ContactDrawer';

// The original only loads Poppins (headings, nav, buttons) and Lato (body copy).
const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-poppins' });
const lato = Lato({ subsets: ['latin'], weight: ['400', '700', '900'], variable: '--font-lato' });

export const metadata: Metadata = {
  title: {
    default: 'Openspaceclinic - Expert Psychotherapy & Counselling Services in Montreal | Openspaceclinic',
    template: '%s | Openspaceclinic',
  },
  description:
    'Openspaceclinic is a community of wellness professionals and counsellors in Westmount, Montreal offering psychotherapy, nutrition, counselling and more.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" {...mantineHtmlProps} className={`${poppins.variable} ${lato.variable}`}>
      <head>
        <ColorSchemeScript defaultColorScheme="light" />
      </head>
      <body>
        <MantineProvider theme={theme} defaultColorScheme="light">
          <ContactProvider>
            <Header />
            <main>{children}</main>
            <Footer />
          </ContactProvider>
        </MantineProvider>
      </body>
    </html>
  );
}
