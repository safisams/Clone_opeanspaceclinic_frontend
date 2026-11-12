import type { Metadata } from 'next';
import { services } from '@/data/services';
import { Divider } from '@/components/ui';
import { CtaBand, Feature, FeatureSpacer, HeroBanner, PageIntro } from '@/components/sections';

export const metadata: Metadata = { title: 'Services - Openspaceclinic' };

export default function ServicesPage() {
  return (
    <>
      <HeroBanner image="/bg/service.svg" lines={['Our services']} />

      <div className="bg-peach">
        <PageIntro title="Therapy has the power to improve our lives" titleWidth="half" leftClassName="xl:w-5/9" className="py-8 md:py-16">
          <p className="type-body">
            Our range of therapeutic services is available to all. We welcome adults of all ages, children, adolescents, couples, and families. Embrace the benefits without any complications.{' '}
          </p>
        </PageIntro>
        <Divider />
      </div>

      {/* Services alternate image left / right */}
      <div className="bg-peach p-4 md:py-16">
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
            <br className="hidden md:block" />
            see how collaborating with openspace clinic can benefit your practice.
          </>
        }
        button={{ label: 'Reach us' }}
      />
    </>
  );
}
