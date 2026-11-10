import type { Metadata } from 'next';
import { faqs } from '@/data/site';
import { HeroBanner, PageIntro } from '@/components/Sections';
import { FaqAccordion } from './FaqAccordion';
import pages from '../pages.module.css';
import classes from './faq.module.css';

export const metadata: Metadata = { title: 'FAQ - Openspaceclinic' };

export default function FaqPage() {
  return (
    <>
      <HeroBanner image="/bg/faq.svg" lines={['Frequently asked questions']} />

      {/* bg-Peach px-4 py-8 */}
      <div className="bg-peach" style={{ padding: '32px 16px' }}>
        <PageIntro
          leftClass={pages.faqLeft}
          className={pages.py4_8}
          title={
            <>
              {' '}
              We are here to <br className={pages.brLg} /> support you
            </>
          }
        >
          <p className="t-body">Find quick answers to common questions about our services, booking, and memberships.</p>
          <p className="t-body">If you need more information, feel free to reach out — we’re here to help.</p>
        </PageIntro>
      </div>

      <div className="bg-ivory">
        <div className={classes.grid}>
          <div className={classes.left}>
            <h2 className={`t-h2 ${classes.title}`}>FAQ</h2>
          </div>
          <div>
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </div>
    </>
  );
}
