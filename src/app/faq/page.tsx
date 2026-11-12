import type { Metadata } from 'next';
import { faqs } from '@/data/faqs';
import { HeroBanner, PageIntro } from '@/components/sections';
import { FaqAccordion } from '@/features/faq/FaqAccordion';

export const metadata: Metadata = { title: 'FAQ - Openspaceclinic' };

export default function FaqPage() {
  return (
    <>
      <HeroBanner image="/bg/faq.svg" lines={['Frequently asked questions']} />

      <div className="bg-peach px-4 py-8">
        <PageIntro
          leftClassName="md:w-1/2"
          className="py-4 md:py-8"
          title={
            <>
              {' '}
              We are here to <br className="hidden lg:block" /> support you
            </>
          }
        >
          <p className="type-body">Find quick answers to common questions about our services, booking, and memberships.</p>
          <p className="type-body">If you need more information, feel free to reach out — we’re here to help.</p>
        </PageIntro>
      </div>

      <div className="bg-ivory">
        <div className="mx-auto grid max-w-site grid-cols-1 items-start justify-center gap-4 p-8 lg:grid-cols-2 lg:p-16">
          <div className="flex flex-col gap-4 text-center lg:text-start">
            <h2 className="type-h2">FAQ</h2>
          </div>
          <div>
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </div>
    </>
  );
}
