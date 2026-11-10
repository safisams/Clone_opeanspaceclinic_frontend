import type { Metadata } from 'next';
import { services } from '@/data/site';
import { CtaBand, Feature, FeatureSpacer, HeroBanner, PageIntro } from '@/components/Sections';
import classes from '../pages.module.css';

export const metadata: Metadata = { title: 'Services - Openspaceclinic' };

export default function ServicesPage() {
  return (
    <>
      <HeroBanner image="/bg/service.svg" lines={['Our services']} />

      <div className="bg-peach">
        <PageIntro title="Therapy has the power to improve our lives" titleWidth="half" leftClass={classes.servicesLeft} className={classes.py8_16}>
          <p className="t-body">
            Our range of therapeutic services is available to all. We welcome adults of all ages, children, adolescents, couples, and families. Embrace the benefits without any complications.{' '}
          </p>
        </PageIntro>
        {/* mx-auto mt-8 max-w-7xl border-t-[#BFBFBF] py-4 */}
        <div className={classes.dividerWrap}>
          <hr className={classes.divider7xl} />
        </div>
      </div>

      {/* bg-Peach px-4 py-4 md:py-16 */}
      <div className={`bg-peach ${classes.featureBlock}`}>
        {services.map((s, i) => (
          <div key={s.title}>
            <Feature image={s.image} title={s.title} cta={s.cta} reverse={i % 2 === 1} circle={s.circle}>
              {s.text}
            </Feature>
            {i < services.length - 1 && <FeatureSpacer />}
          </div>
        ))}
        <FeatureSpacer size="sm" />
      </div>

      <CtaBand
        title="Practice with us"
        text={
          <>
            Are you a professional provider of one the services listed above? Reach out to
            <br className={classes.brMd} />
            see how collaborating with openspace clinic can benefit your practice.
          </>
        }
        button={{ label: 'Reach us' }}
      />
    </>
  );
}
